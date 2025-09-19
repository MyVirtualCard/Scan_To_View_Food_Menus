import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useSwipeable } from "react-swipeable";

const BannerSection = ({ Shop, Categories }) => {
  const [current, setCurrent] = useState(0);
  const banners = Shop?.banner || [];

  // Auto slide every 5s
  useEffect(() => {
    if (banners?.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners?.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners?.length]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % banners?.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + banners?.length) % banners?.length);

  // Swipe handlers for mobile
  const handlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    trackMouse: true,
  });

  const heightClass =
    Categories?.length > 0
      ? "h-[350px] md:h-[450px] lg:h-[500px]"
      : "md:h-auto lg:h-[500px]";

  return (
    <div
      className={`relative overflow-hidden ${
        Categories?.length > 0 ? "col-span-12 md:col-span-9 lg:col-span-9" : "col-span-12"
      }`}
      {...handlers}
    >
      {banners.length > 0 ? (
        <>
          {/* Prev Button */}
          {banners?.length > 1 && (
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaChevronLeft className="text-gray-700" />
            </button>
          )}

          {/* Banner Slides */}
          <div className={`w-full relative ${heightClass}`}>
            <AnimatePresence initial={false}>
              {banners?.map(
                (banner, index) =>
                  index === current && (
                    <motion.img
                      key={banner.url}
                      src={banner.url}
                      alt={`Banner ${index + 1}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )
              )}
            </AnimatePresence>
          </div>

          {/* Next Button */}
          {banners.length > 1 && (
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaChevronRight className="text-gray-700" />
            </button>
          )}
        </>
      ) : (
        <div className={`w-full ${heightClass} bg-gray-200`} />
      )}
    </div>
  );
};

export default BannerSection;
