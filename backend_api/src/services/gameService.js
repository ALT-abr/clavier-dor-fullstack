const pool = require('../config/db');

class GameError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

/**
 * Calcule les points gagnés sur une bonne réponse en appliquant le bonus du rôle.
 */
function calculerPointsAvecBonus(basePoints, role, categorieQuestion) {
  const pct = Number(role.bonus_points_pct || 0);
  const categories = String(role.bonus_categories || '')
    .split(',')
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);

  const bonusApplique =
    pct > 0 &&
    (categories.includes('all') ||
      categories.includes(String(categorieQuestion || '').trim().toLowerCase()));

  const points = bonusApplique
    ? Math.round(basePoints * (1 + pct / 100))
    : basePoints;

  return {
    points,
    bonusApplique,
    bonusPct: bonusApplique ? pct : 0,
  };
}

/**
 * Pioche une question non encore posée pour cette partie et cette étape.
 */
async function piocherQuestionSuivante(conn, partieId, etapeId, exclureQuestionId = null) {
  const [candidates] = await conn.query(
    `SELECT q.id
     FROM questions q
     WHERE q.etape_id = ?
       AND q.id NOT IN (
         SELECT pr.question_id FROM partie_reponses pr WHERE pr.partie_id = ?
       )
     ORDER BY RAND()
     LIMIT 1`,
    [etapeId, partieId]
  );

  if (candidates.length > 0) {
    return candidates[0].id;
  }

  // Sécurité : si toutes les questions de l'étape ont été vues (ex : boss long), en reprendre une autre
  const [fallback] = await conn.query(
    `SELECT q.id
     FROM questions q
     WHERE q.etape_id = ? AND (? IS NULL OR q.id <> ?)
     ORDER BY RAND()
     LIMIT 1`,
    [etapeId, exclureQuestionId, exclureQuestionId]
  );

  return fallback.length > 0 ? fallback[0].id : null;
}

/**
 * Retourne l'état complet d'une partie (prêt à afficher sur Web et Mobile).
 */
async function formaterEtatPartie(conn, partieId) {
  const [rows] = await conn.query(
    `SELECT
        p.*,
        r.code AS role_code,
        r.nom AS role_nom,
        r.sous_titre AS role_sous_titre,
        r.icone AS role_icone,
        r.bonus_categories AS role_bonus_categories,
        r.bonus_points_pct AS role_bonus_points_pct,
        e.ordre AS etape_ordre,
        e.tag AS etape_tag,
        e.type AS etape_type,
        e.titre AS etape_titre,
        e.description AS etape_description,
        e.nb_questions AS etape_nb_questions,
        e.points_par_question AS etape_points_par_question,
        e.boss_nom AS etape_boss_nom,
        e.boss_pv AS etape_boss_pv
     FROM parties p
     INNER JOIN roles r ON r.id = p.role_id
     INNER JOIN etapes e ON e.id = p.etape_courante_id
     WHERE p.id = ?`,
    [partieId]
  );

  if (rows.length === 0) {
    return null;
  }

  const p = rows[0];

  const [[{ total_etapes }]] = await conn.query('SELECT COUNT(*) AS total_etapes FROM etapes');

  const [[statsEtape]] = await conn.query(
    `SELECT
        COUNT(*) AS repondues,
        COALESCE(SUM(est_correcte), 0) AS bonnes
     FROM partie_reponses
     WHERE partie_id = ? AND etape_id = ?`,
    [p.id, p.etape_courante_id]
  );

  const reponduesEtape = Number(statsEtape.repondues || 0);
  const bonnesEtape = Number(statsEtape.bonnes || 0);

  let questionCourante = null;
  let eliminees = [];
  if (p.reponses_eliminees) {
    try {
      const parsed = JSON.parse(p.reponses_eliminees);
      if (Array.isArray(parsed)) {
        eliminees = parsed.map(Number);
      }
    } catch (_) {
      eliminees = [];
    }
  }

  if (p.statut === 'en_cours' && p.question_courante_id) {
    const [qRows] = await conn.query(
      'SELECT id, etape_id, categorie, texte, code_snippet, difficulte FROM questions WHERE id = ?',
      [p.question_courante_id]
    );

    if (qRows.length > 0) {
      const q = qRows[0];
      const [repRows] = await conn.query(
        'SELECT id, position, texte FROM reponses WHERE question_id = ? ORDER BY position ASC',
        [q.id]
      );

      questionCourante = {
        id: q.id,
        categorie: q.categorie,
        texte: q.texte,
        code_snippet: q.code_snippet,
        difficulte: q.difficulte,
        numero: p.etape_type === 'standard' ? reponduesEtape + 1 : reponduesEtape + 1,
        total_etape: p.etape_nb_questions,
        joker_deja_utilise: Number(p.joker_utilise_question_id) === Number(q.id),
        reponses: repRows.map((rep) => ({
          id: rep.id,
          position: rep.position,
          texte: rep.texte,
          eliminee: eliminees.includes(Number(rep.id)),
        })),
      };
    }
  }

  return {
    id: p.id,
    user_id: p.user_id,
    nom_joueur: p.nom_joueur,
    avatar: p.avatar,
    score: Number(p.score),
    pv_actuels: Number(p.pv_actuels),
    pv_max: Number(p.pv_max),
    jokers_restants: Number(p.jokers_restants),
    statut: p.statut,
    clavier_dor_obtenu: Boolean(p.clavier_dor_obtenu),
    started_at: p.started_at,
    updated_at: p.updated_at,
    finished_at: p.finished_at,
    role: {
      id: p.role_id,
      code: p.role_code,
      nom: p.role_nom,
      sous_titre: p.role_sous_titre,
      icone: p.role_icone,
      bonus_categories: p.role_bonus_categories,
      bonus_points_pct: Number(p.role_bonus_points_pct),
    },
    etape: {
      id: p.etape_courante_id,
      ordre: Number(p.etape_ordre),
      total_etapes: Number(total_etapes),
      tag: p.etape_tag,
      type: p.etape_type,
      titre: p.etape_titre,
      description: p.etape_description,
      nb_questions: Number(p.etape_nb_questions),
      points_par_question: Number(p.etape_points_par_question),
      repondues: reponduesEtape,
      bonnes_reponses: bonnesEtape,
      boss_nom: p.etape_boss_nom,
      boss_pv_max: p.etape_boss_pv !== null ? Number(p.etape_boss_pv) : null,
      boss_pv_actuels: p.boss_pv_actuels !== null ? Number(p.boss_pv_actuels) : null,
    },
    question_courante: questionCourante,
  };
}

/**
 * Démarre une nouvelle partie pour un utilisateur.
 */
async function demarrerPartie(userId, { nom_joueur, avatar, role_id, role_code }) {
  const nomNettoye = String(nom_joueur || '').trim();
  if (!nomNettoye || nomNettoye.length > 60) {
    throw new GameError('Le nom du joueur est obligatoire (60 caractères max).', 400);
  }

  const avatarsValides = ['bolt', 'bot', 'code', 'shield', 'cpu', 'rocket'];
  const avatarChoisi = avatarsValides.includes(avatar) ? avatar : 'bolt';

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Recherche du rôle par ID ou par code (slug)
    let roleRows;
    if (role_id) {
      [roleRows] = await conn.query('SELECT * FROM roles WHERE id = ?', [Number(role_id)]);
    } else if (role_code) {
      [roleRows] = await conn.query('SELECT * FROM roles WHERE code = ?', [String(role_code)]);
    } else {
      throw new GameError('Veuillez choisir un rôle (role_id ou role_code).', 400);
    }

    if (roleRows.length === 0) {
      throw new GameError('Rôle introuvable.', 404);
    }
    const role = roleRows[0];

    // Première étape du parcours
    const [etapeRows] = await conn.query('SELECT * FROM etapes ORDER BY ordre ASC LIMIT 1');
    if (etapeRows.length === 0) {
      throw new GameError('Aucune étape configurée en base de données.', 500);
    }
    const premiereEtape = etapeRows[0];

    const [insertResult] = await conn.query(
      `INSERT INTO parties
         (user_id, role_id, etape_courante_id, nom_joueur, avatar, score, pv_actuels, pv_max, boss_pv_actuels, jokers_restants, statut, clavier_dor_obtenu)
       VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?, ?, 'en_cours', 0)`,
      [
        userId,
        role.id,
        premiereEtape.id,
        nomNettoye,
        avatarChoisi,
        role.pv_depart,
        role.pv_depart,
        premiereEtape.boss_pv,
        role.jokers_depart,
      ]
    );

    const partieId = insertResult.insertId;
    const firstQuestionId = await piocherQuestionSuivante(conn, partieId, premiereEtape.id);

    await conn.query(
      'UPDATE parties SET question_courante_id = ? WHERE id = ?',
      [firstQuestionId, partieId]
    );

    await conn.commit();
    return await formaterEtatPartie(conn, partieId);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

/**
 * Charge une partie existante en vérifiant qu'elle appartient à l'utilisateur.
 */
async function chargerPartie(partieId, userId) {
  const conn = await pool.getConnection();
  try {
    const etat = await formaterEtatPartie(conn, partieId);
    if (!etat) {
      throw new GameError('Partie introuvable.', 404);
    }
    if (Number(etat.user_id) !== Number(userId)) {
      throw new GameError('Accès interdit à cette partie.', 403);
    }
    return etat;
  } finally {
    conn.release();
  }
}

/**
 * Active le Joker 50/50 sur la question en cours (élimine 2 mauvaises réponses).
 */
async function utiliserJoker(partieId, userId) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [rows] = await conn.query('SELECT * FROM parties WHERE id = ? FOR UPDATE', [partieId]);
    if (rows.length === 0) {
      throw new GameError('Partie introuvable.', 404);
    }

    const partie = rows[0];
    if (Number(partie.user_id) !== Number(userId)) {
      throw new GameError('Accès interdit à cette partie.', 403);
    }
    if (partie.statut !== 'en_cours' || !partie.question_courante_id) {
      throw new GameError('Cette partie est déjà terminée.', 400);
    }
    if (Number(partie.jokers_restants) <= 0) {
      throw new GameError('Plus aucun Joker 50/50 disponible pour cette partie.', 400);
    }
    if (Number(partie.joker_utilise_question_id) === Number(partie.question_courante_id)) {
      throw new GameError('Le Joker 50/50 a déjà été utilisé sur cette question.', 400);
    }

    const [mauvaises] = await conn.query(
      'SELECT id FROM reponses WHERE question_id = ? AND est_correcte = 0 ORDER BY RAND() LIMIT 2',
      [partie.question_courante_id]
    );

    const elimineesIds = mauvaises.map((r) => Number(r.id));

    await conn.query(
      `UPDATE parties
       SET jokers_restants = jokers_restants - 1,
           joker_utilise_question_id = ?,
           reponses_eliminees = ?
       WHERE id = ?`,
      [partie.question_courante_id, JSON.stringify(elimineesIds), partie.id]
    );

    await conn.commit();
    const etat = await formaterEtatPartie(conn, partie.id);
    return {
      message: 'Joker 50/50 activé : 2 mauvaises réponses ont été éliminées.',
      reponses_eliminees: elimineesIds,
      partie: etat,
    };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

/**
 * Soumet une réponse à la question courante (par reponse_id ou position 1..4).
 */
async function repondreQuestion(partieId, userId, { reponse_id, position }) {
  if (!reponse_id && !position) {
    throw new GameError('Veuillez fournir reponse_id ou position (1 à 4).', 400);
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [pRows] = await conn.query('SELECT * FROM parties WHERE id = ? FOR UPDATE', [partieId]);
    if (pRows.length === 0) {
      throw new GameError('Partie introuvable.', 404);
    }
    const partie = pRows[0];

    if (Number(partie.user_id) !== Number(userId)) {
      throw new GameError('Accès interdit à cette partie.', 403);
    }
    if (partie.statut !== 'en_cours' || !partie.question_courante_id) {
      throw new GameError('Cette partie est déjà terminée.', 400);
    }

    const [[role]] = await conn.query('SELECT * FROM roles WHERE id = ?', [partie.role_id]);
    const [[etape]] = await conn.query('SELECT * FROM etapes WHERE id = ?', [partie.etape_courante_id]);
    const [[question]] = await conn.query('SELECT * FROM questions WHERE id = ?', [partie.question_courante_id]);

    const [reponsesQuestion] = await conn.query(
      'SELECT id, position, texte, est_correcte FROM reponses WHERE question_id = ?',
      [question.id]
    );

    const reponseChoisie = reponsesQuestion.find((r) =>
      reponse_id ? Number(r.id) === Number(reponse_id) : Number(r.position) === Number(position)
    );

    if (!reponseChoisie) {
      throw new GameError('Réponse invalide pour cette question.', 400);
    }

    // Empêche de cliquer une réponse éliminée par le 50/50
    let eliminees = [];
    if (partie.reponses_eliminees) {
      try {
        eliminees = JSON.parse(partie.reponses_eliminees).map(Number);
      } catch (_) {
        eliminees = [];
      }
    }
    if (eliminees.includes(Number(reponseChoisie.id))) {
      throw new GameError('Cette réponse a été éliminée par le Joker 50/50.', 400);
    }

    const bonneReponse = reponsesQuestion.find((r) => Number(r.est_correcte) === 1);
    const estCorrecte = Number(reponseChoisie.est_correcte) === 1;
    const jokerUtilise = Number(partie.joker_utilise_question_id) === Number(question.id) ? 1 : 0;

    let pointsGagnes = 0;
    let bonusRoleApplique = false;
    let bonusPct = 0;

    let nouveauScore = Number(partie.score);
    let nouveauxPv = Number(partie.pv_actuels);
    let nouveauxBossPv = partie.boss_pv_actuels !== null ? Number(partie.boss_pv_actuels) : null;

    if (estCorrecte) {
      const calc = calculerPointsAvecBonus(
        Number(etape.points_par_question),
        role,
        question.categorie
      );
      pointsGagnes = calc.points;
      bonusRoleApplique = calc.bonusApplique;
      bonusPct = calc.bonusPct;
      nouveauScore += pointsGagnes;

      if (etape.type !== 'standard' && nouveauxBossPv !== null) {
        nouveauxBossPv = Math.max(0, nouveauxBossPv - 1);
      }
    } else {
      nouveauxPv = Math.max(0, nouveauxPv - 1);
    }

    // Enregistrement de la réponse (ignore en cas de question recyclée en fallback boss)
    await conn.query(
      `INSERT INTO partie_reponses
         (partie_id, etape_id, question_id, reponse_id, est_correcte, points_gagnes, joker_utilise)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         reponse_id = VALUES(reponse_id),
         est_correcte = VALUES(est_correcte),
         points_gagnes = VALUES(points_gagnes),
         joker_utilise = VALUES(joker_utilise),
         answered_at = CURRENT_TIMESTAMP`,
      [partie.id, etape.id, question.id, reponseChoisie.id, estCorrecte ? 1 : 0, pointsGagnes, jokerUtilise]
    );

    const [[{ repondues_etape }]] = await conn.query(
      'SELECT COUNT(*) AS repondues_etape FROM partie_reponses WHERE partie_id = ? AND etape_id = ?',
      [partie.id, etape.id]
    );

    let nouveauStatut = 'en_cours';
    let clavierDorObtenu = Number(partie.clavier_dor_obtenu);
    let nouvelleEtapeId = etape.id;
    let nouvelleQuestionId = null;
    let finishedAt = null;
    let etapeTerminee = false;
    let bossVaincu = false;
    let prochaineEtapeInfo = null;

    if (nouveauxPv <= 0) {
      // Défaite : plus de points de vie
      nouveauStatut = 'defaite';
      finishedAt = new Date();
    } else {
      const conditionFinEtape =
        etape.type === 'standard'
          ? Number(repondues_etape) >= Number(etape.nb_questions)
          : nouveauxBossPv !== null && nouveauxBossPv <= 0;

      if (conditionFinEtape) {
        etapeTerminee = true;
        bossVaincu = etape.type !== 'standard';

        const [nextEtapes] = await conn.query(
          'SELECT * FROM etapes WHERE ordre > ? ORDER BY ordre ASC LIMIT 1',
          [etape.ordre]
        );

        if (nextEtapes.length === 0) {
          // Victoire finale : le joueur décroche le Clavier d'Or !
          nouveauStatut = 'victoire';
          clavierDorObtenu = 1;
          finishedAt = new Date();
        } else {
          const nextEtape = nextEtapes[0];
          nouvelleEtapeId = nextEtape.id;
          nouveauxBossPv = nextEtape.boss_pv;
          nouvelleQuestionId = await piocherQuestionSuivante(conn, partie.id, nextEtape.id);
          prochaineEtapeInfo = {
            id: nextEtape.id,
            ordre: nextEtape.ordre,
            tag: nextEtape.tag,
            type: nextEtape.type,
            titre: nextEtape.titre,
            boss_nom: nextEtape.boss_nom,
            boss_pv: nextEtape.boss_pv,
          };
        }
      } else {
        // Poursuite de l'étape courante
        nouvelleQuestionId = await piocherQuestionSuivante(conn, partie.id, etape.id, question.id);
      }
    }

    await conn.query(
      `UPDATE parties
       SET etape_courante_id = ?,
           question_courante_id = ?,
           score = ?,
           pv_actuels = ?,
           boss_pv_actuels = ?,
           joker_utilise_question_id = NULL,
           reponses_eliminees = NULL,
           statut = ?,
           clavier_dor_obtenu = ?,
           finished_at = ?
       WHERE id = ?`,
      [
        nouvelleEtapeId,
        nouvelleQuestionId,
        nouveauScore,
        nouveauxPv,
        nouveauxBossPv,
        nouveauStatut,
        clavierDorObtenu,
        finishedAt,
        partie.id,
      ]
    );

    await conn.commit();
    const etatMisAJour = await formaterEtatPartie(conn, partie.id);

    return {
      feedback: {
        est_correcte: estCorrecte,
        reponse_choisie_id: reponseChoisie.id,
        bonne_reponse_id: bonneReponse ? bonneReponse.id : null,
        bonne_reponse_position: bonneReponse ? bonneReponse.position : null,
        bonne_reponse_texte: bonneReponse ? bonneReponse.texte : null,
        explication: question.explication,
        points_gagnes: pointsGagnes,
        bonus_role_applique: bonusRoleApplique,
        bonus_pct: bonusPct,
        etape_terminee: etapeTerminee,
        boss_vaincu: bossVaincu,
        prochaine_etape: prochaineEtapeInfo,
        partie_terminee: nouveauStatut !== 'en_cours',
        statut: nouveauStatut,
        clavier_dor_obtenu: Boolean(clavierDorObtenu),
      },
      partie: etatMisAJour,
    };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = {
  GameError,
  calculerPointsAvecBonus,
  demarrerPartie,
  chargerPartie,
  utiliserJoker,
  repondreQuestion,
};
