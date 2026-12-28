<?php

declare(strict_types=1);

// Échappe une chaîne pour l'afficher en sécurité dans le HTML (protection XSS).
function e(?string $value): string
{
    return htmlspecialchars($value ?? '', ENT_QUOTES, 'UTF-8');
}

// Redirige vers une autre route et stoppe l'exécution.
function redirect(string $path): never
{
    header('Location: ' . $path);
    exit;
}

// Vérifie si un joueur est connecté (présence du JWT en session).
function isLoggedIn(): bool
{
    return !empty($_SESSION['jwt']);
}

// Protège une page privée : redirige vers la connexion si non connecté.
function requireLogin(): void
{
    if (!isLoggedIn()) {
        setFlash('error', 'Veuillez vous connecter pour accéder à cette page.');
        redirect('index.php?p=connexion');
    }
}

// Stocke un message flash (success | error | info) pour la prochaine requête.
function setFlash(string $type, string $message): void
{
    $_SESSION['_flash'] = [
        'type' => $type,
        'message' => $message,
    ];
}

// Récupère puis supprime le message flash courant.
function getFlash(): ?array
{
    if (empty($_SESSION['_flash'])) {
        return null;
    }
    $flash = $_SESSION['_flash'];
    unset($_SESSION['_flash']);
    return $flash;
}

// Formate une date ISO/SQL en jj/mm/aaaa.
function formatDateFr(?string $date): string
{
    if (empty($date)) {
        return '—';
    }
    try {
        return (new DateTimeImmutable($date))->format('d/m/Y');
    } catch (Throwable) {
        return $date;
    }
}

// Retourne le chemin public d'un fichier dans public/assets/.
function asset(string $path): string
{
    return 'assets/' . ltrim($path, '/');
}

// Charge une vue depuis src/Views/ (dans layout.php par défaut).
function render(string $view, array $data = [], bool $useLayout = true): void
{
    $viewFile = VIEWS_PATH . '/' . ltrim($view, '/') . '.php';

    if (!file_exists($viewFile)) {
        http_response_code(404);
        echo 'Vue introuvable : ' . e($view);
        return;
    }

    extract($data, EXTR_SKIP);

    if (!$useLayout) {
        require $viewFile;
        return;
    }

    ob_start();
    require $viewFile;
    $content = ob_get_clean();

    require VIEWS_PATH . '/layout.php';
}
