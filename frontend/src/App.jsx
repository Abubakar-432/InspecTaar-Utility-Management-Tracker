/**
 * App.jsx — Router + Provider Wiring
 *
 * BrowserRouter provides routing context.
 * AuthProvider provides auth state (must be INSIDE BrowserRouter because some
 *   of its consumers use react-router hooks).
 *
 * Route map:
 *   /          public  — landing
 *   /login     public  — login form
 *   /register  public  — register form
 *   /dashboard protected — user dashboard (more protected routes in Phase 2)
 *   *          404
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import ExpensesPage from './pages/ExpensesPage';
import BudgetsPage from './pages/BudgetsPage';
import NotificationsPage from './pages/NotificationsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminRoute from './routes/AdminRoute';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/expenses"
            element={
            <ProtectedRoute>
            <ExpensesPage />
            </ProtectedRoute>
           }
          />

          <Route
           path="/budgets"
           element={
           <ProtectedRoute>
           <BudgetsPage />
           </ProtectedRoute>
          }
          />

          <Route
            path="/notifications"
            element={
            <ProtectedRoute>
            <NotificationsPage />
            </ProtectedRoute>
           }
          />

          <Route
            path="/admin"
            element={
            <AdminRoute>
            <AdminDashboardPage />
            </AdminRoute>
           }
          />

          {/* 404 — must be last */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;