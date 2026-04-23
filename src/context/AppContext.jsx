import { createContext, useState, useCallback, useContext } from "react";
import { INIT_PRODUCTS, T } from "../data/products";

export const Ctx = createContext(null);

export const getUsers  = () => { try { return JSON.parse(localStorage.getItem("tm_users") || "[]"); } catch { return []; } };
export const saveUsers = u => localStorage.setItem("tm_users", JSON.stringify(u));

export function AppProvider({ children }) {
  const [lang, setLang]               = useState("ru");
  const [cart, setCart]               = useState([]);
  const [showCart, setShowCart]       = useState(false);
  const [showFav, setShowFav]         = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [user, setUser]               = useState(null);
  const [orders, setOrders]           = useState([]);
  const [filterCat, setFilterCat]     = useState("");
  const [products, setProducts]       = useState(INIT_PRODUCTS);
  const [favs, setFavs]               = useState([]);
  const [compare, setCompare]         = useState([]);
  const [notifs, setNotifs]           = useState([]);

  const addNotif = useCallback((message, type = "success", title = "", duration = 3600) => {
    const id = Date.now() + Math.random();
    setNotifs(prev => [...prev.slice(-4), { id, message, type, title, duration }]);
    setTimeout(() => setNotifs(prev => prev.filter(n => n.id !== id)), duration + 400);
  }, []);
  const removeNotif = useCallback((id) => setNotifs(prev => prev.filter(n => n.id !== id)), []);

  const t            = T[lang];
  const cartCount    = cart.reduce((s, c) => s + c.qty, 0);
  const favCount     = favs.length;
  const compareCount = compare.length;

  const addOrder = (items, total) => {
    setOrders(p => [{
      id: Date.now(), items: [...items], total,
      date: new Date().toISOString(),
      userName: user?.name, userEmail: user?.email, userPhone: user?.phone
    }, ...p]);
  };

  const value = {
    lang, setLang, t,
    cart, setCart, cartCount,
    showCart, setShowCart,
    showFav, setShowFav,
    showCompare, setShowCompare,
    user, setUser,
    orders, setOrders, addOrder,
    filterCat, setFilterCat,
    products, setProducts,
    favs, setFavs, favCount,
    compare, setCompare, compareCount,
    notifs, addNotif, removeNotif,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);
