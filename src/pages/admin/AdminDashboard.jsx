import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Bell,
  ClipboardList,
  DollarSign,
  Images,
  LayoutDashboard,
  PackageSearch,
  RefreshCcw,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart as RechartsBarChart,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";

function AdminDashboard() {
  const incomeData = [
    { month: "Jan", income: 4000 },
    { month: "Feb", income: 3000 },
    { month: "Mar", income: 5000 },
    { month: "Apr", income: 2500 },
    { month: "May", income: 6000 },
  ];

  const usersData = [
    { month: "Jan", users: 800 },
    { month: "Feb", users: 1200 },
    { month: "Mar", users: 1800 },
    { month: "Apr", users: 2200 },
    { month: "May", users: 2800 },
  ];

  const sessionsData = [
    { name: "Desktop", value: 400 },
    { name: "Mobile", value: 300 },
    { name: "Tablet", value: 200 },
  ];

  const COLORS = ["#234038", "#b47b39", "#7d5a43"];
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user?.role === "admin";

  const homeManagementItems = [
    { title: "Banner One", description: "Update the main hero banner content.", url: "/admin/banners", icon: LayoutDashboard },
    { title: "Slider Visuals", description: "Manage secondary homepage slider cards.", url: "/admin/slider", icon: Images },
    { title: "Latest Products", description: "Control latest products section config.", url: "/admin/latestproduct", icon: PackageSearch },
    { title: "Trending Products", description: "Manage trending section entries and limits.", url: "/admin/trendingproducts", icon: ClipboardList },
    { title: "Discount Item", description: "Maintain featured discount callouts.", url: "/admin/discountitem", icon: Bell },
    { title: "Top Categories", description: "Configure top category home modules.", url: "/admin/topcategories", icon: PackageSearch },
    { title: "Categories", description: "Create and maintain storefront categories.", url: "/admin/categories", icon: ClipboardList },
  ];

  return (
    <AdminPage
      title="Dashboard"
      description="Monitor the storefront, operational activity, and homepage merchandising from one premium control surface."
      stats={[
        { icon: Users, label: "Total Users", value: "1,235", hint: "registered" },
        { icon: DollarSign, label: "Total Income", value: "$56k", hint: "gross" },
        { icon: ClipboardList, label: "Pending Items", value: "1,120", hint: "needs review" },
        { icon: RefreshCcw, label: "New Updates", value: "89", hint: "recent" },
        { icon: Activity, label: "Active Sessions", value: "342", hint: "live now" },
      ]}
    >
      {isAdmin && (
        <AdminSection
          title="Home Management"
          description="Admin-only control for homepage sections and merchandising modules."
          action={<p className="text-xs uppercase tracking-[0.22em] text-[#8a633d]">CRUD enabled</p>}
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {homeManagementItems.map((item) => (
              <Link
                key={item.title}
                to={item.url}
                className="premium-panel group flex h-full flex-col justify-between p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(60,40,20,0.10)]"
              >
                <div>
                  <div className="mb-4 inline-flex rounded-2xl bg-[#f1e6d8] p-3 text-[#8a633d]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#6d5f4b]">{item.description}</p>
                </div>
                <span className="mt-5 text-sm font-medium text-[#8a633d] transition group-hover:text-primary">
                  Open manager
                </span>
              </Link>
            ))}
          </div>
        </AdminSection>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="premium-panel p-6">
          <h2 className="mb-4 text-lg font-semibold text-primary">Monthly Income</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsBarChart data={incomeData}>
              <XAxis dataKey="month" stroke="#6d5f4b" />
              <YAxis stroke="#6d5f4b" />
              <Tooltip />
              <Bar dataKey="income" fill="#b47b39" radius={[10, 10, 0, 0]} />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>

        <div className="premium-panel p-6">
          <h2 className="mb-4 text-lg font-semibold text-primary">User Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={usersData}>
              <XAxis dataKey="month" stroke="#6d5f4b" />
              <YAxis stroke="#6d5f4b" />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#234038" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="premium-panel p-6 xl:col-span-2">
          <h2 className="mb-4 text-lg font-semibold text-primary">Session Distribution</h2>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie data={sessionsData} dataKey="value" outerRadius={110} label>
                {sessionsData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AdminPage>
  );
}

export default AdminDashboard;
