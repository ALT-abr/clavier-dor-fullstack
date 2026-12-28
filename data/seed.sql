-- ============================================================================
-- CLAVIER D'OR (V3) - Jeu de données cohérent (Seed MariaDB / MySQL)
-- À exécuter après schema.sql
--
-- Comptes de démonstration (mot de passe commun pour tous : "password") :
--   - cyberdev@clavierdor.fr     (CyberDev)
--   - ada.byte@clavierdor.fr     (Ada_Byte)
--   - nullpointer@clavierdor.fr  (NullPointer)
--   - segfault42@clavierdor.fr   (segfault42)
--   - regexqueen@clavierdor.fr   (RegexQueen)
--   - ctrlaltdel@clavierdor.fr   (ctrl_alt_del)
--   - tabvsspace@clavierdor.fr   (tab_vs_space)
-- ============================================================================

USE `clavier_dor`;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE `partie_reponses`;
TRUNCATE TABLE `parties`;
TRUNCATE TABLE `reponses`;
TRUNCATE TABLE `questions`;
TRUNCATE TABLE `etapes`;
TRUNCATE TABLE `roles`;
TRUNCATE TABLE `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- 1. RÔLES (4 rôles cohérents avec la vue web/src/Views/partie/nouvelle.php)
-- ============================================================================
INSERT INTO `roles`
    (`id`, `code`, `nom`, `sous_titre`, `description`, `icone`, `bonus_categories`, `bonus_points_pct`, `pv_depart`, `jokers_depart`)
VALUES
    (1, 'cyber-architecte', 'Cyber-Architecte', 'POO & MVC',
        'Spécialiste de la structure du code, des modèles objet et de l''architecture. (+25 % sur POO, MVC et SQL)',
        'arch', 'POO,MVC,SQL', 25, 3, 1),
    (2, 'speed-coder', 'Speed-Coder', 'ALGORITHMIQUE',
        'Adepte de la logique rapide et de la résolution efficace des problèmes. (+25 % sur HTML5, CSS3, JavaScript et Algorithmique)',
        'bolt', 'HTML5,CSS3,JavaScript,Algorithmique', 25, 3, 1),
    (3, 'bug-hunter', 'Bug-Hunter', 'DEBUG & SÉCURITÉ',
        'Expert dans la détection d''erreurs, de failles et de pièges de code. (+25 % sur Sécurité & Debug, 4 PV au départ)',
        'shield', 'Sécurité,Debug', 25, 4, 1),
    (4, 'fullstack-master', 'Fullstack Master', 'WEB & MOBILE',
        'Développeur polyvalent à l''aise sur le front, le back et les bases de données. (+10 % de points sur toutes les catégories)',
        'flame', 'ALL', 10, 3, 1);

-- ============================================================================
-- 2. ÉTAPES DU PARCOURS (5 étapes cohérentes avec web/src/Views/accueil.php)
-- ============================================================================
INSERT INTO `etapes`
    (`id`, `ordre`, `tag`, `type`, `icone`, `titre`, `description`, `nb_questions`, `points_par_question`, `boss_nom`, `boss_pv`)
VALUES
    (1, 1, 'ÉTAPE 01', 'standard', 'code',
        'Qualifications Web & Algo',
        'Maîtrise les fondamentaux HTML5, CSS3, JavaScript et algorithmique pour te qualifier.',
        4, 120, NULL, NULL),
    (2, 2, 'ÉTAPE 02', 'standard', 'brain',
        'Défi POO, MVC & Bases de Données',
        'Prouve ta maîtrise de l''architecture MVC, de la POO, du SQL et des API REST.',
        4, 160, NULL, NULL),
    (3, 3, 'BOSS', 'boss', 'boss',
        'Boss : Le Gardien du Legacy',
        'Affronte le premier Boss ! Inflige-lui 3 coups critiques en déjouant les pièges de sécurité et de code.',
        3, 220, 'Le Gardien du Legacy', 3),
    (4, 4, 'ÉTAPE 03', 'standard', 'shield',
        'Architecture, Sécurité & API',
        'Consolide ton avance avec des défis avancés sur les tokens JWT, PDO et le crossplatform.',
        4, 250, NULL, NULL),
    (5, 5, 'FINALE • CLAVIER D''OR', 'finale', 'crown',
        'Boss Final : Quête du Clavier d''Or',
        'L''affrontement ultime ! Inflige 4 coups critiques au Boss Final pour décrocher le trophée légendaire.',
        4, 300, 'L''Architecte Suprême du Clavier d''Or', 4);

-- ============================================================================
-- 3. QUESTIONS (32 questions réparties sur les 5 étapes)
-- ============================================================================

-- ---------------- ÉTAPE 1 : Qualifications Web & Algo (6 questions) ----------------
INSERT INTO `questions` (`id`, `etape_id`, `categorie`, `texte`, `code_snippet`, `explication`, `difficulte`) VALUES
(1, 1, 'CSS3',
 'En CSS Grid, que produit la déclaration ci-dessous ?',
 '.grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n}',
 'repeat(3, 1fr) crée 3 colonnes de fraction égale occupant tout l''espace disponible, séparées par un espacement (gap) de 16px.',
 'facile'),

(2, 1, 'HTML5',
 'Quelle balise HTML5 est sémantiquement la plus adaptée pour encadrer le contenu principal unique d''une page ?',
 NULL,
 'La balise <main> identifie le contenu dominant et unique du <body>, améliorant l''accessibilité et le référencement.',
 'facile'),

(3, 1, 'JavaScript',
 'Que retourne l''expression JavaScript ci-dessous ?',
 'console.log(typeof null);',
 'En JavaScript, typeof null renvoie "object" : c''est un comportement historique conservé pour la rétrocompatibilité.',
 'facile'),

(4, 1, 'Algorithmique',
 'Quelle est la complexité temporelle moyenne d''une recherche dichotomique dans un tableau trié de taille n ?',
 NULL,
 'À chaque itération, l''espace de recherche est divisé par 2, ce qui donne une complexité logarithmique O(log n).',
 'facile'),

(5, 1, 'JavaScript',
 'Quelle méthode de tableau JavaScript retourne un nouveau tableau contenant uniquement les éléments qui valident une condition ?',
 'const pairs = [1, 2, 3, 4, 5, 6].???(n => n % 2 === 0);',
 'Array.prototype.filter() renvoie un nouveau tableau ne conservant que les éléments pour lesquels le callback retourne true.',
 'facile'),

(6, 1, 'Algorithmique',
 'Dans une structure de données de type Pile (Stack), quel principe régit l''ajout et le retrait des éléments ?',
 NULL,
 'Une pile suit le principe LIFO (Last In, First Out) : le dernier élément empilé est le premier retiré.',
 'facile');

-- ---------------- ÉTAPE 2 : Défi POO, MVC & Bases de Données (6 questions) ----------------
INSERT INTO `questions` (`id`, `etape_id`, `categorie`, `texte`, `code_snippet`, `explication`, `difficulte`) VALUES
(7, 2, 'MVC',
 'Dans une architecture MVC, quel est le rôle principal du Contrôleur (Controller) ?',
 NULL,
 'Le Contrôleur reçoit la requête utilisateur, sollicite le Modèle pour les données/règles métier, puis choisit la Vue à renvoyer.',
 'moyen'),

(8, 2, 'POO',
 'En programmation orientée objet, quel modificateur de visibilité autorise l''accès à une propriété uniquement dans la classe et ses sous-classes ?',
 NULL,
 'Le modificateur protected rend la propriété accessible depuis la classe déclarante et les classes qui en héritent, mais pas depuis l''extérieur.',
 'moyen'),

(9, 2, 'SQL',
 'Quelle clause SQL permet de filtrer des groupes obtenus après un GROUP BY ?',
 'SELECT role_id, COUNT(*) AS nb\nFROM parties\nGROUP BY role_id\n??? COUNT(*) >= 3;',
 'WHERE filtre les lignes avant le regroupement, tandis que HAVING filtre les groupes après l''agrégation GROUP BY.',
 'moyen'),

(10, 2, 'SQL',
 'Quel type de jointure SQL conserve toutes les lignes de la table de gauche même sans correspondance dans la table de droite ?',
 NULL,
 'LEFT JOIN (ou LEFT OUTER JOIN) retourne toutes les lignes de la table de gauche, avec NULL pour les colonnes sans correspondance à droite.',
 'moyen'),

(11, 2, 'API REST',
 'Selon les conventions REST, quelle méthode HTTP utilise-t-on pour créer une nouvelle ressource ?',
 NULL,
 'POST est utilisé pour créer une ressource (ex : POST /api/games pour démarrer une nouvelle partie), retournant généralement un code 201 Created.',
 'moyen'),

(12, 2, 'POO',
 'Quelle affirmation décrit correctement une classe abstraite (abstract class) en POO ?',
 NULL,
 'Une classe abstraite ne peut pas être instanciée directement ; elle sert de modèle parent pouvant contenir à la fois des méthodes abstraites et concrètes.',
 'moyen');

-- ---------------- ÉTAPE 3 : Boss 1 - Le Gardien du Legacy (6 questions) ----------------
INSERT INTO `questions` (`id`, `etape_id`, `categorie`, `texte`, `code_snippet`, `explication`, `difficulte`) VALUES
(13, 3, 'Sécurité',
 'Quelle vulnérabilité critique contient le code PHP legacy ci-dessous ?',
 '$sql = "SELECT * FROM users WHERE email = ''" . $_POST["email"] . "''";\n$pdo->query($sql);',
 'La concaténation directe d''une entrée utilisateur dans une requête SQL expose l''application à une injection SQL.',
 'boss'),

(14, 3, 'Sécurité',
 'Comment sécuriser correctement l''affichage d''un pseudo saisi par un utilisateur dans une page HTML en PHP ?',
 NULL,
 'htmlspecialchars($val, ENT_QUOTES, ''UTF-8'') encode les caractères spéciaux HTML (<, >, ", '') et bloque les attaques XSS.',
 'boss'),

(15, 3, 'Debug',
 'Que se passe-t-il en PHP ou JavaScript si l''on oublie l''instruction break à la fin d''un case dans un switch ?',
 'switch ($role) {\n    case "admin":\n        $droit = "total";\n    case "joueur":\n        $droit = "limite";\n        break;\n}',
 'Sans break, le switch poursuit l''exécution dans le case suivant (fall-through) : ici $droit finit à "limite" même pour "admin".',
 'boss'),

(16, 3, 'Sécurité',
 'Quelle méthode est recommandée en PHP pour hacher un mot de passe avant de le stocker en base de données ?',
 NULL,
 'password_hash($pwd, PASSWORD_DEFAULT) utilise un algorithme robuste (bcrypt/argon2) avec un sel aléatoire unique, vérifiable via password_verify().',
 'boss'),

(17, 3, 'Debug',
 'Avec declare(strict_types=1); actif en PHP, que produit l''appel ci-dessous ?',
 'declare(strict_types=1);\nfunction ajouterPoints(int $pts): int {\n    return $pts + 100;\n}\najouterPoints("120");',
 'En mode strict, PHP refuse la conversion implicite de string vers int et lève immédiatement une exception TypeError.',
 'boss'),

(18, 3, 'POO',
 'Quel principe SOLID stipule qu''une classe ne doit avoir qu''une seule responsabilité et une seule raison de changer ?',
 NULL,
 'Le SRP (Single Responsibility Principle) encourage le découpage en classes focalisées, plus faciles à tester et à maintenir.',
 'boss');

-- ---------------- ÉTAPE 4 : Architecture, Sécurité & API (6 questions) ----------------
INSERT INTO `questions` (`id`, `etape_id`, `categorie`, `texte`, `code_snippet`, `explication`, `difficulte`) VALUES
(19, 4, 'API REST',
 'Quel code HTTP une API doit-elle renvoyer lorsqu''un utilisateur tente d''accéder à une route protégée sans token valide ?',
 NULL,
 'Le code 401 Unauthorized indique une authentification manquante ou invalide (à ne pas confondre avec 403 Forbidden pour droits insuffisants).',
 'difficile'),

(20, 4, 'Sécurité',
 'De quelles trois parties séparées par des points un JSON Web Token (JWT) est-il composé ?',
 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
 'Un JWT comporte toujours un Header (algorithme/type), un Payload (données/claims) et une Signature vérifiant l''intégrité.',
 'difficile'),

(21, 4, 'SQL',
 'Quel est l''avantage principal des requêtes préparées PDO (prepare + execute) ?',
 '$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");\n$stmt->execute(["email" => $email]);',
 'Le SGBD compile le plan SQL séparément des paramètres, rendant impossible l''interprétation des données comme du code SQL.',
 'difficile'),

(22, 4, 'Crossplatform',
 'En React Native, quel composant faut-il utiliser pour afficher une longue liste (ex : classement des scores) de manière performante ?',
 NULL,
 'FlatList virtualise le rendu en ne montant en mémoire que les éléments visibles à l''écran, contrairement à ScrollView.',
 'difficile'),

(23, 4, 'Sécurité',
 'À quoi sert l''option HttpOnly lors de la configuration d''un cookie de session ?',
 'session_set_cookie_params([\n    "httponly" => true,\n    "samesite" => "Lax"\n]);',
 'HttpOnly empêche les scripts JavaScript (document.cookie) de lire le cookie, réduisant l''impact d''une faille XSS.',
 'difficile'),

(24, 4, 'API REST',
 'Dans quel en-tête HTTP transmet-on standardement un JWT pour authentifier une requête API ?',
 NULL,
 'La convention standard utilise l''en-tête Authorization avec le schéma Bearer : Authorization: Bearer <token>.',
 'difficile');

-- ---------------- ÉTAPE 5 : Boss Final - Quête du Clavier d'Or (8 questions) ----------------
INSERT INTO `questions` (`id`, `etape_id`, `categorie`, `texte`, `code_snippet`, `explication`, `difficulte`) VALUES
(25, 5, 'Sécurité',
 'Pourquoi ne faut-il jamais placer de secret (mot de passe, clé privée) dans le Payload d''un JWT classique (JWS) ?',
 NULL,
 'Le Payload d''un JWT standard est simplement encodé en Base64URL (et non chiffré) : toute personne possédant le token peut le décoder.',
 'boss'),

(26, 5, 'SQL',
 'Dans le modèle ACID d''une base relationnelle, quelle propriété garantit qu''une transaction s''applique en totalité ou pas du tout ?',
 'START TRANSACTION;\nUPDATE parties SET score = score + 300 WHERE id = 1;\nINSERT INTO partie_reponses (...) VALUES (...);\nCOMMIT;',
 'L''Atomicité garantit le tout-ou-rien : en cas d''erreur en cours de route, un ROLLBACK annule toutes les opérations de la transaction.',
 'boss'),

(27, 5, 'API REST',
 'Quel mécanisme de sécurité du navigateur bloque un appel fetch() d''une origine vers une API d''une autre origine si le serveur ne l''autorise pas ?',
 NULL,
 'CORS (Cross-Origin Resource Sharing) vérifie les en-têtes Access-Control-Allow-Origin renvoyés par le serveur API.',
 'boss'),

(28, 5, 'Crossplatform',
 'Dans une application Expo / React Native, pourquoi privilégier expo-secure-store à AsyncStorage pour conserver un JWT ?',
 NULL,
 'AsyncStorage stocke en clair non chiffré, alors qu''expo-secure-store chiffre la valeur via le Keychain (iOS) ou le Keystore (Android).',
 'boss'),

(29, 5, 'API REST',
 'Parmi ces méthodes HTTP, laquelle est à la fois sûre (ne modifie pas l''état serveur) et idempotente ?',
 NULL,
 'GET est conçue pour la lecture seule : l''appeler une ou dix fois ne modifie pas la ressource et renvoie le même état.',
 'boss'),

(30, 5, 'POO',
 'Quel patron de conception (Design Pattern) assure qu''une classe de connexion à la base de données n''ait qu''une seule instance partagée ?',
 NULL,
 'Le pattern Singleton centralise l''instanciation avec un constructeur privé et une méthode statique retournant toujours la même instance.',
 'boss'),

(31, 5, 'SQL',
 'Quel est l''effet de la contrainte ON DELETE CASCADE sur une clé étrangère MariaDB ?',
 'CONSTRAINT fk_reponses_question\n    FOREIGN KEY (question_id) REFERENCES questions(id)\n    ON DELETE CASCADE',
 'Lorsqu''une ligne parente (ex : une question) est supprimée, toutes les lignes enfants liées (ses réponses) sont supprimées automatiquement.',
 'boss'),

(32, 5, 'Debug',
 'En JavaScript, que se passe-t-il si une fonction async lève une exception (throw) qui n''est pas capturée à l''intérieur ?',
 'async function chargerScores() {\n    throw new Error("API indisponible");\n}',
 'Une fonction async retourne toujours une Promise ; une exception non capturée rejette cette Promise avec l''erreur levée.',
 'boss');

-- ============================================================================
-- 4. RÉPONSES (4 choix par question = 128 réponses)
-- ============================================================================
INSERT INTO `reponses` (`question_id`, `position`, `texte`, `est_correcte`) VALUES
-- Q1 (CSS3)
(1, 1, '3 lignes fixes de 1px espacées de 16px', 0),
(1, 2, '3 colonnes de largeur égale occupant l''espace disponible avec un écart de 16px', 1),
(1, 3, 'Un défilement horizontal de 3 cartes de 16px', 0),
(1, 4, 'Une seule colonne répétée 3 fois en vertical', 0),

-- Q2 (HTML5)
(2, 1, '<main>', 1),
(2, 2, '<div>', 0),
(2, 3, '<aside>', 0),
(2, 4, '<span>', 0),

-- Q3 (JavaScript)
(3, 1, '"null"', 0),
(3, 2, '"undefined"', 0),
(3, 3, '"object"', 1),
(3, 4, '"boolean"', 0),

-- Q4 (Algorithmique)
(4, 1, 'O(1)', 0),
(4, 2, 'O(log n)', 1),
(4, 3, 'O(n²)', 0),
(4, 4, 'O(n!)', 0),

-- Q5 (JavaScript)
(5, 1, 'forEach()', 0),
(5, 2, 'push()', 0),
(5, 3, 'join()', 0),
(5, 4, 'filter()', 1),

-- Q6 (Algorithmique)
(6, 1, 'LIFO (Last In, First Out)', 1),
(6, 2, 'FIFO (First In, First Out)', 0),
(6, 3, 'Tri alphabétique automatique', 0),
(6, 4, 'Accès uniquement par clé de hachage', 0),

-- Q7 (MVC)
(7, 1, 'Stocker les fichiers CSS et les images statiques', 0),
(7, 2, 'Recevoir la requête, orchestrer les modèles et sélectionner la vue à afficher', 1),
(7, 3, 'Exécuter directement les sauvegardes physiques du serveur SQL', 0),
(7, 4, 'Remplacer le navigateur pour compiler le HTML en binaire', 0),

-- Q8 (POO)
(8, 1, 'public', 0),
(8, 2, 'private', 0),
(8, 3, 'protected', 1),
(8, 4, 'final', 0),

-- Q9 (SQL)
(9, 1, 'HAVING', 1),
(9, 2, 'WHERE', 0),
(9, 3, 'ORDER BY', 0),
(9, 4, 'LIMIT', 0),

-- Q10 (SQL)
(10, 1, 'INNER JOIN', 0),
(10, 2, 'CROSS JOIN', 0),
(10, 3, 'RIGHT JOIN', 0),
(10, 4, 'LEFT JOIN', 1),

-- Q11 (API REST)
(11, 1, 'GET', 0),
(11, 2, 'POST', 1),
(11, 3, 'HEAD', 0),
(11, 4, 'OPTIONS', 0),

-- Q12 (POO)
(12, 1, 'Elle peut être instanciée avec new même sans constructeur', 0),
(12, 2, 'Elle ne peut contenir que des constantes et aucune méthode', 0),
(12, 3, 'Elle ne peut pas être instanciée directement et sert de base aux sous-classes', 1),
(12, 4, 'Elle interdit tout héritage dans le projet', 0),

-- Q13 (Boss 1 - Sécurité)
(13, 1, 'Une injection SQL permettant de détourner la requête', 1),
(13, 2, 'Un dépassement de mémoire tampon (Buffer Overflow) CSS', 0),
(13, 3, 'Une boucle infinie dans le routeur PHP', 0),
(13, 4, 'Une erreur de syntaxe JSON', 0),

-- Q14 (Boss 1 - Sécurité)
(14, 1, 'Afficher directement $_POST["pseudo"] avec echo', 0),
(14, 2, 'Encoder le pseudo en Base64 avant l''affichage', 0),
(14, 3, 'Échapper avec htmlspecialchars($pseudo, ENT_QUOTES, ''UTF-8'')', 1),
(14, 4, 'Utiliser trim() sur la variable', 0),

-- Q15 (Boss 1 - Debug)
(15, 1, 'PHP lève une erreur fatale dès la compilation', 0),
(15, 2, 'L''exécution continue dans le case suivant (effet fall-through)', 1),
(15, 3, 'Le switch s''arrête automatiquement après une seule instruction', 0),
(15, 4, 'La variable $role est remise à null', 0),

-- Q16 (Boss 1 - Sécurité)
(16, 1, 'md5($password)', 0),
(16, 2, 'sha1($password)', 0),
(16, 3, 'base64_encode($password)', 0),
(16, 4, 'password_hash($password, PASSWORD_DEFAULT)', 1),

-- Q17 (Boss 1 - Debug)
(17, 1, 'Une erreur TypeError est levée car "120" est une chaîne', 1),
(17, 2, 'La fonction retourne 220 sans avertissement', 0),
(17, 3, 'La fonction retourne la chaîne "120100"', 0),
(17, 4, 'La fonction retourne null', 0),

-- Q18 (Boss 1 - POO)
(18, 1, 'Liskov Substitution Principle (LSP)', 0),
(18, 2, 'Single Responsibility Principle (SRP)', 1),
(18, 3, 'Dependency Inversion Principle (DIP)', 0),
(18, 4, 'Interface Segregation Principle (ISP)', 0),

-- Q19 (Étape 3 - API REST)
(19, 1, '401 Unauthorized', 1),
(19, 2, '204 No Content', 0),
(19, 3, '301 Moved Permanently', 0),
(19, 4, '502 Bad Gateway', 0),

-- Q20 (Étape 3 - Sécurité)
(20, 1, 'User, Password et Salt', 0),
(20, 2, 'Route, Method et Status', 0),
(20, 3, 'Header, Payload et Signature', 1),
(20, 4, 'Cookie, Session et Token', 0),

-- Q21 (Étape 3 - SQL)
(21, 1, 'Supprimer le besoin d''avoir des clés primaires en base', 0),
(21, 2, 'Séparer la structure SQL des paramètres pour empêcher les injections SQL', 1),
(21, 3, 'Compresser automatiquement les images stockées en base', 0),
(21, 4, 'Remplacer les jointures par du JavaScript côté client', 0),

-- Q22 (Étape 3 - Crossplatform)
(22, 1, 'TextInput', 0),
(22, 2, 'Modal', 0),
(22, 3, 'ActivityIndicator', 0),
(22, 4, 'FlatList', 1),

-- Q23 (Étape 3 - Sécurité)
(23, 1, 'Empêcher JavaScript côté client de lire le cookie via document.cookie', 1),
(23, 2, 'Interdire l''utilisation du protocole HTTPS', 0),
(23, 3, 'Rendre le cookie permanent à vie sans expiration', 0),
(23, 4, 'Partager automatiquement le cookie entre tous les sites web', 0),

-- Q24 (Étape 3 - API REST)
(24, 1, 'Content-Type: jwt/token', 0),
(24, 2, 'Authorization: Bearer <token>', 1),
(24, 3, 'Accept-Language: Bearer <token>', 0),
(24, 4, 'User-Agent: JWT', 0),

-- Q25 (Boss Final - Sécurité)
(25, 1, 'Parce que le Payload est limité à 8 caractères maximum', 0),
(25, 2, 'Parce que le Payload est simplement encodé en Base64URL et lisible par tous', 1),
(25, 3, 'Parce que le serveur supprime le Payload avant de répondre', 0),
(25, 4, 'Parce que JSON ne supporte pas les chaînes de caractères', 0),

-- Q26 (Boss Final - SQL)
(26, 1, 'Atomicité', 1),
(26, 2, 'Indexation', 0),
(26, 3, 'Normalisation', 0),
(26, 4, 'Réplication', 0),

-- Q27 (Boss Final - API REST)
(27, 1, 'DNS', 0),
(27, 2, 'SMTP', 0),
(27, 3, 'CORS (Cross-Origin Resource Sharing)', 1),
(27, 4, 'DHCP', 0),

-- Q28 (Boss Final - Crossplatform)
(28, 1, 'Parce qu''AsyncStorage ne fonctionne que sur iOS', 0),
(28, 2, 'Parce qu''expo-secure-store génère automatiquement des PDF', 0),
(28, 3, 'Parce qu''AsyncStorage ne supporte pas les chaînes de texte', 0),
(28, 4, 'Parce qu''expo-secure-store chiffre le token via le Keychain (iOS) ou le Keystore (Android)', 1),

-- Q29 (Boss Final - API REST)
(29, 1, 'GET', 1),
(29, 2, 'POST', 0),
(29, 3, 'PATCH', 0),
(29, 4, 'DELETE', 0),

-- Q30 (Boss Final - POO)
(30, 1, 'Observer', 0),
(30, 2, 'Decorator', 0),
(30, 3, 'Singleton', 1),
(30, 4, 'Iterator', 0),

-- Q31 (Boss Final - SQL)
(31, 1, 'Il bloque toute suppression dans la table parente', 0),
(31, 2, 'Il supprime automatiquement les lignes enfants associées lors de la suppression du parent', 1),
(31, 3, 'Il duplique les lignes supprimées dans une table d''archive', 0),
(31, 4, 'Il remet l''auto-incrément à zéro', 0),

-- Q32 (Boss Final - Debug)
(32, 1, 'La fonction retourne undefined sans erreur', 0),
(32, 2, 'La fonction est relancée automatiquement 3 fois', 0),
(32, 3, 'L''erreur est ignorée silencieusement par le moteur JS', 0),
(32, 4, 'La Promise retournée passe à l''état rejected avec cette erreur', 1);

-- ============================================================================
-- 5. UTILISATEURS DE DÉMONSTRATION
--    Mot de passe en clair pour tous : "password"
--    Hash bcrypt (cost 10) compatible PHP password_verify() & Node bcryptjs
-- ============================================================================
INSERT INTO `users` (`id`, `pseudo`, `email`, `password_hash`, `avatar`, `created_at`) VALUES
(1, 'CyberDev',     'cyberdev@clavierdor.fr',    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'bolt',   '2026-11-15 10:00:00'),
(2, 'Ada_Byte',     'ada.byte@clavierdor.fr',    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'cpu',    '2026-11-16 14:20:00'),
(3, 'NullPointer',  'nullpointer@clavierdor.fr', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'code',   '2026-11-17 09:45:00'),
(4, 'segfault42',   'segfault42@clavierdor.fr',  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'shield', '2026-11-18 16:10:00'),
(5, 'RegexQueen',   'regexqueen@clavierdor.fr',  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'rocket', '2026-11-19 11:30:00'),
(6, 'ctrl_alt_del', 'ctrlaltdel@clavierdor.fr',  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'bot',    '2026-11-20 18:05:00'),
(7, 'tab_vs_space', 'tabvsspace@clavierdor.fr',  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'code',   '2026-11-21 15:40:00');

-- ============================================================================
-- 6. PARTIES (Historique varié : en cours, victoires Clavier d'Or, défaites)
-- ============================================================================
INSERT INTO `parties`
    (`id`, `user_id`, `role_id`, `etape_courante_id`, `question_courante_id`, `nom_joueur`, `avatar`,
     `score`, `pv_actuels`, `pv_max`, `boss_pv_actuels`, `jokers_restants`,
     `statut`, `clavier_dor_obtenu`, `started_at`, `updated_at`, `finished_at`)
VALUES
-- Partie 1 : CyberDev — EN COURS (Étape 1, 2 bonnes réponses données, prêt à répondre à Q1 CSS3)
(1, 1, 4, 1, 1, 'CyberDev', 'bolt',
 264, 3, 3, NULL, 1,
 'en_cours', 0, '2026-12-05 14:10:00', '2026-12-05 14:14:00', NULL),

-- Partie 2 : CyberDev — VICTOIRE (Clavier d'Or obtenu avec Cyber-Architecte)
(2, 1, 1, 5, NULL, 'CyberDev', 'bolt',
 3760, 2, 3, 0, 0,
 'victoire', 1, '2026-12-04 17:00:00', '2026-12-04 17:18:00', '2026-12-04 17:18:00'),

-- Partie 3 : CyberDev — DÉFAITE face au Boss 1 (Le Gardien du Legacy)
(3, 1, 3, 3, NULL, 'CyberDev', 'shield',
 1560, 0, 4, 1, 0,
 'defaite', 0, '2026-12-03 19:20:00', '2026-12-03 19:32:00', '2026-12-03 19:32:00'),

-- Partie 4 : Ada_Byte — VICTOIRE (#1 du classement)
(4, 2, 1, 5, NULL, 'Ada_Byte', 'cpu',
 4240, 3, 3, 0, 1,
 'victoire', 1, '2026-11-28 10:15:00', '2026-11-28 10:30:00', '2026-11-28 10:30:00'),

-- Partie 5 : NullPointer — VICTOIRE (#2 du classement)
(5, 3, 2, 5, NULL, 'NullPointer', 'code',
 3920, 2, 3, 0, 0,
 'victoire', 1, '2026-11-28 15:40:00', '2026-11-28 15:58:00', '2026-11-28 15:58:00'),

-- Partie 6 : segfault42 — DÉFAITE au Boss Final (à 1 PV du Clavier d'Or)
(6, 4, 3, 5, NULL, 'segfault42', 'shield',
 3450, 0, 4, 1, 0,
 'defaite', 0, '2026-11-27 20:00:00', '2026-11-27 20:19:00', '2026-11-27 20:19:00'),

-- Partie 7 : RegexQueen — DÉFAITE à l'Étape 3 (Architecture, Sécurité & API)
(7, 5, 2, 4, NULL, 'RegexQueen', 'rocket',
 2280, 0, 3, NULL, 0,
 'defaite', 0, '2026-11-25 13:10:00', '2026-11-25 13:24:00', '2026-11-25 13:24:00'),

-- Partie 8 : ctrl_alt_del — DÉFAITE face au Boss 1
(8, 6, 4, 3, NULL, 'ctrl_alt_del', 'bot',
 1240, 0, 3, 2, 0,
 'defaite', 0, '2026-11-21 16:00:00', '2026-11-21 16:11:00', '2026-11-21 16:11:00'),

-- Partie 9 : tab_vs_space — DÉFAITE à l'Étape 2
(9, 7, 1, 2, NULL, 'tab_vs_space', 'code',
 800, 0, 3, NULL, 1,
 'defaite', 0, '2026-11-19 11:05:00', '2026-11-19 11:13:00', '2026-11-19 11:13:00');

-- ============================================================================
-- 7. RÉPONSES DÉJÀ ENREGISTRÉES POUR LA PARTIE EN COURS (Partie #1 de CyberDev)
--    Fullstack Master (+10% sur 120 pts = 132 pts par bonne réponse) -> 264 pts
-- ============================================================================
INSERT INTO `partie_reponses`
    (`partie_id`, `etape_id`, `question_id`, `reponse_id`, `est_correcte`, `points_gagnes`, `joker_utilise`, `answered_at`)
VALUES
(1, 1, 2, (SELECT id FROM `reponses` WHERE question_id = 2 AND est_correcte = 1 LIMIT 1), 1, 132, 0, '2026-12-05 14:11:30'),
(1, 1, 4, (SELECT id FROM `reponses` WHERE question_id = 4 AND est_correcte = 1 LIMIT 1), 1, 132, 0, '2026-12-05 14:13:15');
