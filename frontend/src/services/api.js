import axios from 'axios';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api` || 'http://localhost:3001/api',
});

export const aiService = {
  getSettings: () => api.get('/ai/settings'),
  saveSettings: (settings) => api.post('/ai/settings', settings),
  generate: (description) => api.post('/ai/generate', { page_description: description }),
};

export const exportService = {
  export: (format, ids) => api.post('/export', { format, ids }, { responseType: 'blob' }),
};

export default api;
