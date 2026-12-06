<?php
$title = "Épreuve Quiz — Clavier d'Or";

// Données d'exemple pour l'interface
$passifTexte = '+25% de points bonus sur les questions POO, MVC et Architecture.';
$jokerNom = 'FILTRE 50/50';
$jokerCharges = 2;

$score = 240;
$pv = 3;
$pvMax = 3;

$categorie = 'CSS3';
$questionNum = 2;
$questionTotal = 4;
$tempsRestant = 22;
$tempsMax = 30;
$tempsPourcent = (int) round(($tempsRestant / $tempsMax) * 100);

$question = [
    'texte' => 'En CSS Grid, que produit la déclaration ci-dessous ?',
    'code' => ".grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n}",
    'reponses' => [
        1 => '3 lignes fixes de 1px espacées de 16px',
        2 => "3 colonnes de largeur égale occupant l'espace disponible avec un écart de 16px",
        3 => 'Un défilement horizontal de 3 cartes de 16px',
        4 => 'Une seule colonne répétée 3 fois en vertical',
    ],
];
?>
<main class="quiz-page">
    <!-- Barre HUD discrète de la partie -->
    <header class="quiz-hud">
        <div class="quiz-hud-right">
            <span class="quiz-hud-pv" title="Points de vie">
                <?= str_repeat('♥', $pv) . str_repeat('♡', max(0, $pvMax - $pv)) ?>
            </span>
            <span class="quiz-hud-score"><?= number_format($score, 0, ',', ' ') ?> pts</span>
            <form action="index.php?p=historique" method="POST">
                <button type="submit" class="quiz-save-btn">Enregistrer et quitter</button>
            </form>
        </div>
    </header>

    <!-- Zone principale de la question (identique à la maquette, adaptée à notre style) -->
    <section class="quiz-board">
        <div class="quiz-meta-bar">
            <div class="quiz-meta-left">
                <span class="quiz-category-badge"><?= e($categorie) ?></span>
                <span class="quiz-counter">Question <?= $questionNum ?> / <?= $questionTotal ?></span>
            </div>

            <div class="quiz-timer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="13" r="8" />
                    <path d="M12 9v4l2 2" />
                    <path d="M9 2h6" />
                </svg>
                <div class="quiz-timer-track" aria-label="Temps restant">
                    <div class="quiz-timer-fill" style="width: <?= $tempsPourcent ?>%;"></div>
                </div>
                <span class="quiz-timer-value"><?= $tempsRestant ?>s</span>
            </div>
        </div>

        <h1 class="quiz-title"><?= e($question['texte']) ?></h1>

        <?php if (!empty($question['code'])): ?>
            <pre class="quiz-code-block"><code><?= e($question['code']) ?></code></pre>
        <?php endif; ?>

        <form action="index.php?p=partie" method="POST" class="quiz-answers-grid">
            <?php foreach ($question['reponses'] as $num => $texte): ?>
                <button type="submit" name="reponse" value="<?= (int) $num ?>" class="quiz-answer-btn">
                    <span class="quiz-answer-num"><?= (int) $num ?></span>
                    <span class="quiz-answer-text"><?= e($texte) ?></span>
                </button>
            <?php endforeach; ?>
        </form>

        <footer class="quiz-bottom-bar">
            <p class="quiz-passive">
                <strong class="quiz-passive-label">PASSIF :</strong>
                <span><?= e($passifTexte) ?></span>
            </p>

            <form action="index.php?p=partie" method="POST">
                <input type="hidden" name="action" value="joker">
                <button type="submit" class="btn-joker" <?= $jokerCharges <= 0 ? 'disabled' : '' ?>>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="6" cy="6" r="3" />
                        <circle cx="6" cy="18" r="3" />
                        <line x1="20" y1="4" x2="8.12" y2="15.88" />
                        <line x1="14.47" y1="14.48" x2="20" y2="20" />
                        <line x1="8.12" y1="8.12" x2="12" y2="12" />
                    </svg>
                    <span><?= e($jokerNom) ?></span>
                    <span class="joker-count"><?= (int) $jokerCharges ?></span>
                    <kbd class="joker-key">J</kbd>
                </button>
            </form>
        </footer>
    </section>
</main>
