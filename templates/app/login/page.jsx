/**
 * Login Page (Redux Version)
 * Responsibility: User login form with Redux & RTK Query
 *
 * FEATURES:
 * - Uses Redux for state management
 * - Uses RTK Query for API calls
 * - Auto-redirects on successful login
 * - Protected with withPublic HOC
 */

"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { withPublic } from "@/components/auth/withPublic";
import { Button, Input } from "@/components/ui";

function LoginPage() {
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(formData);
      // Auto-redirects to /dashboard on success
    } catch (err) {
      setError(err?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
          {error && <div className="error">{error}</div>}
          <Button type="submit" loading={isLoading}>
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}

export default withPublic(LoginPage);
