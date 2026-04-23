// routes/categories.js — Категориялар

const router = require('express').Router();
const db     = require('../models/db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// GET /api/categories
router.get('/', (req, res) => {
  const cats = db.prepare('SELECT * FROM categories').all();
  res.json(cats);
});

// POST /api/categories
router.post('/', authMiddleware, adminOnly, (req, res) => {
  const { slug, name_ru, name_kz } = req.body;
  if (!slug || !name_ru) return res.status(400).json({ error: 'slug және name_ru міндетті' });
  const result = db.prepare('INSERT INTO categories (slug, name_ru, name_kz) VALUES (?, ?, ?)').run(slug, name_ru, name_kz || name_ru);
  res.status(201).json({ id: result.lastInsertRowid, slug, name_ru, name_kz });
});

module.exports = router;
