/**
 * Public Route HOC (Redux Version)
 * Responsibility: Restrict access to non-authenticated users only
 *
 * USAGE GUIDE:
 * - Wrap any component that should only be accessible to non-authenticated users
 * - Automatically redirects to dashboard if user is authenticated
 * - Perfect for login, register, forgot password pages
 *
 * EXAMPLE:
 * ```jsx
 * import { withPublic } from '@/components/auth/withPublic';
 *
 * function LoginPage() {
 *   return <div>Login Form</div>;
 * }
 *
 * export default withPublic(LoginPage);
 * ```
 */

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "@/store/slices/authSlice";

/**
 * Higher-order component that protects routes for non-authenticated users
 * Redirects to dashboard if user is already logged in
 */
export const withPublic = (Component, redirectTo = "/dashboard") => {
  return function PublicRoute(props) {
    const router = useRouter();
    const isAuthenticated = useSelector(selectIsAuthenticated);

    useEffect(() => {
      if (isAuthenticated) {
        router.push(redirectTo);
      }
    }, [isAuthenticated, router]);

    if (isAuthenticated) {
      return null;
    }

    return <Component {...props} />;
  };
};
