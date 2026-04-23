import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { PROD_IMGS } from "../data/products";
import { Btn } from "./UI";
import { IcoCart, IcoTrash, IcoPlus, IcoMinus, IcoXCircle } from "./Icons";
import PayModal from "./PayModal";

export default function CartSidebar() {
  const { t, cart, setCart, showCart, setShowCart, user, orders, addOrder, addNotif } = useApp();
  const [showPay, setShowPay] = useState(false);
  const navigate = useNavigate();

  if (!showCart) return null;

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const upd = (id, d) => setCart(p => p.map(c => c.id === id ? { ...c, qty: Math.max(1, c.qty + d) } : c));

  const rm = (id) => {
    const item = cart.find(c => c.id === id);
    setCart(p => p.filter(c => c.id !== id));
    if (item) addNotif(item.ru, "warning", t.notifCartRemove);
  };

  const onPayOk = () => {
    addOrder(cart, total);
    addNotif(`${total.toLocaleString()} ₸`, "order", t.notifPayOk);
    setCart([]); setShowCart(false); setShowPay(false);
    navigate("/order-success");
  };

  const quickOrder = () => {
    addOrder(cart, total);
    addNotif(`${total.toLocaleString()} ₸`, "order", t.notifOrderOk);
    setCart([]); setShowCart(false);
    navigate("/order-success");
  };

  return (
    <>
      <div className="sidebar-overlay" onClick={() => setShowCart(false)} />
      <div className="sidebar-panel">
        <div className="sidebar-head">
          <div className="sidebar-head__title"><IcoCart /> {t.cart}</div>
          <button className="sidebar-close" onClick={() => setShowCart(false)}>
            <IcoXCircle />
          </button>
        </div>

        <div className="sidebar-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <IcoCart />
              <p>{t.empty}</p>
            </div>
          ) : cart.map(c => (
            <div key={c.id} className="cart-item">
              <img src={PROD_IMGS[c.cat]} alt={c.ru} className="cart-item__img"
                onError={e => e.target.style.display = "none"} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="cart-item__name">{c.ru}</div>
                <div className="cart-item__price">{(c.price * c.qty).toLocaleString()} ₸</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, flexShrink: 0 }}>
                <div className="qty-ctrl">
                  <button className="qty-btn" onClick={() => upd(c.id, -1)}><IcoMinus /></button>
                  <span className="qty-val">{c.qty}</span>
                  <button className="qty-btn" onClick={() => upd(c.id, 1)}><IcoPlus /></button>
                </div>
                <button onClick={() => rm(c.id)} style={{ border: "none", background: "none", cursor: "pointer", color: "#ccc", display: "flex" }}>
                  <IcoTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-foot">
          <div className="sidebar-total">
            <span>{t.total}:</span>
            <span>{total.toLocaleString()} ₸</span>
          </div>
          <Btn style={{ width: "100%", padding: 13, fontSize: 14, marginBottom: 8 }}
            disabled={!cart.length}
            onClick={() => { if (!user) { setShowCart(false); navigate("/login"); } else setShowPay(true); }}>
            {t.pay}
          </Btn>
          <Btn variant="secondary" style={{ width: "100%", padding: 11, fontSize: 13 }}
            disabled={!cart.length} onClick={quickOrder}>
            {t.order}
          </Btn>
        </div>
      </div>

      {showPay && <PayModal total={total} onSuccess={onPayOk} onClose={() => setShowPay(false)} />}
    </>
  );
}
