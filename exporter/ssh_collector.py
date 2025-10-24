import os
import paramiko
import io
import re

# Simple SSH collector module.
# Expects servers table with host and optional ssh_port and ssh_user and ssh_key_path fields.
# For now, will read server host and assume default ssh port 22 and use key from /scripts/ssh_keys/<host>.pem or env SSH_KEY.

def run_wg_show(host, user='root', port=22, key_path=None, password=None, timeout=10):
    try:
        client = paramiko.SSHClient()
        client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        if key_path and os.path.exists(key_path):
            key = paramiko.RSAKey.from_private_key_file(key_path)
            client.connect(hostname=host, port=port, username=user, pkey=key, timeout=timeout)
        elif password:
            client.connect(hostname=host, port=port, username=user, password=password, timeout=timeout)
        else:
            # try agent or default keys
            client.connect(hostname=host, port=port, username=user, timeout=timeout)
        stdin, stdout, stderr = client.exec_command('wg show all dump')
        out = stdout.read().decode('utf-8')
        client.close()
        return out
    except Exception as e:
        print(f"SSH error for {host}: {e}")
        return None

def parse_wg_dump(dump_text):
    # wg dump format: interface line then peer lines; simple parse to extract peer public key and rx_bytes, tx_bytes
    # Format: <interface>\t<public_key>\t<preshared_key>\t<allowedips>\t<latest_handshake>\t<transfer_rx>\t<transfer_tx>...
    metrics = []
    if not dump_text:
        return metrics
    for line in dump_text.splitlines():
        parts = line.split('\t')
        if len(parts) >= 6:
            iface = parts[0]
            pub = parts[1]
            try:
                rx = int(parts[5])
                tx = int(parts[6]) if len(parts) > 6 else 0
            except:
                rx = 0
                tx = 0
            metrics.append({'interface': iface, 'public_key': pub, 'rx_bytes': rx, 'tx_bytes': tx})
    return metrics
