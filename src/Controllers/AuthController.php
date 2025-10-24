<?php
namespace App\Controllers;

use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;
use App\Database;
use Firebase\JWT\JWT;

class AuthController {
    public static function login(Request $request, Response $response, $args) {
        $body = $request->getParsedBody();
        $email = $body['email'] ?? '';
        $password = $body['password'] ?? '';

        if (!$email || !$password) {
            $response->getBody()->write(json_encode(['error' => 'Email and password required']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(400);
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare('SELECT id, email, password_hash, role, enabled FROM users WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        $user = $stmt->fetch(\PDO::FETCH_ASSOC);
        if (!$user || !password_verify($password, $user['password_hash'])) {
            $response->getBody()->write(json_encode(['error' => 'Invalid credentials']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(401);
        }
        if (!$user['enabled']) {
            $response->getBody()->write(json_encode(['error' => 'User disabled']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(403);
        }

        $payload = [
            'sub' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role'],
            'iat' => time(),
            'exp' => time() + 3600*24 // 24h
        ];
        $secret = getenv('JWT_SECRET') ?: 'change_this_jwt_secret';
        $token = JWT::encode($payload, $secret, 'HS256');

        $response->getBody()->write(json_encode(['token' => $token]));
        return $response->withHeader('Content-Type', 'application/json');
    }
    public static function register(Request $request, Response $response, $args) {
        $body = $request->getParsedBody();
        $email = $body['email'] ?? '';
        $password = $body['password'] ?? '';

        if (!$email || !$password) {
            $response->getBody()->write(json_encode(['error' => 'Email and password required']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(400);
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            $response->getBody()->write(json_encode(['error' => 'User already exists']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(409);
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare('INSERT INTO users (email, password_hash, role, created_at) VALUES (?, ?, ?, NOW())');
        $stmt->execute([$email, $hash, 'user']);
        $id = $pdo->lastInsertId();

        $response->getBody()->write(json_encode(['id' => $id, 'email' => $email]));
        return $response->withHeader('Content-Type', 'application/json')->withStatus(201);
    }
}
