<?php

declare(strict_types=1);

namespace Controllers;

use Models\ApiException;
use Models\PartieModel;

/**
 * Contrôleur de gestion des parties (préparation, quiz, boss, joker, reprise, historique).
 */
class PartieController
{
    private PartieModel $partieModel;

    public function __construct()
    {
        $this->partieModel = new PartieModel();
    }

    public function nouvelle(): void
    {
        requireLogin();

        $error = null;
        $roles = [];

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $nomJoueur = trim((string) ($_POST['player_name'] ?? ''));
            $avatar = trim((string) ($_POST['avatar'] ?? 'bolt'));
            $roleCode = trim((string) ($_POST['role'] ?? ''));

            try {
                $partie = $this->partieModel->demarrer($nomJoueur, $avatar, $roleCode);
                if (!empty($partie['id'])) {
                    redirect('index.php?p=partie&id=' . (int) $partie['id']);
                }
                $error = 'Impossible de créer la partie.';
            } catch (ApiException $e) {
                $this->handleAuthError($e);
                $error = $e->getMessage();
            }
        }

        try {
            $roles = $this->partieModel->getRoles();
        } catch (ApiException $e) {
            $this->handleAuthError($e);
            $error = $error ?? $e->getMessage();
        }

        render('partie/nouvelle', [
            'defaultName' => $_SESSION['user']['pseudo'] ?? 'Joueur',
            'defaultAvatar' => $_SESSION['user']['avatar'] ?? 'bolt',
            'roles' => $roles,
            'error' => $error,
        ]);
    }

    public function jouer(?int $id): void
    {
        requireLogin();

        // Compatibilité si le formulaire nouvelle partie pointe directement vers ?p=partie
        if ($id === null && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['player_name'])) {
            $this->nouvelle();
            return;
        }

        if ($id === null) {
            setFlash('info', 'Choisissez votre nom de joueur et votre rôle pour commencer une partie.');
            redirect('index.php?p=nouvelle-partie');
        }

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $action = (string) ($_POST['action'] ?? '');

            try {
                if ($action === 'joker') {
                    $res = $this->partieModel->utiliserJoker($id);
                    setFlash('info', $res['message'] ?? 'Joker 50/50 activé !');
                    redirect('index.php?p=partie&id=' . $id);
                }

                if ($action === 'sauvegarder') {
                    $res = $this->partieModel->sauvegarder($id);
                    setFlash('success', $res['message'] ?? 'Partie sauvegardée.');
                    redirect('index.php?p=historique');
                }

                $reponseId = filter_input(INPUT_POST, 'reponse_id', FILTER_VALIDATE_INT);
                if ($reponseId) {
                    $res = $this->partieModel->repondre($id, (int) $reponseId);
                    $_SESSION['_quiz_feedback'] = $res['feedback'] ?? null;
                    redirect('index.php?p=partie&id=' . $id);
                }
            } catch (ApiException $e) {
                $this->handleAuthError($e);
                setFlash('error', $e->getMessage());
                redirect('index.php?p=partie&id=' . $id);
            }
        }

        $feedback = $_SESSION['_quiz_feedback'] ?? null;
        unset($_SESSION['_quiz_feedback']);

        try {
            $partie = $this->partieModel->charger($id);
        } catch (ApiException $e) {
            $this->handleAuthError($e);
            setFlash('error', $e->getMessage());
            redirect('index.php?p=historique');
        }

        render('partie/jouer', [
            'partie' => $partie,
            'feedback' => $feedback,
        ]);
    }

    public function historique(): void
    {
        requireLogin();

        $parties = [];
        $error = null;

        try {
            $parties = $this->partieModel->getHistorique();
        } catch (ApiException $e) {
            $this->handleAuthError($e);
            $error = $e->getMessage();
        }

        render('historique', [
            'parties' => $parties,
            'error' => $error,
        ]);
    }

    private function handleAuthError(ApiException $e): void
    {
        if ($e->getStatusCode() === 401) {
            setFlash('error', 'Votre session a expiré. Veuillez vous reconnecter.');
            redirect('index.php?p=connexion');
        }
    }
}
