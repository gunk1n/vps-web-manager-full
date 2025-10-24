<?php
// Simple cron runner. Run as long-running process in container.
// It checks for expired users and disables them, also triggers WG removal via SSH script.
require __DIR__ . '/../vendor/autoload.php';

$host = getenv('DB_HOST') ?: 'db';
$db = getenv('DB_NAME') ?: 'wg_admin';
$user = getenv('DB_USER') ?: 'wg_user';
$pass = getenv('DB_PASS') ?: 'wg_pass';

$dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4";
try {
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
} catch (Exception $e) {
    echo "DB connection failed: " . $e->getMessage() . "\n";
    exit(1);
}

while (true) {
    // disable expired users
    $stmt = $pdo->query("SELECT id, email FROM users WHERE enabled=1 AND expires_at IS NOT NULL AND expires_at < NOW()");
    $expired = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($expired as $u) {
        echo "Disabling user {$u['email']} (id={$u['id']})\n";
        $pdo->prepare('UPDATE users SET enabled=0, updated_at=NOW() WHERE id = ?')->execute([$u['id']]);
        // fetch associated peers (assumes table user_peers)
        $stmt2 = $pdo->prepare('SELECT public_key, server_host FROM user_peers WHERE user_id = ?');
        $stmt2->execute([$u['id']]);
        $peers = $stmt2->fetchAll(PDO::FETCH_ASSOC);
        foreach ($peers as $p) {
            // create temp file with public key for removal
            $tmp = tempnam(sys_get_temp_dir(), 'peer_');
            file_put_contents($tmp, $p['public_key'] . "\n");
            $cmd = escapeshellcmd("/scripts/manage_wg.sh remove {$p['server_host']} {$tmp}");
            echo "Calling: $cmd\n";
            system($cmd, $ret);
            unlink($tmp);
        }
    }

    // sleep 60s
    sleep(60);
}
