<?php
namespace App;

use PDO;
use PDOException;

class Database {
    private static $pdo = null;

    public static function getConnection(): PDO {
        if (self::$pdo !== null) {
            return self::$pdo;
        }
        $host = getenv('DB_HOST') ?: 'db';
        $db   = getenv('DB_NAME') ?: 'wg_admin';
        $user = getenv('DB_USER') ?: 'wg_user';
        $pass = getenv('DB_PASS') ?: 'wg_pass';
        $dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4";
        try {
            self::$pdo = new PDO($dsn, $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            ]);
            return self::$pdo;
        } catch (PDOException $e) {
            error_log('DB connection failed: ' . $e->getMessage());
            throw $e;
        }
    }
}
