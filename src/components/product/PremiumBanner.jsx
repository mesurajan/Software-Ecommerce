// src/components/product/PremiumBanner.jsx
import React from "react";
import { Button } from "../../components/ui/button"; 
import { ArrowRight } from "lucide-react";
import premiumsection from "../../assets/Products/premiumsection.png"
import { Link } from "react-router-dom";

const PremiumBanner = () => {
  return (
    <section
      className="relative mt-8 overflow-hidden rounded-[34px] border border-[#dac7af] py-12"
      style={{
        backgroundImage: `url(${premiumsection})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(27,46,40,0.92)_0%,rgba(53,79,67,0.84)_42%,rgba(138,99,61,0.78)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,176,122,0.18),transparent_30%)]" />

      <div className="site-shell relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-6 inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-[#f6e8cf] backdrop-blur-sm">
            Premium living, curated weekly
          </span>

          <h2 className="mb-6 text-3xl font-display font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Furnish with confidence,
            <br />
            <span className="text-[#f0d29d]">shop with a modern luxury feel</span>
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/82 md:text-xl">
            Explore premium furniture collections, refreshed layouts, and home sections that can now be managed directly from the admin side.
          </p>

          <div className="flex flex-col justify-center gap-4 pb-6 sm:flex-row">
            <Link to="/product">
              <Button
                size="lg"
                className="min-w-[210px] bg-[#f0d29d] text-[#24372f] hover:bg-[#f7e0b8]"
              >
                Explore Collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link to="/contact">
              <Button
                variant="outline"
                size="lg"
                className="min-w-[210px] border-white/60 bg-white/8 text-white hover:bg-white/14"
              >
                Contact Us
              </Button>
            </Link>
          </div>

          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {[
              { value: "15K+", label: "Happy Customers" },
              { value: "500+", label: "Products" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                <div className="text-2xl font-display font-bold text-[#f0d29d]">{stat.value}</div>
                <div className="mt-1 text-sm text-white/78">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumBanner;
