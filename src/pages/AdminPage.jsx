import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { getUsers, saveUsers } from "../context/AppContext";
import { CATS, catName, PROD_IMGS } from "../data/products";
import { Stars, Inp, Btn, Breadcrumbs } from "../components/UI";
import { IcoAdmin, IcoDownload, IcoTrash, IcoPlus } from "../components/Icons";
import "../styles/pages.css";

function exportXLSX(data, filename, headers, mapper) {
  const esc = v => String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const rows = [headers, ...data.map(mapper)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Styles><Style ss:ID="h"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#C2185B" ss:Pattern="Solid"/></Style></Styles>
<Worksheet ss:Name="Данные"><Table>
${rows.map((row,ri) => `<Row>${row.map(cell => `<Cell ss:StyleID="${ri===0?"h":""}"><Data ss:Type="${typeof cell==="number"?"Number":"String"}">${esc(cell)}</Data></Cell>`).join("")}</Row>`).join("\n")}
</Table></Worksheet></Workbook>`;
  const blob = new Blob(["\uFEFF"+xml], {type:"application/vnd.ms-excel;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename + ".xls"; a.click();
  URL.revokeObjectURL(url);
}

export default function AdminPage() {
  const { t, orders, products, setProducts, addNotif } = useApp();
  const [tab, setTab]       = useState("orders");
  const [users, setUsers]   = useState(getUsers);
  const [newP, setNewP]     = useState({ ru: "", price: "", cat: "smartphones", stock: "" });
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => { if (tab === "users") setUsers(getUsers()); }, [tab]);

  const delUser = (id) => {
    const u = users.filter(u => u.id !== id);
    saveUsers(u); setUsers(u);
    addNotif(t.notifUserDel, "warning");
  };

  const addProduct = () => {
    if (!newP.ru || !newP.price) return;
    setProducts(prev => [{ id: Date.now(), cat: newP.cat, ru: newP.ru, price: +newP.price, old: null, rating: 4.5, reviews: 0, stock: +newP.stock || 10 }, ...prev]);
    addNotif(newP.ru, "success", t.notifProdAdd);
    setNewP({ ru: "", price: "", cat: "smartphones", stock: "" }); setShowAdd(false);
  };

  const expOrders = () => exportXLSX(orders, "TechMart_Zakazdar",
    ["№","Покупатель","Email","Телефон","Дата","Сумма ₸","Товары"],
    o => [o.id.toString().slice(-4), o.userName||"—", o.userEmail||"—", o.userPhone||"—", new Date(o.date).toLocaleDateString("ru-RU"), o.total, o.items.map(c=>`${c.ru} x${c.qty}`).join("; ")]
  );
  const expUsers = () => exportXLSX(users, "TechMart_Koldanushylar",
    ["Аты-жөні","Телефон","Email"],
    u => [u.name, u.phone, u.email]
  );

  const stats = [
    { label: "Заказов",       val: orders.length,                                              color: "var(--pink)" },
    { label: "Продаж",        val: orders.reduce((s,o)=>s+o.total,0).toLocaleString()+" ₸",   color: "#7b1fa2" },
    { label: "Пользователей", val: users.length,                                               color: "var(--blue)" },
    { label: "Товаров",       val: products.length,                                            color: "var(--green)" },
  ];

  const th = { padding: "11px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#999", background: "#fafafa" };
  const td = { padding: "12px 14px", borderTop: "1px solid #f5f5f5", fontSize: 13, color: "#333" };

  return (
    <div className="admin-page page-enter">
      <Breadcrumbs items={[{ label: "Басты бет", to: "/" }, { label: t.adminPanel }]} />

      <div className="admin-head">
        <h1 className="admin-title"><IcoAdmin /> {t.adminPanel}</h1>
        <div className="admin-export">
          <Btn variant="success" onClick={expOrders} style={{ display:"flex",alignItems:"center",gap:6 }}>
            <IcoDownload /> {t.exportExcel} (Заказы)
          </Btn>
          <Btn variant="blue" onClick={expUsers} style={{ display:"flex",alignItems:"center",gap:6 }}>
            <IcoDownload /> {t.exportExcel} (Юзеры)
          </Btn>
        </div>
      </div>

      <div className="admin-stats">
        {stats.map((s,i) => (
          <div key={i} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-val" style={{ color: s.color }}>{s.val}</div>
          </div>
        ))}
      </div>

      <div className="admin-tabs">
        {[["orders",t.orders],["users",t.users],["products",t.products]].map(([k,l]) => (
          <button key={k} className={`admin-tab ${tab===k?"active":""}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      <div className="admin-table">
        {/* ORDERS */}
        {tab === "orders" && (
          <table>
            <thead><tr>{["№","Покупатель","Email","Телефон","Товары","Сумма","Дата"].map(h=><th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>
              {orders.length === 0
                ? <tr><td colSpan={7} style={{ textAlign:"center",padding:40,color:"#bbb" }}>Заказов пока нет</td></tr>
                : orders.map(o => (
                  <tr key={o.id}>
                    <td style={td}><strong>#{o.id.toString().slice(-4)}</strong></td>
                    <td style={td}>{o.userName||"—"}</td>
                    <td style={{ ...td, color:"#888" }}>{o.userEmail||"—"}</td>
                    <td style={{ ...td, color:"#888" }}>{o.userPhone||"—"}</td>
                    <td style={{ ...td, fontSize:11 }}>
                      {o.items.slice(0,2).map(c=><div key={c.id}>{c.ru} ×{c.qty}</div>)}
                      {o.items.length>2 && <div style={{color:"#aaa"}}>+{o.items.length-2} ещё</div>}
                    </td>
                    <td style={{ ...td, fontWeight:700, color:"var(--pink)", whiteSpace:"nowrap" }}>{o.total.toLocaleString()} ₸</td>
                    <td style={{ ...td, color:"#aaa" }}>{new Date(o.date).toLocaleDateString("ru-RU")}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        )}

        {/* USERS */}
        {tab === "users" && (
          <table>
            <thead><tr>{["#","Аты-жөні","Телефон","Email",""].map(h=><th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>
              {users.length === 0
                ? <tr><td colSpan={5} style={{ textAlign:"center",padding:40,color:"#bbb" }}>Тіркелген қолданушы жоқ. Алдымен /register бетінен тіркеліңіз.</td></tr>
                : users.map((u,i) => (
                  <tr key={u.id}>
                    <td style={{ ...td, color:"#bbb" }}>{i+1}</td>
                    <td style={{ ...td, fontWeight:600 }}>{u.name}</td>
                    <td style={td}>{u.phone}</td>
                    <td style={{ ...td, color:"#888" }}>{u.email}</td>
                    <td style={td}>
                      <button onClick={() => delUser(u.id)}
                        className="btn btn-danger" style={{ display:"flex",alignItems:"center",gap:5,padding:"5px 10px",fontSize:12 }}>
                        <IcoTrash /> {t.deleteUser}
                      </button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        )}

        {/* PRODUCTS */}
        {tab === "products" && (
          <>
            <div style={{ padding:"12px 16px", borderBottom:"1px solid #f5f5f5", display:"flex", justifyContent:"flex-end" }}>
              <Btn onClick={() => setShowAdd(!showAdd)} style={{ display:"flex",alignItems:"center",gap:6 }}>
                <IcoPlus /> {t.addProduct}
              </Btn>
            </div>
            {showAdd && (
              <div style={{ padding:16, background:"#fafafa", borderBottom:"1px solid #f5f5f5", display:"flex", gap:10, flexWrap:"wrap", alignItems:"flex-end" }}>
                <div style={{ flex:2, minWidth:180 }}><Inp label={t.productName} val={newP.ru} onChange={v=>setNewP(p=>({...p,ru:v}))}/></div>
                <div style={{ flex:1, minWidth:100 }}><Inp label={`${t.productPrice} ₸`} val={newP.price} onChange={v=>setNewP(p=>({...p,price:v}))} type="number"/></div>
                <div style={{ flex:1, minWidth:100 }}><Inp label={`${t.productStock} шт`} val={newP.stock} onChange={v=>setNewP(p=>({...p,stock:v}))} type="number"/></div>
                <div style={{ flex:1, minWidth:120, marginBottom:14 }}>
                  <div className="inp-label">{t.productCat}</div>
                  <select className="inp" value={newP.cat} onChange={e=>setNewP(p=>({...p,cat:e.target.value}))}>
                    {CATS.map(c=><option key={c.id} value={c.id}>{c.ru}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom:14 }}><Btn onClick={addProduct}>{t.save}</Btn></div>
              </div>
            )}
            <table>
              <thead><tr>{["#","Фото","Название","Категория","Цена","Рейтинг","Остаток"].map(h=><th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>
                {products.map((p,i) => (
                  <tr key={p.id}>
                    <td style={{ ...td, color:"#bbb" }}>{i+1}</td>
                    <td style={td}><img src={PROD_IMGS[p.cat]} alt="" onError={e=>e.target.style.display="none"} style={{ width:40,height:40,objectFit:"contain" }}/></td>
                    <td style={{ ...td, fontWeight:500, maxWidth:220, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.ru}</td>
                    <td style={td}><span className="cat-pill">{catName(p.cat,"ru")}</span></td>
                    <td style={{ ...td, fontWeight:700, whiteSpace:"nowrap" }}>{p.price.toLocaleString()} ₸</td>
                    <td style={td}><Stars r={p.rating} /></td>
                    <td style={{ ...td, fontWeight:600, color: p.stock<5?"var(--pink)":"var(--green)" }}>{p.stock} шт</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
