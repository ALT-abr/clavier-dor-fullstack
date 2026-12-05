<?php
$pseudo = $_SESSION['user']['pseudo'] ?? 'Nom du joueur';
$email = $_SESSION['user']['email'] ?? 'joueur@exemple.com';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profil — Clavier d'Or</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="profile-page">
    <main class="profile-container">
        <section class="profile-header">
            <div class="profile-avatar" aria-label="Photo du joueur">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
            </div>

            <div class="profile-info">
                <span class="brand-tag">Clavier d'Or</span>
                <h1><?= e($pseudo) ?></h1>
                <p><?= e($email) ?></p>
            </div>
        </section>

        <section class="profile-actions">
            <a href="index.php?p=edit" class="btn-primary btn-link">Modifier le profil</a>
            <a href="index.php?p=export-pdf" class="btn-secondary btn-link">Exporter les scores (PDF)</a>
        </section>

        <form action="index.php?p=connexion" method="POST" class="profile-logout">
            <button type="submit" class="btn-logout">Déconnexion</button>
        </form>
    </main>
</body>
</html>
