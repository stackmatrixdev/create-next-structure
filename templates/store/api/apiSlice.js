/**
 * RTK Query API Slice with Auto Token Refresh
 * Responsibility: Base API configuration with automatic token refresh on 401
 *
 * USAGE GUIDE:
 * - This is the base API slice that handles all API calls
 * - Automatically adds Authorization header with access token
 * - Automatically refreshes token when it expires (401 error)
 * - All other API services extend from this base
 *
 * HOW IT WORKS:
 * 1. Request sent with access token
 * 2. If 401 error received, automatically tries to refresh token
 * 3. If refresh successful, retries original request
 * 4. If refresh fails, logs out user
 */

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { updateAccessToken, logout } from "../slices/authSlice";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

// Base query with auth token
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken;

    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

// Base query with re-authentication (token refresh)
const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // If we get a 401 error, try to refresh the token
  if (result?.error?.status === 401) {
    console.log("Token expired, attempting to refresh...");

    const refreshToken = api.getState().auth.refreshToken;

    if (refreshToken) {
      // Try to get a new access token
      const refreshResult = await baseQuery(
        {
          url: "/auth/refresh",
          method: "POST",
          body: { refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult?.data) {
        // Store the new access token
        const { accessToken } = refreshResult.data;
        api.dispatch(updateAccessToken(accessToken));

        console.log(
          "Token refreshed successfully, retrying original request..."
        );

        // Retry the original request with new token
        result = await baseQuery(args, api, extraOptions);
      } else {
        // Refresh token failed - logout user
        console.log("Token refresh failed, logging out...");
        api.dispatch(logout());

        // Redirect to login page
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
      }
    } else {
      // No refresh token available - logout user
      api.dispatch(logout());

      // Redirect to login page
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
  }

  return result;
};

// Create the API slice
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Auth"], // Add more tag types as needed
  endpoints: (builder) => ({}), // Endpoints will be injected from other files
});
