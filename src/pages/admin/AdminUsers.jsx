import React, { useEffect, useState } from "react";
import axios from "axios";
import UserTable from "../../components/Admin/UserTable";
import { Users, UserCheck, UserCog } from "lucide-react";
import AdminPage from "../../components/Admin/AdminPage";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${BACKEND_URL}/api/auth/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <AdminPage
      title="User management"
      description="Review, update, and maintain all account types from a single control surface."
      stats={[
        { icon: Users, label: "Total users", value: users.length, hint: "all roles" },
        { icon: UserCheck, label: "Customers", value: users.filter((u) => u.role === "user").length, hint: "buyers" },
        { icon: UserCog, label: "Sellers", value: users.filter((u) => u.role === "seller").length, hint: "partners" },
      ]}
    >
      <UserTable title="All Users" data={users} refreshData={fetchUsers} />
    </AdminPage>
  );
}

export default AdminUsers;
