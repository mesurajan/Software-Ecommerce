// src/pages/AdminProductDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, ImageIcon, Package, Save, Trash2 } from "lucide-react";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const getImageUrl = (imagePath) => {
  if (!imagePath) return `${BACKEND_URL}/uploads/default/lightimage.png`;
  if (imagePath.startsWith("http")) return imagePath;
  return `${BACKEND_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
};

function AdminProductDetails() {
  const { id, slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [file, setFile] = useState(null); // ✅ single file
  const token = localStorage.getItem("token");

  // Fetch product
  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_URL}/api/products/${id}${slug ? "/" + slug : ""}`
      );

      if (res.data.redirect) {
        navigate(res.data.redirect, { replace: true });
      } else {
        const normalized = {
          ...res.data,
          id: res.data._id || res.data.id,
          stock: res.data.stock || 0,
          subtitle: res.data.subtitle || "",
          description: res.data.description || "",
          colors: Array.isArray(res.data.colors)
            ? res.data.colors.join(", ")
            : res.data.colors || "",
          videoUrl: res.data.videoUrl || "",
          additionalInfo: res.data.additionalInfo || "",
          brand: res.data.brand || "",
          sku: res.data.sku || "",
          discount: res.data.discount || 0,
          oldPrice: res.data.oldPrice || "",
          weight: res.data.weight || "",
          length: res.data.length || "",
          width: res.data.width || "",
          height: res.data.height || "",
          material: res.data.material || "",
          warranty: res.data.warranty || "",
          delivery: res.data.delivery || "",
          image: res.data.image || "", // ✅ single image
        };
        setProduct(normalized);
      }
    } catch (err) {
      console.error("Fetch product error:", err);
      alert("❌ Failed to load product.");
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/categories`);
      setCategories(res.data);
    } catch (err) {
      console.error("Fetch categories error:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
    fetchCategories();
  }, [id, slug]);

  if (!product) {
    return (
      <AdminPage
        title="Edit product"
        description="Loading product details..."
      >
        <AdminSection>
          <p className="text-[#6d5f4b]">Loading...</p>
        </AdminSection>
      </AdminPage>
    );
  }

  // Handle input changes
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Save updates
  const handleSave = async (e) => {
    e.preventDefault();
    if (!token) return alert("❌ You must be logged in!");

    const formData = new FormData();

    // Normal fields
    formData.append("title", product.title);
    formData.append("subtitle", product.subtitle || "");
    formData.append("price", product.price);
    formData.append("oldPrice", product.oldPrice || "");
    formData.append("stock", product.stock);
    formData.append("description", product.description || "");
    formData.append("videoUrl", product.videoUrl || "");
    formData.append("additionalInfo", product.additionalInfo || "");
    formData.append("brand", product.brand || "");
    formData.append("sku", product.sku || "");
    formData.append("discount", product.discount || 0);
    formData.append("weight", product.weight || "");
    formData.append("length", product.length || "");
    formData.append("width", product.width || "");
    formData.append("height", product.height || "");
    formData.append("material", product.material || "");
    formData.append("warranty", product.warranty || "");
    formData.append("delivery", product.delivery || "");
    formData.append(
      "category",
      typeof product.category === "object"
        ? product.category._id
        : product.category
    );

    // Colors → array
    if (product.colors) {
      product.colors
        .split(",")
        .map((c) => c.trim())
        .filter((c) => c)
        .forEach((c) => formData.append("colors", c));
    }

    // ✅ Single image upload
    if (file) {
      formData.append("image", file);
    }

    try {
      await axios.put(`${BACKEND_URL}/api/products/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("✅ Product updated!");
      navigate("/admin/products");
    } catch (err) {
      console.error("Update product error:", err);
      alert("❌ Failed to update product.");
    }
  };

  // Delete product
  const handleDelete = async () => {
    if (!token) return alert("❌ You must be logged in!");
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`${BACKEND_URL}/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("🗑️ Product deleted!");
      navigate("/admin/products");
    } catch (err) {
      console.error("Delete product error:", err);
      alert("❌ Failed to delete product.");
    }
  };

  return (
    <AdminPage
      title="Edit product"
      description="Update product information, pricing, inventory, dimensions, media, and category mapping from one cleaner editing surface."
      action={
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="inline-flex items-center rounded-2xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to products
        </button>
      }
      stats={[
        { icon: Package, label: "Current stock", value: product.stock || 0, hint: "units available" },
        { icon: ImageIcon, label: "Media", value: file ? "New upload ready" : "Current image", hint: "product asset" },
      ]}
    >
      <form onSubmit={handleSave} className="space-y-6">
        <AdminSection title="Core details" description="Main content shoppers will see first.">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              name="title"
              value={product.title}
              onChange={handleChange}
              placeholder="Enter product title"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
              required
            />
            <input
              type="text"
              name="subtitle"
              value={product.subtitle}
              onChange={handleChange}
              placeholder="Enter product subtitle"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="text"
              name="brand"
              value={product.brand}
              onChange={handleChange}
              placeholder="Enter product brand"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="text"
              name="sku"
              value={product.sku}
              onChange={handleChange}
              placeholder="Enter product SKU"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <select
              name="category"
              value={typeof product.category === "object" ? product.category._id : product.category}
              onChange={handleChange}
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              name="colors"
              value={product.colors}
              onChange={handleChange}
              placeholder="Enter colors (comma separated)"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
          </div>
        </AdminSection>

        <AdminSection title="Pricing and inventory" description="Keep pricing, discount, and stock values aligned.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="Enter product price"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
              required
            />
            <input
              type="number"
              name="oldPrice"
              value={product.oldPrice}
              onChange={handleChange}
              placeholder="Enter old price"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="number"
              name="discount"
              value={product.discount}
              onChange={handleChange}
              placeholder="Enter discount %"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              placeholder="Enter stock quantity"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
          </div>
        </AdminSection>

        <AdminSection title="Physical specs" description="Dimensions and material information for the product detail page.">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <input
              type="number"
              step="0.01"
              name="weight"
              value={product.weight}
              onChange={handleChange}
              placeholder="Enter weight (kg)"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4 xl:col-span-2"
            />
            <input
              type="number"
              step="0.1"
              name="length"
              value={product.length}
              onChange={handleChange}
              placeholder="Length (cm)"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="number"
              step="0.1"
              name="width"
              value={product.width}
              onChange={handleChange}
              placeholder="Width (cm)"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="number"
              step="0.1"
              name="height"
              value={product.height}
              onChange={handleChange}
              placeholder="Height (cm)"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              type="text"
              name="material"
              value={product.material}
              onChange={handleChange}
              placeholder="Enter product material"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4 xl:col-span-2"
            />
            <input
              type="text"
              name="warranty"
              value={product.warranty}
              onChange={handleChange}
              placeholder="Enter warranty details"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4 xl:col-span-2"
            />
            <input
              type="text"
              name="delivery"
              value={product.delivery}
              onChange={handleChange}
              placeholder="Enter delivery info"
              className="h-12 rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
          </div>
        </AdminSection>

        <AdminSection title="Description and media" description="Long-form product information plus the main image asset.">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              <textarea
                name="description"
                value={product.description}
                onChange={handleChange}
                placeholder="Enter detailed product description"
                className="min-h-[180px] w-full rounded-[24px] border border-[#ddcdb9] bg-white/85 p-4"
              />
              <input
                type="text"
                name="videoUrl"
                value={product.videoUrl}
                onChange={handleChange}
                placeholder="Enter product video URL (optional)"
                className="h-12 w-full rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
              />
              <textarea
                name="additionalInfo"
                value={product.additionalInfo}
                onChange={handleChange}
                placeholder="Enter any additional product info"
                className="min-h-[140px] w-full rounded-[24px] border border-[#ddcdb9] bg-white/85 p-4"
              />
            </div>

            <div className="premium-panel p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8a633d]">Product image</p>
              <div className="mt-4 flex min-h-[240px] items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,#fffdfa_0%,#f3eadf_100%)] p-4">
                {product.image ? (
                  <img
                    src={file ? URL.createObjectURL(file) : getImageUrl(product.image)}
                    alt={product.title}
                    className="max-h-[220px] w-full object-contain"
                  />
                ) : (
                  <div className="text-center text-[#7b6d5d]">
                    <ImageIcon className="mx-auto h-10 w-10" />
                    <p className="mt-3 text-sm">No image available</p>
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
                className="mt-4 w-full rounded-2xl border border-[#ddcdb9] bg-white/85 p-3"
              />
              <p className="mt-3 text-xs text-[#7b6d5d]">Upload a new image only if you want to replace the current one.</p>
            </div>
          </div>
        </AdminSection>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-[#1d322b]"
          >
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center justify-center rounded-2xl bg-[#c5534b] px-5 py-3 font-semibold text-white transition hover:bg-[#af443d]"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Product
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="inline-flex items-center justify-center rounded-2xl border border-[#d8c5ad] bg-white/85 px-5 py-3 font-semibold text-primary transition hover:bg-[#f7f0e6]"
          >
            Back
          </button>
        </div>
      </form>
    </AdminPage>
  );
}

export default AdminProductDetails;
