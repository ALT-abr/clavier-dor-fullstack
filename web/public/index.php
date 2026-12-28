<?php

declare(strict_types=1);

require_once __DIR__ . '/../src/bootstrap.php';

use Controllers\AuthController;
use Controllers\HomeController;
use Controllers\PartieController;
use Controllers\ProfilController;
use Controllers\ScoreController;

$page = $_GET['p'] ?? (isLoggedIn() ? 'home' : 'connexion');
$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT) ?: null;

match ($page) {
    'connexion'       => (new AuthController())->connexion(),
    'inscription'     => (new AuthController())->inscription(),
    'deconnexion'     => (new AuthController())->deconnexion(),
    'home'            => (new HomeController())->index(),
    'nouvelle-partie' => (new PartieController())->nouvelle(),
    'partie'          => (new PartieController())->jouer($id),
    'historique'      => (new PartieController())->historique(),
    'scores'          => (new ScoreController())->index(),
    'export-pdf'      => (new ScoreController())->exportPdf(),
    'profil'          => (new ProfilController())->index(),
    'edit'            => (new ProfilController())->edit(),
    default           => (static function (): void {
        http_response_code(404);
        echo 'Page introuvable (404).';
    })(),
};
