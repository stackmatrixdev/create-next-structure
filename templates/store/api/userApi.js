/**
 * User API Service using RTK Query
 * Responsibility: Handle all user-related API calls
 *
 * USAGE GUIDE:
 * - Import: import { useGetUsersQuery, useGetUserByIdQuery, useUpdateUserMutation } from '@/store/api/userApi'
 * - In component: const { data: users, isLoading, error } = useGetUsersQuery()
 * - With params: const { data: user } = useGetUserByIdQuery(userId)
 *
 * EXAMPLE:
 * ```jsx
 * const { data: users, isLoading, error, refetch } = useGetUsersQuery({ page: 1, limit: 10 });
 *
 * const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
 *
 * const handleUpdate = async (userId, userData) => {
 *   try {
 *     await updateUser({ id: userId, ...userData }).unwrap();
 *     // Success
 *   } catch (error) {
 *     // Handle error
 *   }
 * };
 * ```
 */

import { apiSlice } from "./apiSlice";

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get all users (with pagination and filters)
    getUsers: builder.query({
      query: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return `/users${queryString ? `?${queryString}` : ""}`;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.users.map(({ id }) => ({ type: "User", id })),
              { type: "User", id: "LIST" },
            ]
          : [{ type: "User", id: "LIST" }],
    }),

    // Get single user by ID
    getUserById: builder.query({
      query: (id) => `/users/${id}`,
      providesTags: (result, error, id) => [{ type: "User", id }],
    }),

    // Create new user
    createUser: builder.mutation({
      query: (userData) => ({
        url: "/users",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),

    // Update user
    updateUser: builder.mutation({
      query: ({ id, ...userData }) => ({
        url: `/users/${id}`,
        method: "PUT",
        body: userData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "User", id }],
    }),

    // Delete user
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),

    // Update user profile
    updateProfile: builder.mutation({
      query: (userData) => ({
        url: "/users/profile",
        method: "PUT",
        body: userData,
      }),
      invalidatesTags: ["User"],
    }),

    // Upload user avatar
    uploadAvatar: builder.mutation({
      query: (formData) => ({
        url: "/users/avatar",
        method: "POST",
        body: formData,
        // Don't set Content-Type header, let browser set it for FormData
        headers: {},
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
} = userApi;
