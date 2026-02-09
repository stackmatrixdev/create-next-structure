/**
 * Auth API Service
 * Responsibility: Authentication-related API calls
 */

import apiClient from "./apiClient";

export const authApi = {
  /**
   * Login user
   */
  login: async (credentials) => {
    return apiClient.post("/auth/login", credentials);
  },

  /**
   * Register user
   */
  register: async (userData) => {
    return apiClient.post("/auth/register", userData);
  },

  /**
   * Get current user
   */
  getCurrentUser: async () => {
    return apiClient.get("/auth/me");
  },

  /**
   * Logout user
   */
  logout: async () => {
    return apiClient.post("/auth/logout");
  },
};
