import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./CategoryList.scss";

export default function CategoryList({ Categories = [] }) {
  const [sortType, setSortType] = useState("default");

  const getImage = (cat) =>
    cat.ImageType === "Upload_Image"
      ? cat?.image?.url
      : cat.ImageType === "Paste_Image_Address"
      ? cat?.ImageAddress
      : cat?.IconLink;

  // SORT LOGIC
  const sorted = useMemo(() => {
    let s = [...Categories];

    switch (sortType) {
      case "name-asc":
        return s.sort((a, b) => a.categoryName.localeCompare(b.categoryName));
      case "name-desc":
        return s.sort((a, b) => b.categoryName.localeCompare(a.categoryName));
      case "newest":
        return s.sort(
          (a, b) =>
            new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
      default:
        return s.sort(
          (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
        );
    }
  }, [sortType, Categories]);

  return (
    <div className="category-wrapper w-full py-10 px-4 bg-[#f9f9fc]">

      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Shop by Categories
        </h2>

        {/* SORTING DROPDOWN */}
        <div className="relative">
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="px-4 py-2 rounded-sm bg-white shadow border border-gray-300 text-sm cursor-pointer outline-none text-gray-700"
          >
            <option value="default">Sort by Default</option>
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* SWIPER CAROUSEL */}
      <Swiper
  modules={[Navigation, Pagination, Autoplay]}
  navigation
  pagination={{ clickable: true }}
  autoplay={{ delay: 10000, disableOnInteraction: false }}
  spaceBetween={5}
  slidesPerView={1.2}
  slidesPerGroup={1}
  breakpoints={{
    640: { slidesPerView: 2, slidesPerGroup: 2 },
    768: { slidesPerView: 3, slidesPerGroup: 3 },
    1024: { slidesPerView: 4, slidesPerGroup: 4 },
    1280: { slidesPerView: 5, slidesPerGroup: 5 },
  }}
  className="category-swiper"
>
        {sorted.map((cat, index) => (
          <SwiperSlide key={cat._id || index}>
            <motion.div
              className="category-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1 }}
            >
              <div className="img-box">
                <img src={getImage(cat)} alt={cat.categoryName} className="rounded-md"/>
              </div>

                 <h4 className="cat-title">
      {cat.categoryName}
    </h4>
              <p className="cat-meta">
                {`${cat?.metaKeywords?.split(",")[0]} | ${
                  cat?.metaKeywords?.split(",")[1]
                }`}
              </p>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
