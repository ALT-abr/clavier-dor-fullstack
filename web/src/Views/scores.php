<?php
$title = "Scores — Clavier d'Or";
$currentPlayer = $_SESSION['user']['pseudo'] ?? 'NullPointer';

// Données d'exemple pour l'interface (le 2e joueur représente l'utilisateur connecté)
$scores = [
    ['rang' => 1, 'joueur' => 'Ada_Byte',     'etape' => "Clavier d'or", 'date' => '28/11/2026', 'score' => 1280],
    ['rang' => 2, 'joueur' => 'NullPointer',  'etape' => "Clavier d'or", 'date' => '28/11/2026', 'score' => 1240],
    ['rang' => 3, 'joueur' => 'segfault42',   'etape' => 'Boss final',   'date' => '27/11/2026', 'score' => 1105],
    ['rang' => 4, 'joueur' => 'RegexQueen',   'etape' => 'Étape 4',      'date' => '25/11/2026', 'score' => 980],
    ['rang' => 5, 'joueur' => 'ctrl_alt_del', 'etape' => 'Étape 3',      'date' => '21/11/2026', 'score' => 860],
    ['rang' => 6, 'joueur' => 'tab_vs_space', 'etape' => 'Étape 2',      'date' => '19/11/2026', 'score' => 640],
];

$top3 = array_slice($scores, 0, 3);
?>
<main class="app-container scores-page">
    <header class="scores-header">
        <div>
            <span class="scores-kicker">Classement général</span>
            <h1>Scores</h1>
        </div>

        <a href="index.php?p=export-pdf" class="btn-export-pdf">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
            </svg>
            <span>Exporter en PDF</span>
        </a>
    </header>

    <!-- Podium : 3 cartes pour les 3 premiers -->
    <section class="podium-grid" aria-label="Top 3 des meilleurs joueurs">
        <?php foreach ($top3 as $item): ?>
            <?php $isMe = $item['joueur'] === $currentPlayer; ?>
            <article class="podium-card podium-rank-<?= (int) $item['rang'] ?> <?= $isMe ? 'is-me' : '' ?>">
                <div class="podium-top">
                    <span class="podium-rank">#<?= (int) $item['rang'] ?></span>
                    <span class="podium-stage"><?= e($item['etape']) ?></span>
                </div>

                <h2 class="podium-player"><?= e($item['joueur']) ?></h2>

                <div class="podium-bottom">
                    <span class="podium-score"><?= number_format((int) $item['score'], 0, ',', ' ') ?></span>
                    <span class="podium-date"><?= e($item['date']) ?></span>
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
                        <th>Étape atteinte</th>
                        <th>Date</th>
                        <th class="col-score">Score</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($scores as $item): ?>
                        <?php $isCurrent = $item['joueur'] === $currentPlayer; ?>
                        <tr class="<?= $isCurrent ? 'is-current-user' : '' ?>">
                            <td class="col-rank"><?= (int) $item['rang'] ?></td>
                            <td class="col-player"><?= e($item['joueur']) ?></td>
                            <td class="col-stage"><?= e($item['etape']) ?></td>
                            <td class="col-date"><?= e($item['date']) ?></td>
                            <td class="col-score"><?= number_format((int) $item['score'], 0, ',', ' ') ?></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </section>

    <p class="scores-note">
        Ta ligne est surlignée. L'export PDF reprend ce classement dans une mise en page prête à imprimer.
    </p>
</main>
