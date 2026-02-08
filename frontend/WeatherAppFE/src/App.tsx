import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { setOnUnauthorized } from "./api/http";
import { useAuth } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import AppShell from "./components/AppShell";
import LoginPage from "./pages/LoginPage";
import ForecastPage from "./pages/ForecastPage";
import HistoryPage from "./pages/HistoryPage";
import RegisterPage from "./pages/RegisterPage";
import StatsPage from "./pages/StatsPage";

const SESSION_EXPIRED_MESSAGE = "Session expired, please log in again.";

function Register401Handler() {
  const { clearSession } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setOnUnauthorized(() => {
      clearSession();
      navigate("/login", { replace: true, state: { message: SESSION_EXPIRED_MESSAGE } });
    });
    return () => setOnUnauthorized(null);
  }, [clearSession, navigate]);

  return null;
}

function AppRoutes() {
  return (
    <>
      <Register401Handler />
      <Routes>
        <Route path="/" element={<Navigate to="/forecast" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/forecast"
          element={
            <RequireAuth>
              <AppShell>
                <ForecastPage />
              </AppShell>
            </RequireAuth>
          }
        />
        <Route
          path="/history"
          element={
            <RequireAuth>
              <AppShell>
                <HistoryPage />
              </AppShell>
            </RequireAuth>
          }
        />
        <Route
          path="/stats"
          element={
            <RequireAuth>
              <AppShell>
                <StatsPage />
              </AppShell>
            </RequireAuth>
          }
        />
        <Route path="*" element={<div style={{ padding: 24 }}>404</div>} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

