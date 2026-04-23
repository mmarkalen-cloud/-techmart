import { useApp } from "../context/AppContext";
import { PROD_IMGS } from "../data/products";
import { IcoHeart, IcoTrash, IcoXCircle } from "./Icons";

export default function FavSidebar() {
  const { t, favs, setFavs, showFav, setShowFav, cart, setCart, products, addNotif } = useApp();
  if (!showFav) return null;

  const items = products.filter(p => favs.includes(p.id));

  return (
    <>
      <div className="sidebar-overlay" onClick={() => setShowFav(false)} />
      <div className="sidebar-panel">
        <div className="sidebar-head">
          <div className="sidebar-head__title">
            <IcoHeart filled={true} /> {t.fav}
            <span style={{ fontSize: 12, fontWeight: 400, color: "#aaa", marginLeft: 4 }}>({items.length})</span>
          </div>
          <button className="sidebar-close" onClick={() => setShowFav(false)}><IcoXCircle /></button>
        </div>

        <div className="sidebar-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <IcoHeart filled={false} />
              <p>{t.favEmpty}</p>
            </div>
          ) : items.map(p => {
            const inCart = cart.some(c => c.id === p.id);
            return (
              <div key={p.id} className="cart-item">
                <img src={PROD_IMGS[p.cat]} alt={p.ru} className="cart-item__img"
                  onError={e => e.target.style.display = "none"} />
                <div style={{ flex: 1 }}>
                  <div className="cart-item__name">{p.ru}</div>
                  <div className="cart-item__price">{p.price.toLocaleString()} ₸</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <button onClick={() => { if (!inCart) { setCart(prev => [...prev, { ...p, qty: 1 }]); addNotif(p.ru, "cart", t.notifCartAdd); } }}
                    style={{ padding: "5px 10px", border: "none", borderRadius: 6, background: inCart ? "#f0f0f0" : "var(--pink)", color: inCart ? "var(--green)" : "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                    {inCart ? t.inCart : t.toCart}
                  </button>
                  <button onClick={() => { setFavs(prev => prev.filter(x => x !== p.id)); addNotif(p.ru, "warning", t.notifFavRemove); }}
                    style={{ padding: "5px 10px", border: "1px solid #ffcdd2", borderRadius: 6, background: "#fff", color: "var(--red)", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                    <IcoTrash /> {t.remove}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
