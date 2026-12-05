<?php

declare(strict_types=1);

// fuseau horaire par défaut pour éviter les erreurs de date/heure
date_default_timezone_set('Europe/Paris');

// définit les constantes pour les chemins et l'URL de l'API
define('BASE_PATH', dirname(__DIR__));
define('VIEWS_PATH', __DIR__ . '/Views');
define('API_BASE_URL', 'http://127.0.0.1:8000/api');

// démarre la session si elle n'est pas déjà démarrée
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