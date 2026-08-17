import api from './axios.js';

export const getDrivers = () => api.get('/api/drivers').then(r => r.data);
export const getDriver = id => api.get(`/api/drivers/${id}`).then(r => r.data);
export const getDriverResults = id => api.get(`/api/drivers/${id}/results`).then(r => r.data);
