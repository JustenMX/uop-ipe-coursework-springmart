import React from "react";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import RegistrationPage from "./pages/RegistrationPage";
import PrivacyPage from "./pages/PrivacyPage";
import ErrorPage from "./pages/ErrorPage";
import SpringMartPage from "./pages/SpringMartPage";
import TermsPage from "./pages/TermsPage";
import CategoryPage from "./pages/CategoryPage";
import SalesPage from "./pages/SalesPage";
import AboutPage from "./pages/AboutPage";
import WishListPage from "./pages/WishListPage";
import UserAccountPage from "./pages/UserAccountPage";
import CartCheckoutPage from "./pages/CartCheckoutPage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartCheckoutSuccess from "./pages/CartCheckoutSuccess";
import CartCheckoutFail from "./pages/CartCheckoutFail";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/authenticate" element={<AuthPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />

        {/* Private Routes */}
        <Route
          path="/springmart"
          element={
            <ProtectedRoute>
              <SpringMartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/category"
          element={
            <ProtectedRoute>
              <CategoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/products"
          element={
            <ProtectedRoute>
              <ProductListingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/products/:productId"
          element={
            <ProtectedRoute>
              <ProductDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/sales"
          element={
            <ProtectedRoute>
              <SalesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/about"
          element={
            <ProtectedRoute>
              <AboutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/wishlist"
          element={
            <ProtectedRoute>
              <WishListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/user"
          element={
            <ProtectedRoute>
              <UserAccountPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/checkout"
          element={
            <ProtectedRoute>
              <CartCheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/checkout/success"
          element={
            <ProtectedRoute>
              <CartCheckoutSuccess />
            </ProtectedRoute>
          }
        />
        <Route
          path="/springmart/checkout/fail"
          element={
            <ProtectedRoute>
              <CartCheckoutFail />
            </ProtectedRoute>
          }
        />

        {/* Fallback Error Route */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
