/**
 * api.js — Centralized Axios Instance
 *
 * One Axios instance, used by every service file. Two interceptors:
 *   - Request interceptor: attaches `Authorization: Bearer <token>` to every
 *     request if a token exists in localStorage
 *   - Response interceptor: on 401 from a protected route, clears the token
 *     and dispatches a custom event so AuthContext can react
 *
 * Why not redirect inside the interceptor? Because the interceptor doesn't
 * have access to react-router's navigate. Instead we fire an event and let
 * AuthContext (which has router context) handle the redirect via state change.
 */

import axios from 'axios';
import { API_BASE_URL, TOKEN_STORAGE_KEY } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// ----- Request interceptor: attach JWT -----
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ----- Response interceptor: handle 401 globally -----
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      // Don't clear token for login/register failures — those 401s are normal
      const isAuthAttempt = url.includes('/auth/login') || url.includes('/auth/register');

      if (!isAuthAttempt && localStorage.getItem(TOKEN_STORAGE_KEY)) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        window.dispatchEvent(new CustomEvent('auth:expired'));
      }
    }
    return Promise.reject(error);
  }
);

export default api;