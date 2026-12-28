<?php

declare(strict_types=1);

// Fuseau horaire par défaut pour éviter les erreurs de date/heure
date_default_timezone_set('Europe/Paris');

// Constantes globales pour les chemins et l'URL de l'API Node.js
define('BASE_PATH', dirname(__DIR__));
define('VIEWS_PATH', __DIR__ . '/Views');
define('API_BASE_URL', getenv('API_BASE_URL') ?: 'http://127.0.0.1:8000/api');

// Autoloader simple pour les classes dans src/Models, src/Controllers et src/Services
spl_autoload_register(static function (string $class): void {
    $relative = str_replace('\\', DIRECTORY_SEPARATOR, ltrim($class, '\\')) . '.php';
    $file = __DIR__ . DIRECTORY_SEPARATOR . $relative;
    if (is_file($file)) {
        require_once $file;
    }
});

// Démarre la session de manière sécurisée si elle n'est pas déjà active
if (session_status() === PHP_SESSION_NONE && PHP_SAPI !== 'cli') {
    $estHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['SERVER_PORT'] ?? null) === '443');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => $estHttps,
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();
}

require_once __DIR__ . '/helpers.php';
