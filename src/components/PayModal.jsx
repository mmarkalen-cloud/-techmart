import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Inp, Btn } from "./UI";
import { IcoXCircle, IcoCheckCircle } from "./Icons";

export default function PayModal({ total, onSuccess, onClose }) {
  const { t } = useApp();
  const [method, setMethod] = useState("card");
  const [card, setCard] = useState({ num: "", name: "", exp: "", cvv: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const fmtCard = v => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const fmtExp  = v => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; };
  const valid   = method !== "card" || (card.num.replace(/\s/g, "").length === 16 && card.name && card.exp.length === 5 && card.cvv.length === 3);

  const pay = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); setTimeout(onSuccess, 1400); }, 2000);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.55)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 28, width: 420, boxShadow: "0 20px 60px rgba(0,0,0,.25)", maxWidth: "92vw" }}>
        {done ? (
          <div style={{ textAlign: "center", padding: 20 }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--green-light)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "var(--green)" }}>
              <IcoCheckCircle />
            </div>
            <h3 style={{ color: "var(--green)", fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Сәтті төленді!</h3>
            <p style={{ color: "#888", fontSize: 13 }}>{total.toLocaleString()} ₸</p>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>{t.payTitle}</h2>
              <button onClick={onClose} className="sidebar-close"><IcoXCircle /></button>
            </div>

            <div style={{ background: "var(--gray-100)", borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", justifyContent: "space-between", border: "1px solid var(--gray-200)" }}>
              <span style={{ color: "#888", fontSize: 13 }}>{t.total}:</span>
              <span style={{ fontWeight: 800, color: "var(--pink)", fontSize: 16 }}>{total.toLocaleString()} ₸</span>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: "#555" }}>{t.payMethod}</div>
              <div style={{ display: "flex", gap: 8 }}>
                {[["card", t.card], ["kaspi", "Kaspi QR"], ["cash", t.cash]].map(([k, l]) => (
                  <button key={k} onClick={() => setMethod(k)}
                    style={{ flex: 1, padding: "9px 6px", border: `1.5px solid ${method === k ? "var(--pink)" : "var(--gray-300)"}`, borderRadius: 8, background: method === k ? "var(--pink-light)" : "#fff", color: method === k ? "var(--pink)" : "#666", fontWeight: method === k ? 700 : 400, cursor: "pointer", fontSize: 11 }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {method === "card" && (
              <>
                <Inp label={t.cardNum} val={card.num} onChange={v => setCard(c => ({ ...c, num: fmtCard(v) }))} placeholder="0000 0000 0000 0000" />
                <Inp label={t.cardName} val={card.name} onChange={v => setCard(c => ({ ...c, name: v.toUpperCase() }))} placeholder="IVAN IVANOV" />
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1 }}><Inp label={t.cardExp} val={card.exp} onChange={v => setCard(c => ({ ...c, exp: fmtExp(v) }))} placeholder="MM/YY" /></div>
                  <div style={{ flex: 1 }}><Inp label={t.cardCvv} val={card.cvv} onChange={v => setCard(c => ({ ...c, cvv: v.replace(/\D/g, "").slice(0, 3) }))} placeholder="CVV" type="password" /></div>
                </div>
              </>
            )}
            {method === "kaspi" && (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: 12, background: "#fff3e0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e65100" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 14 }}>Откройте Kaspi.kz</div>
                <div style={{ color: "#888", fontSize: 12 }}>Нажмите «Оплатить» и отсканируйте QR-код</div>
              </div>
            )}
            {method === "cash" && (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: 12, background: "var(--green-light)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="1.5"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 14 }}>Оплата при доставке</div>
                <div style={{ color: "#888", fontSize: 12 }}>Подготовьте: <strong>{total.toLocaleString()} ₸</strong></div>
              </div>
            )}

            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <Btn variant="secondary" onClick={onClose} style={{ flex: 1 }}>{t.cancel}</Btn>
              <Btn onClick={pay} disabled={!valid || loading} style={{ flex: 2 }}>
                {loading ? "Обработка..." : `${t.payBtn} ${total.toLocaleString()} ₸`}
              </Btn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
