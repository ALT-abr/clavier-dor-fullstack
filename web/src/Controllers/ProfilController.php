<?php

declare(strict_types=1);

namespace Controllers;

use Models\ApiException;
use Models\AuthModel;

/**
 * Contrôleur de consultation et de modification du profil joueur.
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

    public function edit(): void
    {
        requireLogin();

        $error = null;
        $user = $_SESSION['user'] ?? [];

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $pseudo = trim((string) ($_POST['pseudo'] ?? ''));
            $email = trim((string) ($_POST['email'] ?? ''));
            $currentPassword = (string) ($_POST['current_password'] ?? '');
            $newPassword = (string) ($_POST['new_password'] ?? '');
            $confirmPassword = (string) ($_POST['confirm_password'] ?? '');

            $user['pseudo'] = $pseudo;
            $user['email'] = $email;

            if ($newPassword !== '' && $newPassword !== $confirmPassword) {
                $error = 'Les deux nouveaux mots de passe ne correspondent pas.';
            } else {
                try {
                    $payload = [
                        'pseudo' => $pseudo,
                        'email' => $email,
                    ];
                    if ($newPassword !== '') {
                        $payload['current_password'] = $currentPassword;
                        $payload['new_password'] = $newPassword;
                    }

                    $res = $this->authModel->updateProfil($payload);
                    if (!empty($res['token'])) {
                        $_SESSION['jwt'] = $res['token'];
                    }
                    if (!empty($res['user'])) {
                        $_SESSION['user'] = $res['user'];
                    }

                    setFlash('success', $res['message'] ?? 'Profil mis à jour avec succès.');
                    redirect('index.php?p=profil');
                } catch (ApiException $e) {
                    if ($e->getStatusCode() === 401) {
                        setFlash('error', 'Votre session a expiré. Veuillez vous reconnecter.');
                        redirect('index.php?p=connexion');
                    }
                    $error = $e->getMessage();
                }
            }
        }

        render('profil/edit', [
            'user' => $user,
            'error' => $error,
        ]);
    }
}
