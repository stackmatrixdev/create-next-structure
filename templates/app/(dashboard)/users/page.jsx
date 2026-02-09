/**
 * Users Page (Redux Version with RTK Query)
 * Responsibility: Display and manage users using RTK Query
 *
 * FEATURES:
 * - Automatic data fetching with RTK Query
 * - Built-in caching and refetching
 * - Loading and error states handled automatically
 * - No manual useState or useEffect needed!
 *
 * USAGE EXAMPLE:
 * - Data is automatically fetched when component mounts
 * - Refetch manually: refetch()
 * - Access loading state: isLoading
 * - Access error state: error
 */

"use client";

import { useGetUsersQuery } from "@/store/api/userApi";
import { Loading, ErrorDisplay } from "@/components/ui";

export default function UsersPage() {
  // RTK Query automatically handles fetching, caching, and state
  const { data, isLoading, error, refetch } = useGetUsersQuery({
    page: 1,
    limit: 10,
  });

  if (isLoading) return <Loading />;
  if (error)
    return (
      <ErrorDisplay
        error={error.data?.message || "Failed to load users"}
        onRetry={refetch}
      />
    );

  const users = data?.users || data?.data || [];

  return (
    <div className="users-page">
      <div className="users-header">
        <h1>Users</h1>
        <button onClick={refetch}>Refresh</button>
      </div>
      <div className="users-list">
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map((user) => (
            <div key={user._id || user.id} className="user-card">
              <p>
                <strong>{user.name || user.email}</strong>
              </p>
              <p>{user.email}</p>
              <span>{user.role || "User"}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
