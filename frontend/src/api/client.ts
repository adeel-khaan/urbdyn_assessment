import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api/v1",
  headers: {
    "Content-Type": "application/json",
    "User-Name": import.meta.env.VITE_USER_NAME || "demo.user",
    "User-Email": import.meta.env.VITE_USER_EMAIL || "demo.user@megacorp.com",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.errors ||
      error.response?.data?.detail ||
      "An unexpected error occurred.";
    return Promise.reject(
      typeof message === "string" ? new Error(message) : error
    );
  }
);

export default apiClient;
