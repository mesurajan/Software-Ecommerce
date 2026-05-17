import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import { BadgePercent, Grid3X3, LayoutGrid, Package, Search, ShieldCheck, Truck } from "lucide-react";

import ProductHero from "../../components/product/ProductHero";
import CategoryShowcase from "../../components/product/CategoryShowcase";
import ProductCard from "../../components/product/ProductCard";
import PremiumBanner from "@/components/product/PremiumBanner";
import { Skeleton } from "@/components/ui/skeleton";
import PageHero from "../../components/PageHero";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const getImageUrl = (imagePath) => {
  if (!imagePath) return `${BACKEND_URL}/uploads/default/lightimage.png`;
  if (imagePath.startsWith("http")) return imagePath;
  return `${BACKEND_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
};

const ProductPageSkeleton = ({ viewMode }) => {
  return (
    <>
      <div className="site-shell mt-6">
        <div className="overflow-hidden rounded-[34px] border border-[#e5d7c5] bg-[linear-gradient(135deg,#f8f0e4_0%,#fffaf3_45%,#efe3d1_100%)] px-5 py-8 shadow-[0_20px_60px_rgba(60,40,20,0.08)] md:px-8 md:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Skeleton className="h-10 w-64 rounded-full bg-[#eadcc8]" />
              <Skeleton className="mt-6 h-14 w-full max-w-2xl bg-[#e7d6c0]" />
              <Skeleton className="mt-3 h-14 w-[85%] max-w-xl bg-[#e7d6c0]" />
              <Skeleton className="mt-6 h-4 w-full max-w-2xl bg-[#efe5d7]" />
              <Skeleton className="mt-3 h-4 w-[92%] max-w-xl bg-[#efe5d7]" />
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} className="h-24 rounded-2xl bg-[#eadcc8]" />
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} className="h-32 rounded-[28px] bg-[#eadcc8]" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="site-shell py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-[172px] rounded-[26px] bg-white/60" />
          ))}
        </div>
      </div>

      <div className="site-shell py-2">
        <div className="section-shell mb-10 p-5 md:p-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center">
            <Skeleton className="h-12 flex-1 rounded-2xl bg-[#eadcc8]" />
            <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">
              <Skeleton className="h-12 w-full rounded-2xl bg-[#eadcc8] lg:w-44" />
              <Skeleton className="h-12 w-28 rounded-2xl bg-[#eadcc8]" />
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="premium-panel p-4">
                <Skeleton className="h-5 w-28 bg-[#eadcc8]" />
                <Skeleton className="mt-3 h-4 w-full bg-[#efe5d7]" />
                <Skeleton className="mt-2 h-4 w-[80%] bg-[#efe5d7]" />
              </div>
            ))}
          </div>
        </div>

        <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"}`}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="premium-panel overflow-hidden p-4">
              <Skeleton className="h-[220px] rounded-[22px] bg-[#f1e5d7]" />
              <Skeleton className="mt-4 h-4 w-3/4 bg-[#ecdfcf]" />
              <Skeleton className="mt-2 h-4 w-1/3 bg-[#ecdfcf]" />
              <div className="mt-4 flex gap-2">
                <Skeleton className="h-10 flex-1 rounded-xl bg-[#ecdfcf]" />
                <Skeleton className="h-10 flex-1 rounded-xl bg-[#ecdfcf]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

function Product() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([{ _id: "all", name: "All", icon: Grid3X3, count: 0 }]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch products
        const resProducts = await axios.get(`${BACKEND_URL}/api/products`);
        const normalizedProducts = resProducts.data.map((p) => ({
          ...p,
          id: p._id,
          image: getImageUrl(p.image || p.images?.[0]),
          category: typeof p.category === "object" ? p.category.name : p.category,
          categoryId: typeof p.category === "object" ? p.category._id : p.category,
        }));
        setProducts(normalizedProducts);

        // Fetch categories
        const resCategories = await axios.get(`${BACKEND_URL}/api/categories`);
        const normalizedCategories = resCategories.data.map((c) => ({
          _id: c._id,
          name: c.name,
          slug: c.slug,
          icon: Grid3X3,
          count: normalizedProducts.filter((p) => p.categoryId === c._id).length,
        }));
        setCategories([{ _id: "all", name: "All", icon: Grid3X3, count: normalizedProducts.length }, ...normalizedCategories]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const currentCategory = searchParams.get("category") || "all";
    setSelectedCategory(currentCategory);
  }, [searchParams]);

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === "all") {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("category");
      setSearchParams(nextParams, { replace: true });
      return;
    }

    setSearchParams({ category: categoryId }, { replace: true });
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low": return a.price - b.price;
      case "price-high": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      case "newest": return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      default: return 0;
    }
  });

  const groupedProducts = categories.reduce((acc, category) => {
    if (category._id === "all") return acc;
    acc[category.name] = sortedProducts.filter((p) => p.category === category.name);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        eyebrow="Furniture catalogue"
        title="Products crafted for real homes and everyday living"
        description="Browse by category, search quickly, and move between curated collections without losing the premium showroom feel."
      />

      {loading ? (
        <ProductPageSkeleton viewMode={viewMode} />
      ) : (
        <>
          <div className="site-shell mt-6">
            <ProductHero />
          </div>

          <CategoryShowcase
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />

          <div className="site-shell py-2">
            <div className="section-shell mb-10 p-5 md:p-6">
              <div className="flex flex-col gap-5 xl:flex-row xl:items-center">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search for furniture..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-12 w-full rounded-2xl border border-[#dbc9b4] bg-white/85 pl-12 text-base focus:border-primary"
                  />
                </div>

                <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">
                  <select className="h-12 rounded-2xl border border-[#dbc9b4] bg-white/85 px-4" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="featured">Featured</option>
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>

                  <div className="flex gap-1 rounded-2xl bg-white/65 p-1 shadow-inner">
                    <button onClick={() => setViewMode("grid")} className={viewMode === "grid" ? "rounded-xl bg-primary p-2 text-white" : "rounded-xl p-2 text-[#695844]"}><LayoutGrid className="h-4 w-4" /></button>
                    <button onClick={() => setViewMode("compact")} className={viewMode === "compact" ? "rounded-xl bg-primary p-2 text-white" : "rounded-xl p-2 text-[#695844]"}><Grid3X3 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {[
                  { icon: ShieldCheck, title: "Verified catalogue", text: "Product listings are reviewed for cleaner presentation." },
                  { icon: Truck, title: "Delivery-focused layout", text: "Details, stock, and actions stay readable on mobile." },
                  { icon: BadgePercent, title: "Freshness by created date", text: "New products rise based on when they were added." },
                ].map((item) => (
                  <div key={item.title} className="premium-panel flex items-start gap-3 p-4">
                    <item.icon className="mt-1 h-5 w-5 text-[#8a633d]" />
                    <div>
                      <p className="font-semibold text-primary">{item.title}</p>
                      <p className="mt-1 text-sm text-[#6c5c49]">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {selectedCategory === "all" ? (
              <div className="space-y-16">
                {categories.filter(c => c._id !== "all").map((cat) => {
                  const items = groupedProducts[cat.name] || [];
                  if (items.length === 0) return null;
                  return (
                    <section key={cat._id} className="section-shell p-5 md:p-7">
                      <div className="mb-6 flex flex-col gap-2 border-b border-[#e5d5c1] pb-5 md:flex-row md:items-end md:justify-between">
                        <div>
                          <h2 className="text-2xl font-bold text-primary md:text-3xl">{cat.name}</h2>
                          <p className="mt-1 text-sm text-[#70604d]">Curated picks in this collection</p>
                        </div>
                        <p className="text-sm uppercase tracking-[0.2em] text-[#8a633d]">{items.length} products</p>
                      </div>
                      <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"}`}>
                        {items.map((p) => <ProductCard key={p.id} product={p} compact={viewMode === "compact"} />)}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              <section className="section-shell p-5 md:p-7">
                <div className="mb-6 flex flex-col gap-2 border-b border-[#e5d5c1] pb-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-primary md:text-3xl">
                      {categories.find((category) => category._id === selectedCategory)?.name || "Selected products"}
                    </h2>
                    <p className="mt-1 text-sm text-[#70604d]">Filtered results tailored to your current selection</p>
                  </div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#8a633d]">{sortedProducts.length} products</p>
                </div>
                <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"}`}>
                  {sortedProducts.map((p) => <ProductCard key={p.id} product={p} compact={viewMode === "compact"} />)}
                </div>
              </section>
            )}

            {sortedProducts.length === 0 && (
              <div className="section-shell py-20 text-center">
                <Package className="h-10 w-10 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium text-primary">No products found.</p>
                <p className="mt-2 text-sm text-[#6e5f4d]">Try another search term or switch to a different category.</p>
              </div>
            )}
          </div>
        </>
      )}

      <div className="site-shell pb-10">
        <PremiumBanner />
      </div>
    </div>
  );
}

export default Product;
