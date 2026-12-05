<?php
$title = "Historique — Clavier d'Or";

// Données d'exemple pour l'interface
$parties = [
    [
        'id' => 1,
        'joueur' => 'CyberDev',
        'role' => 'Fullstack Master',
        'score' => 593,
        'etape' => '2/4',
        'precision' => 43,
        'date' => '05/12/2026',
        'statut' => 'en_cours',
    ],
    [
        'id' => 2,
        'joueur' => 'CyberDev',
        'role' => 'Fullstack Master',
        'score' => 2420,
        'etape' => '4/4',
        'precision' => 92,
        'date' => '04/12/2026',
        'statut' => 'victoire',
    ],
    [
        'id' => 3,
        'joueur' => 'CyberDev',
        'role' => 'Fullstack Master',
        'score' => 1180,
        'etape' => '3/4',
        'precision' => 79,
        'date' => '03/12/2026',
        'statut' => 'terminee',
    ],
];
?>
<main class="history-page">
    <header class="history-header">
        <div>
            <span class="scores-kicker">Mes parties</span>
            <h1>Historique de mes Parties</h1>
            <p class="history-subtitle">Suivi de toutes tes parties enregistrées, terminées ou abandonnées.</p>
        </div>

        <a href="index.php?p=nouvelle-partie" class="btn-primary btn-new-game">+ Nouvelle partie</a>
    </header>

    <section class="history-grid">
        <?php foreach ($parties as $partie): ?>
            <article class="history-card <?= $partie['statut'] === 'victoire' ? 'is-victory' : '' ?>">
                <div class="history-card-top">
                    <div>
                        <h2 class="history-player"><?= e($partie['joueur']) ?></h2>
                        <p class="history-role"><?= e($partie['role']) ?></p>
                    </div>

                    <?php if ($partie['statut'] === 'en_cours'): ?>
                        <span class="status-pill status-progress">En cours</span>
                    <?php elseif ($partie['statut'] === 'victoire'): ?>
                        <span class="status-pill status-gold">Clavier d'Or</span>
                    <?php else: ?>
                        <span class="status-pill status-ended">Terminée</span>
                    <?php endif; ?>
                </div>

                <div class="history-stats">
                    <div class="history-stat">
                        <span class="history-stat-label">Score</span>
                        <span class="history-stat-value value-gold"><?= number_format((int) $partie['score'], 0, ',', ' ') ?></span>
                    </div>
                    <div class="history-stat">
                        <span class="history-stat-label">Étape</span>
                        <span class="history-stat-value value-cyan"><?= e($partie['etape']) ?></span>
                    </div>
                    <div class="history-stat">
                        <span class="history-stat-label">Précision</span>
                        <span class="history-stat-value value-accent"><?= (int) $partie['precision'] ?>%</span>
                    </div>
                </div>

                <div class="history-card-footer">
                    <span class="history-date">Jouée le <?= e($partie['date']) ?></span>

                    <?php if ($partie['statut'] === 'en_cours'): ?>
                        <a href="index.php?p=partie&id=<?= (int) $partie['id'] ?>" class="history-resume">Reprendre →</a>
                    <?php endif; ?>
                </div>
            </article>
        <?php endforeach; ?>
    </section>
</main>
