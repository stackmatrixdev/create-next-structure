/**
 * Header Component
 * Responsibility: App header with user menu
 */

"use client";

import { useAuth } from "@/contexts/AuthContext";

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="app-title">App Name</h1>

        <nav className="header-nav">
          {user && (
            <div className="user-menu">
              <span>{user.email}</span>
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
