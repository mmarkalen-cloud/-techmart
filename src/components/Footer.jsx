import { IcoLightning } from "./Icons";
import "../styles/layout.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <div className="footer__logo">
            <div className="footer__logo-icon"><IcoLightning /></div>
            <span className="footer__logo-name">TechMart</span>
          </div>
          <p className="footer__desc">Крупнейший магазин бытовой техники в Астане</p>
          <div className="footer__contact">
            +7 (7172) 55-00-00<br />info@techmart.kz
          </div>
        </div>
        {[
          { title: "Каталог",    items: ["Смартфоны", "Ноутбуки", "Телевизоры", "Холодильники"] },
          { title: "Компания",   items: ["О нас", "Контакты", "Доставка", "Гарантия"] },
          { title: "Поддержка",  items: ["FAQ", "Возврат", "Рассрочка", "Сервис"] },
        ].map((col, i) => (
          <div key={i}>
            <div className="footer__col-title">{col.title}</div>
            {col.items.map(item => <div key={item} className="footer__col-item">{item}</div>)}
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <span>© 2024 TechMart. Все права защищены. г. Астана, Казахстан</span>
        <span>Разработано для учебного проекта</span>
      </div>
    </footer>
  );
}
