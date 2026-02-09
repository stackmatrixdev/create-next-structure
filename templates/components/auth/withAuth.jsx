/**
 * Protected Route HOC (Redux Version)
 * Responsibility: Restrict access to authenticated users only
 *
 * USAGE GUIDE:
 * - Wrap any component that requires authentication
 * - Automatically redirects to login if user is not authenticated
 *
 * EXAMPLE:
 * ```jsx
 * import { withAuth } from '@/components/auth/withAuth';
 *
 * function DashboardPage() {
 *   return <div>Protected Dashboard</div>;
 * }
 *
 * export default withAuth(DashboardPage);
 * ```
 */

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectIsAuthenticated, selectToken } from "@/store/slices/authSlice";
import Loading from "@/components/ui/Loading";

/**
 * Higher-order component that protects routes requiring authentication
 */
export const withAuth = (Component) => {
  return function ProtectedRoute(props) {
    const router = useRouter();
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const token = useSelector(selectToken);

    useEffect(() => {
      if (!isAuthenticated && !token) {
        router.push("/login");
      }
    }, [isAuthenticated, token, router]);

    if (!isAuthenticated || !token) {
      return <Loading />;
    }

    return <Component {...props} />;
  };
};
