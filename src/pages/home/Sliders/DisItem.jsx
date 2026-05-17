import React, { useEffect, useState, useRef } from "react";
import Slider from "react-slick";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import HomeSectionSkeleton from "../../../components/home/HomeSectionSkeleton";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5174";

function DisItem() {
  const [groupedItems, setGroupedItems] = useState({});
  const [loading, setLoading] = useState(true);
  const [hasFetchError, setHasFetchError] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  // Fetch items from backend
  const fetchItems = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/api/discountitem`);
      const items = Array.isArray(res.data) ? res.data : [];

      // ✅ Group items by category
      const grouped = items.reduce((acc, item) => {
        const cat = item.category || "Other";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(item);
        return acc;
      }, {});

      setGroupedItems(grouped);
      setHasFetchError(false);
    } catch (err) {
      console.error("Error fetching discount items:", err);
      setHasFetchError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    beforeChange: (_, next) => setCurrentSlide(next),
  };

  const categories = Object.keys(groupedItems);
  if (loading || hasFetchError || !categories.length) {
    return <HomeSectionSkeleton title="Discount Item" tabs={3} cards={1} />;
  }

  return (
    <div className="px-4 mx-auto max-w-7xl md:px-0">
      {/* Heading */}
      <div className="flex justify-center mb-4">
        <h1 className="text-[28px] md:text-[32px] font-semibold text-[#0A174E]">
          Discount Item
        </h1>
      </div>

      {/* Category Nav */}
      <ul className="flex justify-center gap-4 md:gap-10 mb-6 text-[14px]">
        {categories.map((cat, index) => (
          <li
            key={index}
            onClick={() => sliderRef.current?.slickGoTo(index)}
            className={`cursor-pointer transition-colors duration-300 ${
              currentSlide === index
                ? "text-[#0A174E] font-semibold"
                : "text-gray-600"
            }`}
          >
            {cat}
          </li>
        ))}
      </ul>

      {/* Slider */}
      <Slider ref={sliderRef} {...settings}>
        {categories.map((cat) => (
          <div key={cat}>
            {groupedItems[cat].map((slide) => {
              // ✅ Ensure features is always array
              const featuresArray = Array.isArray(slide.features)
                ? slide.features
                : typeof slide.features === "string"
                ? slide.features.split(",").map((f) => f.trim())
                : [];

              return (
                <div
                  key={slide._id}
                  className="premium-panel mb-10 flex flex-col items-center justify-center gap-8 px-5 py-8 md:flex-row md:gap-16 md:px-10"
                >
                  {/* Left side */}
                  <div className="leftside">
                    <h2 className="text-[22px] md:text-[30px] font-bold text-primary">
                      {slide.title}
                    </h2>
                    <h3 className="mt-2 text-primary text-[18px] font-medium">
                      {slide.subtitle}
                    </h3>
                    <p className="mt-3 max-w-[450px] text-[14px] leading-relaxed text-[#5f503f]">
                      {slide.description}
                    </p>

                    {/* Features */}
                    {featuresArray.length > 0 && (
                      <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#6e5b47] md:grid-cols-2">
                        {featuresArray.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#b47b39]" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Button */}
                    <Link
                      to={`/product`}
                      className="primary-btn mt-6 inline-block px-6 py-3"
                    >
                      {slide.buttonText || "Shop Now"}
                    </Link>
                  </div>

                  {/* Right side */}
                  <div className="rightside">
                    <div className="flex justify-center">
                      <img
                        src={
                          slide.chairImage?.startsWith("http")
                            ? slide.chairImage
                            : `${BACKEND_URL}/${String(slide.chairImage || "").replace(/^\/+/, "")}`
                        }
                        alt={slide.subtitle}
                        className="h-auto max-w-full object-contain md:h-[350px] md:w-[400px]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default DisItem;
