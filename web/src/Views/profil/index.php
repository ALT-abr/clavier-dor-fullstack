<?php
$title = "Profil — Clavier d'Or";
$user = $user ?? ($_SESSION['user'] ?? []);
$stats = $stats ?? ['parties_jouees' => 0, 'claviers_dor' => 0, 'meilleur_score' => 0];
$pseudo = (string) ($user['pseudo'] ?? 'Nom du joueur');
$email = (string) ($user['email'] ?? 'joueur@exemple.com');
?>
<main class="profile-container">
    <?php if (!empty($error)): ?>
        <div class="alert alert-error" role="alert"><?= e($error) ?></div>
    <?php endif; ?>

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

    <section class="profile-mini-stats">
        <div class="home-stat-box">
            <span class="home-stat-label">Parties</span>
            <span class="home-stat-value value-cyan"><?= (int) ($stats['parties_jouees'] ?? 0) ?></span>
        </div>
        <div class="home-stat-box">
            <span class="home-stat-label">Claviers d'Or</span>
            <span class="home-stat-value value-green"><?= (int) ($stats['claviers_dor'] ?? 0) ?></span>
        </div>
        <div class="home-stat-box home-stat-wide">
            <span class="home-stat-label">Meilleur score</span>
            <span class="home-stat-value value-gold"><?= number_format((int) ($stats['meilleur_score'] ?? 0), 0, ',', ' ') ?> pts</span>
        </div>
    </section>

    <section class="profile-actions">
        <a href="index.php?p=edit" class="btn-primary btn-link">Modifier le profil</a>
        <a href="index.php?p=export-pdf" target="_blank" class="btn-secondary btn-link">Exporter les scores (PDF)</a>
    </section>

    <form action="index.php?p=deconnexion" method="POST" class="profile-logout">
        <button type="submit" class="btn-logout">Déconnexion</button>
    </form>
</main>
