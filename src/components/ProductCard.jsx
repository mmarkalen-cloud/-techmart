/**
 * ProductCard.jsx — Товар карточкасы компоненті
 *
 * Props:
 *   p — product object { id, cat, ru, price, old, rating, reviews, stock }
 *
 * Мысал: <ProductCard p={product} />
 * Немесе title/price арқылы: <Card title="iPhone 15" price={749990} />
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Stars, PImg } from "./UI";
import { IcoHeart, IcoCheck, IcoCart, IcoCompare } from "./Icons";

export default function ProductCard({ p }) {
  const { cart, setCart, t, favs, setFavs, compare, setCompare, addNotif } = useApp();
  const inCart = cart.some(c => c.id === p.id);
  const inFav  = favs.includes(p.id);
  const inCmp  = compare.includes(p.id);
  const disc   = p.old ? Math.round((1 - p.price / p.old) * 100) : null;
  const [hov, setHov] = useState(false);

  const toggleFav = (e) => {
    e.preventDefault();
    if (inFav) { setFavs(prev => prev.filter(x => x !== p.id)); addNotif(p.ru, "warning", t.notifFavRemove); }
    else        { setFavs(prev => [...prev, p.id]);              addNotif(p.ru, "fav",     t.notifFavAdd); }
  };

  const toggleCmp = (e) => {
    e.preventDefault();
    if (inCmp) setCompare(prev => prev.filter(x => x !== p.id));
    else     { setCompare(prev => [...prev, p.id]); addNotif(p.ru, "info", t.notifCompareAdd); }
  };

  const addToCart = (e) => {
    e.preventDefault();
    if (!inCart) { setCart(prev => [...prev, { ...p, qty: 1 }]); addNotif(p.ru, "cart", t.notifCartAdd); }
  };

  return (
    <Link to={`/products/${p.id}`} style={{ textDecoration: "none", display: "block" }}>
      <div
        className="card pcard"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        {/* Fav button */}
        <button className="pcard__fav" onClick={toggleFav}>
          <IcoHeart filled={inFav} />
        </button>

        {/* Discount badge */}
        {disc && <div className="pcard__disc">−{disc}%</div>}

        {/* Image */}
        <div className="pcard__img">
          <PImg cat={p.cat} />
        </div>

        {/* Body */}
        <div className="pcard__body">
          <div className="pcard__name">{p.ru}</div>

          <div className="pcard__stars">
            <Stars r={p.rating} />
            <span className="pcard__rev">({p.reviews})</span>
          </div>

          {p.old && <div className="pcard__old">{p.old.toLocaleString()} ₸</div>}
          <div className="pcard__price">{p.price.toLocaleString()} ₸</div>

          <div className="pcard__stock" style={{ color: p.stock < 5 ? "var(--pink)" : "var(--green)" }}>
            <div className="pcard__stock-dot" style={{ background: p.stock < 5 ? "var(--pink)" : "var(--green)" }} />
            {p.stock < 5 ? `${t.lowStock} ${p.stock} шт` : t.inStock}
          </div>

          {/* Compare button */}
          <button
            className="pcard__cmp"
            onClick={toggleCmp}
            style={{
              border: `1px solid ${inCmp ? "var(--pink)" : "var(--gray-300)"}`,
              background: inCmp ? "var(--pink-light)" : "var(--gray-100)",
              color: inCmp ? "var(--pink)" : "var(--gray-700)",
            }}
          >
            <IcoCompare />
            {inCmp ? t.inCompare : t.addToCompare}
          </button>

          {/* Add to cart button */}
          <button
            className="pcard__add"
            onClick={addToCart}
            style={{
              background: inCart ? "var(--gray-200)" : "var(--pink)",
              color: inCart ? "var(--green)" : "#fff",
            }}
          >
            {inCart ? <><IcoCheck /> {t.inCart}</> : <><IcoCart /> {t.toCart}</>}
          </button>
        </div>
      </div>
    </Link>
  );
}
