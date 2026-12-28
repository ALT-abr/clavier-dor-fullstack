const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'clavier_dor_secret_key_2026';

/**
 * Génère un token JWT pour un utilisateur connecté.
 */
function signToken(user) {
  return jwt.sign(
    {
      id: user.id,
      pseudo: user.pseudo,
      email: user.email,
    },
    JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

/**
 * Middleware Express : exige un header "Authorization: Bearer <token>" valide.
 */
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentification requise (token manquant).' });
  }

  const token = header.slice(7).trim();
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = {
      id: payload.id,
      pseudo: payload.pseudo,
      email: payload.email,
    };
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Token invalide ou expiré.' });
  }
}

/**
 * Middleware optionnel : attache req.user si un token valide est présent, sinon continue.
 */
function optionalAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    try {
      const payload = jwt.verify(header.slice(7).trim(), JWT_SECRET);
      req.user = {
        id: payload.id,
        pseudo: payload.pseudo,
        email: payload.email,
      };
    } catch (_) {
      // Token expiré ou invalide ignoré pour une route publique
    }
  }
  return next();
}

module.exports = {
  signToken,
  requireAuth,
  optionalAuth,
};
