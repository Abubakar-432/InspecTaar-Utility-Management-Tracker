/**
 * authService.js — Auth Endpoint Wrappers
 *
 * Every component that talks to /api/auth/* uses these helpers instead of
 * calling axios directly. If endpoint paths change, we only edit them here.
 */

import api from './api';

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/change-password', data),
};