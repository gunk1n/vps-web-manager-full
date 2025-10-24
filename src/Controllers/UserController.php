<?php
namespace App\Controllers;

use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;
use App\Database;

class UserController {
    public static function list(Request $request, Response $response, $args) {
        $pdo = Database::getConnection();
        $stmt = $pdo->query('SELECT id, email, role, enabled, expires_at, traffic_limit_mb, created_at FROM users');
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        $response->getBody()->write(json_encode($rows));
        return $response->withHeader('Content-Type', 'application/json');
    }
    public static function attachPeer(Request $request, Response $response, $args) {
        $userId = $args['id'];
        $body = $request->getParsedBody();
        $serverId = $body['server_id'] ?? null;
        $publicKey = $body['public_key'] ?? null;
        $peerConfig = $body['peer_config'] ?? null;
        if (!$serverId || !$publicKey) {
            $response->getBody()->write(json_encode(['error' => 'server_id and public_key required']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(400);
        }
        $pdo = Database::getConnection();
        // fetch server host
        $stmt = $pdo->prepare('SELECT host FROM servers WHERE id = ?');
        $stmt->execute([$serverId]);
        $sv = $stmt->fetch(\PDO::FETCH_ASSOC);
        if (!$sv) {
            $response->getBody()->write(json_encode(['error' => 'server not found']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(404);
        }
        $stmt = $pdo->prepare('INSERT INTO user_peers (user_id, server_id, public_key, server_host, peer_config, created_at) VALUES (?, ?, ?, ?, ?, NOW())');
        $stmt->execute([$userId, $serverId, $publicKey, $sv['host'], $peerConfig]);
        $id = $pdo->lastInsertId();
        $response->getBody()->write(json_encode(['id' => $id]));
        return $response->withHeader('Content-Type', 'application/json')->withStatus(201);
    }

    public static function applyTcLimit(Request $request, Response $response, $args) {
        $userId = $args['id'];
        $body = $request->getParsedBody();
        $interface = $body['ifname'] ?? null;
        $rate_kbit = $body['rate_kbit'] ?? null;
        if (!$interface || !$rate_kbit) {
            $response->getBody()->write(json_encode(['error' => 'ifname and rate_kbit required']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(400);
        }
        $cmd = escapeshellcmd("/scripts/tc_limit.sh {$interface} {$rate_kbit}");
        system($cmd, $ret);
        if ($ret !== 0) {
            $response->getBody()->write(json_encode(['error' => 'tc command failed', 'ret' => $ret]));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(500);
        }
        $response->getBody()->write(json_encode(['ok' => true]));
        return $response->withHeader('Content-Type', 'application/json');
    }
}
