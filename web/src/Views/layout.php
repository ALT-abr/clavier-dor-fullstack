<?php
$currentPage = $_GET['p'] ?? 'home';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/style.css">
    <title><?= e($title ?? "Clavier d'Or") ?></title>
</head>
<body>
    <header class="navbar">
        <a href="index.php?p=home" class="navbar-brand">Clavier d'Or</a>

        <nav class="navbar-links">
            <a href="index.php?p=home" class="<?= $currentPage === 'home' ? 'active' : '' ?>">Accueil</a>
            <a href="index.php?p=nouvelle-partie" class="<?= $currentPage === 'nouvelle-partie' ? 'active' : '' ?>">Nouvelle Partie</a>
            <a href="index.php?p=scores" class="<?= $currentPage === 'scores' ? 'active' : '' ?>">Scores</a>
            <a href="index.php?p=historique" class="<?= $currentPage === 'historique' ? 'active' : '' ?>">Historique</a>
            <a href="index.php?p=profil" class="<?= in_array($currentPage, ['profil', 'edit'], true) ? 'active' : '' ?>">Profil</a>
        </nav>
    </header>

    <div class="page-content">
        <?= $content ?>
    </div>

    <script src="assets/scripte.js" defer></script>
</body>
</html>
