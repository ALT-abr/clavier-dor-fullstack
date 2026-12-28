# Base de données — Clavier d'Or (V3)

Ce dossier contient le schéma relationnel MariaDB/MySQL et le jeu de données cohérent partagé par l'**API REST**, le **Site Web MVC** et l'**Application Mobile React Native**.

## Fichiers

- `schema.sql` : Création de la base `clavier_dor`, des 7 tables normalisées (InnoDB, `utf8mb4`), des contraintes de clés étrangères et des 2 vues SQL (`v_classement_scores`, `v_stats_utilisateurs`).
- `seed.sql` : Jeu de données cohérent (4 rôles, 5 étapes dont 2 Boss, 32 questions avec 128 réponses, 7 utilisateurs de démonstration et 9 parties dont 1 en cours prête à être reprise).

## Modèle Relationnel (MLD)

```mermaid
erDiagram
    users ||--o{ parties : "joue"
    roles ||--o{ parties : "attribue"
    etapes ||--o{ questions : "contient"
    etapes ||--o{ parties : "etape_courante"
    questions ||--|{ reponses : "propose"
    parties ||--o{ partie_reponses : "enregistre"
    questions ||--o{ partie_reponses : "est_repondue"
    reponses ||--o{ partie_reponses : "est_choisie"

    users {
        int id PK
        string pseudo UK
        string email UK
        string password_hash
        string avatar
        datetime created_at
    }
    roles {
        int id PK
        string code UK
        string nom
        string bonus_categories
        tinyint bonus_points_pct
        tinyint pv_depart
        tinyint jokers_depart
    }
    etapes {
        int id PK
        tinyint ordre UK
        enum type
        string titre
        tinyint nb_questions
        smallint points_par_question
        string boss_nom
        tinyint boss_pv
    }
    questions {
        int id PK
        int etape_id FK
        string categorie
        text texte
        text code_snippet
        text explication
        enum difficulte
    }
    reponses {
        int id PK
        int question_id FK
        tinyint position
        string texte
        boolean est_correcte
    }
    parties {
        int id PK
        int user_id FK
        int role_id FK
        int etape_courante_id FK
        int question_courante_id FK
        string nom_joueur
        int score
        tinyint pv_actuels
        tinyint boss_pv_actuels
        tinyint jokers_restants
        enum statut
        boolean clavier_dor_obtenu
    }
    partie_reponses {
        int id PK
        int partie_id FK
        int etape_id FK
        int question_id FK
        int reponse_id FK
        boolean est_correcte
        smallint points_gagnes
        boolean joker_utilise
    }
```

## Règles métier modélisées

1. **Rôles & Joker 50/50** : Chaque rôle démarre avec 1 Joker 50/50 (`jokers_depart = 1`) et un avantage propre :
   - **Cyber-Architecte** : +25 % de points sur `POO`, `MVC`, `SQL` (3 PV).
   - **Speed-Coder** : +25 % de points sur `HTML5`, `CSS3`, `JavaScript`, `Algorithmique` (3 PV).
   - **Bug-Hunter** : +25 % de points sur `Sécurité`, `Debug` + **4 PV au départ**.
   - **Fullstack Master** : +10 % de points sur **toutes les catégories** (3 PV).
2. **Progression en 5 étapes** :
   - Étape 1 (4 questions, 120 pts/Q) -> Étape 2 (4 questions, 160 pts/Q) -> **Boss 1 : Le Gardien du Legacy** (3 PV, 220 pts/Q) -> Étape 3 (4 questions, 250 pts/Q) -> **Boss Final : Quête du Clavier d'Or** (4 PV, 300 pts/Q).
3. **Sauvegarde & reprise de partie** : `parties` conserve l'étape courante, la question courante, les PV joueur/Boss, les jokers restants et les réponses déjà éliminées par un 50/50 ; `partie_reponses` garantit qu'une question déjà répondue ne soit jamais reposée.
4. **Scores & Statistiques** : Les vues `v_classement_scores` et `v_stats_utilisateurs` fournissent directement les données du podium, de l'export PDF et du tableau de bord d'accueil.

## Importation dans MariaDB (XAMPP / CLI)

### Via ligne de commande
```bash
mysql -u root -p < data/schema.sql
mysql -u root -p < data/seed.sql
```

### Via phpMyAdmin
1. Ouvrir **Importer** -> sélectionner `data/schema.sql` -> Exécuter.
2. Sélectionner la base `clavier_dor` -> **Importer** -> sélectionner `data/seed.sql` -> Exécuter.

## Comptes de démonstration

Tous les comptes du jeu de données partagent le mot de passe : **`password`**

| Pseudo | E-mail | Rôle notable / Statut |
| :--- | :--- | :--- |
| `CyberDev` | `cyberdev@clavierdor.fr` | 1 partie **en cours** (reprise prête), 1 victoire Clavier d'Or, 1 défaite Boss 1 |
| `Ada_Byte` | `ada.byte@clavierdor.fr` | #1 du classement (4 240 pts, Clavier d'Or) |
| `NullPointer` | `nullpointer@clavierdor.fr` | #2 du classement (3 920 pts, Clavier d'Or) |
| `segfault42` | `segfault42@clavierdor.fr` | Défaite au Boss Final (3 450 pts) |
| `RegexQueen` | `regexqueen@clavierdor.fr` | Défaite à l'Étape 3 (2 280 pts) |
| `ctrl_alt_del` | `ctrlaltdel@clavierdor.fr` | Défaite au Boss 1 (1 240 pts) |
| `tab_vs_space` | `tabvsspace@clavierdor.fr` | Défaite à l'Étape 2 (800 pts) |
