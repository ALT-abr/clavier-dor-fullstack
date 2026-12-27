<?php
$title = "Historique — Clavier d'Or";

// Données d'exemple pour l'interface
$parties = [
    [
        'id' => 1,
        'joueur' => 'CyberDev',
        'role' => 'Fullstack Master',
        'score' => 590,
        'etape' => '2/5',
        'date' => '05/12/2026',
        'statut' => 'en_cours',
    ],
    [
        'id' => 2,
        'joueur' => 'CyberDev',
        'role' => 'Cyber-Architecte',
        'score' => 2420,
        'etape' => '5/5',
        'date' => '04/12/2026',
        'statut' => 'terminee',
    ],
    [
        'id' => 3,
        'joueur' => 'CyberDev',
        'role' => 'Bug-Hunter',
        'score' => 1180,
        'etape' => '3/5',
        'date' => '03/12/2026',
        'statut' => 'terminee',
    ],
];
?>
<main class="history-page">
    <header class="history-header">
        <h1>Historique des parties</h1>
        <a href="index.php?p=nouvelle-partie" class="btn-primary btn-new-game">+ Nouvelle partie</a>
    </header>

    <?php if (empty($parties)): ?>
        <p class="history-empty">Aucune partie enregistrée pour le moment.</p>
    <?php else: ?>
        <section class="history-grid">
            <?php foreach ($parties as $partie): ?>
                <article class="history-card">
                    <div class="history-card-top">
                        <div>
                            <h2 class="history-player"><?= e($partie['joueur']) ?></h2>
                            <p class="history-role"><?= e($partie['role']) ?></p>
                        </div>

                        <?php if ($partie['statut'] === 'en_cours'): ?>
                            <span class="history-status status-progress">En cours</span>
                        <?php else: ?>
                            <span class="history-status status-ended">Terminée</span>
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
                    </div>

                    <div class="history-card-footer">
                        <span class="history-date"><?= e($partie['date']) ?></span>

                        <?php if ($partie['statut'] === 'en_cours'): ?>
                            <a href="index.php?p=partie&id=<?= (int) $partie['id'] ?>" class="history-resume">Reprendre</a>
                        <?php endif; ?>
                    </div>
                </article>
            <?php endforeach; ?>
        </section>
    <?php endif; ?>
</main>
