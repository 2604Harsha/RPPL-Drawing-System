
import { Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./components/landing/HomePage.jsx";

import LoginPage from "./pages/auth/LoginPage.jsx";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage.jsx";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage.jsx";

import ServiceAdminDashboard from "./pages/admin/ServiceAdminDashboard.jsx";

import RoleGuard from "./components/RoleGuard.jsx";

import "./styles/landing.css";

export default function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route
        path="/"
        element={<HomePage />}
      />

      {/* Authentication */}
      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />

      <Route
        path="/reset-password"
        element={<ResetPasswordPage />}
      />

      {/* RPPL DMS - ADMIN DASHBOARD */}
      <Route
        path="/dashboard/service_admin/*"
        element={
          <RoleGuard allowedRoles={["service_admin"]}>
            <ServiceAdminDashboard />
          </RoleGuard>
        }
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}
