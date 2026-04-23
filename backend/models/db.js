// models/db.js — SQLite деректер базасы
// Тапсырма 1: Деректер базасын құру

const Database = require('better-sqlite3');
const path = require('path');

// SQLite файл: techmart.db
const db = new Database(path.join(__dirname, '../techmart.db'));

// WAL mode — жылдам жазу
db.pragma('journal_mode = WAL');

// ─── КЕСТЕЛЕР ЖАСАУ (CREATE TABLES) ──────────────────────────────────────────

// Тапсырма 2: Кестелер (Модельдер)
db.exec(`
  -- Users кестесі
  CREATE TABLE IF NOT EXISTS users (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    name      TEXT    NOT NULL,
    phone     TEXT    NOT NULL,
    email     TEXT    NOT NULL UNIQUE,
    password  TEXT    NOT NULL,          -- bcrypt hash
    role      TEXT    DEFAULT 'user',    -- 'user' | 'admin'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Categories кестесі
  CREATE TABLE IF NOT EXISTS categories (
    id   INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT    NOT NULL UNIQUE,
    name_ru TEXT NOT NULL,
    name_kz TEXT NOT NULL,
    img  TEXT
  );

  -- Products кестесі (Тапсырма 2: Foreign Key)
  CREATE TABLE IF NOT EXISTS products (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    price       REAL    NOT NULL,
    old_price   REAL,
    category_id INTEGER NOT NULL,
    rating      REAL    DEFAULT 4.5,
    reviews     INTEGER DEFAULT 0,
    stock       INTEGER DEFAULT 10,
    description TEXT,
    img         TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)   -- FK
  );

  -- Orders кестесі
  CREATE TABLE IF NOT EXISTS orders (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER,
    total      REAL    NOT NULL,
    status     TEXT    DEFAULT 'new',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  -- Order items (1:N — бір заказда көп товар)
  CREATE TABLE IF NOT EXISTS order_items (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id   INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    qty        INTEGER NOT NULL DEFAULT 1,
    price      REAL    NOT NULL,
    FOREIGN KEY (order_id)   REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );
`);

// ─── БАСТАПҚЫ ДЕРЕКТЕР (SEED) ─────────────────────────────────────────────────
const catCount = db.prepare('SELECT COUNT(*) as n FROM categories').get().n;
if (catCount === 0) {
  const insertCat = db.prepare('INSERT OR IGNORE INTO categories (slug, name_ru, name_kz) VALUES (?, ?, ?)');
  const cats = [
    ['smartphones', 'Смартфоны',       'Смартфондар'],
    ['laptops',     'Ноутбуки',         'Ноутбуктер'],
    ['tvs',         'Телевизоры',        'Теледидарлар'],
    ['fridges',     'Холодильники',      'Тоңазытқыштар'],
    ['washers',     'Стиральные машины', 'Кір жуғыш'],
    ['vacuums',     'Пылесосы',          'Шаң сорғыштар'],
    ['headphones',  'Наушники',          'Құлаққаптар'],
    ['aircon',      'Кондиционеры',      'Кондиционерлер'],
    ['kettles',     'Чайники',           'Шәйнектер'],
  ];
  const insertMany = db.transaction(() => cats.forEach(c => insertCat.run(...c)));
  insertMany();
  console.log('✓ Categories seeded');
}

const prodCount = db.prepare('SELECT COUNT(*) as n FROM products').get().n;
if (prodCount === 0) {
  const insertProd = db.prepare(`
    INSERT INTO products (name, price, old_price, category_id, rating, reviews, stock, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const seedProds = db.transaction(() => {
    const cats = db.prepare('SELECT id, slug FROM categories').all();
    const catMap = Object.fromEntries(cats.map(c => [c.slug, c.id]));
    [
      ['Samsung Galaxy S24 Ultra', 599990, 649990, catMap.smartphones, 4.8, 234, 15, '108 МП камера, S Pen'],
      ['iPhone 15 Pro Max',        749990, null,   catMap.smartphones, 4.9, 412, 8,  'Titanium корпус, A17 Pro'],
      ['Xiaomi 14 Pro',            329990, 369990, catMap.smartphones, 4.6, 98,  20, 'Snapdragon 8 Gen 3'],
      ['MacBook Pro 14" M3',       899990, 999990, catMap.laptops,     4.9, 312, 10, 'Apple M3, 18 ч батарея'],
      ['ASUS ROG Strix G16',       549990, null,   catMap.laptops,     4.7, 145, 7,  'Intel Core i9, RTX 4070'],
      ['Samsung QLED 65"',         449990, 499990, catMap.tvs,         4.8, 178, 9,  '4K QLED, 120 Гц, HDR10+'],
      ['LG OLED C3 55"',           599990, null,   catMap.tvs,         4.9, 234, 4,  'OLED evo, α9 AI Processor'],
      ['Samsung Side-by-Side',     359990, 399990, catMap.fridges,     4.7, 145, 6,  '591 л, No Frost, Wi-Fi'],
      ['Dyson V15 Detect',         299990, 349990, catMap.vacuums,     4.9, 289, 7,  '230 АВт, лазерное обнаружение'],
      ['Sony WH-1000XM5',          149990, 179990, catMap.headphones,  4.9, 456, 20, '30 ч, ANC, LDAC'],
    ].forEach(p => insertProd.run(...p));
  });
  seedProds();
  console.log('✓ Products seeded');
}

// Admin аккаунт жасау
const bcrypt = require('bcryptjs');
const adminExists = db.prepare("SELECT id FROM users WHERE email = 'admin@techmart.kz'").get();
if (!adminExists) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare("INSERT INTO users (name, phone, email, password, role) VALUES (?, ?, ?, ?, ?)").run(
    'Admin', '+77172550000', 'admin@techmart.kz', hash, 'admin'
  );
  console.log('✓ Admin user created');
}

module.exports = db;
