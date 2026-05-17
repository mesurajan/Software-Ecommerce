import React, { useEffect, useState } from "react";
import axios from "axios";
import UserTable from "../../components/Admin/UserTable";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";
import { Plus, Store, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function AdminSellers() {
  const [sellers, setSellers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    age: "",
    role: "seller",
  });

  const fetchSellers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${BACKEND_URL}/api/auth/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // ✅ Only sellers
      setSellers(res.data.filter((u) => u.role === "seller"));
    } catch (err) {
      console.error("Error fetching sellers:", err);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleAddSeller = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${BACKEND_URL}/api/auth/signup`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShowForm(false);
      setFormData({ name: "", email: "", password: "", phone: "", address: "", age: "", role: "seller" });
      fetchSellers();
    } catch (err) {
      console.error("Error adding seller:", err);
      alert("Failed to add seller");
    }
  };

  return (
    <AdminPage
      title="Seller management"
      description="Add new sellers and manage existing partner accounts without losing the current signup-based workflow."
      action={
        <Button onClick={() => setShowForm(!showForm)} className="rounded-2xl bg-white/12 text-white hover:bg-white/20">
          <Plus className="mr-2 h-4 w-4" />
          {showForm ? "Close form" : "Add seller"}
        </Button>
      }
      stats={[
        { icon: Store, label: "Total sellers", value: sellers.length, hint: "active partners" },
        {
          icon: UserCog,
          label: "New in 7 days",
          value: sellers.filter((s) => {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            return new Date(s.createdAt) >= sevenDaysAgo;
          }).length,
          hint: "recently added",
        },
      ]}
    >
      {showForm ? (
        <AdminSection title="Add seller" description="Create a seller account using the same backend signup endpoint already wired into the project.">
          <form onSubmit={handleAddSeller} className="grid gap-4 md:grid-cols-2">
            <Input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="h-12 rounded-2xl bg-white/80" />
            <Input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="h-12 rounded-2xl bg-white/80" />
            <Input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required className="h-12 rounded-2xl bg-white/80" />
            <Input type="text" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="h-12 rounded-2xl bg-white/80" />
            <Input type="text" placeholder="Address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="h-12 rounded-2xl bg-white/80" />
            <Input type="number" placeholder="Age" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} className="h-12 rounded-2xl bg-white/80" />
            <div className="md:col-span-2">
              <Button type="submit" className="rounded-2xl bg-primary px-6 text-white hover:bg-[#1d322b]">
                Save Seller
              </Button>
            </div>
          </form>
        </AdminSection>
      ) : null}

      <UserTable title="All Sellers" data={sellers} refreshData={fetchSellers} />
    </AdminPage>
  );
}

export default AdminSellers;
