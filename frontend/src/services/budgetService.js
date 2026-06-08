import api from './api';

export const budgetService = {
  getBudgets: () => api.get('/budgets'),

  getBudget: (id) =>
    api.get(`/budgets/${id}`),

  createBudget: (data) =>
    api.post('/budgets', data),

  updateBudget: (id, data) =>
    api.put(`/budgets/${id}`, data),

  deleteBudget: (id) =>
    api.delete(`/budgets/${id}`),

  getBudgetProgress: (id) =>
    api.get(`/budgets/${id}/progress`),
};