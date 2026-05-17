import React, { useEffect, useState } from "react";
import axios from "axios";
import UserTable from "../../components/Admin/UserTable";
import AdminPage from "../../components/Admin/AdminPage";
import { UserCheck, Users } from "lucide-react";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${BACKEND_URL}/api/auth/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Filter only customers
      const customerList = res.data.filter(u => u.role === "user");
      setCustomers(customerList);
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Calculate new customers in the last 7 days
  const newCustomersCount = customers.filter(u => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return new Date(u.createdAt) >= sevenDaysAgo;
  }).length;

  return (
    <AdminPage
      title="Customer list"
      description="Track customer growth and manage buyer accounts with the same tools used across the rest of the admin workspace."
      stats={[
        { icon: Users, label: "Total customers", value: customers.length, hint: "all buyers" },
        { icon: UserCheck, label: "New in 7 days", value: newCustomersCount, hint: "recent signups" },
      ]}
    >
      <UserTable title="All Customers" data={customers} refreshData={fetchCustomers} />
    </AdminPage>
  );
}

export default AdminCustomers;
