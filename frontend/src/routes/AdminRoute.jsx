/**
 * AdminRoute.jsx — Admin-Only Route Guard
 *
 * Two-stage check:
 *   1. Must be authenticated (else redirect to /login)
 *   2. Must have role === 'admin' (else redirect to /dashboard)
 *
 * Used by admin panel routes in Phase 3. The actual security is enforced by
 * the backend's role('admin') middleware — this is purely UX.
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas">
        <div className="text-muted">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;

  return children;
};

export default AdminRoute;