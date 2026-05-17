import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import {
  FaMoneyBillWave,
  FaUniversity,
  FaMobileAlt,
} from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import PageHero from "../PageHero";
const token = localStorage.getItem("token"); 


const PaymentProcessing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { items: cartItems } = useSelector((state) => state.cart);

  // Get Buy Now item from route state if present
  const [orderItems, setOrderItems] = useState([]);

  useEffect(() => {
    if (location.state?.buyNowItem) {
      setOrderItems([location.state.buyNowItem]); // single Buy Now item
    } else {
      setOrderItems(cartItems); // default to cart items
    }
  }, [location.state, cartItems]);

  /* =======================
     SHIPPING STATE
  ======================== */
  const [shipping, setShipping] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [selectedPayment, setSelectedPayment] = useState("");

  /* =======================
     PRICE CALCULATION
  ======================== */
  const shippingCharge = 140;

  const subtotal = orderItems.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );

  const totalPrice = subtotal + shippingCharge;

  const orderId = `ORD-${Date.now()}`;
  const orderDate = new Date().toLocaleDateString();

  /* =======================
     HANDLERS
  ======================== */
  const handleChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handleCancel = () => navigate("/cart");

  const handlePayment = async () => {
    if (!shipping.name || !shipping.phone || !shipping.address) {
      toast.error("Please fill all shipping details");
      return;
    }

    if (!selectedPayment) {
      toast.error("Please select a payment method");
      return;
    }

     // ================= COD =================
      if (selectedPayment === "cod") {
        try {
          const res = await axios.post(
            `${import.meta.env.VITE_BACKEND_URL}/api/orders`,
            {
              items: orderItems,
              shipping,
              subtotal,
              deliveryFee: shippingCharge,
              total: totalPrice,
              paymentMethod: "COD",
              paymentStatus: "PENDING", // always pending for COD
            },
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );

          if (res.data.success) {
            toast.success("Order placed successfully (COD)");
            navigate("/myorders"); // redirect to user orders
          } else {
            toast.error("Failed to place COD order");
          }
        } catch (err) {
          console.error(err);
          toast.error("Something went wrong while placing the order");
        }
        return;
      }

    if (selectedPayment === "esewa") {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/payment/esewa/initiate`,
          {
            items: orderItems,
            shipping,
            subtotal,
            deliveryFee: shippingCharge,
            total: totalPrice,
          },
           {
            headers: {
              Authorization: `Bearer ${token}`,  // <-- Pass token
            },
          }
        );

        if (res.data.success) {
          const { esewaUrl, params } = res.data;

          const form = document.createElement("form");
          form.method = "POST";
          form.action = esewaUrl;

          Object.keys(params).forEach((key) => {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = key;
            input.value = params[key];
            form.appendChild(input);
          });

          document.body.appendChild(form);
          form.submit();
        } else {
          toast.error("Failed to initiate eSewa payment");
        }
      } catch (error) {
        console.error(error);
        toast.error("eSewa payment error");
      }
      return;
    }

    toast.info("This payment method will be available soon 🚧");
  };

  const paymentMethods = [
    {
      id: "esewa",
      name: "eSewa",
      icon: <FaMobileAlt />,
      color: "bg-green-600",
      desc: "Pay using your eSewa wallet",
    },
    {
      id: "khalti",
      name: "Khalti",
      icon: <FaMobileAlt />,
      color: "bg-purple-600",
      desc: "Fast and secure Khalti payment",
    },
    {
      id: "banking",
      name: "Net Banking",
      icon: <FaUniversity />,
      color: "bg-blue-600",
      desc: "Pay directly from your bank",
    },
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: <FaMoneyBillWave />,
      color: "bg-gray-800",
      desc: "Pay when your order arrives",
    },
  ];

  const getImageUrl = (imagePath) => {
    if (!imagePath) return `${import.meta.env.VITE_BACKEND_URL}/uploads/default/lightimage.png`;
    if (imagePath.startsWith("http")) return imagePath;
    return `${import.meta.env.VITE_BACKEND_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
  };

  return (
    <div className="min-h-screen bg-transparent pb-10 text-[#0A174E]">
      <PageHero
        eyebrow="Checkout"
        title="Payment processing"
        description="Confirm shipping, review your order, and choose a payment method inside the same Hekto premium flow."
      />

    <div className="site-shell flex justify-center px-0 py-8">
       
      <ToastContainer />

      <div className="section-shell grid w-full max-w-6xl grid-cols-1 gap-8 p-6 lg:grid-cols-2 lg:p-8">
        {/* LEFT — ORDER DETAILS */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-primary">Order Details</h2>

          <div className="premium-panel space-y-2 p-4 text-sm">
            <div className="flex justify-between">
              <span>Order ID</span>
              <span>{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span>Order Date</span>
              <span>{orderDate}</span>
            </div>
            <div className="flex justify-between">
              <span>Status</span>
              <span className="text-orange-600 font-semibold">Pending</span>
            </div>
          </div>

          <div className="premium-panel max-h-[400px] space-y-4 overflow-y-auto p-4">
            {orderItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 rounded-[22px] border border-[#eadcca] bg-white/80 p-3">
                <img
                  src={getImageUrl(item.chairimage)}
                  alt={item.title}
                  className="h-20 w-20 rounded-[18px] bg-[linear-gradient(180deg,#fffdf8_0%,#f2e9dc_100%)] object-contain p-2"
                />
                <div className="flex-1">
                  <p className="font-semibold text-primary">{item.title}</p>
                  <p className="text-sm text-[#6d5f4b]">
                    Rs. {item.price} × {item.quantity}
                  </p>
                </div>
                <p className="font-semibold text-primary">
                  Rs. {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="premium-panel space-y-2 p-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Rs. {shippingCharge}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>Rs. {totalPrice}</span>
            </div>
          </div>
        </div>

        {/* RIGHT — SHIPPING + PAYMENT */}
        <div className="space-y-6">
          <div className="premium-panel space-y-3 p-5">
            <h3 className="text-xl font-bold text-primary">Shipping Address</h3>

            <input
              name="name"
              placeholder="Full Name"
              value={shipping.name}
              onChange={handleChange}
              className="h-12 w-full rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              name="email"
              placeholder="Email Address"
              value={shipping.email}
              onChange={handleChange}
              className="h-12 w-full rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <input
              name="phone"
              placeholder="Phone Number"
              value={shipping.phone}
              onChange={handleChange}
              className="h-12 w-full rounded-2xl border border-[#ddcdb9] bg-white/85 px-4"
            />
            <textarea
              name="address"
              rows="3"
              placeholder="Full Address"
              value={shipping.address}
              onChange={handleChange}
              className="min-h-[120px] w-full rounded-[24px] border border-[#ddcdb9] bg-white/85 p-4"
            />
          </div>

          <div className="premium-panel p-5">
            <h3 className="mb-4 text-xl font-bold text-primary">Payment Method</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition
                    ${
                      selectedPayment === method.id
                        ? "ring-2 ring-[#b47b39] bg-[#fbf1e5]"
                        : "border border-[#eadcca] bg-white/80 hover:shadow-md"
                    }`}
                >
                  <div
                    className={`w-11 h-11 flex items-center justify-center rounded-full text-white ${method.color}`}
                  >
                    {method.icon}
                  </div>
                  <div>
                    <p className="font-semibold">{method.name}</p>
                    <p className="text-sm text-[#6d5f4b]">{method.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="flex-1 rounded-2xl bg-[#c5534b] py-3 text-white transition hover:bg-[#af443d]"
            >
              Cancel
            </button>
            <button
              onClick={handlePayment}
              className="flex-1 rounded-2xl bg-primary py-3 text-white transition hover:bg-[#1d322b]"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default PaymentProcessing;
