// middleware/auth.js — JWT токен тексеру
// Тапсырма 10: Қауіпсіздік

const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'techmart_secret_2024';

// ─── AUTH MIDDLEWARE ──────────────────────────────────────────────────────────
function authMiddleware(req, res, next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).json({ error: 'Токен жоқ' });

  const token = header.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Токен жарамсыз' });
  }
}

// ─── ADMIN ONLY MIDDLEWARE ────────────────────────────────────────────────────
function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Тек admin рұқсаты бар' });
  }
  next();
}

// ─── TOKEN GENERATOR ─────────────────────────────────────────────────────────
function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    SECRET,
    { expiresIn: '7d' }
  );
}

module.exports = { authMiddleware, adminOnly, signToken };
