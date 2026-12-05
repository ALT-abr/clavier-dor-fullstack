<?php
$title = "Accueil — Clavier d'Or";
$pseudo = $_SESSION['user']['pseudo'] ?? 'CyberDev';

// Statistiques d'exemple pour l'interface
$stats = [
    'claviers_dor' => 1,
    'parties_jouees' => 8,
    'meilleur_score' => 2420,
];

// Parcours de compétition (5 étapes avec l'Étape 3 entre le Boss et le Boss Final)
$etapes = [
    [
        'tag' => 'ÉTAPE 01',
        'type' => 'standard',
        'icone' => 'code',
        'titre' => 'Qualifications Web & Algo',
        'description' => 'Maîtrise les fondamentaux HTML5, CSS3, JavaScript et algorithmique pour te qualifier.',
        'meta_gauche' => '4 questions',
        'meta_droite' => '+120 pts/Q',
    ],
    [
        'tag' => 'ÉTAPE 02',
        'type' => 'standard',
        'icone' => 'brain',
        'titre' => 'Défi POO, MVC & Bases de Données',
        'description' => "Prouve ta maîtrise de l'architecture MVC, de la POO, du SQL et des API REST.",
        'meta_gauche' => '4 questions',
        'meta_droite' => '+160 pts/Q',
    ],
    [
        'tag' => 'BOSS',
        'type' => 'boss',
        'icone' => 'boss',
        'titre' => 'Boss : Le Gardien du Legacy',
        'description' => 'Affronte le premier Boss ! Inflige-lui 3 coups critiques en déjouant les pièges de sécurité et de code.',
        'meta_gauche' => 'Boss 3 PV',
        'meta_droite' => '+220 pts/Q',
    ],
    [
        'tag' => 'ÉTAPE 03',
        'type' => 'standard',
        'icone' => 'shield',
        'titre' => 'Architecture, Sécurité & API',
        'description' => 'Consolide ton avance avec des défis avancés sur les tokens JWT, PDO et le crossplatform.',
        'meta_gauche' => '4 questions',
        'meta_droite' => '+250 pts/Q',
    ],
    [
        'tag' => "FINALE • CLAVIER D'OR",
        'type' => 'finale',
        'icone' => 'crown',
        'titre' => "Boss Final : Quête du Clavier d'Or",
        'description' => "L'affrontement ultime ! Inflige 4 coups critiques au Boss Final pour décrocher le trophée légendaire.",
        'meta_gauche' => 'Boss 4 PV',
        'meta_droite' => '+300 pts/Q',
    ],
];
?>
<main class="home-page">
    <!-- Section 1 : Hero style gamer (gauche : message + 2 boutons / droite : 3 stats) -->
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
                <span class="home-stat-value value-cyan"><?= (int) $stats['parties_jouees'] ?></span>
            </div>
            
            <div class="home-stat-box">
                <span class="home-stat-label">Claviers d'Or</span>
                <span class="home-stat-value value-green"><?= (int) $stats['claviers_dor'] ?></span>
            </div>

            <div class="home-stat-box home-stat-wide">
                <span class="home-stat-label">Meilleur score</span>
                <span class="home-stat-value value-gold"><?= number_format((int) $stats['meilleur_score'], 0, ',', ' ') ?></span>
            </div>
        </div>
    </section>

    <!-- Section 2 : Parcours de Compétition (5 étapes) -->
    <section class="parcours-section">
        <header class="parcours-header">
            <h2>Parcours de Compétition</h2>
            <span class="parcours-count">5 étapes progressives jusqu'au Clavier d'Or</span>
        </header>

        <div class="parcours-grid">
            <?php foreach ($etapes as $etape): ?>
                <article class="parcours-card parcours-<?= e($etape['type']) ?>">
                    <span class="parcours-tag"><?= e($etape['tag']) ?></span>

                    <div class="parcours-icon" aria-hidden="true">
                        <?php if ($etape['icone'] === 'code'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="16 18 22 12 16 6" />
                                <polyline points="8 6 2 12 8 18" />
                            </svg>
                        <?php elseif ($etape['icone'] === 'brain'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="4" y="4" width="16" height="16" rx="2" />
                                <path d="M9 9h6v6H9z" />
                                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                            </svg>
                        <?php elseif ($etape['icone'] === 'boss'): ?>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 2L4 6v6c0 5 3.5 9.2 8 10 4.5-.8 8-5 8-10V6l-8-4z" />
                                <path d="M9.5 10.5h.01M14.5 10.5h.01M9 15c1.5-1 4.5-1 6 0" />
                            </svg>
                        <?php elseif ($etape['icone'] === 'shield'): ?>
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

                    <h3><?= e($etape['titre']) ?></h3>
                    <p class="parcours-desc"><?= e($etape['description']) ?></p>

                    <div class="parcours-meta">
                        <span><?= e($etape['meta_gauche']) ?></span>
                        <span><?= e($etape['meta_droite']) ?></span>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </section>
</main>
