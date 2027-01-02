# Application Mobile — Clavier d'Or (V3)

Application mobile cross-platform développée avec **React Native / Expo Router (TypeScript)** et connectée à l'API REST Node.js (`backend_api/`).

## Architecture

```text
mobile_react_native/
└── src/
    ├── app/
    │   ├── _layout.tsx             # Navigation racine (Stack)
    │   ├── index.tsx               # Écran de connexion
    │   ├── inscription.tsx         # Écran d'inscription
    │   ├── nouvelle-partie.tsx     # Choix du nom du joueur et du rôle
    │   ├── jouer.tsx               # Épreuve quiz, combat de Boss, Joker 50/50 et sauvegarde
    │   └── (tabs)/
    │       ├── _layout.tsx         # Barre d'onglets (Accueil, Scores, Historique, Profil)
    │       ├── accueil.tsx         # Tableau de bord, stats et parcours en 5 étapes
    │       ├── scores.tsx          # Podium Top 3 et classement général
    │       ├── historique.tsx      # Historique et reprise des parties en cours
    │       └── profil.tsx          # Informations du joueur et déconnexion
    ├── components/                 # BossBar, EtapeCard, PartieCard, ReponseCard, ResultatPartie, RoleCard
    ├── services/
    │   └── api.ts                  # Client HTTP vers l'API REST (détection auto de l'IP Expo)
    ├── theme.ts                    # Palette de couleurs et styles partagés
    └── types.ts                    # Types TypeScript (User, Partie, Etape, Role, Score, Feedback)
```

## Lancement en local

1. Assurez-vous que **MariaDB** et **`backend_api`** tournent sur le port `8000` (`http://127.0.0.1:8000/api/health`).
2. Installez les dépendances puis démarrez Expo depuis `mobile_react_native/` :

```powershell
cd mobile_react_native
npm install
npx expo start
```

3. Choisissez votre cible :
   - **Téléphone physique (Expo Go)** : connectez le téléphone au **même Wi-Fi** que votre PC et scannez le QR code *(autorisez le port `8000` dans le pare-feu Windows si besoin)*.
   - **Navigateur Web** : appuyez sur `w` (ou `npx expo start --web`).
   - **Émulateur Android** : appuyez sur `a` (ou `npx expo start --android`).

> Compte de démonstration : `cyberdev@clavierdor.fr` / `password`
