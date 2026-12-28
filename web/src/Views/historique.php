<?php
$title = "Historique — Clavier d'Or";
$parties = $parties ?? [];
?>
<main class="history-page">
    <header class="history-header">
        <h1>Historique des parties</h1>
        <a href="index.php?p=nouvelle-partie" class="btn-primary btn-new-game">+ Nouvelle partie</a>
    </header>

    <?php if (!empty($error)): ?>
        <div class="alert alert-error" role="alert"><?= e($error) ?></div>
    <?php endif; ?>

    <?php if (empty($parties)): ?>
        <p class="history-empty">Aucune partie enregistrée pour le moment. Lance ta première partie !</p>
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
                        <?php
                        $statut = (string) ($partie['statut'] ?? 'terminee');
                        $dateAffichee = formatDateFr($partie['finished_at'] ?? $partie['updated_at'] ?? $partie['started_at'] ?? null);
                        ?>
                        <tr>
                            <td class="col-player"><?= e($partie['nom_joueur'] ?? 'Joueur') ?></td>
                            <td><?= e($partie['role_nom'] ?? '—') ?></td>
                            <td class="col-stage"><?= e($partie['etape_progression'] ?? '1/5') ?></td>
                            <td class="col-score"><?= number_format((int) ($partie['score'] ?? 0), 0, ',', ' ') ?></td>
                            <td><?= e($dateAffichee) ?></td>
                            <td>
                                <?php if ($statut === 'en_cours'): ?>
                                    <span class="history-status status-progress">En cours</span>
                                <?php elseif ($statut === 'victoire'): ?>
                                    <span class="history-status status-victory">Clavier d'Or</span>
                                <?php else: ?>
                                    <span class="history-status status-ended">Terminée</span>
                                <?php endif; ?>
                            </td>
                            <td class="col-action">
                                <?php if ($statut === 'en_cours'): ?>
                                    <a href="index.php?p=partie&id=<?= (int) $partie['id'] ?>" class="history-resume">Reprendre</a>
                                <?php else: ?>
                                    <a href="index.php?p=partie&id=<?= (int) $partie['id'] ?>" class="history-none">Détails</a>
                                <?php endif; ?>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</main>
