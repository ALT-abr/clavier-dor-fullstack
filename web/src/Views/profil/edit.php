<?php
$pseudo = $_SESSION['user']['pseudo'] ?? 'Nom du joueur';
$email = $_SESSION['user']['email'] ?? 'joueur@exemple.com';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modifier le profil — Clavier d'Or</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="profile-page">
    <main class="profile-container">
        <header class="profile-edit-header">
            <a href="index.php?p=profil" class="back-link">← Retour au profil</a>
            <span class="brand-tag">Clavier d'Or</span>
            <h1>Modifier le profil</h1>
        </header>

        <form action="index.php?p=edit" method="POST" class="auth-form">
            <div class="form-group">
                <label for="pseudo">Nom de joueur</label>
                <input
                    type="text"
                    id="pseudo"
                    name="pseudo"
                    value="<?= e($pseudo) ?>"
                    autocomplete="username"
                    required
                >
            </div>

            <div class="form-group">
                <label for="email">Adresse e-mail</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value="<?= e($email) ?>"
                    autocomplete="email"
                    required
                >
            </div>

            <div class="form-group">
                <label for="current_password">Mot de passe actuel</label>
                <input
                    type="password"
                    id="current_password"
                    name="current_password"
                    placeholder="Laisser vide pour ne pas changer"
                    autocomplete="current-password"
                >
            </div>

            <div class="form-group">
                <label for="new_password">Nouveau mot de passe</label>
                <input
                    type="password"
                    id="new_password"
                    name="new_password"
                    placeholder="••••••••"
                    autocomplete="new-password"
                >
            </div>

            <div class="form-group">
                <label for="confirm_password">Confirmer le nouveau mot de passe</label>
                <input
                    type="password"
                    id="confirm_password"
                    name="confirm_password"
                    placeholder="••••••••"
                    autocomplete="new-password"
                >
            </div>

            <button type="submit" class="btn-primary">Enregistrer</button>
        </form>
    </main>
</body>
</html>
