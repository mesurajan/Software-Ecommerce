import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Armchair, BedDouble, Grid3X3, LampFloor, PackageSearch, Sofa } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Skeleton } from "../ui/skeleton";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const iconMap = {
  sofa: Sofa,
  sofas: Sofa,
  chair: Armchair,
  chairs: Armchair,
  bed: BedDouble,
  beds: BedDouble,
  storage: PackageSearch,
  table: LampFloor,
  tables: LampFloor,
};

const findIcon = (category) => {
  const matchedKey = Object.keys(iconMap).find((key) => {
    const haystack = `${category.name} ${category.slug || ""}`.toLowerCase();
    return haystack.includes(key);
  });

  return matchedKey ? iconMap[matchedKey] : Grid3X3;
};

const HomeCategoryGateway = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [productCounts, setProductCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const [categoriesRes, productsRes] = await Promise.all([
          axios.get(`${BACKEND_URL}/api/categories`),
          axios.get(`${BACKEND_URL}/api/products`),
        ]);

        const nextCategories = Array.isArray(categoriesRes.data) ? categoriesRes.data : [];
        const nextProducts = Array.isArray(productsRes.data) ? productsRes.data : [];

        const counts = nextProducts.reduce((acc, product) => {
          const categoryId =
            typeof product.category === "object" ? product.category?._id : product.category;
          if (categoryId) {
            acc[categoryId] = (acc[categoryId] || 0) + 1;
          }
          return acc;
        }, {});

        setCategories(nextCategories);
        setProductCounts(counts);
        setHasFetchError(false);
      } catch (error) {
        console.error("Error loading categories for home page:", error);
        setHasFetchError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const categoryCards = useMemo(() => {
    return categories.map((category) => ({
      ...category,
      icon: findIcon(category),
      count: productCounts[category._id] || 0,
    }));
  }, [categories, productCounts]);

  if (loading || hasFetchError || !categoryCards.length) {
    return (
      <section className="site-shell">
        <div className="section-shell px-4 py-8 md:px-8 md:py-10">
          <div className="mb-8 text-center">
            <Skeleton className="mx-auto h-4 w-40 rounded-full bg-[#e7d6c0]" />
            <Skeleton className="mx-auto mt-4 h-10 w-72 rounded-full bg-[#eadcc8]" />
            <Skeleton className="mx-auto mt-4 h-4 w-full max-w-2xl bg-[#efe5d7]" />
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="premium-panel p-5">
                <Skeleton className="h-14 w-14 rounded-2xl bg-[#eadcc8]" />
                <Skeleton className="mt-6 h-6 w-2/3 bg-[#e7d6c0]" />
                <Skeleton className="mt-3 h-4 w-full bg-[#efe5d7]" />
                <Skeleton className="mt-2 h-4 w-3/4 bg-[#efe5d7]" />
                <Skeleton className="mt-8 h-10 w-full rounded-2xl bg-[#e0ccb1]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="site-shell">
      <div className="section-shell relative overflow-hidden px-4 py-10 md:px-8 md:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(180,123,57,0.15),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(35,64,56,0.10),transparent_30%)]" />
        <div className="relative z-10">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-[#d8c2a5] bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8a633d]">
              Shop by category
            </span>
            <h2 className="mt-4 text-3xl font-bold text-primary md:text-4xl">
              Start with the room or style you want to furnish
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#645543] md:text-base">
              Pick a category and we will take you straight to the product page with that collection already selected.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categoryCards.map((category, index) => {
              const Icon = category.icon;
              return (
                <button
                  key={category._id}
                  type="button"
                  onClick={() => navigate(`/product?category=${category._id}`)}
                  className="group premium-panel flex h-full flex-col items-start p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#d2ba97] hover:shadow-[0_24px_50px_rgba(60,40,20,0.10)]"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#234038_0%,#406253_100%)] text-white shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-primary">{category.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#6b5a47]">
                    Browse the latest pieces in this collection and jump into filtered results instantly.
                  </p>
                  <div className="mt-6 flex w-full items-center justify-between rounded-2xl border border-[#eadcca] bg-white/75 px-4 py-3 text-sm">
                    <span className="font-medium text-[#6b5a47]">{category.count} items</span>
                    <span className="font-semibold text-[#8a633d] group-hover:text-primary">Explore</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCategoryGateway;
