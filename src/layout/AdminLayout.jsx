// src/layout/AdminLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "../components/Admin/AdminSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AdminLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[linear-gradient(180deg,#f8f2e8_0%,#efe3d2_100%)]">
        {/* Sidebar */}
        <AdminSidebar />

        {/* Main Content */}
        <main className="ml-0 min-w-0 flex-1 overflow-x-hidden p-3 pt-16 md:ml-72 md:p-5 md:pt-5 transition-all">
          <div className="min-h-[calc(100vh-2rem)] rounded-[28px] border border-white/70 bg-white/72 shadow-[0_24px_70px_rgba(58,42,23,0.08)] backdrop-blur-md">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
