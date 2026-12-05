<?php
$title = "Préparation de la Partie — Clavier d'Or";
$defaultName = $_SESSION['user']['pseudo'] ?? 'CyberDev';

$avatars = [
    ['id' => 'bolt',   'label' => 'Éclair'],
    ['id' => 'bot',    'label' => 'CyberBot'],
    ['id' => 'code',   'label' => 'Codeur'],
    ['id' => 'shield', 'label' => 'Gardien'],
    ['id' => 'cpu',    'label' => 'Processeur'],
    ['id' => 'rocket', 'label' => 'Fusée'],
];

$roles = [
    [
        'id' => 'cyber-architecte',
        'nom' => 'Cyber-Architecte',
        'sous_titre' => 'STRATÈGE POO & MVC',
        'passif' => '+25% de points bonus sur les questions POO, MVC et Architecture.',
        'joker_titre' => 'Joker Filtre 50/50',
        'joker_desc' => 'Élimine immédiatement 2 mauvaises réponses sur la question actuelle.',
        'icone' => 'arch',
    ],
    [
        'id' => 'speed-coder',
        'nom' => 'Speed-Coder',
        'sous_titre' => 'MAÎTRE DU CHRONO',
        'passif' => '+45 pts de bonus vitesse si tu réponds avec plus de 12s restantes.',
        'joker_titre' => 'Joker Freeze Chrono',
        'joker_desc' => 'Gèle totalement le chronomètre sur la question en cours.',
        'icone' => 'bolt',
    ],
    [
        'id' => 'bug-hunter',
        'nom' => 'Bug-Hunter',
        'sous_titre' => 'DÉTECTIVE DU CODE',
        'passif' => 'Bouclier Anti-Bug : absorbe 1 erreur par étape sans perdre de PV.',
        'joker_titre' => 'Joker Scan Indice',
        'joker_desc' => 'Analyse la question et affiche un indice technique précis.',
        'icone' => 'shield',
    ],
    [
        'id' => 'fullstack-master',
        'nom' => 'Fullstack Master',
        'sous_titre' => 'POLYVALENT ULTIME',
        'passif' => 'Endurance renforcée : démarre avec 4 PV max au lieu de 3 PV.',
        'joker_titre' => 'Joker Bypass Tactique',
        'joker_desc' => 'Valide et passe une question difficile tout en conservant ton combo.',
        'icone' => 'flame',
    ],
];
?>
<main class="setup-page">
    <header class="setup-header">
        <div>
            <h1>Préparation de la Partie</h1>
            <p class="setup-subtitle">Choisis ton nom de compétiteur, ton avatar et le rôle tactique qui t'accompagnera face aux Boss.</p>
        </div>

        <a href="index.php?p=home" class="btn-back-qg">← Retour QG</a>
    </header>

    <form action="index.php?p=partie" method="POST" class="setup-grid">
        <!-- Section 1 : Identité du joueur + bouton Lancer la partie -->
        <section class="setup-identity-card">
            <h2 class="setup-section-title">Identité du Joueur</h2>

            <div class="form-group">
                <label for="player_name">Nom du joueur pour cette partie *</label>
                <input
                    type="text"
                    id="player_name"
                    name="player_name"
                    value="<?= e($defaultName) ?>"
                    placeholder="Ex : CyberDev"
                    required
                >
                <span class="setup-hint">Ce nom apparaîtra sur le tableau des scores et dans l'export PDF.</span>
            </div>

            <div class="form-group">
                <label>Badge Avatar</label>
                <div class="avatar-picker">
                    <?php foreach ($avatars as $i => $avatar): ?>
                        <label class="avatar-choice" title="<?= e($avatar['label']) ?>">
                            <input type="radio" name="avatar" value="<?= e($avatar['id']) ?>" <?= $i === 0 ? 'checked' : '' ?>>
                            <span class="avatar-icon" aria-hidden="true">
                                <?php if ($avatar['id'] === 'bolt'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                                <?php elseif ($avatar['id'] === 'bot'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="7" width="16" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" /></svg>
                                <?php elseif ($avatar['id'] === 'code'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                                <?php elseif ($avatar['id'] === 'shield'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L4 6v6c0 5 3.5 9.2 8 10 4.5-.8 8-5 8-10V6l-8-4z" /></svg>
                                <?php elseif ($avatar['id'] === 'cpu'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg>
                                <?php else: ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.8-.8-.7-2-.7-3-.2z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg>
                                <?php endif; ?>
                            </span>
                        </label>
                    <?php endforeach; ?>
                </div>
            </div>

            <div class="form-group">
                <label>Mode d'attribution du rôle</label>
                <div class="mode-picker">
                    <label class="mode-choice">
                        <input type="radio" name="role_mode" value="manual" checked>
                        <span>Choisir mon rôle</span>
                    </label>

                    <label class="mode-choice">
                        <input type="radio" name="role_mode" value="random">
                        <span>Attribution aléatoire</span>
                    </label>
                </div>
            </div>

            <button type="submit" class="btn-primary btn-launch">
                Lancer l'épreuve du Clavier d'Or
            </button>
        </section>

        <!-- Section 2 : Rôles & Jokers (pas de carte globale, sans bordure) -->
        <section class="setup-roles-section">
            <div class="setup-roles-header">
                <h2 class="setup-section-title">Rôle &amp; Joker de Combat</h2>
                <span class="setup-roles-note">Chaque rôle possède un passif + 2 charges de Joker</span>
            </div>

            <div class="setup-roles-grid">
                <?php foreach ($roles as $i => $role): ?>
                    <label class="role-card">
                        <input type="radio" name="role" value="<?= e($role['id']) ?>" <?= $i === 0 ? 'checked' : '' ?>>

                        <div class="role-card-head">
                            <span class="role-card-icon" aria-hidden="true">
                                <?php if ($role['icone'] === 'arch'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6" /></svg>
                                <?php elseif ($role['icone'] === 'bolt'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                                <?php elseif ($role['icone'] === 'shield'): ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L4 6v6c0 5 3.5 9.2 8 10 4.5-.8 8-5 8-10V6l-8-4z" /></svg>
                                <?php else: ?>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c1 4 5 6 5 11a5 5 0 1 1-10 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3 0-5 0-7z" /></svg>
                                <?php endif; ?>
                            </span>

                            <div>
                                <h3><?= e($role['nom']) ?></h3>
                                <span class="role-card-sub"><?= e($role['sous_titre']) ?></span>
                            </div>
                        </div>

                        <p class="role-card-passive"><?= e($role['passif']) ?></p>

                        <div class="role-card-joker">
                            <strong><?= e($role['joker_titre']) ?> :</strong> <?= e($role['joker_desc']) ?>
                        </div>
                    </label>
                <?php endforeach; ?>
            </div>
        </section>
    </form>
</main>
