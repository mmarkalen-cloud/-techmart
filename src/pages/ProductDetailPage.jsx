import { useParams, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Stars, PImg, Breadcrumbs, Btn } from "../components/UI";
import { CATS, PROD_IMGS } from "../data/products";
import { IcoHeart, IcoCart, IcoCheck, IcoArrowRight } from "../components/Icons";
import "../styles/pages.css";
import "../styles/components.css";

export default function ProductDetailPage() {
  // useParams — динамикалық бет: /products/:id
  const { id } = useParams();
  const { t, lang, products, cart, setCart, favs, setFavs, addNotif } = useApp();
  const navigate = useNavigate();

  const p = products.find(x => x.id === Number(id));

  if (!p) {
    return (
      <div className="not-found page-enter">
        <h1>404</h1>
        <h2>Товар табылмады</h2>
        <p>Бұл товар жоқ немесе жойылған</p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: 16 }}>Дүкенге оралу</Link>
      </div>
    );
  }

  const inCart = cart.some(c => c.id === p.id);
  const inFav  = favs.includes(p.id);
  const disc   = p.old ? Math.round((1 - p.price / p.old) * 100) : null;
  const cat    = CATS.find(c => c.id === p.cat);

  const addToCart = () => {
    if (!inCart) { setCart(prev => [...prev, { ...p, qty: 1 }]); addNotif(p.ru, "cart", t.notifCartAdd); }
  };
  const toggleFav = () => {
    if (inFav) { setFavs(prev => prev.filter(x => x !== p.id)); addNotif(p.ru, "warning", t.notifFavRemove); }
    else       { setFavs(prev => [...prev, p.id]); addNotif(p.ru, "fav", t.notifFavAdd); }
  };

  // Ұқсас товарлар
  const related = products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3);

  return (
    <div className="page-enter">
      <Breadcrumbs items={[
        { label: t.home,   to: "/" },
        { label: t.shop,   to: "/products" },
        { label: cat ? (lang === "ru" ? cat.ru : cat.kz) : "", to: "/products" },
        { label: p.ru },
      ]} />

      <div className="product-detail">
        {/* Image */}
        <div className="product-detail-img">
          <PImg cat={p.cat} h={380} />
          {disc && (
            <div className="pcard__disc" style={{ top: 16, left: 16, fontSize: 14, padding: "5px 12px" }}>
              −{disc}%
            </div>
          )}
        </div>

        {/* Info */}
        <div className="product-detail-info">
          {cat && <div className="cat-pill">{lang === "ru" ? cat.ru : cat.kz}</div>}
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--dark)", lineHeight: 1.3 }}>{p.ru}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Stars r={p.rating} />
            <span style={{ fontSize: 13, color: "#888" }}>{p.rating} ({p.reviews} отзывов)</span>
          </div>

          {p.desc && <p style={{ color: "#666", fontSize: 14, lineHeight: 1.6 }}>{p.desc}</p>}

          <div>
            {p.old && <div className="product-detail-old">{p.old.toLocaleString()} ₸</div>}
            <div className="product-detail-price">{p.price.toLocaleString()} ₸</div>
            {disc && <div style={{ color: "var(--pink)", fontSize: 13, fontWeight: 600 }}>Вы экономите {(p.old - p.price).toLocaleString()} ₸</div>}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: p.stock < 5 ? "var(--pink)" : "var(--green)" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.stock < 5 ? "var(--pink)" : "var(--green)" }} />
            {p.stock < 5 ? `${t.lowStock} ${p.stock} шт` : t.inStock}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={addToCart} style={{ flex: 1, padding: 14, fontSize: 14 }}>
              {inCart ? <><IcoCheck /> {t.inCart}</> : <><IcoCart /> {t.toCart}</>}
            </Btn>
            <button onClick={toggleFav} style={{ width: 48, height: 48, border: `1.5px solid ${inFav ? "var(--pink)" : "var(--gray-300)"}`, borderRadius: 8, background: inFav ? "var(--pink-light)" : "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IcoHeart filled={inFav} />
            </button>
          </div>

          <div style={{ background: "var(--gray-100)", borderRadius: 10, padding: 16, border: "1px solid var(--gray-200)" }}>
            <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>Доставка и оплата</div>
            <div style={{ fontSize: 13, color: "#666", lineHeight: 1.8 }}>
              Доставка по Астане: <strong>бесплатно</strong><br/>
              Самовывоз: пр. Туран 7, ТЦ Mega Silk Way<br/>
              Оплата: карта, Kaspi QR, наличными
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="section">
          <div className="section__header">
            <h2 className="section__title">Похожие товары</h2>
          </div>
          <div className="products-grid">
            {related.map(rp => (
              <Link key={rp.id} to={`/products/${rp.id}`} style={{ textDecoration: "none" }}>
                <div className="card" style={{ padding: 0 }}>
                  <PImg cat={rp.cat} h={160} />
                  <div style={{ padding: 14 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6, color: "var(--dark)" }}>{rp.ru}</div>
                    <div style={{ fontWeight: 800, fontSize: 16 }}>{rp.price.toLocaleString()} ₸</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
