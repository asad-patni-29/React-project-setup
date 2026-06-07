/**
 * API Middleware - Axios Configuration
 * Handles HTTP requests with interceptors for authentication and error handling
 */

import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { toast } from 'react-toastify';
import { API_CONFIG, HTTP_STATUS } from '@/constants';
import { getAuthToken, removeAuthToken } from '@/utils';

/**
 * Create Axios Instance with base configuration
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * Adds authorization token to every request
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAuthToken();
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (import.meta.env.DEV) {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, config);
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles global error responses
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response in development
    if (import.meta.env.DEV) {
      console.log(`✅ API Response: ${response.config.url}`, response);
    }

    return response;
  },
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;

    // Handle different error status codes
    switch (status) {
      case HTTP_STATUS.UNAUTHORIZED:
        toast.error('Unauthorized! Please login again.');
        removeAuthToken();
        // Redirect to login page
        window.location.href = '/login';
        break;

      case HTTP_STATUS.FORBIDDEN:
        toast.error('Access forbidden! You do not have permission.');
        break;

      case HTTP_STATUS.NOT_FOUND:
        toast.error('Resource not found!');
        break;

      case HTTP_STATUS.INTERNAL_SERVER_ERROR:
        toast.error('Server error! Please try again later.');
        break;

      default:
        if (error.code === 'ECONNABORTED') {
          toast.error('Request timeout! Please check your connection.');
        } else if (error.code === 'ERR_NETWORK') {
          toast.error('Network error! Please check your internet connection.');
        } else {
          toast.error(message || 'An error occurred!');
        }
    }

    // Log error in development
    if (import.meta.env.DEV) {
      console.error('❌ API Error:', {
        status,
        message,
        url: error.config?.url,
        method: error.config?.method,
      });
    }

    return Promise.reject(error);
  }
);

export default apiClient;
