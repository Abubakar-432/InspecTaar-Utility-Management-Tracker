import api from './api';

export const reportService = {
  getDashboardReport: () =>
    api.get('/reports/dashboard'),

  getBudgetSummary: () =>
    api.get('/reports/budget-summary'),
};