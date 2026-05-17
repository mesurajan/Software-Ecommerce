import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";
import { FolderTree, Plus, Save, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  // helper to get token (adjust according to your auth flow)
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token"); // assumes login stored token
    return {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "Content-Type": "application/json",
      },
    };
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/categories`, getAuthHeaders());
      setCategories(res.data);
    } catch (err) {
      console.error("Fetch categories error:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `${BACKEND_URL}/api/categories/${editingId}`,
          form,
          getAuthHeaders()
        );
      } else {
        await axios.post(`${BACKEND_URL}/api/categories`, form, getAuthHeaders());
      }
      setForm({ name: "", slug: "", description: "" });
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error("Submit category error:", err);
    }
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name, slug: cat.slug, description: cat.description });
    setEditingId(cat._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await axios.delete(`${BACKEND_URL}/api/categories/${id}`, getAuthHeaders());
      fetchCategories();
    } catch (err) {
      console.error("Delete category error:", err);
    }
  };

  return (
    <AdminPage
      title="Category management"
      description="Maintain storefront categories, slugs, and descriptions while keeping the current CRUD flow untouched."
      stats={[
        { icon: FolderTree, label: "Total categories", value: categories.length, hint: "live in store" },
      ]}
    >
      <AdminSection title={editingId ? "Edit category" : "Create category"} description="These categories are used by product management and storefront filtering.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input type="text" placeholder="Category Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-12 rounded-2xl bg-white/80" required />
          <Input type="text" placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="h-12 rounded-2xl bg-white/80" required />
          <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="min-h-[120px] rounded-[24px] bg-white/80" />
          <Button type="submit" className="rounded-2xl bg-primary px-6 text-white hover:bg-[#1d322b]">
            {editingId ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
            {editingId ? "Update Category" : "Add Category"}
          </Button>
        </form>
      </AdminSection>

      <AdminSection title="Categories list" description="Edit or remove categories without losing the existing backend behavior.">
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat._id} className="premium-panel flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg font-semibold text-primary">{cat.name}</p>
                <p className="mt-1 text-sm text-[#8a633d]">/{cat.slug}</p>
                <p className="mt-2 text-sm text-[#6d5f4b]">{cat.description || "No description provided."}</p>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => handleEdit(cat)} variant="outline" className="rounded-2xl">Edit</Button>
                <Button onClick={() => handleDelete(cat._id)} variant="destructive" className="rounded-2xl">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </AdminSection>
    </AdminPage>
  );
}

export default AdminCategories;
