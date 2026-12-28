const express = require('express');
const pool = require('../config/db');

const router = express.Router();

/**
 * GET /api/etapes
 * Retourne les 5 étapes du parcours de compétition.
 */
router.get('/etapes', async (req, res, next) => {
  try {
    const [etapes] = await pool.query(
      `SELECT id, ordre, tag, type, icone, titre, description, nb_questions, points_par_question, boss_nom, boss_pv
       FROM etapes
       ORDER BY ordre ASC`
    );
    return res.json({ etapes });
  } catch (err) {
    return next(err);
  }
});

/**
 * GET /api/roles
 * Retourne les 4 rôles jouables avec leurs bonus et caractéristiques.
 */
router.get('/roles', async (req, res, next) => {
  try {
    const [roles] = await pool.query(
      `SELECT id, code, nom, sous_titre, description, icone, bonus_categories, bonus_points_pct, pv_depart, jokers_depart
       FROM roles
       ORDER BY id ASC`
    );
    return res.json({ roles });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
