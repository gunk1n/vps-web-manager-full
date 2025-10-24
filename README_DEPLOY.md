Deployment notes (extended):

1. Set strong secrets in .env (JWT_SECRET).
2. Place frontend build into public/frontend (already integrated if you provided archive).
3. Start stack:
   docker-compose up --build -d

4. Apply DB migrations:
   docker exec -i wg_admin_db sh -c 'mysql -u root -p"$MYSQL_ROOT_PASSWORD" wg_admin' < migrations.sql

5. Prometheus available on http://localhost:9090
   Grafana on http://localhost:3000 (admin/admin)

6. Exporter runs on port 9411 and exposes metrics /metrics for Prometheus.

7. For tc and wg operations:
   - Ensure scripts/manage_wg.sh and scripts/tc_limit.sh have executable permission.
   - Configure SSH access (SSH_KEY, SSH_USER) and test manually before enabling cron_worker.

8. Auto-disable:
   - cron_worker container runs cron_runner.php which disables expired users and attempts to remove peers.

Security:
- Run tc/wg scripts from a privileged host or container with necessary capabilities.
- Do not run SSH keys without passphrase in insecure environments.


Additional tools added:
- SSH-based WG metrics collector: exporter now attempts to SSH to servers in `servers` table and parse `wg show all dump`. Place private keys in `scripts/ssh_keys/<host>.pem` and ensure permissions.
- Postman collection: `postman_collection.json` provided.
- Curl test script: `scripts/curl_tests.sh` (requires `jq`).
- Systemd unit: `scripts/wg_cron_runner.service` — copy to `/etc/systemd/system/` and enable to run `cron_runner.php` outside container.

Systemd example:
sudo cp scripts/wg_cron_runner.service /etc/systemd/system/wg_cron_runner.service
sudo systemctl daemon-reload
sudo systemctl enable --now wg_cron_runner.service
