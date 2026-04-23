import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATS } from "../data/products";
import { Breadcrumbs } from "../components/UI";
import ProductCard from "../components/ProductCard";
import { IcoSearch } from "../components/Icons";
import "../styles/pages.css";

export default function ProductsPage() {
  const { t, lang, filterCat, setFilterCat, products } = useApp();
  const [sort, setSort]     = useState("rating");
  const [search, setSearch] = useState("");

  const list = products
    .filter(p => !filterCat || p.cat === filterCat)
    .filter(p => !search || p.ru.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sort === "priceAsc"  ? a.price - b.price :
      sort === "priceDesc" ? b.price - a.price :
      b.rating - a.rating
    );

  const currentCat = CATS.find(c => c.id === filterCat);

  return (
    <div className="page-enter">
      <Breadcrumbs items={[
        { label: t.home, to: "/" },
        { label: t.shop },
        ...(currentCat ? [{ label: lang === "ru" ? currentCat.ru : currentCat.kz }] : []),
      ]} />

      <div className="shop-layout">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar__title">Категории</div>
          <div className={`sidebar__item ${!filterCat ? "active" : ""}`} onClick={() => setFilterCat("")}>
            {t.allCats}
          </div>
          {CATS.map(c => (
            <div key={c.id}
              className={`sidebar__item ${filterCat === c.id ? "active" : ""}`}
              onClick={() => setFilterCat(filterCat === c.id ? "" : c.id)}>
              <img src={c.img} alt="" onError={e => e.target.style.display = "none"} />
              {lang === "ru" ? c.ru : c.kz}
            </div>
          ))}
        </div>

        {/* Products */}
        <div>
          <div className="shop-tools">
            <div className="inp-icon-wrap" style={{ flex: 1 }}>
              <span className="inp-icon"><IcoSearch /></span>
              <input className="inp" value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search} />
            </div>
            <select className="inp" style={{ width: "auto" }} value={sort} onChange={e => setSort(e.target.value)}>
              <option value="rating">{t.ratingSort}</option>
              <option value="priceAsc">{t.priceAsc}</option>
              <option value="priceDesc">{t.priceDesc}</option>
            </select>
          </div>
          <div className="found-count">{list.length} {t.productsFound}</div>
          <div className="products-grid">
            {list.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
