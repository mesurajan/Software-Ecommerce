// src/pages/WhishList.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist, clearWishlist } from "../../Apps/Reducers/wishlistSlice";
import { addToCart } from "../../Apps/Reducers/cartSlice";
import EmptyCartImg from "../../assets/images/empty-cart.png";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingCart } from "lucide-react";
import DreamChair from "../../assets/images/dreams.png";
import PageHero from "../../components/PageHero";

// ✅ Slugify function (same as ProductCard)
const slugify = (str) =>
  str?.toString().toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "") || "product";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

const getImageUrl = (imagePath) => {
  if (!imagePath) return `${BACKEND_URL}/uploads/default/lightimage.png`;
  if (imagePath.startsWith("http")) return imagePath;
  return `${BACKEND_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
};

export default function WhishList() {
  const { items } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = (chair) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to add products to your cart!");
      navigate("/login");
      return;
    }
    dispatch(
      addToCart({
        id: chair.id,
        title: chair.title,
        price: chair.price,
        chairimage: chair.chairimage,
        quantity: 1,
      })
    );
  };

  if (items.length === 0) {
    return (
    <div className="min-h-screen bg-transparent pb-10 text-[#0A174E]">
 
      <div className="site-shell">
      <div className="section-shell mt-8 flex flex-col items-center justify-center px-6 py-20 text-center">
        <img src={EmptyCartImg} alt="Empty Wishlist" className="w-60 h-60 object-contain mb-6" />
        <h2 className="mb-2 text-2xl font-semibold text-primary">Your wishlist is empty</h2>
        <p className="mb-6 text-center text-[#6d5f4b]">
          Looks like you haven’t added anything to your Wishlist yet.
        </p>
        <Link
          to="/product"
          className="rounded-2xl bg-primary px-6 py-3 text-white transition hover:bg-[#1d322b]"
        >
          Go Shopping
        </Link>
      </div>
      </div>
    </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-14 text-[#0A174E]">

      <div className="site-shell flex flex-col gap-6 py-8 mt-25">
        {/* Clear Wishlist Button */}
        <div className="section-shell flex flex-col gap-5 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h1 className="text-2xl font-bold text-primary md:text-3xl">A little list of big dreams.</h1>
            <p className="mt-1 text-[#6d5f4b]">
              Don’t wait too long… the best pieces won’t stay forever! ⏳
            </p>
          </div>

          <button
            onClick={() => {
              const confirmDelete = window.confirm(
                "Are you sure you want to clear your Wishlist?"
              );
              if (confirmDelete) {
                dispatch(clearWishlist());
              }
            }}
            className="rounded-2xl bg-[#c5534b] px-5 py-3 font-semibold text-white transition hover:bg-[#af443d] hidden md:block"
          >
            Clear Wishlist
          </button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 py-2">
          {items.map((item) => {
            const slug = slugify(item.title);
            const productLink = `/productdetails/${item.id}/${slug}`;

            return (
              <div
                key={item.id}
                className="premium-panel relative flex h-full flex-col overflow-hidden p-4 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(60,40,20,0.10)]"
              >
                {/* Top-right icons */}
                <div className="absolute top-2 right-2 flex gap-2 z-20">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary shadow hover:bg-[#e6efe9]"
                    title="Add to Cart"
                  >
                    <ShoppingCart className="size-4" />
                  </button>

                  <button
                    onClick={() => {
                      const confirmDelete = window.confirm(
                        "Are you sure you want to delete this item from your Wishlist?"
                      );
                      if (confirmDelete) {
                        dispatch(removeFromWishlist(item.id));
                      }
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8dfdb] text-[#b5524b] hover:bg-[#f3cdc7]"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                {/* Image (fixed size) */}
                <div className="mx-auto mt-4 mb-4 flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#fffdf8_0%,#f2e9dc_100%)] p-4">
                 <img
                    src={getImageUrl(item.chairimage)}
                    alt={item.title}
                    className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-300"
                  />
                </div>
                

                {/* Content */}
                <div className="flex flex-grow flex-col items-center px-2 text-center">
                  <h3 className="mb-1 line-clamp-2 text-base font-semibold text-primary md:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[#7a6249] md:text-base">Rs.{item.price}</p>
                  {item.description && (
                    <p className="mt-1 text-sm text-[#6d5f4b]">{item.description}</p>
                  )}
                </div>

                {/* Bottom Buttons */}
                <div className="mt-4 mb-1 flex w-full gap-2 justify-center">
                  <Link to={productLink}>
                    <button className="viewdetails-btn whitespace-nowrap">View Details</button>
                  </Link>
                  <button
                    onClick={() => {
                      const token = localStorage.getItem("token");
                      if (!token) {
                        alert("Please login to continue with Buy Now!");
                        navigate("/login");
                        return;
                      }
                     navigate("/paymentprocessing", {
                        state: {
                          buyNowItem: {
                            id: item.id,
                            title: item.title,
                            price: item.price,
                            chairimage: item.chairimage,
                            quantity: 1,
                          },
                        },
                      });
                    }}
                    className="buynow-btn whitespace-nowrap"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="section-shell mt-10 flex flex-col items-center justify-center gap-6 px-6 py-10 text-center md:flex-row md:gap-16">
          <div className="flex items-center justify-center">
            <img
              src={DreamChair}
              alt="Dream Chair"
              className="h-45 w-45 md:h-[380px] md:w-[380px]"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary md:text-3xl">
              Turning dreams into reality ✨
            </h2>
            <p className="mt-2 mb-4 max-w-lg text-justify text-[#6d5f4b] md:mb-8">
              Your wishlist is more than just a list — it’s a collection of your style, your
              comfort, and your dreams for the perfect space. Every piece you’ve saved tells a
              story of how you want your home to feel. Don’t let your favorites slip away — bring
              them home today and start turning your dream space into a reality. ✨
            </p>

            <button className="viewdetails-btn py-2">
              <Link to="/product">Continue Shopping</Link>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
