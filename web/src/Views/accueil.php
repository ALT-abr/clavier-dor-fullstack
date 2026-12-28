<?php
$title = "Accueil — Clavier d'Or";
$pseudo = $pseudo ?? ($_SESSION['user']['pseudo'] ?? 'Joueur');
$stats = $stats ?? [
    'claviers_dor' => 0,
    'parties_jouees' => 0,
    'parties_en_cours' => 0,
    'meilleur_score' => 0,
];
$etapes = $etapes ?? [];
?>
<main class="home-page">
    <?php if (!empty($error)): ?>
        <div class="alert alert-error" role="alert"><?= e($error) ?></div>
    <?php endif; ?>

    <!-- Section 1 : Hero style gamer (gauche : message + boutons / droite : 3 stats) -->
    <section class="home-hero">
        <div class="home-hero-content">
            <h1>Bienvenue dans l'arène, <span class="text-gold"><?= e($pseudo) ?></span> !</h1>
            <p class="home-lead">
                Enchaîne les épreuves de code, maîtrise ton rôle et décroche le trophée légendaire du Clavier d'Or.
            </p>

            <div class="home-actions">
                <a href="index.php?p=nouvelle-partie" class="btn-primary home-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="2" y="6" width="20" height="12" rx="4" />
                        <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
                    </svg>
                    <span>Nouvelle partie</span>
                </a>

                <?php if ((int) ($stats['parties_en_cours'] ?? 0) > 0): ?>
                    <a href="index.php?p=historique" class="btn-secondary home-btn">
                        <span>Reprendre (<?= (int) $stats['parties_en_cours'] ?>)</span>
                    </a>
                <?php endif; ?>

                <a href="index.php?p=scores" class="btn-secondary home-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M6 9H4a2 2 0 0 1-2-2V5h4" />
                        <path d="M18 9h2a2 2 0 0 0 2-2V5h-4" />
                        <path d="M6 4h12v6a6 6 0 0 1-12 0V4z" />
                        <path d="M9 21h6M12 16v5" />
                    </svg>
                    <span>Score global</span>
                </a>
            </div>
        </div>

        <div class="home-stats">
            <div class="home-stat-box">
                <span class="home-stat-label">Parties jouées</span>
                <span class="home-stat-value value-cyan"><?= (int) ($stats['parties_jouees'] ?? 0) ?></span>
            </div>

            <div class="home-stat-box">
                <span class="home-stat-label">Claviers d'Or</span>
                <span class="home-stat-value value-green"><?= (int) ($stats['claviers_dor'] ?? 0) ?></span>
            </div>

            <div class="home-stat-box home-stat-wide">
                <span class="home-stat-label">Meilleur score</span>
                <span class="home-stat-value value-gold"><?= number_format((int) ($stats['meilleur_score'] ?? 0), 0, ',', ' ') ?></span>
            </div>
        </div>
    </section>

    <!-- Section 2 : Parcours de Compétition (5 étapes issues de la base) -->
    <section class="parcours-section">
        <header class="parcours-header">
            <h2>Parcours de Compétition</h2>
            <span class="parcours-count"><?= count($etapes) ?> étapes progressives jusqu'au Clavier d'Or</span>
        </header>

        <div class="parcours-grid">
            <?php foreach ($etapes as $etape): ?>
                <?php
                $metaGauche = !empty($etape['boss_pv'])
                    ? 'Boss ' . (int) $etape['boss_pv'] . ' PV'
                    : (int) ($etape['nb_questions'] ?? 4) . ' questions';
                $metaDroite = '+' . (int) ($etape['points_par_question'] ?? 0) . ' pts/Q';
                ?>
                <article class="parcours-card parcours-<?= e($etape['type'] ?? 'standard') ?>">
                    <span class="parcours-tag"><?= e($etape['tag'] ?? '') ?></span>

                    <div class="parcours-icon" aria-hidden="true">
                        <?php if (($etape['icone'] ?? '') === 'code'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="16 18 22 12 16 6" />
                                <polyline points="8 6 2 12 8 18" />
                            </svg>
                        <?php elseif (($etape['icone'] ?? '') === 'brain'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="4" y="4" width="16" height="16" rx="2" />
                                <path d="M9 9h6v6H9z" />
                                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                            </svg>
                        <?php elseif (($etape['icone'] ?? '') === 'boss'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 2L4 6v6c0 5 3.5 9.2 8 10 4.5-.8 8-5 8-10V6l-8-4z" />
                                <path d="M9.5 10.5h.01M14.5 10.5h.01M9 15c1.5-1 4.5-1 6 0" />
                            </svg>
                        <?php elseif (($etape['icone'] ?? '') === 'shield'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                        <?php else: ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M2 18h20l-2-11-5 4-3-6-3 6-5-4-2 11z" />
                                <path d="M4 21h16" />
                            </svg>
                        <?php endif; ?>
                    </div>

                    <h3><?= e($etape['titre'] ?? '') ?></h3>
                    <p class="parcours-desc"><?= e($etape['description'] ?? '') ?></p>

                    <div class="parcours-meta">
                        <span><?= e($metaGauche) ?></span>
                        <span><?= e($metaDroite) ?></span>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </section>
</main>
