// routes/orders.js — Заказдар CRUD

const router = require('express').Router();
const db     = require('../models/db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// ─── POST /api/orders — Заказ беру (CREATE) ───────────────────────────────────
router.post('/', authMiddleware, (req, res) => {
  const { items } = req.body; // [{ product_id, qty, price }]
  if (!items || !items.length) return res.status(400).json({ error: 'Товарлар жоқ' });

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const createOrder = db.transaction(() => {
    const orderResult = db.prepare(
      'INSERT INTO orders (user_id, total) VALUES (?, ?)'
    ).run(req.user.id, total);

    const insertItem = db.prepare(
      'INSERT INTO order_items (order_id, product_id, qty, price) VALUES (?, ?, ?, ?)'
    );
    items.forEach(item => insertItem.run(orderResult.lastInsertRowid, item.product_id, item.qty, item.price));

    return orderResult.lastInsertRowid;
  });

  const orderId = createOrder();
  res.status(201).json({ message: 'Заказ берілді!', order_id: orderId, total });
});

// ─── GET /api/orders — Барлық заказдар (тек admin) ───────────────────────────
router.get('/', authMiddleware, adminOnly, (req, res) => {
  const orders = db.prepare(`
    SELECT o.*, u.name as user_name, u.email as user_email, u.phone as user_phone
    FROM orders o
    LEFT JOIN users u ON o.user_id = u.id
    ORDER BY o.created_at DESC
  `).all();

  // Әр заказдың товарларын қосу
  const withItems = orders.map(order => ({
    ...order,
    items: db.prepare(`
      SELECT oi.*, p.name as product_name
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `).all(order.id),
  }));

  res.json(withItems);
});

// ─── GET /api/orders/my — Менің заказдарым ───────────────────────────────────
router.get('/my', authMiddleware, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  res.json(orders);
});

// ─── PUT /api/orders/:id/status — Статус өзгерту ─────────────────────────────
router.put('/:id/status', authMiddleware, adminOnly, (req, res) => {
  const { status } = req.body;
  if (!['new','processing','shipped','done','cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Қате статус' });
  }
  db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json({ message: 'Статус өзгертілді', status });
});

module.exports = router;
