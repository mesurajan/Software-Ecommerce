import React, { useEffect, useState, useRef } from "react";
import Slider from "react-slick";
import axios from "axios";
import ProductCard from "../../../components/product/ProductCard";
import showcase01 from "../../../assets/images/Home/showcase01.png";
import showcase02 from "../../../assets/images/Home/showcase02.png";
import { Link } from "react-router-dom";
import HomeSectionSkeleton from "../../../components/home/HomeSectionSkeleton";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function TrendingProducts() {
  const [trendingData, setTrendingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  // ✅ Fetch trending products from backend
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/api/trendingproducts`);
        setTrendingData(Array.isArray(data) ? data : []);
        setHasFetchError(false);
      } catch (err) {
        console.error("Error fetching trending products:", err);
        setHasFetchError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  // ✅ Helper for image path
  const getImageUrl = (path) => {
    if (!path) return `${BACKEND_URL}/uploads/default/lightimage.png`;
    if (path.startsWith("http")) return path;
    return `${BACKEND_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;
  };

  // ✅ react-slick settings
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    beforeChange: (_, next) => setCurrentSlide(next),
    appendDots: () => (
      <ul className="flex justify-center gap-3 mt-6">
        {trendingData.map((_, index) => (
          <li
            key={index}
            onClick={() => sliderRef.current?.slickGoTo(index)}
            className={`cursor-pointer transition-colors duration-300 rounded-sm ${
              index === currentSlide ? "bg-[#03045E]" : "bg-gray-400"
            }`}
            style={{ width: "16px", height: "4px" }}
          />
        ))}
      </ul>
    ),
  };

  if (loading || hasFetchError || !trendingData.length) {
    return <HomeSectionSkeleton title="Trending Products" cards={4} showPromo />;
  }

  return (
    <div className="container mx-auto px-4 md:px-10">
      {/* Title */}
      <header className="text-mainbackground text-[35px] font-semibold flex justify-center mt-10 mb-10">
        <h1>Trending Products</h1>
      </header>

      {/* ✅ Slider (each category = one slide) */}
      <div className="px-2 mx-auto max-w-7xl md:px-0">
        <Slider ref={sliderRef} {...settings}>
          {trendingData.map((category, index) => (
            <div key={index}>
              {/* Category Title */}
              <h2 className="text-[20px] font-semibold text-[#03045E] mb-6 text-center">
                {category.category}
              </h2>

              {/* Products Grid inside each slide */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                {category.products.map((product, i) => (
                  <ProductCard
                    key={product._id || i}
                    product={{
                      id: product.productId || product._id,
                      title: product.title,
                      price: product.price,
                      image: getImageUrl(product.chairimage),
                      slug: product.slug,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* ✅ Promo Sections */}
      <div className="mt-14 mb-12 flex flex-col justify-center gap-6 md:flex-row md:gap-4">
        <div className="premium-panel w-full p-6 lg:w-1/3 flex flex-col justify-between items-start">
          <h2 className="text-[24px] font-bold text-primary">
            23% off on all products
          </h2>
          <Link to="/product" className="mt-2 font-semibold text-[#b47b39]">
            Shop Now
          </Link>
          <img
            src={showcase01}
            alt="promo"
            className="mt-6 w-[213px] h-[207px] object-contain"
          />
        </div>

        <div className="premium-panel w-full p-6 lg:w-1/3 flex flex-col justify-between items-start">
          <h2 className="text-[24px] font-bold text-primary">
            23% off on all products
          </h2>
          <Link to="/product" className="font-semibold text-[#b47b39]">
            View Collection
          </Link>
          <img src={showcase02} alt="promo" className="mt-6 object-contain" />
        </div>


         <div className="premium-panel w-full p-6 lg:w-1/3 flex flex-col justify-between items-start">
          <h2 className="text-[24px] font-bold text-primary">
            23% off on all products
          </h2>
          <Link to="/product" className="font-semibold text-[#b47b39]">
            View Collection
          </Link>
          <img src={showcase02} alt="promo" className="mt-6 object-contain" />
        </div>
      </div>
    </div>
  );
}

export default TrendingProducts;
