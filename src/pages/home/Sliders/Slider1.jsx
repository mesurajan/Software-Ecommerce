import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import axios from "axios";
import { Skeleton } from "../../../components/ui/skeleton";

// Fixed left image from frontend assets
import leftImage from "../../../assets/images/Home/lightimage.png";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function SimpleSlider() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const fetchBanners = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/banner`);
      setBanners(res.data);
      setHasFetchError(false);
    } catch (err) {
      console.error("Error fetching banners:", err);
      setHasFetchError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    beforeChange: (_, next) => setCurrentSlide(next),
    appendDots: () => (
      <ul className="flex justify-center gap-2 mt-10">
        {banners.map((_, index) => {
          const isActive = index === currentSlide;
          return (
            <li
              key={index}
              onClick={() => sliderRef.current?.slickGoTo(index)}
              className={`cursor-pointer transition-colors duration-300 rounded-sm ${
                isActive ? "bg-[#0A174E]" : "bg-gray-400"
              }`}
              style={{ width: "16px", height: "4px" }}
            />
          );
        })}
      </ul>
    ),
  };

  const getImageUrl = (path) => {
    if (!path) return `${BACKEND_URL}/uploads/default/lightimage.png`;
    if (path.startsWith("http")) return path;
    return `${BACKEND_URL}${path.startsWith("/") ? path : `/${path}`}`;
  };

  if (loading || hasFetchError || !banners.length) {
    return (
      <div className="container mx-auto overflow-hidden rounded-[34px] border border-[#e5d6c4] bg-[linear-gradient(135deg,#f7efe4_0%,#efe0ce_100%)] px-4 py-8 md:px-10 md:py-12">
        <div className="grid items-center gap-8 md:grid-cols-[220px_minmax(0,1fr)_320px]">
          <Skeleton className="h-48 w-full rounded-[26px] bg-[#eadcc8]" />
          <div className="space-y-4">
            <Skeleton className="h-5 w-32 bg-[#e6d4be]" />
            <Skeleton className="h-12 w-full max-w-xl bg-[#eadcc8]" />
            <Skeleton className="h-20 w-full max-w-2xl bg-[#efe5d7]" />
            <Skeleton className="h-11 w-36 rounded-xl bg-[#d8c09d]" />
          </div>
          <Skeleton className="h-64 w-full rounded-[30px] bg-[#eadcc8]" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto slider-container overflow-hidden rounded-[34px] border border-[#d8ccb9] bg-[linear-gradient(135deg,#fff8f0_0%,#f6ebde_45%,#ead9c3_100%)] pt-6 shadow-[0_28px_70px_rgba(62,44,21,0.10)]">
      
      <Slider ref={sliderRef} {...settings}>
        {banners.map((el, i) => (
          <div key={i}>
            <div className="relative flex flex-col items-center justify-start gap-7 overflow-hidden px-4 py-8 md:flex-row md:items-center md:gap-0 md:px-8 lg:px-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(180,123,57,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(35,64,56,0.12),transparent_24%)]" />
              
              {/* Fixed Left image */}
              <div className="relative z-10 flex flex-shrink-0 items-start justify-start px-2 md:mt-0 md:px-0">
                <img
                  src={leftImage}
                  alt="left visual"
                  className="mt-0 h-auto w-full max-w-[220px] md:max-w-[280px] lg:max-w-[320px]"
                />
              </div>

              {/* Text Content */}
              <div className="subheader relative z-10 flex w-full flex-col items-center px-[20px] py-4 text-center md:w-[500px] md:items-start md:py-[90px] md:text-left lg:w-[560px] xl:w-[620px]">
                <span className="mb-4 rounded-full bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8a633d]">
                  {el.subtitle}
                </span>
                <div className="text-[28px] font-bold leading-tight text-primary md:text-[46px]">
                  <h1>{el.title}</h1>
                </div>
                <p className="max-w-[520px] py-[15px] text-[13px] leading-relaxed text-[#5f503f] sm:text-sm md:text-base md:text-justify">
                  {el.description}
                </p>
                <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row md:items-start">
                  <Link to={`/product`} className="primary-btn">
                    Shop Now
                  </Link>
                  {el.discountPercentage > 0 ? (
                    <span className="rounded-full border border-[#d7c1a3] bg-white/80 px-4 py-2 text-sm font-semibold text-[#8a633d]">
                      Save {el.discountPercentage}% today
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Right image */}
              <div className="sofaimage relative z-10 flex w-full flex-shrink-0 items-center justify-center px-4 py-4 md:w-[420px] md:px-[20px] md:py-[50px] lg:w-[520px] lg:px-[30px] xl:w-[620px]">
                <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(180,123,57,0.18),transparent_65%)] blur-2xl" />
                <img
                  src={getImageUrl(el.image)}
                  alt="banner visual"
                  className="relative z-10 h-auto w-[240px] object-contain drop-shadow-[0_22px_45px_rgba(50,37,23,0.18)] md:w-[420px] lg:w-[500px] xl:w-[560px]"
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default SimpleSlider;
