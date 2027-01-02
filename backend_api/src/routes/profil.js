const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/me
 * Retourne le profil de l'utilisateur connecté et ses statistiques d'accueil.
 */
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const [users] = await pool.query(
      'SELECT id, pseudo, email, avatar, created_at FROM users WHERE id = ? LIMIT 1',
      [req.user.id]
    );
    if (users.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable.' });
    }

    const [statsRows] = await pool.query(
      'SELECT parties_jouees, parties_en_cours, claviers_dor, meilleur_score FROM v_stats_utilisateurs WHERE user_id = ?',
      [req.user.id]
    );

    const stats = statsRows[0] || {
      parties_jouees: 0,
      parties_en_cours: 0,
      claviers_dor: 0,
      meilleur_score: 0,
    };

    return res.json({
      user: users[0],
      stats: {
        parties_jouees: Number(stats.parties_jouees),
        parties_en_cours: Number(stats.parties_en_cours),
        claviers_dor: Number(stats.claviers_dor),
        meilleur_score: Number(stats.meilleur_score),
      },
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
