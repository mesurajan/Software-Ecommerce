import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function AdminTrendingProduct() {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("Popular");
  const [items, setItems] = useState([
    { product: "", productSlug: "", title: "", price: "", chairimage: null },
    { product: "", productSlug: "", title: "", price: "", chairimage: null },
    { product: "", productSlug: "", title: "", price: "", chairimage: null },
    { product: "", productSlug: "", title: "", price: "", chairimage: null },
  ]);
  const [editingDocId, setEditingDocId] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null);
  const token = localStorage.getItem("token");

  // ✅ Fetch trending products from backend
  const fetchTrendingProducts = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/trendingproducts`);
      setTrendingProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching trending products:", err);
    }
  };

  // ✅ Fetch all available products
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/products`);
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchTrendingProducts();
    fetchProducts();
  }, []);

  // ✅ Handle product selection
  const handleProductSelect = (index, productId) => {
    const selected = products.find((p) => p._id === productId);
    if (!selected) return;
    const updated = [...items];
    updated[index] = {
      ...updated[index],
      product: selected._id,
      productSlug: selected.slug,
      title: selected.title,
      price: selected.price,
      chairimage: null,
    };
    setItems(updated);
  };

  // ✅ Manual input override
  const handleInputChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  // ✅ Reset form
  const resetForm = () => {
    setCategory("Popular");
    setItems([
      { product: "", productSlug: "", title: "", price: "", chairimage: null },
      { product: "", productSlug: "", title: "", price: "", chairimage: null },
      { product: "", productSlug: "", title: "", price: "", chairimage: null },
      { product: "", productSlug: "", title: "", price: "", chairimage: null },
    ]);
    setEditingDocId(null);
    setEditingProductId(null);
  };

  // ✅ Create or update trending product
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("⚠️ You must be logged in as Admin!");

    try {
      const formData = new FormData();
      formData.append("category", category);

      const productsData = items.map((i) => ({
        productId: i.product,
        productSlug: i.productSlug,
        title: i.title,
        price: i.price,
      }));
      formData.append("products", JSON.stringify(productsData));

      items.forEach((i) => {
        if (i.chairimage) formData.append("chairimage", i.chairimage);
      });

      if (editingDocId && editingProductId) {
        // ✅ Update single product
        await axios.put(
          `${BACKEND_URL}/api/trendingproducts/${editingDocId}/product/${editingProductId}`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
          }
        );
        alert("✅ Product updated!");
      } else {
        // ✅ Create new category or append
        await axios.post(`${BACKEND_URL}/api/trendingproducts`, formData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
        });
        alert("✅ Trending product category updated!");
      }

      resetForm();
      fetchTrendingProducts();
    } catch (err) {
      console.error("Save error:", err.response?.data || err.message);
      alert("❌ Failed to save trending products.");
    }
  };

  // ✅ Delete category
  const handleDeleteCategory = async (categoryName) => {
    if (!token) return alert("⚠️ Login required!");
    if (!window.confirm(`Delete all items for "${categoryName}"?`)) return;
    try {
      await axios.delete(
        `${BACKEND_URL}/api/trendingproducts/category/${encodeURIComponent(categoryName)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("🗑️ Category deleted!");
      fetchTrendingProducts();
    } catch (err) {
      console.error("Error deleting category:", err);
      alert("❌ Failed to delete category.");
    }
  };

  // ✅ Edit a product inside a category
  const handleEditProduct = (docId, product) => {
    setEditingDocId(docId);
    setEditingProductId(product._id || product.productId);
    setCategory(product.category || "");
    setItems([
      {
        product: product.productId || "",
        productSlug: product.slug || "",
        title: product.title || "",
        price: product.price || "",
        chairimage: null,
      },
    ]);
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
      title="Trending products management"
      description="Update trending category groups and individual product cards while preserving the current API payload structure."
      stats={[{ label: "Trending groups", value: trendingProducts.length, hint: "homepage modules" }]}
    >
      <AdminSection title="Configure trending groups" description="Pick products, override content if needed, and keep image uploads aligned with the existing controller.">
      <form onSubmit={handleSubmit} className="rounded-[24px] bg-white/80 p-4 shadow-sm">
        <h2 className="text-lg font-semibold mb-2">
          {editingDocId ? "✏️ Edit Product in Category" : "➕ Create / Update Trending Category"}
        </h2>

        {/* Category */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option>Popular</option>
            <option>Seasonal</option>
            <option>Limited</option>
            <option>Recommended</option>
          </select>
        </div>

        {/* Products */}
        <h3 className="font-medium mb-2">Select Products</h3>
        {items.map((item, index) => (
          <div
            key={index}
            className="border rounded p-3 mb-3 flex flex-col md:flex-row gap-3 items-center"
          >
            <select
              className="border p-2 rounded flex-1"
              value={item.product}
              onChange={(e) => handleProductSelect(index, e.target.value)}
            >
              <option value="">-- Select Product --</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.title} (Rs.{p.price})
                </option>
              ))}
            </select>

            <input
              type="text"
              className="border p-2 rounded flex-1"
              placeholder="Custom Title"
              value={item.title}
              onChange={(e) => handleInputChange(index, "title", e.target.value)}
            />
            <input
              type="number"
              className="border p-2 rounded w-28"
              placeholder="Price"
              value={item.price}
              onChange={(e) => handleInputChange(index, "price", e.target.value)}
            />

            {(item.chairimage || item.previewUrl) && (
              <img
                src={item.chairimage ? URL.createObjectURL(item.chairimage) : getImageUrl(item.previewUrl)}
                alt={item.title}
                className="w-16 h-16 object-cover"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const updated = [...items];
                updated[index].chairimage = e.target.files[0];
                updated[index].previewUrl = e.target.files[0]?.name || "";
                setItems(updated);
              }}
            />
          </div>
        ))}

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-2xl bg-primary px-4 py-2 text-white hover:bg-[#1d322b]"
          >
            {editingDocId ? "💾 Save Changes" : "📂 Create / Update Category"}
          </button>
          {editingDocId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      </AdminSection>

      <AdminSection title="Existing trending groups" description="Each card below reflects the same stored content already used on the homepage.">
      {trendingProducts.map((doc) => (
        <div key={doc._id} className="premium-panel mb-4 overflow-hidden p-5">
          <div className="mb-5 flex flex-col gap-3 border-b border-[#eadcca] pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-primary">{doc.category}</h3>
              <p className="mt-1 text-sm text-[#6d5f4b]">{doc.products?.length || 0} items in this group</p>
            </div>
            <button
              onClick={() => handleDeleteCategory(doc.category)}
              className="rounded-2xl bg-[#c5534b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#af443d]"
            >
              Delete Category
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {doc.products?.map((p) => (
              <div key={p._id || p.productId} className="flex min-h-[320px] flex-col rounded-[24px] border border-[#eadcca] bg-[linear-gradient(180deg,#fffdfa_0%,#f6ecdf_100%)] p-4 text-center shadow-[0_16px_35px_rgba(57,39,20,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_rgba(57,39,20,0.10)]">
                <div className="flex min-h-[132px] items-center justify-center rounded-[20px] bg-white/80 p-4">
                  <img
                    src={getImageUrl(p.chairimage)}
                    alt={p.title}
                    className="h-28 w-full object-contain"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <p className="line-clamp-2 text-lg font-semibold text-primary">{p.title}</p>
                  <p className="mt-2 text-base font-medium text-[#7a6249]">Rs.{p.price}</p>
                  {p.productId && <p className="mt-3 break-all text-xs font-medium text-[#356ad8]">Product ID: {p.productId}</p>}
                  {p.slug && <p className="mt-1 break-all text-xs text-[#7b6d5d]">Slug: {p.slug}</p>}
                </div>
                <button
                  onClick={() => handleEditProduct(doc._id, p)}
                  className="mt-4 rounded-2xl bg-[#149c43] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#118539]"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
      </AdminSection>
    </AdminPage>
  );
}

export default AdminTrendingProduct;
