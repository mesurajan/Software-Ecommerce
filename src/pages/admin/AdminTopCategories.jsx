// src/components/Admin/TopCategories/AdminTopCategories.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const AdminTopCategories = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [chairs, setChairs] = useState([
    { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
    { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
    { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
    { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
  ]);
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // ✅ Fetch categories
  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/topcategories/config`);
      setCategories(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  // ✅ Fetch products
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/products`);
      setProducts(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // ✅ Select product from dropdown
  const handleProductSelect = (index, productId) => {
    const selected = products.find((p) => p._id === productId);
    if (!selected) return;
    const updated = [...chairs];
    updated[index] = {
      ...updated[index],
      title: selected.title,
      price: selected.price,
      chairimage: selected.image || "",
      image: null,
      product: selected._id,
      productSlug: selected.slug,
    };
    setChairs(updated);
  };

  // ✅ Manual input override
  const handleInputChange = (index, field, value) => {
    const updated = [...chairs];
    updated[index][field] = value;
    setChairs(updated);
  };

  // ✅ Reset form
  const resetForm = () => {
    setTitle("");
    setChairs([
      { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
      { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
      { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
      { title: "", price: "", image: null, chairimage: "", product: "", productSlug: "" },
    ]);
    setEditingId(null);
  };

  // ✅ Create / Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("⚠️ You must be logged in as Admin!");

    try {
      const formData = new FormData();
      formData.append("title", title);

      // Prepare chairs JSON
      const chairsData = chairs.map((c) => ({
        title: c.title,
        price: c.price,
        chairimage: c.image ? c.image.name : c.chairimage || "",
        product: c.product,
        productSlug: c.productSlug,
      }));
      formData.append("chairs", JSON.stringify(chairsData));

      // Append new images
      chairs.forEach((c) => {
        if (c.image) formData.append("images", c.image);
      });

      if (editingId) {
        await axios.put(`${BACKEND_URL}/api/topcategories/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
        });
        alert("✅ Category updated successfully!");
      } else {
        await axios.post(`${BACKEND_URL}/api/topcategories`, formData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
        });
        alert("✅ Category created successfully!");
      }

      resetForm();
      fetchCategories();
    } catch (err) {
      console.error("Error saving category:", err);
      alert("❌ Failed to save category.");
    }
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (!token) return alert("⚠️ You must be logged in as Admin!");
    if (!window.confirm("Delete this category?")) return;
    try {
      await axios.delete(`${BACKEND_URL}/api/topcategories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("🗑️ Category deleted!");
      fetchCategories();
    } catch (err) {
      console.error("Error deleting category:", err);
      alert("❌ Failed to delete category.");
    }
  };

  // ✅ Edit
  const handleEdit = (category) => {
    setEditingId(category._id);
    setTitle(category.title);
    setChairs(
      category.chairs.map((c) => ({
        title: c.title,
        price: c.price,
        chairimage: c.chairimage || c.product?.image || "",
        image: null,
        product: c.product?._id || c.product || "",
        productSlug: c.productSlug || c.product?.slug || "",
      }))
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ Image helper
  const getImageUrl = (path) => {
    if (!path) return `${BACKEND_URL}/uploads/default/lightimage.png`;
    if (path.startsWith("http")) return path;
    return `${BACKEND_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;

  
  };

  return (
    <AdminPage
      title="Top categories management"
      description="Configure featured category groups for the homepage while preserving the existing top-category CRUD flow."
      stats={[{ label: "Top category groups", value: categories.length, hint: "homepage showcase" }]}
    >

      <AdminSection title={editingId ? "Edit top category group" : "Create top category group"} description="This keeps the same linked-product structure and optional image override behavior.">
      <form onSubmit={handleSubmit} className="rounded-[24px] bg-white/80 p-4 shadow-sm mb-6">
        <h2 className="text-lg font-semibold mb-2">
          {editingId ? "✏️ Edit Category" : "➕ Create New Category"}
        </h2>

        {/* Title */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Category Title</label>
          <input
            type="text"
            className="border rounded w-full p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Chairs */}
        <h3 className="font-medium mb-2">Please Choose Your Products</h3>
        {chairs.map((chair, index) => (
          <div key={index} className="border rounded p-3 mb-3 flex flex-col md:flex-row gap-3 items-center">
            {/* Product Dropdown */}
            <select
              className="border p-2 rounded flex-1"
              value={chair.product}
              onChange={(e) => handleProductSelect(index, e.target.value)}
            >
              <option value="">-- Select Product --</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.title} (Rs.{p.price})
                </option>
              ))}
            </select>

            {/* Manual Override */}
            <input
              type="text"
              className="border p-2 rounded flex-1"
              placeholder="Custom Title"
              value={chair.title}
              onChange={(e) => handleInputChange(index, "title", e.target.value)}
            />
            <input
              type="number"
              className="border p-2 rounded w-28"
              placeholder="Price"
              value={chair.price}
              onChange={(e) => handleInputChange(index, "price", e.target.value)}
            />

            {/* Preview */}
            {chair.chairimage && (
              <img
                src={getImageUrl(chair.chairimage)}
                alt={chair.title}
                className="w-16 h-16 object-cover"
              />
            )}

            {/* Upload override */}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const updated = [...chairs];
                updated[index].image = e.target.files[0];
                setChairs(updated);
              }}
            />
          </div>
        ))}

        {/* Buttons */}
        <div className="flex gap-3">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editingId ? "💾 Save Changes" : "📂 Create Category"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
              Cancel
            </button>
          )}
        </div>
      </form>
      </AdminSection>

      <AdminSection title="Existing top category groups" description="Each group below stays wired to the current homepage data model.">
      {categories.map((category) => (
        <div key={category._id} className="premium-panel mb-4 overflow-hidden p-5">
          <div className="mb-5 flex flex-col gap-3 border-b border-[#eadcca] pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-primary">{category.title}</h3>
              <p className="mt-1 text-sm text-[#6d5f4b]">{category.chairs?.length || 0} items in this group</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(category)}
                className="rounded-2xl bg-[#149c43] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#118539]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(category._id)}
                className="rounded-2xl bg-[#c5534b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#af443d]"
              >
                Delete
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {category.chairs?.map((chair, i) => (
              <div key={i} className="flex min-h-[300px] flex-col rounded-[24px] border border-[#eadcca] bg-[linear-gradient(180deg,#fffdfa_0%,#f6ecdf_100%)] p-4 text-center shadow-[0_16px_35px_rgba(57,39,20,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_rgba(57,39,20,0.10)]">
                <div className="flex min-h-[132px] items-center justify-center rounded-[20px] bg-white/80 p-4">
                  <img
                    src={getImageUrl(chair.chairimage)}
                    alt={chair.title}
                    className="h-28 w-full object-contain"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <p className="line-clamp-2 text-lg font-semibold text-primary">{chair.title}</p>
                  <p className="mt-2 text-base font-medium text-[#7a6249]">Rs.{chair.price}</p>
                  {chair.product && (
                    <p className="mt-3 break-all text-xs font-medium text-[#356ad8]">
                      Product ID: {chair.product?._id || chair.product}
                    </p>
                  )}
                  {chair.productSlug && (
                    <p className="mt-1 break-all text-xs text-[#7b6d5d]">Slug: {chair.productSlug}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      </AdminSection>
    </AdminPage>
  );
};

export default AdminTopCategories;
