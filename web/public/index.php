<?php

declare(strict_types=1);

require_once __DIR__ . '/../src/bootstrap.php';

// récupère le paramètre de page et l'ID de l'élément à afficher
$page = $_GET['p'] ?? (isLoggedIn() ? 'home' : 'connexion');
$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT) ?: null;

match ($page) {
    'home'            => render('accueil'),
    'connexion'       => render('auth/connexion', [], false),
    'inscription'     => render('auth/inscription', [], false),
    'nouvelle-partie' => render('partie/nouvelle'),
    'partie'          => render('partie/jouer'),
    'historique'      => render('historique'),
    'scores'          => render('scores'),
    'export-pdf'      => render('pdf-scores', [], false),
    'profil'          => render('profil/index'),
    'edit'            => render('profil/edit'),
    default           => http_response_code(404),
};