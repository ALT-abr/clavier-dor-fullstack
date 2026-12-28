<?php

declare(strict_types=1);

namespace Controllers;

use Models\ApiException;
use Models\AuthModel;

/**
 * Contrôleur d'authentification (connexion, inscription, déconnexion).
 */
class AuthController
{
    private AuthModel $authModel;

    public function __construct()
    {
        $this->authModel = new AuthModel();
    }

    public function connexion(): void
    {
        if (isLoggedIn()) {
            redirect('index.php?p=home');
        }

        $error = null;
        $email = '';

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $email = trim((string) ($_POST['email'] ?? ''));
            $password = (string) ($_POST['password'] ?? '');

            try {
                $res = $this->authModel->login($email, $password);
                session_regenerate_id(true);
                $_SESSION['jwt'] = $res['token'] ?? '';
                $_SESSION['user'] = $res['user'] ?? [];
                redirect('index.php?p=home');
            } catch (ApiException $e) {
                $error = $e->getMessage();
            }
        }

        render('auth/connexion', [
            'error' => $error,
            'email' => $email,
            'flash' => getFlash(),
        ], false);
    }

    public function inscription(): void
    {
        if (isLoggedIn()) {
            redirect('index.php?p=home');
        }

        $error = null;
        $pseudo = '';
        $email = '';

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $pseudo = trim((string) ($_POST['pseudo'] ?? ''));
            $email = trim((string) ($_POST['email'] ?? ''));
            $password = (string) ($_POST['password'] ?? '');
            $confirm = (string) ($_POST['password_confirm'] ?? '');

            if ($password !== $confirm) {
                $error = 'Les deux mots de passe ne correspondent pas.';
            } else {
                try {
                    $res = $this->authModel->register($pseudo, $email, $password);
                    session_regenerate_id(true);
                    $_SESSION['jwt'] = $res['token'] ?? '';
                    $_SESSION['user'] = $res['user'] ?? [];
                    setFlash('success', 'Bienvenue dans l\'arène, ' . ($res['user']['pseudo'] ?? $pseudo) . ' !');
                    redirect('index.php?p=home');
                } catch (ApiException $e) {
                    $error = $e->getMessage();
                }
            }
        }

        render('auth/inscription', [
            'error' => $error,
            'pseudo' => $pseudo,
            'email' => $email,
        ], false);
    }

    public function deconnexion(): void
    {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params['path'],
                $params['domain'],
                (bool) $params['secure'],
                (bool) $params['httponly']
            );
        }
        session_destroy();

        session_start();
        setFlash('info', 'Vous avez bien été déconnecté.');
        redirect('index.php?p=connexion');
    }
}
