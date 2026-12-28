<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inscription — Clavier d'Or</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="auth-page auth-register">
    <main class="auth-layout">
        <section class="auth-form-section">
            <header class="auth-header">
                <span class="brand-tag">Clavier d'Or</span>
                <h1>Crée ton espace et gagne le trône.</h1>
            </header>

            <?php if (!empty($error)): ?>
                <div class="alert alert-error" role="alert">
                    <?= e($error) ?>
                </div>
            <?php endif; ?>

            <form action="index.php?p=inscription" method="POST" class="auth-form">
                <div class="form-group">
                    <label for="pseudo">Nom de joueur</label>
                    <input
                        type="text"
                        id="pseudo"
                        name="pseudo"
                        value="<?= e($pseudo ?? '') ?>"
                        placeholder="Votre pseudo"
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
                        value="<?= e($email ?? '') ?>"
                        placeholder="joueur@exemple.com"
                        autocomplete="email"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password">Mot de passe</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Minimum 6 caractères"
                        autocomplete="new-password"
                        minlength="6"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password_confirm">Confirmer le mot de passe</label>
                    <input
                        type="password"
                        id="password_confirm"
                        name="password_confirm"
                        placeholder="••••••••"
                        autocomplete="new-password"
                        minlength="6"
                        required
                    >
                </div>

                <button type="submit" class="btn-primary">S'inscrire</button>
            </form>

            <p class="auth-footer">
                Déjà un compte ? <a href="index.php?p=connexion">Se connecter</a>
            </p>
        </section>

        <img
            src="assets/images/image-inscription.png"
            alt="Clavier d'Or - Boss Final"
            class="auth-image"
        >
    </main>
</body>
</html>
