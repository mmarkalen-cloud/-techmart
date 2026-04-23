import { Navigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

/**
 * ProtectedRoute — Егер user жоқ болса → /login бетке жібереді
 * Props:
 *   children  — қорғалатын компонент
 *   adminOnly — тек admin үшін (optional)
 */
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    // Сессия жоқ → login-ге жібер, қайда келгенін сақтайды
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (adminOnly && !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}
