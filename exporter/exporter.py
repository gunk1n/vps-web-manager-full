import os
import time
from prometheus_client import start_http_server, Gauge
import pymysql
from ssh_collector import run_wg_show, parse_wg_dump

DB_HOST = os.getenv('DB_HOST', 'db')
DB_NAME = os.getenv('DB_NAME', 'wg_admin')
DB_USER = os.getenv('DB_USER', 'wg_user')
DB_PASS = os.getenv('DB_PASS', 'wg_pass')
PORT = int(os.getenv('EXPORTER_PORT', '9411'))
BIND = os.getenv('EXPORTER_BIND', '0.0.0.0')

users_total = Gauge('wg_users_total', 'Total users in DB')
users_active = Gauge('wg_users_active', 'Active/enabled users')
users_expired = Gauge('wg_users_expired', 'Expired users count')
traffic_limit_mb = Gauge('wg_traffic_limit_mb_total', 'Sum of traffic limits in MB')

# dynamic per-peer metrics (using label values)
peer_rx = Gauge('wg_peer_rx_bytes', 'Peer received bytes', ['server', 'public_key', 'interface'])
peer_tx = Gauge('wg_peer_tx_bytes', 'Peer transmitted bytes', ['server', 'public_key', 'interface'])

def get_db_conn():
    return pymysql.connect(host=DB_HOST, user=DB_USER, password=DB_PASS, db=DB_NAME, cursorclass=pymysql.cursors.DictCursor)

def collect_metrics():
    try:
        conn = get_db_conn()
        with conn.cursor() as cur:
            cur.execute('SELECT COUNT(*) as cnt FROM users')
            total = cur.fetchone()['cnt']
            cur.execute('SELECT COUNT(*) as cnt FROM users WHERE enabled=1')
            active = cur.fetchone()['cnt']
            cur.execute('SELECT COUNT(*) as cnt FROM users WHERE expires_at IS NOT NULL AND expires_at < NOW()')
            expired = cur.fetchone()['cnt']
            cur.execute('SELECT SUM(IFNULL(traffic_limit_mb,0)) as s FROM users')
            s = cur.fetchone()['s'] or 0

            # collect list of servers to SSH into
            cur.execute('SELECT id, host, public_key FROM servers')
            servers = cur.fetchall()

        users_total.set(total)
        users_active.set(active)
        users_expired.set(expired)
        traffic_limit_mb.set(s)

        # For each server, attempt to SSH and run 'wg show all dump' to get per-peer counters
        for srv in servers:
            host = srv['host']
            # possible key path in /scripts/ssh_keys/<host> or environment SSH_KEY
            key_path = f"/scripts/ssh_keys/{host}.pem"
            dump = run_wg_show(host, key_path=key_path)
            parsed = parse_wg_dump(dump)
            for p in parsed:
                peer_rx.labels(server=host, public_key=p['public_key'], interface=p['interface']).set(p['rx_bytes'])
                peer_tx.labels(server=host, public_key=p['public_key'], interface=p['interface']).set(p['tx_bytes'])

    except Exception as e:
        print('Exporter error:', e)

if __name__ == '__main__':
    start_http_server(PORT, addr=BIND)
    print(f"Exporter running on {BIND}:{PORT}")
    while True:
        collect_metrics()
        time.sleep(15)
