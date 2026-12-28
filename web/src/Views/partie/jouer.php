<?php
$title = "Épreuve Quiz — Clavier d'Or";

$partieId = (int) ($partie['id'] ?? 0);
$nomJoueur = (string) ($partie['nom_joueur'] ?? 'Joueur');
$statut = (string) ($partie['statut'] ?? 'en_cours');
$clavierDor = !empty($partie['clavier_dor_obtenu']);

$role = $partie['role'] ?? [];
$etape = $partie['etape'] ?? [];
$question = $partie['question_courante'] ?? null;

$roleNom = (string) ($role['nom'] ?? 'Joueur');
$jokerCharges = (int) ($partie['jokers_restants'] ?? 0);
$jokerDejaUtilise = !empty($question['joker_deja_utilise']);

$score = (int) ($partie['score'] ?? 0);
$pv = (int) ($partie['pv_actuels'] ?? 0);
$pvMax = (int) ($partie['pv_max'] ?? 3);

$etapeType = (string) ($etape['type'] ?? 'standard');
$isBoss = $etapeType !== 'standard';
$bossNom = (string) ($etape['boss_nom'] ?? '');
$bossPvActuels = (int) ($etape['boss_pv_actuels'] ?? 0);
$bossPvMax = (int) ($etape['boss_pv_max'] ?? 0);
$bossPct = $bossPvMax > 0 ? (int) round(($bossPvActuels / $bossPvMax) * 100) : 0;
?>
<main class="quiz-page">
    <!-- Retour pédagogique sur la question précédente -->
    <?php if (!empty($feedback)): ?>
        <?php $ok = !empty($feedback['est_correcte']); ?>
        <section class="quiz-feedback <?= $ok ? 'feedback-success' : 'feedback-error' ?>" role="status">
            <div class="quiz-feedback-head">
                <strong>
                    <?php if ($ok): ?>
                        Bonne réponse ! +<?= (int) ($feedback['points_gagnes'] ?? 0) ?> pts
                        <?php if (!empty($feedback['bonus_role_applique'])): ?>
                            <span class="feedback-bonus">(Bonus rôle +<?= (int) ($feedback['bonus_pct'] ?? 0) ?> %)</span>
                        <?php endif; ?>
                    <?php else: ?>
                        Mauvaise réponse (-1 PV)
                    <?php endif; ?>
                </strong>

                <?php if (!empty($feedback['boss_vaincu'])): ?>
                    <span class="feedback-badge">Boss vaincu !</span>
                <?php elseif (!empty($feedback['etape_terminee'])): ?>
                    <span class="feedback-badge">Étape validée !</span>
                <?php endif; ?>
            </div>

            <?php if (!$ok && !empty($feedback['bonne_reponse_texte'])): ?>
                <p class="quiz-feedback-correct">
                    Bonne réponse : <strong><?= e($feedback['bonne_reponse_texte']) ?></strong>
                </p>
            <?php endif; ?>

            <?php if (!empty($feedback['explication'])): ?>
                <p class="quiz-feedback-exp"><?= e($feedback['explication']) ?></p>
            <?php endif; ?>
        </section>
    <?php endif; ?>

    <?php if ($statut === 'victoire'): ?>
        <!-- Écran de Victoire : Obtention du Clavier d'Or -->
        <section class="quiz-result-card result-victory">
            <span class="result-tag">VICTOIRE LÉGENDAIRE</span>
            <h1>Félicitations <?= e($nomJoueur) ?>, tu as remporté le Clavier d'Or !</h1>
            <p class="result-lead">
                Tu as franchi les <?= (int) ($etape['total_etapes'] ?? 5) ?> étapes et vaincu tous les Boss de l'arène.
            </p>

            <div class="result-stats">
                <div class="result-stat">
                    <span>Score final</span>
                    <strong class="value-gold"><?= number_format($score, 0, ',', ' ') ?> pts</strong>
                </div>
                <div class="result-stat">
                    <span>Rôle</span>
                    <strong><?= e($roleNom) ?></strong>
                </div>
                <div class="result-stat">
                    <span>PV restants</span>
                    <strong class="quiz-hud-pv"><?= str_repeat('♥', $pv) . str_repeat('♡', max(0, $pvMax - $pv)) ?></strong>
                </div>
            </div>

            <div class="result-actions">
                <a href="index.php?p=scores" class="btn-primary home-btn">Voir le classement</a>
                <a href="index.php?p=export-pdf" target="_blank" class="btn-secondary home-btn">Exporter les scores (PDF)</a>
                <a href="index.php?p=nouvelle-partie" class="btn-secondary home-btn">Nouvelle partie</a>
            </div>
        </section>

    <?php elseif ($statut === 'defaite' || $statut === 'abandonnee' || empty($question)): ?>
        <!-- Écran de Défaite / Fin de partie -->
        <section class="quiz-result-card result-defeat">
            <span class="result-tag">PARTIE TERMINÉE</span>
            <h1>Dommage <?= e($nomJoueur) ?>, tu n'as plus de points de vie !</h1>
            <p class="result-lead">
                Tu t'es arrêté à : <strong><?= e($etape['titre'] ?? 'Épreuve') ?></strong>. Ton score a bien été enregistré.
            </p>

            <div class="result-stats">
                <div class="result-stat">
                    <span>Score final</span>
                    <strong class="value-gold"><?= number_format($score, 0, ',', ' ') ?> pts</strong>
                </div>
                <div class="result-stat">
                    <span>Étape atteinte</span>
                    <strong class="value-cyan"><?= (int) ($etape['ordre'] ?? 1) ?> / <?= (int) ($etape['total_etapes'] ?? 5) ?></strong>
                </div>
                <div class="result-stat">
                    <span>Rôle</span>
                    <strong><?= e($roleNom) ?></strong>
                </div>
            </div>

            <div class="result-actions">
                <a href="index.php?p=nouvelle-partie" class="btn-primary home-btn">Rejouer une partie</a>
                <a href="index.php?p=historique" class="btn-secondary home-btn">Mon historique</a>
                <a href="index.php?p=scores" class="btn-secondary home-btn">Classement</a>
            </div>
        </section>

    <?php else: ?>
        <!-- Partie en cours : bandeau d'étape + Boss éventuel + question -->
        <section class="quiz-stage-strip">
            <div class="quiz-stage-info">
                <span class="quiz-stage-tag <?= $isBoss ? 'is-boss' : '' ?>">
                    <?= e($etape['tag'] ?? 'ÉTAPE') ?> • <?= (int) ($etape['ordre'] ?? 1) ?>/<?= (int) ($etape['total_etapes'] ?? 5) ?>
                </span>
                <span class="quiz-stage-title"><?= e($etape['titre'] ?? '') ?></span>
            </div>
            <span class="quiz-player-chip">Joueur : <strong><?= e($nomJoueur) ?></strong></span>
        </section>

        <?php if ($isBoss && $bossPvMax > 0): ?>
            <section class="boss-banner <?= $etapeType === 'finale' ? 'boss-finale' : '' ?>">
                <div class="boss-banner-top">
                    <span class="boss-label">
                        <?= $etapeType === 'finale' ? 'AFFRONTEMENT FINAL' : 'COMBAT DE BOSS' ?> — <?= e($bossNom) ?>
                    </span>
                    <span class="boss-hp-text"><?= $bossPvActuels ?> / <?= $bossPvMax ?> PV Boss</span>
                </div>
                <div class="boss-hp-track" aria-label="Points de vie du boss">
                    <div class="boss-hp-fill" style="width: <?= $bossPct ?>%;"></div>
                </div>
            </section>
        <?php endif; ?>

        <!-- Zone principale de la question -->
        <section class="quiz-board">
            <header class="quiz-meta-bar">
                <div class="quiz-meta-left">
                    <span class="quiz-category-badge"><?= e($question['categorie'] ?? 'QUIZ') ?></span>
                    <span class="quiz-counter">
                        <?php if ($isBoss): ?>
                            Coup critique requis : <?= $bossPvActuels ?> PV restant<?= $bossPvActuels > 1 ? 's' : '' ?>
                        <?php else: ?>
                            Question <?= (int) ($question['numero'] ?? 1) ?> / <?= (int) ($question['total_etape'] ?? 4) ?>
                        <?php endif; ?>
                    </span>
                </div>

                <div class="quiz-hud-right">
                    <span class="quiz-hud-pv" title="Points de vie">
                        <?= str_repeat('♥', $pv) . str_repeat('♡', max(0, $pvMax - $pv)) ?>
                    </span>
                    <span class="quiz-hud-score"><?= number_format($score, 0, ',', ' ') ?> pts</span>
                    <form action="index.php?p=partie&id=<?= $partieId ?>" method="POST">
                        <input type="hidden" name="action" value="sauvegarder">
                        <button type="submit" class="quiz-save-btn">Enregistrer et quitter</button>
                    </form>
                </div>
            </header>

            <h1 class="quiz-title"><?= e($question['texte'] ?? '') ?></h1>

            <?php if (!empty($question['code_snippet'])): ?>
                <pre class="quiz-code-block"><code><?= e($question['code_snippet']) ?></code></pre>
            <?php endif; ?>

            <form action="index.php?p=partie&id=<?= $partieId ?>" method="POST" class="quiz-answers-grid">
                <?php foreach (($question['reponses'] ?? []) as $rep): ?>
                    <?php $eliminee = !empty($rep['eliminee']); ?>
                    <button
                        type="submit"
                        name="reponse_id"
                        value="<?= (int) ($rep['id'] ?? 0) ?>"
                        class="quiz-answer-btn <?= $eliminee ? 'is-eliminated' : '' ?>"
                        <?= $eliminee ? 'disabled' : '' ?>
                    >
                        <span class="quiz-answer-num"><?= (int) ($rep['position'] ?? 0) ?></span>
                        <span class="quiz-answer-text"><?= e($rep['texte'] ?? '') ?></span>
                    </button>
                <?php endforeach; ?>
            </form>

            <footer class="quiz-bottom-bar">
                <p class="quiz-role">
                    <strong class="quiz-role-label">RÔLE :</strong>
                    <span><?= e($roleNom) ?></span>
                    <?php if (!empty($role['bonus_points_pct'])): ?>
                        <span class="quiz-role-bonus">(+<?= (int) $role['bonus_points_pct'] ?> % sur <?= e($role['bonus_categories'] === 'ALL' ? 'toutes catégories' : $role['bonus_categories']) ?>)</span>
                    <?php endif; ?>
                </p>

                <form action="index.php?p=partie&id=<?= $partieId ?>" method="POST">
                    <input type="hidden" name="action" value="joker">
                    <button
                        type="submit"
                        class="btn-joker"
                        <?= ($jokerCharges <= 0 || $jokerDejaUtilise) ? 'disabled' : '' ?>
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="6" cy="6" r="3" />
                            <circle cx="6" cy="18" r="3" />
                            <line x1="20" y1="4" x2="8.12" y2="15.88" />
                            <line x1="14.47" y1="14.48" x2="20" y2="20" />
                            <line x1="8.12" y1="8.12" x2="12" y2="12" />
                        </svg>
                        <span>JOKER 50/50</span>
                        <span class="joker-count"><?= $jokerCharges ?></span>
                    </button>
                </form>
            </footer>
        </section>
    <?php endif; ?>
</main>
