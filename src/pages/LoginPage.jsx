import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getUsers } from "../context/AppContext";
import { Inp, Btn } from "../components/UI";
import { IcoLightning } from "../components/Icons";
import "../styles/pages.css";

export default function LoginPage() {
  const { t, setUser, addNotif } = useApp();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr]   = useState("");

  const submit = () => {
    setErr("");
    if (form.email === "admin@techmart.kz" && form.password === "admin123") {
      setUser({ name: "Admin", email: form.email, phone: "", isAdmin: true });
      addNotif(t.notifAdminLogin, "info", "Admin");
      navigate("/admin"); return;
    }
    const users = getUsers();
    const u = users.find(u => u.email === form.email && u.password === form.password);
    if (!u) { setErr("Неверный email или пароль"); return; }
    setUser(u);
    addNotif(`${t.notifLoginOk} ${u.name.split(" ")[0]}!`, "success", t.loginTitle);
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page page-enter">
      <div className="auth-card">
        <div className="auth-card__icon"><IcoLightning /></div>
        <div className="auth-card__title">{t.loginTitle}</div>
        {err && <div className="auth-card__err">{err}</div>}
        <Inp label={t.email}    val={form.email}    onChange={v => setForm(f => ({...f, email: v}))}    type="email" />
        <Inp label={t.password} val={form.password} onChange={v => setForm(f => ({...f, password: v}))} type="password" />
        <Btn style={{ width: "100%", padding: 13, fontSize: 14, marginBottom: 14 }} onClick={submit}>{t.submit}</Btn>
        <div className="auth-card__switch">
          {t.noAccount} <Link to="/register">{t.regBtn}</Link>
        </div>
        <div className="auth-card__demo">Демо-admin: admin@techmart.kz / admin123</div>
      </div>
    </div>
  );
}
