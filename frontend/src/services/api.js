import axios from 'axios';
import { stackClientApp } from './client';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api` || 'http://localhost:3001/api',
});

// Interceptor to add access token to requests
api.interceptors.request.use(async (config) => {
  const user = await stackClientApp.getUser();
  console.log("user: ", user);
  if (user) {
    const auth = await user.getAuthJson();
    if (auth && auth.accessToken) {
      config.headers['x-stack-access-token'] = auth.accessToken;
    }
  }
  return config;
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
