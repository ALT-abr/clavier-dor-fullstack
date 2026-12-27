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
        <div class="table-wrap">
            <table class="history-table">
                <thead>
                    <tr>
                        <th>Joueur</th>
                        <th>Rôle</th>
                        <th>Étape</th>
                        <th>Score</th>
                        <th>Date</th>
                        <th>Statut</th>
                        <th class="col-action">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($parties as $partie): ?>
                        <tr>
                            <td class="col-player"><?= e($partie['joueur']) ?></td>
                            <td><?= e($partie['role']) ?></td>
                            <td class="col-stage"><?= e($partie['etape']) ?></td>
                            <td class="col-score"><?= number_format((int) $partie['score'], 0, ',', ' ') ?></td>
                            <td><?= e($partie['date']) ?></td>
                            <td>
                                <?php if ($partie['statut'] === 'en_cours'): ?>
                                    <span class="history-status status-progress">En cours</span>
                                <?php else: ?>
                                    <span class="history-status status-ended">Terminée</span>
                                <?php endif; ?>
                            </td>
                            <td class="col-action">
                                <?php if ($partie['statut'] === 'en_cours'): ?>
                                    <a href="index.php?p=partie&id=<?= (int) $partie['id'] ?>" class="history-resume">Reprendre</a>
                                <?php else: ?>
                                    <span class="history-none">—</span>
                                <?php endif; ?>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</main>
