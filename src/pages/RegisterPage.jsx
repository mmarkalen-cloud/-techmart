import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Inp, Btn } from "../components/UI";
import { IcoLightning } from "../components/Icons";
import "../styles/pages.css";

const API_URL = "http://localhost:5000/api";

export default function RegisterPage() {
  const { t, setUser, addNotif } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [err, setErr]   = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setErr("");
    if (!form.name || !form.phone || !form.email || !form.password) {
      setErr("Барлық өрістерді толтырыңыз"); return;
    }
    
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      
      if (!res.ok) {
        setErr(data.error || "Өтінік сәтсіз болды");
        return;
      }
      
      // Токен сақтау
      localStorage.setItem("authToken", data.token);
      setUser(data.user);
      addNotif(`${t.notifRegOk} ${data.user.name.split(" ")[0]}!`, "success", t.register);
      navigate("/");
    } catch (e) {
      setErr("Сервер қатесі: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page page-enter">
      <div className="auth-card">
        <div className="auth-card__icon"><IcoLightning /></div>
        <div className="auth-card__title">{t.register}</div>
        {err && <div className="auth-card__err">{err}</div>}
        <Inp label={t.name}     val={form.name}     onChange={v => setForm(f => ({...f, name: v}))} disabled={loading} />
        <Inp label={t.phone}    val={form.phone}     onChange={v => setForm(f => ({...f, phone: v}))}    type="tel" disabled={loading} />
        <Inp label={t.email}    val={form.email}     onChange={v => setForm(f => ({...f, email: v}))}    type="email" disabled={loading} />
        <Inp label={t.password} val={form.password}  onChange={v => setForm(f => ({...f, password: v}))} type="password" disabled={loading} />
        <Btn style={{ width: "100%", padding: 13, fontSize: 14, marginBottom: 14 }} onClick={submit} disabled={loading}>
          {loading ? "Жүктелуде..." : t.regBtn}
        </Btn>
        <div className="auth-card__switch">
          {t.hasAccount} <Link to="/login">{t.submit}</Link>
        </div>
      </div>
    </div>
  );
}
