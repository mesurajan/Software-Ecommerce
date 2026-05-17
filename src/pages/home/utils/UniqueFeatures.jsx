// src/components/Home/UniqueFeatures.jsx
import React from 'react';
import BigSofa from "../../../assets/images/chairs/Bigsofa.png";
import { useNavigate } from "react-router-dom";

function UniqueFeatures() {
  const navigate = useNavigate();
  
  return (
    <div>
         {/* Unique Features  */}
     <section className="container mt-16 px-4">
      <div className="section-shell flex flex-col items-center justify-center gap-10 overflow-hidden px-4 py-10 md:flex-row md:px-10 lg:flex-row">
        <div className="relative flex w-full justify-center md:w-1/2">
          <div className="absolute inset-x-6 top-10 h-[72%] rounded-full bg-[radial-gradient(circle,rgba(180,123,57,0.22),transparent_70%)] blur-2xl" />
          <img src={BigSofa} alt="bigsofa" className="relative z-10 w-full max-w-[560px] object-contain"/>
          
        </div>

        <div className="w-full md:w-1/2">
          <span className="inline-block rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#8a633d]">
            Signature Comfort
          </span>
          <h1 className="mt-5 text-2xl font-bold text-primary sm:text-3xl md:max-w-[520px] md:text-[38px] text-center md:text-left">
            Unique Features of Latest &
            Trending Products
          </h1>

    <ul className="py-6 text-[14px] sm:text-[15px] text-[#5f503f] max-w-full md:max-w-[520px] space-y-4">    
        <li className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 shadow-sm">
            <span className="h-2.5 w-2.5 bg-[#b5615d] rounded-full flex-shrink-0"></span>
            All frames constructed with hardwood solids and laminates
        </li>
        <li className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 shadow-sm">
            <span className="h-2.5 w-2.5 bg-primary rounded-full flex-shrink-0"></span>
            Reinforced with double wood dowels, corner and machine nails
        </li>
        <li className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 shadow-sm">
            <span className="h-2.5 w-2.5 bg-[#6d8b7b] rounded-full flex-shrink-0"></span>
            Arms, backs and seats are structurally reinforced
        </li>
        </ul>


          <div className="flex flex-col items-center gap-4 py-[10px] sm:mt-6 md:flex-row md:items-center md:gap-6">
          {/* Button */}
          <div>
            <button
                  onClick={() => navigate("/product")}
                className="primary-btn md:px-12 md:py-4"
              >
                Shop Now
            </button>
          </div>
          <div className="text-center md:text-left">
            <h2 className="font-semibold text-primary">B&B Italian Sofa</h2>
            <p className="text-sm text-[#7c6a56]">A statement piece built for lounge-worthy evenings.</p>
          </div>
        </div>

        </div>
      </div>
     </section>
    </div>
  )
}

export default UniqueFeatures
