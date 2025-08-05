import api from './axiosInstance';

export const getProducts = async (config = {}) => {
  const { access_token, headers = {}, ...restConfig } = config;

  try {
    const response = await api.request({
      method: 'GET',
      url: '/mobile/products',
      ...restConfig,
      headers: {
        ...(access_token && { Authorization: `Bearer ${access_token}` }),
        ...headers,
      },
    });
    return { success: true, data: response.data };
  } catch (error) { 
    console.log(' access token المرسل مباشرة:', access_token);
    console.error(' فشل في جلب المنتجات:', error.response?.data || error.message);
   
    return {
      success: false,
      error: error.response?.data?.message || 'حدث خطأ أثناء جلب المنتجات',
    };
  }
};
