// server.js — TechMart Backend
// Node.js + Express + SQLite
// Тапсырма 9: RESTful API

const express = require('express');
const cors    = require('cors');
const app     = express();

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000' }));  // React frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── DATABASE (SQLite жасалады + seed) ───────────────────────────────────────
require('./models/db');  // Автоматты кесте жасалады

// ─── ROUTES (REST API) ────────────────────────────────────────────────────────
// Тапсырма 9: GET / POST / PUT / DELETE

app.use('/api/users',      require('./routes/users'));       // /api/users
app.use('/api/products',   require('./routes/products'));    // /api/products
app.use('/api/orders',     require('./routes/orders'));      // /api/orders
app.use('/api/categories', require('./routes/categories')); // /api/categories

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'TechMart API жұмыс істеп тұр',
    timestamp: new Date().toISOString(),
    endpoints: [
      'POST /api/users/register',
      'POST /api/users/login',
      'GET  /api/users (admin)',
      'DELETE /api/users/:id (admin)',
      'GET  /api/products',
      'GET  /api/products/:id',
      'POST /api/products (admin)',
      'PUT  /api/products/:id (admin)',
      'DELETE /api/products/:id (admin)',
      'POST /api/orders',
      'GET  /api/orders (admin)',
      'GET  /api/orders/my',
      'PUT  /api/orders/:id/status (admin)',
      'GET  /api/categories',
    ],
  });
});

// ─── 404 HANDLER ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} табылмады` });
});

// ─── ERROR HANDLER ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Сервер қатесі', detail: err.message });
});

// ─── START ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n⚡ TechMart Backend: http://localhost:${PORT}`);
  console.log(`📋 API тізімі:        http://localhost:${PORT}/api/health\n`);
});
