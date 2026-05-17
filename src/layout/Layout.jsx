import React from "react";
import { Outlet } from "react-router";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";


function Layout() {

  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <main className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,rgba(180,123,57,0.12),transparent_60%)]" />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
