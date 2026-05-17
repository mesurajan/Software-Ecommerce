// src/components/ProductCard.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "../../Apps/Reducers/cartSlice";
import { addToWishlist } from "../../Apps/Reducers/wishlistSlice";
import { ShoppingCart } from "lucide-react";

const slugify = (str) =>
  str?.toString().toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "") || "product";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const getImageUrl = (imagePath) => {
  if (!imagePath) return `${BACKEND_URL}/uploads/default/lightimage.png`;
  if (imagePath.startsWith("http")) return imagePath;
  return `${BACKEND_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
};

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!product) return null;

  const normalized = {
    id: product._id || product.id,
    title: product.title || "Untitled Product",
    price: product.price || 0,
    image: getImageUrl(product.image),
    slug: product.slug || slugify(product.title),
  };

  const productLink = `/productdetails/${normalized.id}/${normalized.slug}`;

  const handleWishlist = () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    dispatch(
      addToWishlist({
        id: normalized.id,
        title: normalized.title,
        price: normalized.price,
        chairimage: normalized.image,
      })
    );
    alert("Product added to wishlist!");
  };

  const handleCart = () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    dispatch(
      addToCart({
        id: normalized.id,
        title: normalized.title,
        price: normalized.price,
        chairimage: normalized.image,
        quantity: 1,
      })
    );
    alert("Product added to cart!");
  };

const handleBuyNow = () => {
  const token = localStorage.getItem("token");
  if (!token) return navigate("/login");

  // Do NOT add to cart here
  navigate("/paymentprocessing", { state: { buyNowItem: {
    id: normalized.id,
    title: normalized.title,
    price: normalized.price,
    chairimage: normalized.image,
    quantity: 1,
  }} });
};


  return (
    <div className="group premium-panel relative flex flex-col items-center overflow-hidden p-3 md:p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(60,40,20,0.10)]">
      {/* Wishlist + Cart Buttons */}
      <div className="absolute top-2 right-2 flex gap-2">
        <button
          onClick={handleWishlist}
          className="rounded-full bg-white/90 p-2 shadow-md transition hover:bg-[#f4dfdd]"
        >
          <FaRegHeart className="text-[#b5615d] size-3 md:size-4" />
        </button>
        <button
          onClick={handleCart}
          className="rounded-full bg-white/90 p-2 shadow-md transition hover:bg-[#dde7e3]"
        >
          <ShoppingCart className="size-3 md:size-4" />

        </button>
      </div>

      {/* Product Image */}
      <div className="mb-2 flex h-[150px] w-[100px] items-center justify-center overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#fffdf8_0%,#f2e9dc_100%)] md:h-[240px] md:w-[200px]">
        <img
          src={normalized.image}
          alt={normalized.title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-108"
        />
      </div>

      {/* Product Info */}
      <div className="mt-2 text-center">
        <h3 className="line-clamp-2 text-sm font-semibold text-primary md:text-base">{normalized.title}</h3>
        <p className="mt-1 text-xs font-medium text-[#7a6249] md:text-sm">Rs.{normalized.price}</p>
      </div>

      {/* Action Buttons */}
     <div className="mt-4 flex w-full flex-nowrap gap-2">
      <Link to={productLink}>
        <button className="viewdetails-btn whitespace-nowrap">View Details</button>
      </Link>
      <button onClick={handleBuyNow} className="buynow-btn whitespace-nowrap border border-[#a87337]/20">
        Buy Now
      </button>
    </div>

    </div>
  );
};

export default ProductCard;
