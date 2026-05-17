import React from "react";
import { Gem, ShieldCheck, Sparkles, Truck } from "lucide-react";

const ProductHero = () => {
  const trustPillars = [
    { icon: ShieldCheck, label: "Quality checked collections" },
    { icon: Truck, label: "Reliable delivery across Nepal" },
    { icon: Gem, label: "Premium finishes and materials" },
  ];

  return (
    <section className="relative overflow-hidden rounded-[34px] border border-[#e5d7c5] bg-[linear-gradient(135deg,#f8f0e4_0%,#fffaf3_45%,#efe3d1_100%)] px-0 py-10 shadow-[0_20px_60px_rgba(60,40,20,0.08)] md:py-14">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-8 top-8 h-44 w-44 rounded-full bg-[#d9be92]/35 blur-3xl" />
        <div className="absolute bottom-10 right-8 h-56 w-56 rounded-full bg-[#234038]/10 blur-3xl" />
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(180,123,57,0.18),transparent)]" />
      </div>

      <div className="site-shell relative z-10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dcc7aa] bg-white/80 px-4 py-2 text-primary shadow-sm animate-fade-in">
            <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium tracking-[0.18em] uppercase">Curated furniture collection</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-[#1f312b] animate-fade-in md:text-5xl xl:text-6xl" style={{ animationDelay: "0.1s" }}>
              Production-ready furniture shopping
              <span className="mt-2 block text-[#8a633d]">designed for elegant, real homes</span>
            </h1>

            <p className="max-w-2xl text-base leading-8 text-[#5d5144] animate-fade-in md:text-lg" style={{ animationDelay: "0.2s" }}>
              Browse statement sofas, dining sets, bedroom essentials, and storage solutions with a cleaner buying experience, stronger filters, and a premium catalogue feel.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              {trustPillars.map((pillar) => (
                <div key={pillar.label} className="rounded-2xl border border-white/70 bg-white/70 px-4 py-4 text-left shadow-sm backdrop-blur">
                  <pillar.icon className="mb-3 h-5 w-5 text-[#8a633d]" />
                  <p className="text-sm font-medium text-[#274239]">{pillar.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { value: "500+", label: "Products" },
              { value: "Trusted", label: "Crafted quality" },
              { value: "Fast", label: "Admin updates live" },
            ].map((stat, index) => (
              <div key={stat.label} className="rounded-[28px] border border-[#eadcca] bg-white/78 p-6 text-center shadow-[0_16px_40px_rgba(70,48,28,0.08)] animate-fade-in" style={{ animationDelay: `${0.35 + index * 0.05}s` }}>
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="mt-2 text-sm uppercase tracking-[0.2em] text-[#8a633d]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
