<?php
namespace App\Middleware;

use Psr\Http\Server\MiddlewareInterface as Middleware;
use Psr\Http\Server\RequestHandlerInterface as Handler;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JwtMiddleware implements Middleware {
    public function process(Request $request, Handler $handler): Response {
        $auth = $request->getHeaderLine('Authorization');
        if (!$auth) {
            $response = new \Slim\Psr7\Response();
            $response->getBody()->write(json_encode(['error' => 'Authorization header required']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(401);
        }
        if (preg_match('/Bearer\s+(.*)$/i', $auth, $matches)) {
            $token = $matches[1];
            try {
                $secret = getenv('JWT_SECRET') ?: 'change_this_jwt_secret';
                $decoded = JWT::decode($token, new Key($secret, 'HS256'));
                $request = $request->withAttribute('jwt', $decoded);
                return $handler->handle($request);
            } catch (\Exception $e) {
                $response = new \Slim\Psr7\Response();
                $response->getBody()->write(json_encode(['error' => 'Invalid token: ' . $e->getMessage()]));
                return $response->withHeader('Content-Type', 'application/json')->withStatus(401);
            }
        } else {
            $response = new \Slim\Psr7\Response();
            $response->getBody()->write(json_encode(['error' => 'Bearer token not found']));
            return $response->withHeader('Content-Type', 'application/json')->withStatus(401);
        }
    }
}
