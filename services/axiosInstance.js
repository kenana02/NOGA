// services/axiosInstance.js
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const api = axios.create({
  baseURL: 'https://noga-r0ln.onrender.com',
});

api.interceptors.request.use(async (config) => {
  if (config.url === '/mobile/login' || config.url === '/mobile/register') {
    return config;
  }

  try {
    const token = await SecureStore.getItemAsync('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error('خطأ أثناء قراءة التوكن:', error);
  }

  return config;
}, (error) => Promise.reject(error));

export default api;
