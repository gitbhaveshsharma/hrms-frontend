import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle backend's response format
// Backend returns: { success: true, data: {...}, message: "..." }
// Or on error: { success: false, error: "...", status_code: 400 }
api.interceptors.response.use(
  (response) => {
    // Return the full response data which includes success, data, message
    return response.data;
  },
  (error) => {
    // Handle error responses from backend
    if (error.response && error.response.data) {
      // Backend error format: { success: false, error: "...", status_code: 400 }
      const errorData = error.response.data;
      throw {
        success: false,
        error: errorData.error || errorData.detail || "An error occurred",
        status_code: errorData.status_code || error.response.status,
      };
    }

    // Network error or other issues
    if (error.code === "ECONNABORTED") {
      throw {
        success: false,
        error: "Request timeout. Please try again.",
        status_code: 408,
      };
    }

    if (!error.response) {
      throw {
        success: false,
        error: "Network error. Please check your connection.",
        status_code: 0,
      };
    }

    throw {
      success: false,
      error: "An unexpected error occurred",
      status_code: 500,
    };
  },
);

// Health check function
export const checkHealth = async () => {
  return await api.get("/health");
};

export default api;
