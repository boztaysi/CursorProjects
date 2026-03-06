import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import MezunListesiPage from "./pages/MezunListesiPage";
import MezunDetayPage from "./pages/MezunDetayPage";
import TezlerPage from "./pages/TezlerPage";
import YayinlarPage from "./pages/YayinlarPage";
import IsHayatiPage from "./pages/IsHayatiPage";
import MezunEklePage from "./pages/MezunEklePage";
import ProtectedRoute from "./components/ProtectedRoute";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes - React Admin Panel */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mezun-listesi"
          element={
            <ProtectedRoute>
              <MezunListesiPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mezun-detay/:id"
          element={
            <ProtectedRoute>
              <MezunDetayPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mezun-ekle"
          element={
            <ProtectedRoute>
              <MezunEklePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tezler"
          element={
            <ProtectedRoute>
              <TezlerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/yayinlar"
          element={
            <ProtectedRoute>
              <YayinlarPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/is-hayati"
          element={
            <ProtectedRoute>
              <IsHayatiPage />
            </ProtectedRoute>
          }
        />

        {/* Default redirect: / goes to dashboard if authenticated, else login */}
        <Route
          path="/"
          element={
            localStorage.getItem("isAuthenticated") === "true" ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
