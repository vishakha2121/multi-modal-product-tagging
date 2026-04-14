import api from './api'

export const dashboardService = {
  getStats: () => api.get('/dashboard/stats').then(res => res.data),
  getAccuracyEffort: () => api.get('/dashboard/accuracy-effort').then(res => res.data),
}