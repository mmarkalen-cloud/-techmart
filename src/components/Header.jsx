import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CATS } from "../data/products";
import { IcoCart, IcoHeart, IcoCompare, IcoUser, IcoSearch, IcoMenu, IcoChevron, IcoLocation, IcoAdmin, IcoLightning } from "./Icons";
import "../styles/layout.css";

// ─── CITY BANNER ─────────────────────────────────────────────────────────────
const CityBanner = () => {
  const { t } = useApp();
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="city-banner">
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <IcoLocation />
        <span>{t.city}</span>
        <span className="city-banner__link">{t.changecity}</span>
      </div>
      <button className="city-banner__close" onClick={() => setShow(false)}>×</button>
    </div>
  );
};

// ─── HEADER ──────────────────────────────────────────────────────────────────
export default function Header() {
  const { t, lang, setLang, cartCount, setShowCart, setShowFav, setShowCompare, user, setUser, favCount, compareCount, setFilterCat, addNotif } = useApp();
  const [showCat, setShowCat] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    addNotif(t.notifLogout, "warning");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="header">
      <CityBanner />
      <div className="header__inner">
        {/* Logo */}
        <Link to="/" className="header__logo">
          <div className="header__logo-icon"><IcoLightning /></div>
          <div>
            <div className="header__logo-name">TechMart</div>
            <div className="header__logo-sub">Астана · KZ</div>
          </div>
        </Link>

        {/* Catalog dropdown */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <button className="header__catalog" onClick={() => setShowCat(!showCat)}>
            <IcoMenu /> {t.catalog}
          </button>
          {showCat && (
            <div className="catalog-dropdown">
              {CATS.map(c => (
                <Link key={c.id} to="/products"
                  className="catalog-dropdown__item"
                  onClick={() => { setFilterCat(c.id); setShowCat(false); }}>
                  <img src={c.img} alt={c.ru} onError={e => e.target.style.display = "none"} />
                  <span>{lang === "ru" ? c.ru : c.kz}</span>
                  <span className="catalog-dropdown__item-arrow"><IcoChevron /></span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Search */}
        <div className="header__search-wrap">
          <span className="header__search-icon"><IcoSearch /></span>
          <input className="header__search" placeholder={t.search}
            onKeyDown={e => { if (e.key === "Enter") navigate("/products"); }} />
        </div>

        {/* Actions */}
        <div className="header__actions">
          <div className="header__icon-btn" onClick={() => setShowCompare(true)} title={t.compare}>
            <IcoCompare />
            {compareCount > 0 && <span className="badge">{compareCount}</span>}
            <span>{t.compare}</span>
          </div>
          <div className="header__icon-btn" onClick={() => setShowFav(true)} title={t.fav}>
            <IcoHeart filled={false} />
            {favCount > 0 && <span className="badge">{favCount}</span>}
            <span>{t.fav}</span>
          </div>
          <div className="header__icon-btn" onClick={() => setShowCart(true)} title={t.cart} style={{ position: "relative" }}>
            <IcoCart />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
            <span>{t.cart}</span>
          </div>
          <Link to={user ? "/" : "/login"} className="header__icon-btn">
            <IcoUser />
            <span>{user ? user.name.split(" ")[0] : t.login}</span>
          </Link>
          {user?.isAdmin && (
            <Link to="/admin" className="header__icon-btn" style={{ color: "var(--pink)" }}>
              <IcoAdmin />
              <span style={{ fontWeight: 700 }}>{t.admin}</span>
            </Link>
          )}
          {user && <button className="header__logout" onClick={logout}>{t.logout}</button>}
          <button className="header__lang" onClick={() => setLang(lang === "ru" ? "kz" : "ru")}>{t.lang}</button>
        </div>
      </div>

      {/* Nav */}
      <div className="header__nav">
        <div className="header__nav-inner">
          <NavLink to="/"         className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{t.home}</NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{t.shop}</NavLink>
          <NavLink to="/about"    className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{t.about}</NavLink>
          <NavLink to="/contacts" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{t.contacts}</NavLink>
        </div>
      </div>
    </header>
  );
}
