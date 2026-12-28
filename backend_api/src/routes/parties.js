const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const gameService = require('../services/gameService');

const router = express.Router();

// Toutes les routes de gestion de partie nécessitent un joueur connecté
router.use(requireAuth);

/**
 * GET /api/parties
 * Liste l'historique des parties de l'utilisateur connecté.
 */
router.get('/', async (req, res, next) => {
  try {
    const [[{ total_etapes }]] = await pool.query('SELECT COUNT(*) AS total_etapes FROM etapes');

    const [rows] = await pool.query(
      `SELECT
          p.id,
          p.nom_joueur,
          p.avatar,
          r.code AS role_code,
          r.nom AS role_nom,
          e.ordre AS etape_ordre,
          e.titre AS etape_titre,
          p.score,
          p.pv_actuels,
          p.pv_max,
          p.jokers_restants,
          p.statut,
          p.clavier_dor_obtenu,
          p.started_at,
          p.updated_at,
          p.finished_at
       FROM parties p
       INNER JOIN roles r ON r.id = p.role_id
       INNER JOIN etapes e ON e.id = p.etape_courante_id
       WHERE p.user_id = ?
       ORDER BY (p.statut = 'en_cours') DESC, p.updated_at DESC`,
      [req.user.id]
    );

    const parties = rows.map((row) => ({
      ...row,
      score: Number(row.score),
      etape_ordre: Number(row.etape_ordre),
      total_etapes: Number(total_etapes),
      etape_progression: `${row.etape_ordre}/${total_etapes}`,
      clavier_dor_obtenu: Boolean(row.clavier_dor_obtenu),
    }));

    return res.json({ parties });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/parties
 * Crée et démarre une nouvelle partie.
 */
router.post('/', async (req, res, next) => {
  try {
    const partie = await gameService.demarrerPartie(req.user.id, {
      nom_joueur: req.body.nom_joueur || req.body.player_name || req.user.pseudo,
      avatar: req.body.avatar,
      role_id: req.body.role_id,
      role_code: req.body.role_code || req.body.role,
    });

    return res.status(201).json({ partie });
  } catch (err) {
    return next(err);
  }
});

/**
 * GET /api/parties/:id
 * Charge ou reprend une partie précise (avec sa question courante).
 */
router.get('/:id', async (req, res, next) => {
  try {
    const partieId = Number(req.params.id);
    if (!Number.isInteger(partieId) || partieId <= 0) {
      return res.status(400).json({ error: 'Identifiant de partie invalide.' });
    }

    const partie = await gameService.chargerPartie(partieId, req.user.id);
    return res.json({ partie });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/parties/:id/repondre
 * Valide une réponse sur la question courante.
 */
router.post('/:id/repondre', async (req, res, next) => {
  try {
    const partieId = Number(req.params.id);
    if (!Number.isInteger(partieId) || partieId <= 0) {
      return res.status(400).json({ error: 'Identifiant de partie invalide.' });
    }

    const resultat = await gameService.repondreQuestion(partieId, req.user.id, {
      reponse_id: req.body.reponse_id,
      position: req.body.position ?? req.body.reponse,
    });

    return res.json(resultat);
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/parties/:id/joker
 * Utilise le Joker 50/50 sur la question courante.
 */
router.post('/:id/joker', async (req, res, next) => {
  try {
    const partieId = Number(req.params.id);
    if (!Number.isInteger(partieId) || partieId <= 0) {
      return res.status(400).json({ error: 'Identifiant de partie invalide.' });
    }

    const resultat = await gameService.utiliserJoker(partieId, req.user.id);
    return res.json(resultat);
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/parties/:id/sauvegarder
 * Met à jour l'horodatage de sauvegarde avant de quitter une partie en cours.
 */
router.post('/:id/sauvegarder', async (req, res, next) => {
  try {
    const partieId = Number(req.params.id);
    if (!Number.isInteger(partieId) || partieId <= 0) {
      return res.status(400).json({ error: 'Identifiant de partie invalide.' });
    }

    const [result] = await pool.query(
      `UPDATE parties
       SET updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND user_id = ? AND statut = 'en_cours'`,
      [partieId, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Partie en cours introuvable.' });
    }

    return res.json({
      message: 'Partie enregistrée. Vous pourrez la reprendre depuis votre historique.',
      partie_id: partieId,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
