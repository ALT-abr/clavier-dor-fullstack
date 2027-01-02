<?php

declare(strict_types=1);

namespace Controllers;

use Models\ApiException;
use Models\AuthModel;

/**
 * Contrôleur de consultation du profil joueur.
 */
class ProfilController
{
    private AuthModel $authModel;

    public function __construct()
    {
        $this->authModel = new AuthModel();
    }

    public function index(): void
    {
        requireLogin();

        $stats = [
            'parties_jouees' => 0,
            'claviers_dor' => 0,
            'meilleur_score' => 0,
        ];
        $error = null;

        try {
            $me = $this->authModel->getProfilEtStats();
            if (!empty($me['user'])) {
                $_SESSION['user'] = $me['user'];
            }
            if (!empty($me['stats'])) {
                $stats = $me['stats'];
            }
        } catch (ApiException $e) {
            if ($e->getStatusCode() === 401) {
                setFlash('error', 'Votre session a expiré. Veuillez vous reconnecter.');
                redirect('index.php?p=connexion');
            }
            $error = $e->getMessage();
        }

        render('profil/index', [
            'user' => $_SESSION['user'] ?? [],
            'stats' => $stats,
            'error' => $error,
        ]);
    }
}
