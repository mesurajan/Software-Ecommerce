import React from 'react'
import Car from "../../../assets/images/offer/car.png";
import Bonus from "../../../assets/images/offer/bonus.png";
import Achivement from "../../../assets/images/offer/achivement.png";
import Call from "../../../assets/images/offer/call.png";

function WhatshopOffers() {
  const features = [
    {
      image: Car,
      title: "White-Glove Delivery",
      description:
        "Fast, careful delivery with furniture handling designed for premium homes and busy families.",
    },
    {
      image: Bonus,
      title: "Designer Rewards",
      description:
        "Enjoy exclusive member pricing, seasonal bonuses, and curated launches across our signature collections.",
    },
    {
      image: Achivement,
      title: "Crafted Quality",
      description:
        "Built with durable materials, refined finishes, and long-lasting comfort for everyday luxury living.",
    },
    {
      image: Call,
      title: "Dedicated Support",
      description:
        "Talk to a real furniture specialist for styling advice, product guidance, and after-sales support.",
    },
  ];

  return (
    <div>
         {/* What shop Offers */}
          <section className="container mt-6 mb-6 px-4">
            <div className="section-shell px-4 py-10 md:px-8">
              {/* Header */}
              <header className="text-center text-2xl sm:text-3xl md:text-[35px] font-semibold text-primary">
             Our Features
              </header>
              <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-[#74624d] md:text-base">
                Furniture chosen for comfort, craftsmanship, and a polished home experience from order to delivery.
              </p>
    
              {/* Grid */}
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="premium-panel flex flex-col items-center gap-4 p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(61,42,23,0.08)]"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-[linear-gradient(180deg,#fffdf9_0%,#f1e5d3_100%)]">
                      <img src={feature.image} alt={feature.title} className="h-14 w-14 object-contain" />
                    </div>
                    <h1 className="text-lg font-semibold text-primary md:text-xl">{feature.title}</h1>
                    <p className="text-sm text-[#6f5d49] md:text-[14px]">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>   
    </div>
   
  )
}

export default WhatshopOffers
