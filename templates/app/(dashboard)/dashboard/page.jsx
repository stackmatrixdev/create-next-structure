/**
 * Dashboard Page (Redux Version)
 * Responsibility: Main dashboard view with Redux state
 *
 * FEATURES:
 * - Uses Redux to access user data
 * - Shows current user information
 */

"use client";

import { useSelector } from "react-redux";
import { selectCurrentUser } from "@/store/slices/authSlice";

export default function DashboardPage() {
  const user = useSelector(selectCurrentUser);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome, {user?.email || user?.name || "User"}</p>
      <div className="user-info">
        {user && (
          <>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Role:</strong> {user.role || "N/A"}
            </p>
            <p>
              <strong>ID:</strong> {user.id || user._id}
            </p>
          </>
        )}
      </div>
      {/* Add dashboard content here */}
    </div>
  );
}
