import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BadgeCheck, RefreshCcw, ShieldCheck, Star, Truck } from "lucide-react";

import { addToCart } from "../../Apps/Reducers/cartSlice";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PageHero from "../../components/PageHero";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const getImageUrl = (imagePath) => {
  if (!imagePath) return `${BACKEND_URL}/uploads/default/lightimage.png`;
  if (imagePath.startsWith("http")) return imagePath;
  return `${BACKEND_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
};

function ProductDetails() {
  const { id, slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("description");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await axios.get(`${BACKEND_URL}/api/products/${id}/${slug || ""}`);

        const gallery = [data?.image, ...(Array.isArray(data?.images) ? data.images : [])]
          .filter(Boolean)
          .map(getImageUrl)
          .filter((image, index, arr) => arr.indexOf(image) === index);

        const normalizedProduct = {
          ...data,
          image: getImageUrl(data?.image || data?.images?.[0]),
          gallery: gallery.length ? gallery : [getImageUrl("")],
          videoUrl: data.videoUrl || data.video || "",
          colors: Array.isArray(data.colors) ? data.colors.join(", ") : data.colors || "",
          stock: data.stock ?? 0,
          discount: data.discount ?? 0,
          brand: data.brand || "",
          sku: data.sku || "",
          weight: data.weight || "",
          length: data.length || "",
          width: data.width || "",
          height: data.height || "",
          material: data.material || "",
          warranty: data.warranty || "",
          delivery: data.delivery || "",
          subtitle: data.subtitle || "",
          additionalInfo: data.additionalInfo || "",
          reviews: data.reviews || [],
          category: data.category || null,
          createdBy: data.createdBy || null,
          createdAt: data.createdAt || null,
          updatedAt: data.updatedAt || null,
        };

        setProduct(normalizedProduct);
        setActiveImage(0);

        if (normalizedProduct.slug && normalizedProduct.slug !== slug) {
          navigate(`/productdetails/${normalizedProduct._id}/${normalizedProduct.slug}`, {
            replace: true,
          });
        }
      } catch (err) {
        setError("Failed to fetch product");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id, slug, navigate]);

  const handleAddToCart = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to add products to your cart!");
      navigate("/login");
      return;
    }

    dispatch(
      addToCart({
        id: product._id,
        title: product.title,
        price: product.price,
        chairimage: product.image,
        quantity: 1,
      })
    );
    alert("Product added to cart!");
  };

  const handleBuyNow = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to proceed with purchase!");
      navigate("/login");
      return;
    }

    navigate("/paymentprocessing", {
      state: {
        buyNowItem: {
          id: product._id,
          title: product.title,
          price: product.price,
          chairimage: product.image,
          quantity: 1,
        },
      },
    });
  };

  const isAvailable = product?.stock && product.stock > 0;

  const discountedPrice = useMemo(() => {
    if (!product?.discount) return null;
    return (product.price - (product.price * product.discount) / 100).toFixed(2);
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="site-shell pt-24">
          <div className="rounded-[30px] border border-white/70 bg-[rgba(255,249,242,0.72)] px-5 py-4 shadow-[0_14px_40px_rgba(47,35,22,0.06)] backdrop-blur">
            <Skeleton className="h-8 w-52 bg-[#eadfce]" />
            <Skeleton className="mt-3 h-4 w-72 bg-[#eadfce]" />
          </div>
        </div>
        <div className="site-shell py-8">
          <div className="section-shell grid gap-8 p-5 md:p-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid gap-4 md:grid-cols-[100px_1fr]">
              <div className="flex gap-3 md:flex-col">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-20 w-20 rounded-2xl bg-[#eadfce]" />
                ))}
              </div>
              <Skeleton className="h-[320px] rounded-[28px] bg-[#f1e5d7] md:h-[520px]" />
            </div>
            <div className="space-y-5">
              <Skeleton className="h-10 w-3/4 bg-[#eadfce]" />
              <Skeleton className="h-5 w-40 bg-[#eadfce]" />
              <Skeleton className="h-8 w-48 bg-[#eadfce]" />
              <Skeleton className="h-28 w-full bg-[#f1e5d7]" />
              <div className="grid gap-3 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-16 rounded-2xl bg-[#eadfce]" />
                ))}
              </div>
              <div className="flex gap-3">
                <Skeleton className="h-12 flex-1 rounded-2xl bg-[#eadfce]" />
                <Skeleton className="h-12 flex-1 rounded-2xl bg-[#eadfce]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="site-shell pt-28">
          <div className="section-shell py-20 text-center">
            <h1 className="text-2xl font-bold text-primary">{error || "Product not found"}</h1>
            <p className="mt-3 text-[#6d5f4b]">The product could not be loaded right now.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
 

      <div className="site-shell py-10 mt-28">
        <div className="section-shell grid gap-8 p-5 md:p-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-4 md:grid-cols-[96px_1fr]">
            <div className="order-2 flex gap-3 md:order-1 md:flex-col">
              {product.gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`overflow-hidden rounded-2xl border bg-white/85 p-1 transition ${activeImage === index ? "border-[#b47b39] shadow-md" : "border-[#e6d7c4]"}`}
                >
                  <img src={image} alt={`${product.title} ${index + 1}`} className="h-20 w-20 object-cover" />
                </button>
              ))}
            </div>

            <div className="order-1 overflow-hidden rounded-[30px] border border-[#eadcca] bg-[linear-gradient(180deg,#fffdf8_0%,#f2e8dc_100%)] p-4 shadow-[0_18px_40px_rgba(70,48,28,0.08)] md:order-2">
              <div className="relative flex min-h-[320px] items-center justify-center rounded-[24px] bg-[radial-gradient(circle_at_top,#fffaf4_0%,#f4ecdf_100%)] p-6 md:min-h-[520px]">
                <img
                  src={product.gallery[activeImage] || product.image}
                  alt={product.title}
                  className="max-h-[460px] max-w-full object-contain"
                />
                {product.discount ? (
                  <span className="absolute left-4 top-4 rounded-full bg-[#b5615d] px-3 py-1 text-xs font-semibold text-white shadow">
                    Save {product.discount}%
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#dcc7aa] bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a633d]">
                {product.category?.name || "Furniture"}
              </span>
              {isAvailable ? (
                <span className="rounded-full bg-[#e1efe8] px-3 py-1 text-xs font-semibold text-[#2f6c4d]">
                  In Stock · {product.stock} available
                </span>
              ) : (
                <span className="rounded-full bg-[#f5dfdc] px-3 py-1 text-xs font-semibold text-[#b5615d]">
                  Sold out
                </span>
              )}
            </div>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">{product.title}</h2>

            <div className="mt-3 flex items-center gap-3 text-sm text-[#6a5b49]">
              <div className="flex items-center gap-1 text-[#c49345]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className={`h-4 w-4 ${index < 4 ? "fill-current" : ""}`} />
                ))}
              </div>
              <span>({product.reviews?.length || 0} reviews)</span>
            </div>

            <div className="mt-5 rounded-[26px] border border-[#eadcca] bg-white/80 p-5 shadow-sm">
              {discountedPrice ? (
                <div className="flex flex-wrap items-end gap-3">
                  <span className="text-lg text-[#8f7f6c] line-through">Rs.{product.price}</span>
                  <span className="text-3xl font-bold text-primary">Rs.{discountedPrice}</span>
                  <span className="rounded-full bg-[#edf4ef] px-3 py-1 text-sm font-semibold text-[#2f6c4d]">
                    {product.discount}% OFF
                  </span>
                </div>
              ) : (
                <span className="text-3xl font-bold text-primary">Rs.{product.price}</span>
              )}

              <p className="mt-4 text-base leading-8 text-[#5f5244]">
                {product.subtitle || "Thoughtfully selected furniture built for comfort, function, and a more refined home atmosphere."}
              </p>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                { label: "Brand", value: product.brand || "Hekto Furniture", icon: BadgeCheck },
                { label: "Material", value: product.material || "Not specified", icon: ShieldCheck },
                { label: "Warranty", value: product.warranty || "As per product policy", icon: RefreshCcw },
                { label: "Delivery", value: product.delivery || "Standard delivery available", icon: Truck },
              ].map((item) => (
                <div key={item.label} className="premium-panel flex items-start gap-3 p-4">
                  <item.icon className="mt-1 h-5 w-5 text-[#8a633d]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#8a633d]">{item.label}</p>
                    <p className="mt-1 text-sm font-medium text-primary">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-6 grid gap-3 text-sm text-[#5f5244] md:grid-cols-2">
              <li><b>Colors:</b> {product.colors || "N/A"}</li>
              <li><b>SKU:</b> {product.sku || "N/A"}</li>
              <li><b>Weight:</b> {product.weight ? `${product.weight} kg` : "N/A"}</li>
              <li><b>Dimensions:</b> {product.length && product.width && product.height ? `${product.length} x ${product.width} x ${product.height} cm` : "N/A"}</li>
              <li><b>Created:</b> {product.createdAt ? new Date(product.createdAt).toLocaleDateString() : "N/A"}</li>
              <li>
                <b>Video:</b>{" "}
                {product.videoUrl ? (
                  <a href={product.videoUrl} target="_blank" rel="noreferrer" className="font-medium text-[#8a633d] underline underline-offset-4">
                    Watch product video
                  </a>
                ) : (
                  "N/A"
                )}
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={handleAddToCart} className="h-12 flex-1 rounded-2xl bg-primary text-white hover:bg-[#1a2f29]">
                Add to Cart
              </Button>
              <Button onClick={handleBuyNow} className="h-12 flex-1 rounded-2xl bg-[#b47b39] text-white hover:bg-[#9a672f]">
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="site-shell pb-12">
        <div className="section-shell p-5 md:p-8">
          <div className="flex flex-wrap gap-3 border-b border-[#e5d5c1] pb-4">
            {["description", "additional", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === tab
                    ? "bg-primary text-white shadow"
                    : "bg-white/70 text-[#6a5a48] hover:bg-white"
                }`}
              >
                {tab === "description"
                  ? "Description"
                  : tab === "additional"
                    ? "Additional Info"
                    : "Reviews"}
              </button>
            ))}
          </div>

          <div className="mt-6 leading-relaxed text-[#5f5244]">
            {activeTab === "description" && (
              <div
                className="prose mt-1 max-w-none text-[#5f5244]"
                dangerouslySetInnerHTML={{
                  __html: product.description || "<p>No detailed description available.</p>",
                }}
              />
            )}

            {activeTab === "additional" && (
              <div className="space-y-6 text-justify">
                <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                  <div className="premium-panel p-4">
                    <p><strong>Brand:</strong> {product.brand || "N/A"}</p>
                    <p><strong>SKU:</strong> {product.sku || "N/A"}</p>
                    <p><strong>Weight:</strong> {product.weight ? `${product.weight} kg` : "N/A"}</p>
                    <p><strong>Dimensions:</strong> {product.length && product.width && product.height ? `${product.length} x ${product.width} x ${product.height} cm` : "N/A"}</p>
                  </div>

                  <div className="premium-panel p-4">
                    <p><strong>Material:</strong> {product.material || "N/A"}</p>
                    <p><strong>Warranty:</strong> {product.warranty || "N/A"}</p>
                    <p><strong>Delivery:</strong> {product.delivery || "N/A"}</p>
                    <p><strong>Colors:</strong> {product.colors || "N/A"}</p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-semibold text-primary">Brief details</h3>
                  {product.additionalInfo ? (
                    <div
                      className="prose max-w-none text-[#5f5244]"
                      dangerouslySetInnerHTML={{ __html: product.additionalInfo }}
                    />
                  ) : (
                    <p className="text-sm text-[#6d5f4b]">No additional information provided.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <p className="font-medium text-primary">Customer Reviews</p>
                {product.reviews?.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {product.reviews.map((rev, idx) => (
                      <div key={idx} className="premium-panel p-4">
                        <p className="font-medium text-primary">{rev.rating}★ rating</p>
                        <p className="mt-2 text-sm text-[#5f5244]">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-[#6d5f4b]">No reviews yet for this product.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
