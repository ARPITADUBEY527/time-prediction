import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log('Making request to:', config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log('Response received:', response);
    return response;
  },
  (error) => {
    console.error('API error:', error);
    return Promise.reject(error);
  }
);

export const predictDeliveryTime = async (formData) => {
  try {
    const response = await apiClient.post('/predict', {
      restaurantAddress: formData.restaurantAddress,
      deliveryAddress: formData.deliveryAddress,
      prepTime: formData.prepTime,
      trafficLevel: formData.trafficLevel,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default apiClient;
