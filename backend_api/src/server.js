require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./config/db');

const authRoutes = require('./routes/auth');
const profilRoutes = require('./routes/profil');
const referentielRoutes = require('./routes/referentiel');
const partiesRoutes = require('./routes/parties');
const scoresRoutes = require('./routes/scores');

const app = express();
const PORT = Number(process.env.PORT || 8000);

app.use(cors());
app.use(express.json());

// Route de diagnostic (vérifie que l'API et MariaDB répondent)
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    return res.status(503).json({
      status: 'error',
      database: 'disconnected',
      message: err.message,
    });
  }
});

// Montage des routes API
app.use('/api/auth', authRoutes);
app.use('/api/me', profilRoutes);
app.use('/api', referentielRoutes);
app.use('/api/parties', partiesRoutes);
app.use('/api/scores', scoresRoutes);

// Route inconnue -> 404 JSON
app.use((req, res) => {
  res.status(404).json({ error: `Route introuvable : ${req.method} ${req.originalUrl}` });
});

// Gestionnaire d'erreurs global
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) {
    console.error('[API ERROR]', err);
  }
  res.status(status).json({
    error: status >= 500 ? 'Erreur interne du serveur.' : err.message,
  });
});

// Écoute sur 0.0.0.0 pour rester accessible depuis Web (127.0.0.1) et Mobile (IP locale)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Clavier d'Or démarrée sur http://127.0.0.1:${PORT}/api`);
});
