<?php

declare(strict_types=1);

namespace Controllers;

use Models\ApiException;
use Models\AuthModel;
use Models\PartieModel;

/**
 * Contrôleur de la page d'accueil (tableau de bord + parcours 5 étapes).
 */
class HomeController
{
    private AuthModel $authModel;
    private PartieModel $partieModel;

    public function __construct()
    {
        $this->authModel = new AuthModel();
        $this->partieModel = new PartieModel();
    }

    public function index(): void
    {
        requireLogin();

        $stats = [
            'parties_jouees' => 0,
            'parties_en_cours' => 0,
            'claviers_dor' => 0,
            'meilleur_score' => 0,
        ];
        $etapes = [];
        $error = null;

        try {
            $me = $this->authModel->getProfilEtStats();
            if (!empty($me['user'])) {
                $_SESSION['user'] = $me['user'];
            }
            if (!empty($me['stats'])) {
                $stats = $me['stats'];
            }
            $etapes = $this->partieModel->getEtapes();
        } catch (ApiException $e) {
            if ($e->getStatusCode() === 401) {
                setFlash('error', 'Votre session a expiré. Veuillez vous reconnecter.');
                redirect('index.php?p=connexion');
            }
            $error = $e->getMessage();
        }

        render('accueil', [
            'pseudo' => $_SESSION['user']['pseudo'] ?? 'Joueur',
            'stats' => $stats,
            'etapes' => $etapes,
            'error' => $error,
        ]);
    }
}
