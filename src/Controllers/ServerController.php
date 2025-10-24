<?php
namespace App\Controllers;

use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;
use App\Database;

class ServerController {
    public static function list(Request $request, Response $response, $args) {
        $pdo = Database::getConnection();
        $stmt = $pdo->query('SELECT id, name, host, public_key, endpoint, port, created_at FROM servers');
        $rows = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        $response->getBody()->write(json_encode($rows));
        return $response->withHeader('Content-Type', 'application/json');
    }
    public static function create(Request $request, Response $response, $args) {
        $body = $request->getParsedBody();
        $name = $body['name'] ?? '';
        $host = $body['host'] ?? '';
        $public_key = $body['public_key'] ?? null;
        $endpoint = $body['endpoint'] ?? null;
        $port = $body['port'] ?? 51820;
        if (!$name || !$host) {
            $response->getBody()->write(json_encode(['error' => 'name and host required']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(400);
        }
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare('INSERT INTO servers (name, host, public_key, endpoint, port, created_at) VALUES (?, ?, ?, ?, ?, NOW())');
        $stmt->execute([$name, $host, $public_key, $endpoint, $port]);
        $id = $pdo->lastInsertId();
        $response->getBody()->write(json_encode(['id' => $id]));
        return $response->withHeader('Content-Type', 'application/json')->withStatus(201);
    }
}
