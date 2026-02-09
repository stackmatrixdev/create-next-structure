/**
 * Custom Hook: useAuth
 * Responsibility: Provide authentication state and methods
 *
 * USAGE GUIDE:
 * - Import: import { useAuth } from '@/hooks/useAuth'
 * - In component: const { user, isAuthenticated, login, logout, register } = useAuth()
 *
 * EXAMPLE:
 * ```jsx
 * const { user, isAuthenticated, login, logout, isLoading } = useAuth();
 *
 * const handleLogin = async (credentials) => {
 *   try {
 *     await login(credentials);
 *     // Success - automatically redirects
 *   } catch (error) {
 *     console.error('Login failed:', error);
 *   }
 * };
 * ```
 */

"use client";

import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectToken,
  logout as logoutAction,
} from "@/store/slices/authSlice";
import {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
} from "@/store/api/authApi";

export const useAuth = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const token = useSelector(selectToken);

  const [loginMutation, { isLoading: isLoggingIn }] = useLoginMutation();
  const [registerMutation, { isLoading: isRegistering }] =
    useRegisterMutation();
  const [logoutMutation, { isLoading: isLoggingOut }] = useLogoutMutation();

  const login = async (credentials) => {
    try {
      const result = await loginMutation(credentials).unwrap();
      router.push("/dashboard");
      return result;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const result = await registerMutation(userData).unwrap();
      router.push("/dashboard");
      return result;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      dispatch(logoutAction());
      router.push("/login");
    }
  };

  return {
    user,
    isAuthenticated,
    token,
    login,
    register,
    logout,
    isLoading: isLoggingIn || isRegistering || isLoggingOut,
  };
};
