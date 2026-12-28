const express = require('express');
const pool = require('../config/db');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/scores
 * Retourne le classement général des parties terminées (pour Web, Mobile et Export PDF).
 */
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const limitParam = Number(req.query.limit || 50);
    const limit = Number.isInteger(limitParam) && limitParam > 0 && limitParam <= 200 ? limitParam : 50;

    const [rows] = await pool.query(
      `SELECT
          partie_id,
          user_id,
          user_pseudo,
          nom_joueur,
          role_nom,
          etape_ordre,
          etape_atteinte,
          clavier_dor_obtenu,
          score,
          statut,
          date_score
       FROM v_classement_scores
       LIMIT ?`,
      [limit]
    );

    const scores = rows.map((row, index) => ({
      rang: index + 1,
      partie_id: row.partie_id,
      user_id: row.user_id,
      user_pseudo: row.user_pseudo,
      joueur: row.nom_joueur,
      role: row.role_nom,
      etape_ordre: Number(row.etape_ordre),
      etape: row.etape_atteinte,
      clavier_dor_obtenu: Boolean(row.clavier_dor_obtenu),
      score: Number(row.score),
      statut: row.statut,
      date: row.date_score,
      est_moi: req.user ? Number(req.user.id) === Number(row.user_id) : false,
    }));

    return res.json({ scores });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
