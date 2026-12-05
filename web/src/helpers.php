<?php
// active le typage strict en PHP, et pour evite les erreurs silencieuses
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

/* Vérifie si un joueur est connecté.*/
function isLoggedIn(): bool
{
    return !empty($_SESSION['jwt']);
}

// Retourne le chemin public d'un fichier dans public/assets/.
function asset(string $path): string
{
    return '/assets/' . ltrim($path, '/');
}

// Charge une vue depuis src/Views/ avec des données optionnelles.
function render(string $view, array $data = []): void
{
    $viewFile = VIEWS_PATH . '/' . ltrim($view, '/') . '.php';

    if (!file_exists($viewFile)) {
        http_response_code(404);
        echo 'Vue introuvable : ' . e($view);
        return;
    }

    extract($data, EXTR_SKIP);
    require $viewFile;
}
