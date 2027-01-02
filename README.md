# 🏆 Clavier d'Or

Application de jeu-quiz de programmation refactorisée en architecture multi-plateformes (**Web MVC**, **API REST** et **Mobile Cross-Platform**).

Ce projet est réalisé dans le cadre du Projet Expérientiel Individuel (Niveau 3) à **CESI Strasbourg**. Il représente la troisième évolution de l'application, pensée pour offrir une expérience sécurisée, fluide et accessible sur ordinateur comme sur smartphone.

---

## 📈 Évolution du projet

| Version | Plateforme | Technologies |
| :--- | :--- | :--- |
| **V1** | Console (Terminal) | Python, SQLite |
| **V2** | Desktop (Windows) | C# (.NET / WPF), SQLite |
| **V3 (Actuelle)** | Web + Mobile + API | Web MVC, API REST, React Native, MariaDB |

---

## 🎯 Objectifs

- Rendre la compétition du **Clavier d'Or** accessible au plus grand nombre via deux interfaces dédiées (Web et Mobile).
- Sécuriser l'accès des joueurs grâce à un système complet d'authentification (inscription et connexion).
- Offrir une expérience utilisateur fluide, intuitive et cohérente sur tous les écrans.
- Centraliser les données dans une base relationnelle **MariaDB** avec un jeu de données cohérent.

---

## 🗂️ Architecture du dépôt

Ce projet est organisé en **monorepo** regroupant les trois briques principales :

```text
clavier_dor_v3/
├── backend_api/         # API REST Node.js + Express (auth JWT, logique métier, scores, parties)
├── web/                 # Site Web PHP 8+ en architecture MVC + export PDF natif
├── mobile_react_native/ # Application Mobile Cross-Platform (React Native / Expo Router)
├── data/                # Schéma MariaDB (schema.sql), jeu de données (seed.sql) et MLD
└── README.md
```

---

## ✨ Fonctionnalités

### 🌐 Site Web (Architecture MVC)
- **Authentification :** Inscription et connexion sécurisées des utilisateurs.
- **Gestion du joueur :** Configuration et demande du nom du joueur.
- **Gestion des parties :** Démarrer une nouvelle partie, reprendre une partie en cours, enregistrer sa progression et consulter l'historique.
- **Système de jeu :**
  - Épreuves sous forme de quiz.
  - Progression par étapes (réussite des niveaux, affrontement des boss, obtention du **Clavier d'Or**).
  - Implémentation des **rôles** (attribution et gestion du **joker**).
- **Scores & Export :** Conservation, affichage des scores et **export PDF** avec une mise en page claire.

### 📱 Application Mobile (React Native)
- **Connexion à l'API :** Communication complète avec le backend dédié (`backend_api/`).
- **Authentification :** Inscription et connexion.
- **Gestion des parties & du joueur :** Création, reprise, sauvegarde, historique et gestion du nom du joueur.
- **Système de jeu complet :** Quiz, progression par étapes jusqu'au Clavier d'Or, affrontement des boss, gestion des rôles et du joker.
- **Scores :** Conservation et consultation des scores.

---

## 🛠️ Stack technique

| Module | Technologies |
| :--- | :--- |
| **API (`backend_api/`)** | Node.js, Express, JWT, bcryptjs, mysql2 |
| **Web (`web/`)** | PHP 8+ (MVC), HTML5/CSS3, Export PDF natif |
| **Mobile (`mobile_react_native/`)** | React Native, Expo Router, TypeScript |
| **Base de données (`data/`)** | MariaDB / MySQL |

---

## 🚀 Installation et lancement en local

### Prérequis
- **Git**
- **MariaDB** (ou XAMPP / Laragon)
- **PHP 8+** (pour le site Web MVC)
- **Node.js** (pour l'API REST et React Native)
- **Expo Go** ou émulateur Android/iOS

### 1. Cloner le dépôt
```bash
git clone https://github.com/alt-abr/clavier-dor.git
cd clavier-dor
```

### 2. Configurer la base de données (MariaDB)
1. Démarrez MariaDB / MySQL (XAMPP, Laragon ou service local).
2. Importez `data/schema.sql` puis `data/seed.sql` (via phpMyAdmin ou CLI).
3. Vérifiez vos identifiants de connexion dans `backend_api/.env` (modèle : `backend_api/.env.example`).

### 3. Lancer l'API
```bash
cd backend_api
npm install
npm run dev
```

### 4. Lancer le site Web
```bash
cd web
php -S 127.0.0.1:8080 -t public
```

### 5. Lancer l'application Mobile (React Native)
```bash
cd mobile_react_native
npm install
npx expo start
```

> 💡 Consultez le `README.md` spécifique présent dans chaque sous-dossier (`backend_api/`, `web/`, `mobile_react_native/`, `data/`) pour les détails de configuration. Compte de démonstration : `cyberdev@clavierdor.fr` / `password`.

---

## 👤 Auteur

**Abderahmane Aliouat**  
Étudiant en 2ᵉ année — Bachelor Développement Informatique, CESI Strasbourg  
[Portfolio](https://alt-abr.github.io/portfolio/) • [GitHub](https://github.com/alt-abr)