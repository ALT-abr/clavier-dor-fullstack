const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { signToken } = require('../middleware/auth');

const router = express.Router();

/**
 * POST /api/auth/register
 * Inscription d'un nouveau joueur.
 */
router.post('/register', async (req, res, next) => {
  try {
    const pseudo = String(req.body.pseudo || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!pseudo || pseudo.length < 2 || pseudo.length > 50) {
      return res.status(400).json({ error: 'Le pseudo doit contenir entre 2 et 50 caractères.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Adresse e-mail invalide.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères.' });
    }

    const [existing] = await pool.query(
      'SELECT id, pseudo, email FROM users WHERE email = ? OR pseudo = ? LIMIT 1',
      [email, pseudo]
    );
    if (existing.length > 0) {
      const champ = existing[0].email === email ? 'Cette adresse e-mail' : 'Ce nom de joueur';
      return res.status(409).json({ error: `${champ} est déjà utilisé.` });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (pseudo, email, password_hash) VALUES (?, ?, ?)',
      [pseudo, email, passwordHash]
    );

    const user = {
      id: result.insertId,
      pseudo,
      email,
      avatar: 'bolt',
    };

    const token = signToken(user);
    return res.status(201).json({ token, user });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/auth/login
 * Connexion d'un joueur existant.
 */
router.post('/login', async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Adresse e-mail et mot de passe requis.' });
    }

    const [rows] = await pool.query(
      'SELECT id, pseudo, email, password_hash, avatar FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Identifiants incorrects.' });
    }

    const userRow = rows[0];
    const valide = await bcrypt.compare(password, userRow.password_hash);
    if (!valide) {
      return res.status(401).json({ error: 'Identifiants incorrects.' });
    }

    const user = {
      id: userRow.id,
      pseudo: userRow.pseudo,
      email: userRow.email,
      avatar: userRow.avatar,
    };

    const token = signToken(user);
    return res.json({ token, user });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
