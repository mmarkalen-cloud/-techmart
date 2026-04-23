import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense } from "react";

import { AppProvider } from "./context/AppContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import Header       from "./components/Header";
import Footer       from "./components/Footer";
import CartSidebar  from "./components/CartSidebar";
import FavSidebar   from "./components/FavSidebar";
import CompareSidebar from "./components/CompareSidebar";
import { NotifContainer } from "./components/UI";

import HomePage           from "./pages/HomePage";
import ProductsPage       from "./pages/ProductsPage";
import ProductDetailPage  from "./pages/ProductDetailPage";
import LoginPage          from "./pages/LoginPage";
import RegisterPage       from "./pages/RegisterPage";
import AdminPage          from "./pages/AdminPage";
import { AboutPage, ContactsPage, OrderSuccessPage, NotFoundPage } from "./pages/StaticPages";

import { useApp } from "./context/AppContext";
import { Loader } from "./components/UI";

import "./styles/global.css";
import "./styles/components.css";
import "./styles/layout.css";
import "./styles/pages.css";

// ─── INNER APP (uses context) ─────────────────────────────────────────────────
function AppInner() {
  const { notifs, removeNotif } = useApp();

  return (
    <div style={{ fontFamily: "var(--font)", minHeight: "100vh", background: "var(--gray-100)", color: "var(--dark)" }}>
      {/* Layout: Header виден на всех страницах */}
      <Header />

      {/* Routes — маршруттар */}
      <main>
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* 1. Басты бет */}
            <Route path="/"               element={<HomePage />} />

            {/* 2. Товарлар тізімі */}
            <Route path="/products"       element={<ProductsPage />} />

            {/* 6. Динамикалық бет: /products/:id — useParams */}
            <Route path="/products/:id"   element={<ProductDetailPage />} />

            {/* 3. Авторизация беттері */}
            <Route path="/login"          element={<LoginPage />} />
            <Route path="/register"       element={<RegisterPage />} />

            {/* 7. Protected Route — тек admin */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <AdminPage />
              </ProtectedRoute>
            } />

            {/* 5. Order success */}
            <Route path="/order-success"  element={<OrderSuccessPage />} />

            {/* Статикалық беттер */}
            <Route path="/about"          element={<AboutPage />} />
            <Route path="/contacts"       element={<ContactsPage />} />

            {/* Қосымша: 404 бет */}
            <Route path="*"               element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {/* Layout: Footer виден на всех страницах */}
      <Footer />

      {/* Sidebars (Cart, Fav, Compare) — глобальные */}
      <CartSidebar />
      <FavSidebar />
      <CompareSidebar />

      {/* Notification System */}
      <NotifContainer notifs={notifs} remove={removeNotif} />
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
