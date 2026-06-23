import axios from 'axios';

// Create central Axios client
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.vanguard-flags.dev/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request Interceptor: Inject JWT Token automatically
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('vanguard_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle API responses, formatting, and errors
axiosInstance.interceptors.response.use(
  (response) => {
    // Return the data directly to simplify consumption
    return response.data;
  },
  (error) => {
    // Custom error format to make it easy for frontend components
    const customError = {
      message: 'An unexpected error occurred.',
      status: error.response?.status || 500,
      data: error.response?.data || null,
      code: error.code || 'UNKNOWN_ERROR',
    };

    if (error.response) {
      const { status, data } = error.response;
      
      // Override message if backend sent a specific detail
      customError.message = data?.message || data?.error || error.message;

      // Handle 401 Unauthorized globally (Token expired / invalid)
      if (status === 401) {
        localStorage.removeItem('vanguard_token');
        localStorage.removeItem('vanguard_user');
        
        // Dispatch custom event to trigger logout reset inside React state
        window.dispatchEvent(new Event('auth-unauthorized'));
      }

      // Handle 403 Forbidden
      if (status === 403) {
        customError.message = 'Access Denied: You do not have sufficient permissions.';
      }

      // Handle 500 Server Errors
      if (status === 500) {
        customError.message = 'System Error: An internal server error occurred. Please try again later.';
      }
    } else if (error.request) {
      // The request was made but no response was received
      customError.message = 'Server is unreachable. Please check your connection.';
    }

    return Promise.reject(customError);
  }
);

export default axiosInstance;
