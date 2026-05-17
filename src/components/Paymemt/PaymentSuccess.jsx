import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import premiumsection from "../../assets/aboutus/hero-furniture.jpg";

function PaymentSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const placeOrder = async () => {
      const token = localStorage.getItem("token");
      const orderData = JSON.parse(localStorage.getItem("pendingOrder"));

      if (!orderData) return;

      try {
        await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/orders/my`,
          orderData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        localStorage.removeItem("pendingOrder");
        localStorage.removeItem("cart");
      } catch (err) {
        console.error("Failed to save order:", err);
      }
    };

    placeOrder();
  }, []);

  return (
    <div className="site-shell py-10">
      <section
        className="relative flex min-h-[80vh] items-center justify-center overflow-hidden rounded-[34px] px-4 py-20"
        style={{
          backgroundImage: `url(${premiumsection})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(35,64,56,0.93)_0%,rgba(44,74,63,0.82)_48%,rgba(180,123,57,0.76)_100%)]"></div>

        <div className="relative z-10 w-full max-w-xl rounded-[32px] border border-white/20 bg-white/88 p-10 text-center shadow-[0_24px_70px_rgba(37,29,18,0.18)] backdrop-blur">
          <span className="inline-flex rounded-full border border-[#d7c1a3] bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8a633d]">
            Order confirmed
          </span>
          <h1 className="mt-5 text-5xl font-extrabold text-[#2b7d43]">
            Success!
          </h1>
          <p className="mt-4 mb-8 text-[#5f5244]">
            Your payment has been successfully processed and your order is confirmed.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button
              onClick={() => navigate("/")}
              className="rounded-2xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-[#1d322b]"
            >
              Back to Home
            </button>
            <button
              onClick={() => navigate("/myorders")}
              className="rounded-2xl bg-[#149c43] px-6 py-3 font-semibold text-white transition hover:bg-[#118539]"
            >
              View My Orders
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PaymentSuccess;
