# Backend API — Clavier d'Or (Node.js + Express)

API REST centrale connectant la base MariaDB `clavier_dor` au **Site Web PHP MVC** (`web/`) et à l'**Application Mobile React Native** (`mobile_react_native/`).

## Installation et lancement

1. Importer la base de données dans MariaDB :
   - `data/01_schema.sql`
   - `data/02_seed.sql`
2. Vérifier la configuration dans `backend_api/.env` (copié depuis `.env.example`).
3. Installer les dépendances et démarrer le serveur :

```bash
cd backend_api
npm install
npm run dev
```

L'API écoute par défaut sur **`http://127.0.0.1:8000/api`** (et sur votre IP locale pour Expo Go sur téléphone).

## Endpoints disponibles

| Méthode | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/health` | Non | Vérifie l'état de l'API et de la connexion MariaDB |
| `POST` | `/api/auth/register` | Non | Inscription (`pseudo`, `email`, `password`) -> `{ token, user }` |
| `POST` | `/api/auth/login` | Non | Connexion (`email`, `password`) -> `{ token, user }` |
| `GET` | `/api/me` | JWT | Profil connecté + statistiques (`parties_jouees`, `claviers_dor`, `meilleur_score`) |
| `PUT` | `/api/me` | JWT | Modification du profil et/ou du mot de passe |
| `GET` | `/api/etapes` | Non | Liste des 5 étapes du parcours |
| `GET` | `/api/roles` | Non | Liste des 4 rôles (bonus, PV départ, joker) |
| `GET` | `/api/parties` | JWT | Historique des parties de l'utilisateur |
| `POST` | `/api/parties` | JWT | Démarrer une nouvelle partie (`nom_joueur`, `avatar`, `role_id` ou `role_code`) |
| `GET` | `/api/parties/:id` | JWT | Charger / reprendre une partie avec sa question courante |
| `POST` | `/api/parties/:id/repondre` | JWT | Répondre (`reponse_id` ou `position` 1..4) -> feedback, points, Boss, étape suivante |
| `POST` | `/api/parties/:id/joker` | JWT | Activer le Joker 50/50 (élimine 2 mauvaises réponses) |
| `POST` | `/api/parties/:id/sauvegarder` | JWT | Enregistrer la partie en cours avant de quitter |
| `GET` | `/api/scores` | Optionnel | Classement général des scores (Web, Mobile, Export PDF) |
