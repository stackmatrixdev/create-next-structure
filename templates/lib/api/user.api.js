/**
 * User API Service
 * Responsibility: User-related API calls
 */

import apiClient from "./apiClient";

export const userApi = {
  /**
   * Get all users with pagination
   */
  getUsers: async (params = {}) => {
    return apiClient.get("/users", params);
  },

  /**
   * Get user by ID
   */
  getUserById: async (id) => {
    return apiClient.get(`/users/${id}`);
  },

  /**
   * Create user
   */
  createUser: async (userData) => {
    return apiClient.post("/users", userData);
  },

  /**
   * Update user
   */
  updateUser: async (id, userData) => {
    return apiClient.put(`/users/${id}`, userData);
  },

  /**
   * Delete user
   */
  deleteUser: async (id) => {
    return apiClient.delete(`/users/${id}`);
  },
};
