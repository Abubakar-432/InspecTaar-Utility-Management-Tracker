/**
 * ProtectedRoute.jsx — Authentication Guard
 *
 * Wrap any element that should only be accessible to logged-in users:
 *   <Route path="/dashboard" element={
 *     <ProtectedRoute><Dashboard /></ProtectedRoute>
 *   } />
 *
 * Behavior:
 *   - While AuthContext is still checking the token: show loader
 *   - If not authenticated: redirect to /login, remembering where they were
 *     trying to go (so we can send them back after login)
 *   - If authenticated: render the protected element
 *
 * IMPORTANT: The brief explicitly states (Section 7) that hiding admin pages
 * in React is NOT a security measure. This component is for UX (smooth
 * redirects) — backend role middleware is the actual security.
 */

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas">
        <div className="text-muted">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // `state.from` lets LoginPage redirect back here after a successful login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;