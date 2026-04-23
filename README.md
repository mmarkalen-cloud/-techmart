# ⚡ TechMart — React + React Router

Mechta.kz сияқты бытовой техника онлайн дүкені.

---

## 🚀 Іске қосу

```bash
cd techmart-v4
npm install
npm start
```
→ http://localhost:3000

---

## 📁 Папка құрылымы

```
src/
├── App.jsx                    ← Басты файл: Router, Layout
├── index.js                   ← Кіру нүктесі (BrowserRouter)
│
├── components/                ← Қайта қолданылатын компоненттер
│   ├── Icons.jsx              ← Барлық SVG иконкалар
│   ├── UI.jsx                 ← Btn, Inp, Stars, PImg, Card, Loader, Notif
│   ├── ProductCard.jsx        ← <ProductCard p={product} /> — товар карточкасы
│   ├── Header.jsx             ← Header + NavLink + CityBanner
│   ├── Footer.jsx             ← Footer
│   ├── CartSidebar.jsx        ← Себет панелі
│   ├── FavSidebar.jsx         ← Таңдаулылар панелі
│   ├── CompareSidebar.jsx     ← Салыстыру панелі
│   └── PayModal.jsx           ← Төлем модалы
│
├── pages/                     ← Беттер (бір бет = бір файл)
│   ├── HomePage.jsx           ← / (Басты бет)
│   ├── ProductsPage.jsx       ← /products (Дүкен)
│   ├── ProductDetailPage.jsx  ← /products/:id (Динамикалық бет, useParams)
│   ├── LoginPage.jsx          ← /login
│   ├── RegisterPage.jsx       ← /register
│   ├── AdminPage.jsx          ← /admin (Protected Route)
│   └── StaticPages.jsx        ← /about, /contacts, /order-success, 404
│
├── context/
│   └── AppContext.jsx         ← Context API: барлық global state
│
├── data/
│   └── products.js            ← 40 товар, 12 категория, аудармалар (T)
│
├── routes/
│   └── ProtectedRoute.jsx     ← Protected Route (user жоқ → /login)
│
├── assets/
│   └── README.txt             ← Суреттер үшін папка
│
└── styles/                    ← CSS файлдары (App.jsx-тен бөлінген)
    ├── global.css             ← Reset, CSS variables, animations
    ├── components.css         ← Btn, Card, Badge, NavLink, Breadcrumbs
    ├── layout.css             ← Header, Footer, CityBanner
    └── pages.css              ← Hero, Categories, ProductCard, Shop, Auth, Admin
```

---

## 🛣️ Маршруттар (Routes)

| URL              | Бет                   | Қорғаныс       |
|------------------|-----------------------|----------------|
| `/`              | HomePage              | —              |
| `/products`      | ProductsPage          | —              |
| `/products/:id`  | ProductDetailPage     | — (useParams)  |
| `/login`         | LoginPage             | —              |
| `/register`      | RegisterPage          | —              |
| `/admin`         | AdminPage             | ProtectedRoute (admin only) |
| `/order-success` | OrderSuccessPage      | —              |
| `/about`         | AboutPage             | —              |
| `/contacts`      | ContactsPage          | —              |
| `*`              | NotFoundPage (404)    | —              |

---

## ✅ Талаптар орындалуы

| Талап                        | Орындалды | Қай файлда             |
|------------------------------|-----------|------------------------|
| npm install react-router-dom | ✓         | package.json           |
| 4+ маршрут                   | ✓         | App.jsx (10 маршрут)   |
| Беттер бөлек файл            | ✓         | src/pages/             |
| Layout Header+Footer         | ✓         | App.jsx, Header/Footer |
| NavLink (active link)        | ✓         | Header.jsx             |
| useParams (динамикалық бет)  | ✓         | ProductDetailPage.jsx  |
| Protected Route              | ✓         | routes/ProtectedRoute.jsx |
| Props қолдану                | ✓         | ProductCard, Card, Btn, Inp |
| CSS бөлек файлдарда          | ✓         | src/styles/*.css       |
| Деректер data/ папкасында    | ✓         | src/data/products.js   |
| Notification System          | ✓         | UI.jsx, AppContext.jsx  |
| 2 тіл (Рус/Қаз)              | ✓         | data/products.js (T)   |
| Excel Export                 | ✓         | AdminPage.jsx           |
| 404 бет                      | ✓         | StaticPages.jsx         |
| Breadcrumbs                  | ✓         | UI.jsx + беттерде      |
| Page анимация                | ✓         | global.css (page-enter) |
| Loader                       | ✓         | UI.jsx (Loader)        |

---

## 👤 Admin кіру

| Email              | Пароль    |
|--------------------|-----------|
| admin@techmart.kz  | admin123  |

Admin → /admin беті (Protected Route)

---

## Props мысалдары

```jsx
// ProductCard — товар объектісін prop арқылы беру
<ProductCard p={{ id:1, cat:"smartphones", ru:"iPhone 15", price:749990, ... }} />

// Card — жеке props арқылы
<Card title="iPhone 15 Pro Max" price={749990} category="Смартфоны" rating={4.9} />

// Btn — variant prop
<Btn variant="primary">В корзину</Btn>
<Btn variant="secondary">Отмена</Btn>
<Btn variant="outline">Все товары</Btn>

// Inp — label, val, onChange props
<Inp label="Email" val={email} onChange={setEmail} type="email" />

// Stars — rating prop
<Stars r={4.7} />

// Loader — text prop
<Loader text="Жүктелуде..." />

// Breadcrumbs — items array prop
<Breadcrumbs items={[{ label:"Главная", to:"/" }, { label:"Смартфоны" }]} />
```
