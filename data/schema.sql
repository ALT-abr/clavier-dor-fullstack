-- ============================================================================
-- CLAVIER D'OR (V3) - Schéma de base de données MariaDB / MySQL
-- Projet Expérientiel Individuel INFETPP7 (Web MVC + API REST + Mobile)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `clavier_dor`
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE `clavier_dor`;

SET FOREIGN_KEY_CHECKS = 0;

DROP VIEW IF EXISTS `v_classement_scores`;
DROP VIEW IF EXISTS `v_stats_utilisateurs`;

DROP TABLE IF EXISTS `partie_reponses`;
DROP TABLE IF EXISTS `parties`;
DROP TABLE IF EXISTS `reponses`;
DROP TABLE IF EXISTS `questions`;
DROP TABLE IF EXISTS `etapes`;
DROP TABLE IF EXISTS `roles`;
DROP TABLE IF EXISTS `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- 1. UTILISATEURS (Inscription / Connexion / Profil)
-- ============================================================================
CREATE TABLE `users` (
    `id`            INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `pseudo`        VARCHAR(50)  NOT NULL,
    `email`         VARCHAR(150) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `avatar`        VARCHAR(30)  NOT NULL DEFAULT 'bolt',
    `created_at`    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_users_pseudo` (`pseudo`),
    UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 2. RÔLES DE JEU (Attribution des rôles, bonus de points, PV et Joker)
-- ============================================================================
CREATE TABLE `roles` (
    `id`               INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `code`             VARCHAR(40)  NOT NULL,
    `nom`              VARCHAR(80)  NOT NULL,
    `sous_titre`       VARCHAR(80)  NOT NULL,
    `description`      TEXT         NOT NULL,
    `icone`            VARCHAR(30)  NOT NULL,
    `bonus_categories` VARCHAR(150) NOT NULL COMMENT 'Catégories CSV donnant le bonus, ou ALL pour toutes',
    `bonus_points_pct` TINYINT UNSIGNED NOT NULL DEFAULT 0 COMMENT 'Pourcentage de bonus de points (ex: 25 = +25%)',
    `pv_depart`        TINYINT UNSIGNED NOT NULL DEFAULT 3,
    `jokers_depart`    TINYINT UNSIGNED NOT NULL DEFAULT 1,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_roles_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 3. ÉTAPES DU PARCOURS (5 étapes : standard, boss intermédiaire, boss final)
-- ============================================================================
CREATE TABLE `etapes` (
    `id`                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `ordre`               TINYINT UNSIGNED NOT NULL,
    `tag`                 VARCHAR(50)  NOT NULL,
    `type`                ENUM('standard', 'boss', 'finale') NOT NULL DEFAULT 'standard',
    `icone`               VARCHAR(30)  NOT NULL,
    `titre`               VARCHAR(120) NOT NULL,
    `description`         TEXT         NOT NULL,
    `nb_questions`        TINYINT UNSIGNED NOT NULL COMMENT 'Nombre de questions à valider (ou PV du boss)',
    `points_par_question` SMALLINT UNSIGNED NOT NULL,
    `boss_nom`            VARCHAR(100) NULL DEFAULT NULL,
    `boss_pv`             TINYINT UNSIGNED NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_etapes_ordre` (`ordre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 4. QUESTIONS DU QUIZZ
-- ============================================================================
CREATE TABLE `questions` (
    `id`           INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `etape_id`     INT UNSIGNED NOT NULL,
    `categorie`    VARCHAR(40)  NOT NULL,
    `texte`        TEXT         NOT NULL,
    `code_snippet` TEXT         NULL DEFAULT NULL,
    `explication`  TEXT         NOT NULL,
    `difficulte`   ENUM('facile', 'moyen', 'difficile', 'boss') NOT NULL DEFAULT 'facile',
    PRIMARY KEY (`id`),
    KEY `idx_questions_etape` (`etape_id`),
    KEY `idx_questions_categorie` (`categorie`),
    CONSTRAINT `fk_questions_etape`
        FOREIGN KEY (`etape_id`) REFERENCES `etapes` (`id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 5. RÉPONSES AUX QUESTIONS (4 choix par question, 1 seule bonne réponse)
-- ============================================================================
CREATE TABLE `reponses` (
    `id`           INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `question_id`  INT UNSIGNED NOT NULL,
    `position`     TINYINT UNSIGNED NOT NULL COMMENT 'Position affichée : 1 à 4',
    `texte`        VARCHAR(255) NOT NULL,
    `est_correcte` TINYINT(1)   NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_reponses_question_pos` (`question_id`, `position`),
    CONSTRAINT `fk_reponses_question`
        FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 6. PARTIES (Nouvelle partie, reprise, enregistrement, historique, scores)
-- ============================================================================
CREATE TABLE `parties` (
    `id`                        INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `user_id`                   INT UNSIGNED NOT NULL,
    `role_id`                   INT UNSIGNED NOT NULL,
    `etape_courante_id`         INT UNSIGNED NOT NULL,
    `question_courante_id`      INT UNSIGNED NULL DEFAULT NULL,
    `nom_joueur`                VARCHAR(60)  NOT NULL,
    `avatar`                    VARCHAR(30)  NOT NULL DEFAULT 'bolt',
    `score`                     INT UNSIGNED NOT NULL DEFAULT 0,
    `pv_actuels`                TINYINT UNSIGNED NOT NULL DEFAULT 3,
    `pv_max`                    TINYINT UNSIGNED NOT NULL DEFAULT 3,
    `boss_pv_actuels`           TINYINT UNSIGNED NULL DEFAULT NULL,
    `jokers_restants`           TINYINT UNSIGNED NOT NULL DEFAULT 1,
    `joker_utilise_question_id` INT UNSIGNED NULL DEFAULT NULL,
    `reponses_eliminees`        TEXT         NULL DEFAULT NULL COMMENT 'JSON des IDs de réponses éliminées par le 50/50 sur la question en cours',
    `statut`                    ENUM('en_cours', 'victoire', 'defaite', 'abandonnee') NOT NULL DEFAULT 'en_cours',
    `clavier_dor_obtenu`        TINYINT(1)   NOT NULL DEFAULT 0,
    `started_at`                DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`                DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `finished_at`               DATETIME     NULL DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `idx_parties_user_statut` (`user_id`, `statut`),
    KEY `idx_parties_score` (`statut`, `score` DESC),
    CONSTRAINT `fk_parties_user`
        FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT `fk_parties_role`
        FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT `fk_parties_etape`
        FOREIGN KEY (`etape_courante_id`) REFERENCES `etapes` (`id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT `fk_parties_question_courante`
        FOREIGN KEY (`question_courante_id`) REFERENCES `questions` (`id`)
        ON UPDATE CASCADE
        ON DELETE SET NULL,
    CONSTRAINT `fk_parties_joker_question`
        FOREIGN KEY (`joker_utilise_question_id`) REFERENCES `questions` (`id`)
        ON UPDATE CASCADE
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 7. RÉPONSES DONNÉES DANS UNE PARTIE (Historique & anti-doublon à la reprise)
-- ============================================================================
CREATE TABLE `partie_reponses` (
    `id`            INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `partie_id`     INT UNSIGNED NOT NULL,
    `etape_id`      INT UNSIGNED NOT NULL,
    `question_id`   INT UNSIGNED NOT NULL,
    `reponse_id`    INT UNSIGNED NOT NULL,
    `est_correcte`  TINYINT(1)   NOT NULL DEFAULT 0,
    `points_gagnes` SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    `joker_utilise` TINYINT(1)   NOT NULL DEFAULT 0,
    `answered_at`   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_partie_question` (`partie_id`, `question_id`),
    KEY `idx_pr_partie_etape` (`partie_id`, `etape_id`),
    CONSTRAINT `fk_pr_partie`
        FOREIGN KEY (`partie_id`) REFERENCES `parties` (`id`)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT `fk_pr_etape`
        FOREIGN KEY (`etape_id`) REFERENCES `etapes` (`id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT `fk_pr_question`
        FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT `fk_pr_reponse`
        FOREIGN KEY (`reponse_id`) REFERENCES `reponses` (`id`)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- VUES SQL UTILITAIRES (Scores globaux, Export PDF & Statistiques Accueil)
-- ============================================================================

-- Classement général des parties terminées (trié par meilleur score)
CREATE VIEW `v_classement_scores` AS
SELECT
    p.id AS partie_id,
    p.user_id,
    u.pseudo AS user_pseudo,
    p.nom_joueur,
    r.nom AS role_nom,
    e.ordre AS etape_ordre,
    CASE
        WHEN p.clavier_dor_obtenu = 1 THEN 'Clavier d''Or'
        ELSE e.titre
    END AS etape_atteinte,
    p.clavier_dor_obtenu,
    p.score,
    p.statut,
    COALESCE(p.finished_at, p.updated_at) AS date_score
FROM `parties` p
INNER JOIN `users`  u ON u.id = p.user_id
INNER JOIN `roles`  r ON r.id = p.role_id
INNER JOIN `etapes` e ON e.id = p.etape_courante_id
WHERE p.statut IN ('victoire', 'defaite')
ORDER BY p.score DESC, p.clavier_dor_obtenu DESC, date_score ASC;

-- Statistiques agrégées par utilisateur (pour la page d'accueil / profil)
CREATE VIEW `v_stats_utilisateurs` AS
SELECT
    u.id AS user_id,
    u.pseudo,
    COUNT(p.id) AS parties_jouees,
    COALESCE(SUM(CASE WHEN p.statut = 'en_cours' THEN 1 ELSE 0 END), 0) AS parties_en_cours,
    COALESCE(SUM(p.clavier_dor_obtenu), 0) AS claviers_dor,
    COALESCE(MAX(p.score), 0) AS meilleur_score
FROM `users` u
LEFT JOIN `parties` p ON p.user_id = u.id
GROUP BY u.id, u.pseudo;
