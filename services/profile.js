// services/profile.js
import api from './axiosInstance';

export const getProfile = async () => {
  try {
    const res = await api.get('/mobile/profile');
    return { success: true, data: res.data };
  } catch (error) {
    console.error('خطأ في جلب الملف الشخصي:', error);
    return { success: false, error: error.response?.data?.message || 'Failed to fetch profile' };
  }
};
