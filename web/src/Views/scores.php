<?php
$title = "Scores — Clavier d'Or";
$scores = $scores ?? [];
$currentUserId = $currentUserId ?? (int) ($_SESSION['user']['id'] ?? 0);
$top3 = array_slice($scores, 0, 3);
?>
<main class="app-container scores-page">
    <header class="scores-header">
        <div>
            <h1>Scores</h1>
            <span class="scores-kicker">Classement général</span>
        </div>

        <a href="index.php?p=export-pdf" target="_blank" class="btn-export-pdf">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
            </svg>
            <span>Exporter en PDF</span>
        </a>
    </header>

    <?php if (!empty($error)): ?>
        <div class="alert alert-error" role="alert"><?= e($error) ?></div>
    <?php endif; ?>

    <?php if (empty($scores)): ?>
        <p class="history-empty">Aucun score enregistré pour le moment.</p>
    <?php else: ?>
        <!-- Podium : 3 cartes pour les 3 premiers -->
        <section class="podium-grid" aria-label="Top 3 des meilleurs joueurs">
            <?php foreach ($top3 as $item): ?>
                <?php $isMe = !empty($item['est_moi']) || ((int) ($item['user_id'] ?? 0) === $currentUserId); ?>
                <article class="podium-card podium-rank-<?= (int) ($item['rang'] ?? 1) ?> <?= $isMe ? 'is-me' : '' ?>">
                    <div class="podium-top">
                        <span class="podium-rank">#<?= (int) ($item['rang'] ?? 1) ?></span>
                        <span class="podium-stage"><?= e($item['etape'] ?? '—') ?></span>
                    </div>

                    <h2 class="podium-player"><?= e($item['joueur'] ?? 'Joueur') ?></h2>

                    <div class="podium-bottom">
                        <span class="podium-score"><?= number_format((int) ($item['score'] ?? 0), 0, ',', ' ') ?></span>
                        <span class="podium-date"><?= e(formatDateFr($item['date'] ?? null)) ?></span>
                    </div>
                </article>
            <?php endforeach; ?>
        </section>

        <!-- Tableau du classement complet -->
        <section class="scores-table-card">
            <div class="table-wrap">
                <table class="scores-table">
                    <thead>
                        <tr>
                            <th>Rang</th>
                            <th>Joueur</th>
                            <th>Rôle</th>
                            <th>Étape atteinte</th>
                            <th>Date</th>
                            <th class="col-score">Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($scores as $item): ?>
                            <?php $isCurrent = !empty($item['est_moi']) || ((int) ($item['user_id'] ?? 0) === $currentUserId); ?>
                            <tr class="<?= $isCurrent ? 'is-current-user' : '' ?>">
                                <td class="col-rank"><?= (int) ($item['rang'] ?? 1) ?></td>
                                <td class="col-player"><?= e($item['joueur'] ?? 'Joueur') ?></td>
                                <td class="col-stage"><?= e($item['role'] ?? '—') ?></td>
                                <td class="col-stage"><?= e($item['etape'] ?? '—') ?></td>
                                <td class="col-date"><?= e(formatDateFr($item['date'] ?? null)) ?></td>
                                <td class="col-score"><?= number_format((int) ($item['score'] ?? 0), 0, ',', ' ') ?></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <p class="scores-note">
            Tes lignes sont surlignées. L'export PDF génère ce classement complet au format A4 prêt à imprimer ou télécharger.
        </p>
    <?php endif; ?>
</main>
