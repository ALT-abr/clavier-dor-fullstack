# Site Web MVC — Clavier d'Or (V3)

Application Web en **PHP 8+ (architecture MVC)** connectée à l'API REST Node.js (`backend_api/`) avec **export PDF natif** des scores.

## Architecture MVC

```text
web/
├── public/
│   ├── index.php               # Routeur / Front Controller
│   └── assets/                 # CSS et images
└── src/
    ├── bootstrap.php           # Session sécurisée, constantes et autoloader PSR-4 simple
    ├── helpers.php             # Helpers XSS e(), requireLogin(), flash, formatDateFr(), render()
    ├── Models/                 # Couche Modèle (ApiClient, ApiException, AuthModel, PartieModel, ScoreModel)
    ├── Controllers/            # Couche Contrôleur (Auth, Home, Partie, Score, Profil)
    ├── Services/               # PdfScoreGenerator.php (Export PDF A4 natif sans dépendance externe)
    └── Views/                  # Couche Vue (layout, auth, accueil, partie, historique, scores, profil)
```

## Lancement en local

1. Assurez-vous que **MariaDB** et **`backend_api`** tournent (`http://127.0.0.1:8000/api`).
2. Lancez le serveur PHP depuis le dossier `web/` :

```powershell
cd web
php -S 127.0.0.1:8080 -t public
```

3. Ouvrez `http://127.0.0.1:8080` dans votre navigateur.
   - Compte de test : `cyberdev@clavierdor.fr` / `password`
