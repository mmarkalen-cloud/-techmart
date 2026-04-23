// routes/products.js — Товарлар CRUD (REST API)
// Тапсырма 5, 6, 7, 8, 9

const router = require('express').Router();
const db     = require('../models/db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// ─── GET /api/products — Барлық товарлар (READ) ───────────────────────────────
// JOIN арқылы категория атауы қосылады (Тапсырма 3: Байланысты сұрау)
router.get('/', (req, res) => {
  const { cat, search, sort } = req.query;

  let sql = `
    SELECT p.*, c.slug as cat_slug, c.name_ru as cat_name
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE 1=1
  `;
  const params = [];

  // Фильтр: категория
  if (cat) { sql += ' AND c.slug = ?'; params.push(cat); }

  // Іздеу
  if (search) { sql += ' AND p.name LIKE ?'; params.push(`%${search}%`); }

  // Сұрыптау
  if (sort === 'priceAsc')  sql += ' ORDER BY p.price ASC';
  else if (sort === 'priceDesc') sql += ' ORDER BY p.price DESC';
  else sql += ' ORDER BY p.rating DESC';

  const products = db.prepare(sql).all(...params);
  res.json(products);
});

// ─── GET /api/products/:id — Бір товар (READ) ────────────────────────────────
router.get('/:id', (req, res) => {
  const product = db.prepare(`
    SELECT p.*, c.slug as cat_slug, c.name_ru as cat_name
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE p.id = ?
  `).get(req.params.id);

  if (!product) return res.status(404).json({ error: 'Товар табылмады' });
  res.json(product);
});

// ─── POST /api/products — Жаңа товар қосу (CREATE) — тек admin ───────────────
router.post('/', authMiddleware, adminOnly, (req, res) => {
  const { name, price, old_price, category_id, stock, description } = req.body;

  // Тапсырма 10: Серверде тексеру
  if (!name || !price || !category_id) {
    return res.status(400).json({ error: 'Атауы, бағасы және категориясы міндетті' });
  }

  const result = db.prepare(`
    INSERT INTO products (name, price, old_price, category_id, stock, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(name, price, old_price || null, category_id, stock || 10, description || null);

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ message: 'Товар қосылды', product });
});

// ─── PUT /api/products/:id — Товарды өзгерту (UPDATE) ────────────────────────
router.put('/:id', authMiddleware, adminOnly, (req, res) => {
  const { name, price, old_price, stock, description } = req.body;
  const exists = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id);
  if (!exists) return res.status(404).json({ error: 'Товар табылмады' });

  db.prepare(`
    UPDATE products SET
      name = COALESCE(?, name),
      price = COALESCE(?, price),
      old_price = COALESCE(?, old_price),
      stock = COALESCE(?, stock),
      description = COALESCE(?, description)
    WHERE id = ?
  `).run(name || null, price || null, old_price || null, stock || null, description || null, req.params.id);

  const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  res.json({ message: 'Товар өзгертілді', product: updated });
});

// ─── DELETE /api/products/:id — Товарды жою (DELETE) ─────────────────────────
router.delete('/:id', authMiddleware, adminOnly, (req, res) => {
  const exists = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id);
  if (!exists) return res.status(404).json({ error: 'Товар табылмады' });

  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  res.json({ message: 'Товар жойылды' });
});

module.exports = router;
