// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
import { Breadcrumbs } from "../components/UI";
import "../styles/pages.css";

export function AboutPage() {
  return (
    <div className="page-enter">
      <Breadcrumbs items={[{ label: "Басты бет", to: "/" }, { label: "О нас" }]} />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px" }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 24, color: "var(--dark)" }}>О компании TechMart</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { title: "Крупнейший магазин в Астане", text: "TechMart — надёжный партнёр при выборе техники. Только оригинальная продукция от ведущих мировых брендов." },
            { title: "Быстрая доставка",             text: "Доставляем в день заказа по всей Астане. Профессиональные монтажники помогут с установкой." },
            { title: "Официальная гарантия",         text: "На всю технику — гарантия производителя от 1 до 3 лет. Сервисный центр в Астане." },
            { title: "Рассрочка 0%",                 text: "Покупайте в рассрочку на 6, 12 или 24 месяца без переплат. Одобрение за 5 минут." },
          ].map((c, i) => (
            <div key={i} className="card" style={{ padding: 22 }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, color: "var(--dark)", marginBottom: 8 }}>{c.title}</h3>
              <p style={{ color: "#666", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACTS PAGE ────────────────────────────────────────────────────────────
export function ContactsPage() {
  return (
    <div className="page-enter">
      <Breadcrumbs items={[{ label: "Басты бет", to: "/" }, { label: "Контакты" }]} />
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "32px 24px" }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 24, color: "var(--dark)" }}>Контакты</h1>
        <div className="card" style={{ padding: "8px 20px" }}>
          {[
            ["Адрес",          'г. Астана, пр. Туран 7, ТЦ "Mega Silk Way"'],
            ["Телефон",        "+7 (7172) 55-00-00"],
            ["Email",          "info@techmart.kz"],
            ["Режим работы",   "Пн–Вс: 10:00 – 22:00"],
          ].map(([label, val], i, arr) => (
            <div key={i} style={{ padding: "14px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--gray-200)" : "none", display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ fontSize: 11, color: "#aaa", minWidth: 110, fontWeight: 600 }}>{label}</div>
              <div style={{ fontWeight: 500, fontSize: 14, color: "var(--dark)" }}>{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ORDER SUCCESS PAGE ───────────────────────────────────────────────────────
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export function OrderSuccessPage() {
  const { t, orders } = useApp();
  const last = orders[0];
  return (
    <div className="order-success page-enter">
      <div className="order-success__inner">
        <div className="order-success__icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2 className="order-success__title">{t.thankYou}</h2>
        {last && (
          <div className="order-success__box">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>Заказ #{last.id.toString().slice(-4)}</div>
            <div style={{ color: "#888", fontSize: 13 }}>{t.total}: <strong style={{ color: "var(--dark)" }}>{last.total.toLocaleString()} ₸</strong></div>
          </div>
        )}
        <p style={{ color: "#888", marginBottom: 24, fontSize: 14 }}>{t.deliveryInfo}</p>
        <Link to="/" className="btn btn-primary" style={{ padding: "12px 28px", fontSize: 14 }}>На главную</Link>
      </div>
    </div>
  );
}

// ─── 404 NOT FOUND PAGE ───────────────────────────────────────────────────────
export function NotFoundPage() {
  return (
    <div className="not-found page-enter">
      <h1>404</h1>
      <h2>Бет табылмады</h2>
      <p>Сіз іздеген бет жоқ немесе жойылған</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Басты бетке оралу</Link>
    </div>
  );
}
