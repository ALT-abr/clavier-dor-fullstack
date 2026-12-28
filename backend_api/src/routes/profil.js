const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { requireAuth, signToken } = require('../middleware/auth');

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

/**
 * PUT /api/me
 * Met à jour le pseudo, l'e-mail, l'avatar et/ou le mot de passe du joueur connecté.
 */
router.put('/', requireAuth, async (req, res, next) => {
  try {
    const pseudo = String(req.body.pseudo || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const currentPassword = String(req.body.current_password || '');
    const newPassword = String(req.body.new_password || '');

    if (!pseudo || pseudo.length < 2 || pseudo.length > 50) {
      return res.status(400).json({ error: 'Le pseudo doit contenir entre 2 et 50 caractères.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Adresse e-mail invalide.' });
    }

    const [currentRows] = await pool.query(
      'SELECT id, pseudo, email, password_hash, avatar FROM users WHERE id = ? LIMIT 1',
      [req.user.id]
    );
    if (currentRows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable.' });
    }
    const currentUser = currentRows[0];

    const [conflicts] = await pool.query(
      'SELECT id, pseudo, email FROM users WHERE (email = ? OR pseudo = ?) AND id <> ? LIMIT 1',
      [email, pseudo, req.user.id]
    );
    if (conflicts.length > 0) {
      const champ = conflicts[0].email === email ? 'Cette adresse e-mail' : 'Ce nom de joueur';
      return res.status(409).json({ error: `${champ} est déjà utilisé.` });
    }

    let passwordHash = currentUser.password_hash;
    if (newPassword) {
      if (newPassword.length < 6) {
        return res.status(400).json({ error: 'Le nouveau mot de passe doit contenir au moins 6 caractères.' });
      }
      const ok = await bcrypt.compare(currentPassword, currentUser.password_hash);
      if (!ok) {
        return res.status(400).json({ error: 'Le mot de passe actuel est incorrect.' });
      }
      passwordHash = await bcrypt.hash(newPassword, 10);
    }

    const avatarsValides = ['bolt', 'bot', 'code', 'shield', 'cpu', 'rocket'];
    const avatar = avatarsValides.includes(req.body.avatar) ? req.body.avatar : currentUser.avatar;

    await pool.query(
      'UPDATE users SET pseudo = ?, email = ?, avatar = ?, password_hash = ? WHERE id = ?',
      [pseudo, email, avatar, passwordHash, req.user.id]
    );

    const updatedUser = { id: req.user.id, pseudo, email, avatar };
    const token = signToken(updatedUser);

    return res.json({
      message: 'Profil mis à jour avec succès.',
      token,
      user: updatedUser,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
