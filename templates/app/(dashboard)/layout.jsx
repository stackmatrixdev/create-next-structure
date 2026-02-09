/**
 * Dashboard Layout
 * Responsibility: Protected layout with header and sidebar
 */

"use client";

import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { withAuth } from "@/components/auth/withAuth";

function DashboardLayout({ children }) {
  return (
    <div className="app-layout">
      <Header />
      <div className="layout-content">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

export default withAuth(DashboardLayout);
