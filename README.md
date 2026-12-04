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
clavier-dor/
├── api/            # API REST (authentification, logique métier, scores, parties)
├── web/            # Site Web en architecture MVC
├── mobile/         # Application Mobile Cross-Platform (React Native)
├── docs/           # Maquettes, MCD/MLD et scripts SQL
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
- **Connexion à l'API :** Communication complète avec le backend dédié (`api/`).
- **Authentification :** Inscription et connexion.
- **Gestion des parties & du joueur :** Création, reprise, sauvegarde, historique et gestion du nom du joueur.
- **Système de jeu complet :** Quiz, progression par étapes jusqu'au Clavier d'Or, affrontement des boss, gestion des rôles et du joker.
- **Scores :** Conservation et consultation des scores.

---

## 🛠️ Stack technique

| Module | Technologies |
| :--- | :--- |
| **Mobile (`mobile/`)** | React Native |
| **Base de données** | MariaDB |
| **API (`api/`)** | *(À compléter : ex. Node.js / Express ou PHP)* |
| **Web (`web/`)** | *(À compléter : ex. PHP MVC, HTML5/CSS3, JS)* |

---

## 🚀 Installation et lancement en local

### Prérequis
- **Git**
- **MariaDB** (ou XAMPP)
- **Node.js** (pour React Native)
- **Expo Go** ou émulateur Android/iOS

### 1. Cloner le dépôt
```bash
git clone https://github.com/alt-abr/clavier-dor.git
cd clavier-dor
```

### 2. Configurer la base de données (MariaDB)
1. Créez une base de données `clavier_dor` dans MariaDB.
2. Importez le schéma et le jeu de données situés dans `docs/` (ou `api/`).
3. Configurez vos identifiants de connexion dans le fichier `.env`.

### 3. Lancer l'API
```bash
cd api
# Commandes d'installation et de démarrage
```

### 4. Lancer le site Web
```bash
cd web
# Commandes ou instructions de lancement
```

### 5. Lancer l'application Mobile (React Native)
```bash
cd mobile
npm install
npx expo start
```

> 💡 Consultez le `README.md` spécifique présent dans chaque sous-dossier (`api/`, `web/`, `mobile/`) pour les détails de configuration.

---

## 👤 Auteur

**Abderahmane Aliouat**  
Étudiant en 2ᵉ année — Bachelor Développement Informatique, CESI Strasbourg  
[Portfolio](https://alt-abr.github.io/portfolio/) • [GitHub](https://github.com/alt-abr)