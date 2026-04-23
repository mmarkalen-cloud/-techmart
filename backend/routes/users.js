// routes/users.js — Қолданушылар CRUD + Авторизация
// Тапсырма 5, 6, 7, 8, 10

const router  = require('express').Router();
const bcrypt  = require('bcryptjs');
const db      = require('../models/db');
const { authMiddleware, adminOnly, signToken } = require('../middleware/auth');

// ─── POST /api/users/register — Тіркелу (CREATE) ─────────────────────────────
router.post('/register', (req, res) => {
  // Тапсырма 10: Input тексеру (Validation)
  const { name, phone, email, password } = req.body;
  if (!name || !phone || !email || !password) {
    return res.status(400).json({ error: 'Барлық өрістерді толтырыңыз' });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Email форматы дұрыс емес' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Пароль кемінде 6 символ болуы керек' });
  }

  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (exists) return res.status(409).json({ error: 'Бұл email тіркелген' });

  // Тапсырма 10: Пароль хэш (bcrypt)
  const hash = bcrypt.hashSync(password, 10);
  const result = db.prepare(
    'INSERT INTO users (name, phone, email, password) VALUES (?, ?, ?, ?)'
  ).run(name, phone, email, hash);

  const user  = db.prepare('SELECT id, name, email, phone, role FROM users WHERE id = ?').get(result.lastInsertRowid);
  const token = signToken(user);
  res.status(201).json({ message: 'Сәтті тіркелдіңіз!', user, token });
});

// ─── POST /api/users/login — Кіру ─────────────────────────────────────────────
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email және пароль керек' });

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) return res.status(401).json({ error: 'Қолданушы табылмады' });

  // bcrypt салыстыру
  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Пароль дұрыс емес' });

  const { password: _, ...safeUser } = user;
  const token = signToken(safeUser);
  res.json({ message: 'Сәтті кірдіңіз!', user: safeUser, token });
});

// ─── GET /api/users — Барлық қолданушылар (READ) — тек admin ─────────────────
router.get('/', authMiddleware, adminOnly, (req, res) => {
  const users = db.prepare('SELECT id, name, phone, email, role, created_at FROM users').all();
  res.json(users);
});

// ─── GET /api/users/:id — Бір қолданушы (READ) ───────────────────────────────
router.get('/:id', authMiddleware, (req, res) => {
  const user = db.prepare('SELECT id, name, phone, email, role FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.status(404).json({ error: 'Қолданушы табылмады' });
  res.json(user);
});

// ─── PUT /api/users/:id — Өзгерту (UPDATE) ───────────────────────────────────
router.put('/:id', authMiddleware, (req, res) => {
  const { name, phone } = req.body;
  if (!name && !phone) return res.status(400).json({ error: 'Өзгертетін деректер жоқ' });

  db.prepare('UPDATE users SET name = COALESCE(?, name), phone = COALESCE(?, phone) WHERE id = ?')
    .run(name || null, phone || null, req.params.id);

  const updated = db.prepare('SELECT id, name, phone, email, role FROM users WHERE id = ?').get(req.params.id);
  res.json({ message: 'Өзгертілді', user: updated });
});

// ─── DELETE /api/users/:id — Жою (DELETE) — тек admin ───────────────────────
router.delete('/:id', authMiddleware, adminOnly, (req, res) => {
  const user = db.prepare('SELECT id FROM users WHERE id = ?').get(req.params.id);
  if (!user) return res.status(404).json({ error: 'Қолданушы табылмады' });

  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  res.json({ message: 'Қолданушы жойылды' });
});

module.exports = router;
