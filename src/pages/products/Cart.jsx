import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { IoMdRemove, IoMdAdd } from "react-icons/io";
import { BsTrash } from "react-icons/bs";
import {
  clearCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../../Apps/Reducers/cartSlice";
import { FaRegHeart } from "react-icons/fa";
import EmptyCartImg from "../../assets/images/empty-cart.png";
import {Link, useNavigate } from "react-router-dom";
import { addToWishlist } from "../../Apps/Reducers/wishlistSlice";
import PageHero from "../../components/PageHero";
const Cart = () => {

  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ➖ decrease qty
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(decreaseQuantity({ id: item.id }));
    } else {
       // Optionally show a toast instead of removing
      // toast.info("Minimum quantity is 1");
      return;
   
    }
  };

  // ➕ increase qty
  const handleIncrease = (item) => {
    dispatch(increaseQuantity({ id: item.id }));
  };

  // ❌ remove item
  const handleRemoveFromCart = (id) => {
    dispatch(removeFromCart({ id }));
  
  };

  // 🛒 Buy Now → Checkout
  const handleBuyNow = (item) => {
    navigate("/paymentprocessing", {
      state: {
        buyNowItem: {
          id: item.id,
          title: item.title,
          price: item.price,
          chairimage: item.chairimage,
          quantity: item.quantity,
        },
      },
    });
  };

  const handleWishlist = (item) => {
  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return;
  }

  dispatch(
    addToWishlist({
      id: item.id,
      title: item.title,
      price: item.price,
      chairimage: item.chairimage,
    })
  );
};


  // 💰 total price (same as old cart)
  const totalPrice = items.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );

  // 💳 normal checkout
  const handleCheckout = () => {
    navigate("/paymentprocessing", {
      state: {
        items,
      },
    });
  };

  return (
  <div className="min-h-screen bg-transparent pb-10 text-[#0A174E]">
  
    <section className="site-shell py-12 mt-8">
     

      {items.length === 0 ? (
           <div className="section-shell flex flex-col items-center justify-center px-6 py-20">
          <img
            src={EmptyCartImg}
            alt="Empty Cart"
            className="w-60 h-60 object-contain mb-6"
          />
          <h2 className="mb-2 text-2xl font-semibold text-primary">
            Your cart is empty
          </h2>
          <p className="mb-6 text-center text-[#6d5f4b]">
            Looks like you haven’t added anything to your cart yet.
          </p>
          <Link
            to="/product"
            className="rounded-2xl bg-primary px-6 py-3 text-white transition hover:bg-[#1d322b]"
          >
            Go Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* CART ITEMS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 mt-25">
            {items.map((item) => (
              <div
                key={item.id}
                className="premium-panel relative p-4 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(60,40,20,0.10)]"
              >
                {/* Remove */}
                <div className="absolute top-3 right-3 flex gap-2">
                   <button
                          onClick={() => handleWishlist(item)}
                           className="rounded-full bg-white p-2 shadow hover:bg-[#f7dfe8]"
                         >
                           <FaRegHeart className="text-pink-500 size-3 md:size-4" />
                         </button> 
                <button
                  onClick={() => {
                    const confirmDelete = window.confirm(
                      "Are you sure you want to remove this item from your cart?"
                    );
                    if (confirmDelete) {
                      handleRemoveFromCart(item.id);
                    }
                  }}
                  className="rounded-full bg-white p-2 shadow text-red-500 hover:bg-red-100"
                >
                  <BsTrash size={14} />
                </button>
              </div>


                {/* Image */}
                <div className="mb-4 mt-6 flex h-48 w-full items-center justify-center overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#fffdf8_0%,#f2e9dc_100%)] p-4">
                  <img
                    src={item.chairimage}
                    alt={item.title}
                    className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <h3 className="line-clamp-2 text-base font-semibold text-primary">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-[#6d5f4b]">
                  Rs. {item.price}
                </p>

                {/* Quantity + Price */}
                <div className="mt-4 flex items-center justify-between border-t border-[#eadcca] pt-4">
                  <div className="flex items-center gap-2 rounded-2xl bg-[#f4ecdf] p-1">
                    <button
                      onClick={() => handleDecrease(item)}
                      className="rounded-xl bg-white p-2 hover:bg-[#ebe0d0]"
                    >
                      <IoMdRemove size={14} />
                    </button>

                    <span className="text-sm font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => handleIncrease(item)}
                      className="rounded-xl bg-white p-2 hover:bg-[#ebe0d0]"
                    >
                      <IoMdAdd size={14} />
                    </button>
                  </div>

                  <span className="text-sm font-semibold text-primary">
                    Rs. {(Number(item.price) * item.quantity).toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => handleBuyNow(item)}
                  className="mt-4 w-full rounded-2xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-[#1d322b]"
                >
                  Buy Now
                </button>
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div className="section-shell mt-8 flex flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row">
            <p className="text-lg font-semibold text-primary">
              Total:{" "}
              <span className="text-primary">
                Rs. {totalPrice.toLocaleString()}
              </span>
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  const confirmDelete = window.confirm(
                    "Are you sure you want to clear your cart?"
                  );
                  if (confirmDelete) {
                    dispatch(clearCart());
                  }
                }}
                className="rounded-2xl bg-[#c5534b] px-4 py-3 text-white transition hover:bg-[#af443d]"
              >
                Clear Cart
              </button>
              <button
                onClick={handleCheckout}
                className="rounded-2xl bg-primary px-5 py-3 text-white transition hover:bg-[#1d322b]"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
 </div>
  );
};

export default Cart;
