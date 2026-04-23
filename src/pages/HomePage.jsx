import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CATS, PROD_IMGS } from "../data/products";
import { CatImg, Loader } from "../components/UI";
import ProductCard from "../components/ProductCard";
import { IcoArrowRight } from "../components/Icons";
import "../styles/pages.css";

export default function HomePage() {
  const { t, lang, products, setFilterCat } = useApp();
  const navigate = useNavigate();
  const featured = products.filter(p => p.old).slice(0, 4);

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="hero">
        <div className="hero__inner">
          <div>
            <div className="hero__badge">Астана · Быстрая доставка</div>
            <h1 className="hero__title">{t.hero1}</h1>
            <p className="hero__sub">{t.hero2}</p>
            <Link to="/products" className="btn btn-primary" style={{ padding: "13px 28px", fontSize: 14 }}>
              {t.shopNow} <IcoArrowRight />
            </Link>
          </div>
          <div className="hero__grid">
            {Object.values(PROD_IMGS).slice(0, 4).map((src, i) => (
              <div key={i} className="hero__grid-item">
                <img src={src} alt="" onError={e => e.target.style.display = "none"} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="section">
        <div className="section__header">
          <h2 className="section__title">{t.categories}</h2>
        </div>
        <div className="cats-grid">
          {CATS.map(c => (
            <Link key={c.id} to="/products" className="cat-card"
              onClick={() => setFilterCat(c.id)}>
              <CatImg cat={c.id} size={56} />
              <div className="cat-card__name">{lang === "ru" ? c.ru : c.kz}</div>
            </Link>
          ))}
        </div>

        {/* Promo banners */}
        <div className="promo-grid">
          {[
            { bg: "linear-gradient(135deg,#e91e8c,#c2185b)", cat: "smartphones", text: "Смартфоны до −40%" },
            { bg: "linear-gradient(135deg,#1565c0,#0d47a1)", cat: "laptops",     text: "Ноутбуки от 399 990 ₸" },
            { bg: "linear-gradient(135deg,#2e7d32,#1b5e20)", cat: "fridges",     text: "Бытовая техника — доставка бесплатно" },
          ].map((b, i) => (
            <Link key={i} to="/products" className="promo-banner" style={{ background: b.bg }}
              onClick={() => setFilterCat(b.cat)}>
              <img src={PROD_IMGS[b.cat]} alt="" onError={e => e.target.style.display = "none"} />
              <div className="promo-banner__text">{b.text}</div>
            </Link>
          ))}
        </div>

        {/* Bestsellers */}
        <div className="section__header">
          <h2 className="section__title">{t.bestsellers}</h2>
          <Link to="/products" className="btn btn-outline" style={{ padding: "7px 14px", fontSize: 12 }}>
            Все товары <IcoArrowRight />
          </Link>
        </div>
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </div>
  );
}
