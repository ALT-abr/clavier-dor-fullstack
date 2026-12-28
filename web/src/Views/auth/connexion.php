<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion — Clavier d'Or</title>
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="auth-page">
    <main class="auth-layout">
        <img
            src="assets/images/image-connexion.png"
            alt="Clavier d'Or - Boss Final"
            class="auth-image"
        >

        <section class="auth-form-section">
            <header class="auth-header">
                <span class="brand-tag">Clavier d'Or</span>
                <h1>Connectez-vous pour reprendre la quête.</h1>
            </header>

            <?php if (!empty($flash)): ?>
                <div class="alert alert-<?= e($flash['type'] ?? 'info') ?>" role="alert">
                    <?= e($flash['message'] ?? '') ?>
                </div>
            <?php endif; ?>

            <?php if (!empty($error)): ?>
                <div class="alert alert-error" role="alert">
                    <?= e($error) ?>
                </div>
            <?php endif; ?>

            <form action="index.php?p=connexion" method="POST" class="auth-form">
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
                        placeholder="••••••••"
                        autocomplete="current-password"
                        required
                    >
                </div>

                <button type="submit" class="btn-primary">Se connecter</button>
            </form>

            <p class="auth-footer">
                Pas encore de compte ? <a href="index.php?p=inscription">S'inscrire</a>
            </p>
        </section>
    </main>
</body>
</html>
