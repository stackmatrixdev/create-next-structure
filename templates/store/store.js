/**
 * Redux Store Configuration
 * Responsibility: Configure Redux store with middleware and reducers
 *
 * USAGE GUIDE:
 * - This is the main Redux store configuration
 * - All slices and API services are automatically configured
 * - The store is wrapped in the root layout
 */

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import { apiSlice } from "./api/apiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // Add the RTK Query API reducer
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling, and other features of RTK Query
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
