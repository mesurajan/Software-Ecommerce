import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Menu, X, LayoutDashboard, Users, BarChart3, PhoneCall,
  ClipboardList, FileText, Database, Shield, Bell, LogOut,
  Images, PackageSearch, UserCog, UserCheck
} from "lucide-react";
import {
  SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarHeader
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

export function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [isOpen, setIsOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || "guest";

  const isActive = (path) => currentPath.startsWith(path);

  const getNavCls = (active) =>
    active
      ? "bg-[linear-gradient(90deg,rgba(180,123,57,0.26),rgba(180,123,57,0.08))] text-white font-medium border-r-2 border-[#d6b07a] shadow-sm"
      : "hover:bg-white/8 hover:text-white text-[#d9d1c5]";

  const menuItems = [
    {
      title: "Overview",
      items: [
        { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
        { title: "Analytics", url: "/admin/analytics", icon: BarChart3 }
      ]
    },
    ...(role === "admin"
      ? [
          {
            title: "User Management",
            items: [
              { title: "All User List", url: "/admin/users", icon: Users },
              { title: "Customers List", url: "/admin/customers", icon: UserCheck },
              { title: "Sellers List", url: "/admin/sellers", icon: UserCog }
            ]
          }
        ]
      : []),
    {
      title: "Product Management",
      items: [
        { title: "Add Products", url: "/admin/products", icon: ClipboardList },
        ...(role === "admin"
          ? [{ title: "Product Approval", url: "/admin/approval", icon: ClipboardList }]
          : [])
      ]
    },
    {
      title: "Orders & Sales",
      items: [
        { title: "All Orders", url: "/admin/orders", icon: ClipboardList },
        { title: "Returns / Refund Requests", url: "/admin/refunds", icon: ClipboardList },
        { title: "Delivery Management", url: "/admin/delivery", icon: ClipboardList }
      ]
    },
    {
      title: "Contact",
      items: [
        { title: "All Contacts", url: "/admin/contacts", icon: PhoneCall },
        { title: "Contact Analytics", url: "/admin/complaintsanalytics", icon: BarChart3 }
      ]
    },
    {
      title: "Billing & Payments",
      items: [
        { title: "Bills Management", url: "/admin/bills", icon: FileText },
        { title: "Billing Analytics", url: "/admin/billinganalytics", icon: BarChart3 }
      ]
    },
    ...(role === "admin"
      ? [
          {
            title: "Home Management",
            items: [
              { title: "Banner One", url: "/admin/banners", icon: LayoutDashboard },
              { title: "Sliders", url: "/admin/slider", icon: Images },
              { title: "Latest Products", url: "/admin/latestproduct", icon: PackageSearch },
              { title: "Discount Item", url: "/admin/discountitem", icon: PackageSearch },
              { title: "Top Categories", url: "/admin/topcategories", icon: PackageSearch },
              { title: "Categories", url: "/admin/categories", icon: ClipboardList },
              { title: "Trending Products", url: "/admin/trendingproducts", icon: ClipboardList }
            ]
          }
        ]
      : []),
    {
      title: "System & Security",
      items: [
        { title: "System Health", url: "/admin/system", icon: Database },
        { title: "Security", url: "/admin/security", icon: Shield },
        { title: "Notifications", url: "/admin/notifications", icon: Bell }
      ]
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="flex relative min-h-screen">
      {/* Mobile Burger */}
      <button
        className="p-2 md:hidden fixed top-4 left-4 z-50 bg-primary text-white rounded-xl shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-56 md:w-72 bg-[linear-gradient(180deg,#1e312a_0%,#233a32_55%,#5f4732_100%)] shadow-xl transform transition-transform duration-300 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 flex flex-col`}
      >
        {/* Header (fixed) */}
        <SidebarHeader className="border-b border-white/10 p-4 sticky top-0 z-10 bg-[rgba(19,31,27,0.55)] backdrop-blur">
          <h2 className="text-2xl font-bold text-white">Hekto Furniture</h2>
          <p className="text-xs text-[#e0cfb4]">
            {role === "admin" ? "Admin Portal" : "Seller Portal"}
          </p>
        </SidebarHeader>

        {/* Content (scrollable) */}
        <div className="flex-1 overflow-y-auto">
          <SidebarContent className="px-2 py-4">
            {menuItems.map((group, groupIndex) => (
              <SidebarGroup key={groupIndex} className="mb-6">
                <SidebarGroupLabel className="text-xs font-semibold uppercase mb-2 text-[#e0cfb4]">
                  {group.title}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item, i) => (
                      <SidebarMenuItem key={i}>
                        <SidebarMenuButton asChild>
                          <NavLink
                            to={item.url}
                            className={`${getNavCls(isActive(item.url))} flex items-center space-x-3 px-3 py-2 rounded-md`}
                          >
                            <item.icon className="h-5 w-5" />
                            <span className="text-sm">{item.title}</span>
                            {item.badge && (
                              <Badge
                                variant="secondary"
                                className="ml-auto text-xs bg-[#b47b39] text-[#1f1812]"
                              >
                                {item.badge}
                              </Badge>
                            )}
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
        </div>

        {/* Logout (fixed) */}
        <div className="p-4 border-t border-white/10 sticky bottom-0 bg-[rgba(19,31,27,0.55)] backdrop-blur z-10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20 rounded-md"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
