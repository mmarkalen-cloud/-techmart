# TechMart Backend — Node.js + SQLite REST API

## Іске қосу

```bash
cd backend
npm install
npm start
# немесе dev режим:
npm run dev
```

→ http://localhost:5000/api/health

---

## API Endpoints (Postman-мен тестілеу)

### Авторизация

| Method | URL | Body | Сипаттама |
|--------|-----|------|-----------|
| POST | /api/users/register | `{name, phone, email, password}` | Тіркелу |
| POST | /api/users/login    | `{email, password}` | Кіру → token |

### Товарлар

| Method | URL | Auth | Сипаттама |
|--------|-----|------|-----------|
| GET | /api/products | — | Барлық товарлар |
| GET | /api/products?cat=smartphones | — | Категория фильтр |
| GET | /api/products?search=samsung | — | Іздеу |
| GET | /api/products/:id | — | Бір товар |
| POST | /api/products | admin | Товар қосу |
| PUT | /api/products/:id | admin | Өзгерту |
| DELETE | /api/products/:id | admin | Жою |

### Заказдар

| Method | URL | Auth | Сипаттама |
|--------|-----|------|-----------|
| POST | /api/orders | user/admin | Заказ беру |
| GET | /api/orders | admin | Барлық заказдар |
| GET | /api/orders/my | user | Менің заказдарым |
| PUT | /api/orders/:id/status | admin | Статус өзгерту |

### Қолданушылар

| Method | URL | Auth | Сипаттама |
|--------|-----|------|-----------|
| GET | /api/users | admin | Барлық юзерлер |
| GET | /api/users/:id | user | Бір юзер |
| PUT | /api/users/:id | user | Өзгерту |
| DELETE | /api/users/:id | admin | Жою |

---

## Postman тестілеу мысалдары

### 1. Тіркелу
```json
POST http://localhost:5000/api/users/register
{
  "name": "Асем Жақсыбекова",
  "phone": "+77011234567",
  "email": "asem@test.kz",
  "password": "secret123"
}
```

### 2. Кіру → токен алу
```json
POST http://localhost:5000/api/users/login
{
  "email": "asem@test.kz",
  "password": "secret123"
}
// Response: { "token": "eyJ..." }
```

### 3. Товар қосу (Admin)
```
Authorization: Bearer <admin_token>

POST http://localhost:5000/api/products
{
  "name": "Samsung Galaxy S25",
  "price": 699990,
  "old_price": 749990,
  "category_id": 1,
  "stock": 20,
  "description": "Snapdragon 8 Elite"
}
```

### 4. Заказ беру
```
Authorization: Bearer <user_token>

POST http://localhost:5000/api/orders
{
  "items": [
    { "product_id": 1, "qty": 1, "price": 599990 },
    { "product_id": 9, "qty": 2, "price": 29990 }
  ]
}
```

---

## Деректер базасы (SQLite)

Файл: `backend/techmart.db` (автоматты жасалады)

### Кестелер

```sql
users        — id, name, phone, email, password(bcrypt), role
categories   — id, slug, name_ru, name_kz
products     — id, name, price, category_id (FK), stock, ...
orders       — id, user_id (FK), total, status
order_items  — id, order_id (FK), product_id (FK), qty, price
```

### Байланыс (Relations)
- `products.category_id` → `categories.id` (N:1)
- `orders.user_id` → `users.id` (N:1)
- `order_items.order_id` → `orders.id` (1:N)
- `order_items.product_id` → `products.id` (N:1)

---

## Admin кіру

```
Email:    admin@techmart.kz
Password: admin123
```
