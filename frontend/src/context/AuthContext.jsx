/**
 * AuthContext.jsx — Global Authentication State
 *
 * Provides:
 *   - user        : current user object (or null)
 *   - loading     : true while the initial token check is in progress
 *   - isAuthenticated, isAdmin : convenient booleans
 *   - login(creds), register(data), logout() : actions
 *
 * On mount: if a token exists in localStorage, call /api/auth/me to verify
 * it's still valid AND populate the user. If the call fails, the token is
 * stale or invalid, so clear it.
 *
 * Why useState here instead of Redux/Zustand? Auth state is small (one user
 * object) and updated infrequently. Context is the right tool. Phase 2 will
 * use TanStack Query for server data fetching, but auth state stays here.
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { TOKEN_STORAGE_KEY } from '../utils/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ----- On mount: verify existing token by fetching /me -----
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await authService.getMe();
        setUser(response.data.data.user);
      } catch (error) {
        // Token invalid/expired — interceptor already cleared it
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // ----- Listen for token expiry from axios interceptor -----
  useEffect(() => {
    const handleExpired = () => setUser(null);
    window.addEventListener('auth:expired', handleExpired);
    return () => window.removeEventListener('auth:expired', handleExpired);
  }, []);

  // ----- Actions -----
  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials);
    const { user: userData, token } = response.data.data;
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    setUser(userData);
    return userData;
  }, []);

  const register = useCallback(async (data) => {
    const response = await authService.register(data);
    const { user: userData, token } = response.data.data;
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    setUser(userData);
    return userData;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (e) {
      // Best-effort — even if server call fails, we still clear local state
    }
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
};