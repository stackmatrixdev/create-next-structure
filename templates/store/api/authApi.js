/**
 * Auth API Service using RTK Query
 * Responsibility: Handle all authentication-related API calls
 *
 * USAGE GUIDE:
 * - Import: import { useLoginMutation, useRegisterMutation, useLogoutMutation, useGetCurrentUserQuery } from '@/store/api/authApi'
 * - In component: const [login, { isLoading, error }] = useLoginMutation()
 * - Call mutation: await login({ email, password }).unwrap()
 *
 * EXAMPLE:
 * ```jsx
 * const [login, { isLoading }] = useLoginMutation();
 *
 * const handleLogin = async (credentials) => {
 *   try {
 *     const result = await login(credentials).unwrap();
 *     // Success - user is automatically logged in
 *     router.push('/dashboard');
 *   } catch (error) {
 *     // Handle error
 *     console.error('Login failed:', error);
 *   }
 * };
 * ```
 */

import { apiSlice } from "./apiSlice";
import { setCredentials, logout as logoutAction } from "../slices/authSlice";

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // Store user data and tokens in Redux store
          dispatch(
            setCredentials({
              user: data.user,
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
            })
          );
        } catch (error) {
          console.error("Login error:", error);
        }
      },
      invalidatesTags: ["Auth"],
    }),

    // Register
    register: builder.mutation({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // Store user data and tokens in Redux store
          dispatch(
            setCredentials({
              user: data.user,
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
            })
          );
        } catch (error) {
          console.error("Register error:", error);
        }
      },
      invalidatesTags: ["Auth"],
    }),

    // Logout
    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
          console.error("Logout error:", error);
        } finally {
          // Clear auth state regardless of API success
          dispatch(logoutAction());
        }
      },
      invalidatesTags: ["Auth", "User"],
    }),

    // Get current user
    getCurrentUser: builder.query({
      query: () => "/auth/me",
      providesTags: ["User"],
    }),

    // Refresh token (usually called automatically by baseQueryWithReauth)
    refreshToken: builder.mutation({
      query: (refreshToken) => ({
        url: "/auth/refresh",
        method: "POST",
        body: { refreshToken },
      }),
    }),

    // Forgot password
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: { email },
      }),
    }),

    // Reset password
    resetPassword: builder.mutation({
      query: ({ token, password }) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: { token, password },
      }),
    }),

    // Change password
    changePassword: builder.mutation({
      query: ({ oldPassword, newPassword }) => ({
        url: "/auth/change-password",
        method: "POST",
        body: { oldPassword, newPassword },
      }),
    }),
  }),
});

// Export hooks for usage in components
export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useRefreshTokenMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;
