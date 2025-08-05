// services/auth.js
import api from './axiosInstance';
import * as SecureStore from 'expo-secure-store';

// تسجيل الدخول
export const login = async (username, password) => {
  try {
    const res = await api.post('/mobile/login', { username, password });
    if (res.data?.token && isValidToken(res.data.token)) {
  await SecureStore.setItemAsync('access_token', res.data.token);
}

    return { success: true, data: res.data };
  } catch (error) {
    return { success: false, error: error.response?.data?.message || 'Login failed' };
  }
};

// التسجيل
export const register = async (username, password) => {
  try {
    const res = await api.post('/mobile/register', { username, password });
  if (res.data?.token && isValidToken(res.data.token)) {
  await SecureStore.setItemAsync('access_token', res.data.token);
}

    return { success: true, data: res.data };
  } catch (error) {
    return { success: false, error: error.response?.data?.message || 'Register failed' };
  }
};

// تسجيل الخروج
export const logout = async () => {
  try {
    await SecureStore.deleteItemAsync('access_token');
  } catch (error) {
    console.error('خطأ أثناء حذف التوكن:', error);
  }
};
