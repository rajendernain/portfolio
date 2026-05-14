import axios from "axios";

// Create axios instance
const axiosInstance = axios.create({
    baseURL: "/api",
    withCredentials: true, // Important for cookies
    headers: {
        'Content-Type': 'application/json',
    },
});

// Response interceptor to handle 401 errors
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid - redirect to login
            if (typeof window !== "undefined") {
                window.location.href = "/auth/login?expired=true";
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;