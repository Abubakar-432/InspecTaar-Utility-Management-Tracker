import api from './api';

export const adminService = {
  getStatistics: () =>
    api.get('/admin/statistics'),

  getUsers: () =>
    api.get('/admin/users'),

  getSuspiciousTransactions: () =>
    api.get('/admin/suspicious-transactions'),

  blockUser: (id) =>
    api.put(`/admin/users/${id}/block`),

  unblockUser: (id) =>
    api.put(`/admin/users/${id}/unblock`),
};