/**
 * UI.jsx — Қайта қолданылатын UI компоненттер
 * Props мысалдары:
 *   <Btn variant="primary" onClick={fn}>Текст</Btn>
 *   <Inp label="Email" val={val} onChange={fn} type="email" />
 *   <Stars r={4.7} />
 *   <PImg cat="smartphones" h={200} />
 *   <CatImg cat="laptops" size={56} />
 *   <Card title="iPhone 15" price={749990} />
 */

import { useState } from "react";
import { IcoStar, IcoXCircle } from "./Icons";

// ─── BUTTON ───────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, className = "", disabled = false, variant = "primary", style = {} }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`btn btn-${variant} ${className}`}
    style={style}
  >
    {children}
  </button>
);

// ─── INPUT ────────────────────────────────────────────────────────────────────
export const Inp = ({ label, val, onChange, type = "text", placeholder = "" }) => (
  <div className="inp-wrap">
    {label && <label className="inp-label">{label}</label>}
    <input
      className="inp"
      type={type}
      value={val}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  </div>
);

// ─── STARS ────────────────────────────────────────────────────────────────────
export const Stars = ({ r }) => (
  <span className="stars">
    {[1, 2, 3, 4, 5].map(i => <IcoStar key={i} filled={i <= Math.round(r)} />)}
  </span>
);

// ─── PRODUCT IMAGE (with fallback) ────────────────────────────────────────────
import { PROD_IMGS } from "../data/products";

export const PImg = ({ cat, h = 200 }) => {
  const [err, setErr] = useState(false);
  return err ? (
    <div style={{ height: h, background: "#f8f8f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
    </div>
  ) : (
    <img
      src={PROD_IMGS[cat] || PROD_IMGS.smartphones}
      alt={cat}
      onError={() => setErr(true)}
      style={{ width: "100%", height: h, objectFit: "contain", background: "#f8f8f8", display: "block" }}
    />
  );
};

// ─── CATEGORY IMAGE (with fallback) ───────────────────────────────────────────
import { CATS } from "../data/products";

export const CatImg = ({ cat, size = 72 }) => {
  const c = CATS.find(x => x.id === cat);
  const [err, setErr] = useState(false);
  return (!c || err) ? (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
    </svg>
  ) : (
    <img
      src={c.img}
      alt={c.ru}
      onError={() => setErr(true)}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
};

// ─── CARD (Props demo: <Card title="iPhone 15" price={749990} />) ─────────────
export const Card = ({ title, price, category, stock, rating }) => (
  <div className="card" style={{ padding: 16 }}>
    {category && <div className="cat-pill" style={{ marginBottom: 8, display: "inline-block" }}>{category}</div>}
    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: "var(--dark)" }}>{title}</div>
    {rating && <Stars r={rating} />}
    {price && <div style={{ fontWeight: 800, fontSize: 18, color: "var(--dark)", marginTop: 8 }}>{price.toLocaleString()} ₸</div>}
    {stock !== undefined && (
      <div style={{ fontSize: 11, marginTop: 6, display: "flex", alignItems: "center", gap: 4, color: stock < 5 ? "var(--pink)" : "var(--green)" }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: stock < 5 ? "var(--pink)" : "var(--green)" }} />
        {stock < 5 ? `Осталось ${stock} шт` : "В наличии"}
      </div>
    )}
  </div>
);

// ─── LOADING SPINNER ──────────────────────────────────────────────────────────
export const Loader = ({ text = "Жүктелуде..." }) => (
  <div className="loading-page">
    <div className="spinner" />
    <span>{text}</span>
  </div>
);

// ─── NOTIFICATION SYSTEM ─────────────────────────────────────────────────────
const NOTIF_STYLES = {
  success: { accent: "#4caf50", light: "#e8f5e9" },
  error:   { accent: "#ef5350", light: "#ffebee" },
  info:    { accent: "#42a5f5", light: "#e3f2fd" },
  cart:    { accent: "#e91e8c", light: "#fce4ec" },
  fav:     { accent: "#ab47bc", light: "#f3e5f5" },
  warning: { accent: "#ff9800", light: "#fff3e0" },
  order:   { accent: "#66bb6a", light: "#e8f5e9" },
};

export const NotifItem = ({ n, remove }) => {
  const s = NOTIF_STYLES[n.type] || NOTIF_STYLES.success;
  return (
    <div onClick={() => remove(n.id)} style={{
      background: "#fff",
      border: `1px solid #e0e0e0`,
      borderLeft: `4px solid ${s.accent}`,
      borderRadius: 10,
      padding: "12px 14px",
      minWidth: 300, maxWidth: 360,
      display: "flex", alignItems: "flex-start", gap: 10,
      boxShadow: "0 4px 20px rgba(0,0,0,.12)",
      cursor: "pointer",
      animation: "tmSlideIn .3s cubic-bezier(.22,1,.36,1)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ width: 28, height: 28, borderRadius: "50%", background: s.light, color: s.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <IcoCheckSmall />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        {n.title && <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a1a", marginBottom: 2 }}>{n.title}</div>}
        <div style={{ fontSize: 12, color: "#555", lineHeight: 1.5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n.message}</div>
      </div>
      <div style={{ color: "#bbb", flexShrink: 0, marginTop: 2 }}>
        <IcoXCircle />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, background: s.accent, opacity: 0.5, animation: `tmProgress ${n.duration}ms linear forwards` }} />
      <style>{`
        @keyframes tmSlideIn{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}
        @keyframes tmProgress{from{width:100%}to{width:0%}}
      `}</style>
    </div>
  );
};

const IcoCheckSmall = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export const NotifContainer = ({ notifs, remove }) => (
  <div style={{ position: "fixed", top: 80, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
    {notifs.map(n => (
      <div key={n.id} style={{ pointerEvents: "all" }}>
        <NotifItem n={n} remove={remove} />
      </div>
    ))}
  </div>
);

// ─── BREADCRUMBS ──────────────────────────────────────────────────────────────
export const Breadcrumbs = ({ items }) => (
  <div className="breadcrumbs">
    {items.map((item, i) => (
      <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {i > 0 && <span className="sep">/</span>}
        {item.to ? (
          <a href={item.to} className={i === items.length - 1 ? "current" : ""}>{item.label}</a>
        ) : (
          <span className={i === items.length - 1 ? "current" : ""}>{item.label}</span>
        )}
      </span>
    ))}
  </div>
);
