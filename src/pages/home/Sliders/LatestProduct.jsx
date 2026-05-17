// src/components/Slider/LatestProductSlider.jsx
import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProductCard from "../../../components/product/ProductCard";
import axios from "axios";
import HomeSectionSkeleton from "../../../components/home/HomeSectionSkeleton";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function LatestProductSlider() {
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);
  const [activeCategory, setActiveCategory] = useState("New Arrivals");

  const navItems = ["New Arrivals", "Best Seller", "Featured", "Special Offer"];

  // ✅ Fetch latest products once
  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/api/latestproduct`);
        setLatestProducts(Array.isArray(data) ? data : data.data || []);
        setHasFetchError(false);
      } catch (err) {
        console.error("❌ Error fetching latest products:", err);
        setHasFetchError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchLatest();
  }, []);

  // ✅ Universal image resolver
  const getImageUrl = (path) => {
    if (!path) return `${BACKEND_URL}/uploads/default/lightimage.png`;
    if (path.startsWith("http")) return path;
    return `${BACKEND_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;
  };

  // ✅ Filter products by active category
  const activeDocs = latestProducts.filter((doc) => doc.category === activeCategory);

  if (loading || hasFetchError || !latestProducts.length) {
    return <HomeSectionSkeleton title="Latest Products" tabs={4} cards={6} />;
  }

  return (
    <div className="px-4 mx-auto slider-container max-w-7xl md:px-0">
      {/* Heading */}
      <div className="flex justify-center mb-4">
        <h2 className="text-[28px] md:text-[32px] font-semibold text-[#0A174E]">
          Latest Products
        </h2>
      </div>

      {/* Navigation tabs */}
      <ul className="mb-6 flex flex-wrap justify-center gap-3 text-[12px] md:gap-6">
        {navItems.map((item) => (
          <li
            key={item}
            onClick={() => setActiveCategory(item)}
            className={`cursor-pointer rounded-full px-4 py-2 font-medium transition-all duration-300 ${
              activeCategory === item
                ? "bg-primary text-white shadow-md"
                : "bg-white/70 text-[#6f5c49] hover:bg-white"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Products grid */}
      {activeDocs.length > 0 ? (
        <div className="flex flex-col gap-6">
          {activeDocs.map((doc) => (
            <div
              key={doc._id}
              className="grid grid-cols-2 gap-4 md:grid-cols-3"
            >
              {doc.products?.map((p) => {
                const formatted = {
                  id: p.productId || p._id, // ✅ fallback for product reference
                  title: p.title,
                  price: p.price,
                  image: getImageUrl(p.chairimage),
                  slug: p.productSlug || p.slug, // ✅ safe slug for navigation
                };
                return <ProductCard key={formatted.id} product={formatted} />;
              })}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No products found</p>
      )}
    </div>
  );
}

export default LatestProductSlider;
