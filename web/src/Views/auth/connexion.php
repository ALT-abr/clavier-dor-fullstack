<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion — Clavier d'Or</title>
    <link rel="stylesheet" href="/assets/style.css">
</head>
<body class="auth-page">
    <main class="auth-card">
        <div class="auth-visual">
            <img
                src="/assets/images/image-connexion.png"
                alt="Clavier d'Or - Boss Final"
                class="auth-image"
            >
        </div>

        <section class="auth-form-section">
            <header class="auth-header">
                <span class="brand-tag">Clavier d'Or</span>
                <h1>Connexion</h1>
                <p>Connectez-vous pour reprendre la quête.</p>
            </header>

            <form action="/connexion" method="POST" class="auth-form">
                <div class="form-group">
                    <label for="email">Adresse e-mail</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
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
                Pas encore de compte ? <a href="/inscription">S'inscrire</a>
            </p>
        </section>
    </main>
</body>
</html>
