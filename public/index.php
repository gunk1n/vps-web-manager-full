<?php
declare(strict_types=1);

use DI\Container;
use Slim\Factory\AppFactory;
use Slim\Middleware\ErrorMiddleware;
use App\Database;
use App\Controllers\AuthController;
use App\Controllers\UserController;
use App\Controllers\ServerController;
use App\Middleware\JwtMiddleware;
use Dotenv\Dotenv;

require __DIR__ . '/../vendor/autoload.php';

$dotenv = Dotenv::createImmutable(__DIR__ . '/../');
$dotenv->load();

$container = new Container();
AppFactory::setContainer($container);
$app = AppFactory::create();

// Error middleware
$errorMiddleware = $app->addErrorMiddleware(true, true, true);

// Basic routes
$app->get('/', function($req, $res) {
    $res->getBody()->write('WG Admin Backend is running');
    return $res;
});

// Auth routes
$app->post('/auth/login', [AuthController::class, 'login']);
$app->post('/auth/register', [AuthController::class, 'register']);

// Protected routes
$app->group('', function($group) {
    $group->get('/users', [UserController::class, 'list']);
    $group->post('/users/{id}/attach-peer', [UserController::class, 'attachPeer']);
    $group->post('/users/{id}/apply-tc', [UserController::class, 'applyTcLimit']);

    $group->get('/servers', [ServerController::class, 'list']);
    $group->post('/servers', [ServerController::class, 'create']);
})->add(new JwtMiddleware());

// Run
$app->run();
