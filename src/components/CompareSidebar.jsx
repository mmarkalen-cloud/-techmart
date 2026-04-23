import { useApp } from "../context/AppContext";
import { PROD_IMGS } from "../data/products";
import { IcoCompare, IcoXCircle } from "./Icons";

export default function CompareSidebar() {
  const { t, compare, setCompare, showCompare, setShowCompare, products } = useApp();
  if (!showCompare) return null;

  const items = products.filter(p => compare.includes(p.id));
  const specs = [["price","Цена ₸"], ["rating","Рейтинг"], ["reviews","Отзывы"], ["stock","Наличие (шт)"]];

  return (
    <>
      <div className="sidebar-overlay" onClick={() => setShowCompare(false)} />
      <div style={{ position: "fixed", inset: 0, background: "#fff", zIndex: 201, overflowY: "auto" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--gray-200)", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: "#fff", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16 }}>
            <IcoCompare /> {t.compare} ({items.length})
          </div>
          <button className="sidebar-close" onClick={() => setShowCompare(false)}><IcoXCircle /></button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty" style={{ padding: 80 }}>
            <IcoCompare />
            <p>{t.compareEmpty}</p>
          </div>
        ) : (
          <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: `180px repeat(${items.length}, 1fr)`, gap: 16 }}>
              <div />
              {items.map(p => (
                <div key={p.id} style={{ textAlign: "center" }}>
                  <img src={PROD_IMGS[p.cat]} alt={p.ru} onError={e => e.target.style.display="none"}
                    style={{ width: 100, height: 100, objectFit: "contain", margin: "0 auto", display: "block" }} />
                  <div style={{ fontWeight: 700, fontSize: 13, margin: "10px 0 4px", color: "var(--dark)" }}>{p.ru}</div>
                  <div style={{ fontWeight: 800, color: "var(--pink)", fontSize: 16, marginBottom: 6 }}>{p.price.toLocaleString()} ₸</div>
                  <button onClick={() => setCompare(prev => prev.filter(x => x !== p.id))}
                    style={{ padding: "4px 12px", border: "1px solid var(--gray-300)", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 12, color: "#999" }}>
                    Убрать
                  </button>
                </div>
              ))}
            </div>
            {specs.map(([s, l]) => (
              <div key={s} style={{ display: "grid", gridTemplateColumns: `180px repeat(${items.length}, 1fr)`, gap: 16, padding: "14px 0", borderTop: "1px solid #f5f5f5", alignItems: "center" }}>
                <div style={{ fontWeight: 600, color: "#888", fontSize: 13 }}>{l}</div>
                {items.map(p => {
                  const vals = items.map(x => x[s]);
                  const best = s === "price" ? Math.min(...vals) : Math.max(...vals);
                  return (
                    <div key={p.id} style={{ textAlign: "center", fontWeight: 700, color: p[s] === best ? "var(--green)" : "var(--dark)", background: p[s] === best ? "var(--green-light)" : "var(--gray-100)", borderRadius: 8, padding: 8, fontSize: 13 }}>
                      {s === "price" ? p[s].toLocaleString() + " ₸" : p[s]}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
