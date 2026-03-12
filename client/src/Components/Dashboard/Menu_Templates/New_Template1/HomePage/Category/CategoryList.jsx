import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./CategoryList.scss";
import {Pagination, Autoplay } from "swiper/modules";
import "swiper/css/pagination";

const DUMMY_CATEGORIES = [
  {
    _id: "dummy-0",
    categoryName: "Grocery Produts",
    image:
      "https://img.freepik.com/free-photo/girl-red-holding-different-vegetables-fruits-store_627829-9463.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
    metaKeywords: "Vegitables, Fruits",
  },
  {
    _id: "dummy-1",
    categoryName: "Men Fashion",
    image:
      "https://www.instyle.com/thmb/3UgXxLU1CL3UAHz65xjqTloNBzg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/031925-2025-mens-fashion-trends-224ac35e7bc744cc9822e7866207f5a0.jpg",
    metaKeywords: "Shirts, Jeans",
  },
  {
    _id: "dummy-2",
    categoryName: "Women Wear",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    metaKeywords: "Dresses, Tops",
  },
  {
    _id: "dummy-3",
    categoryName: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    metaKeywords: "Shoes, Sandals",
  },
  {
    _id: "dummy-4",
    categoryName: "Accessories",
    image:
      "https://img.freepik.com/premium-photo/concept-electrician-electrical-tools-top-view_185193-80043.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
    metaKeywords: "Light's, Wires",
  },
];
const getImage = (cat) =>
  cat?.ImageType === "Upload_Image"
    ? cat?.image?.url
    : cat?.ImageType === "Paste_Image_Address"
      ? cat?.ImageAddress
      : cat?.IconLink || cat?.image || "";

const getMeta = (meta = "") => {
  const [a = "Trending", b = "Popular"] = meta.split(",");
  return `${a.trim()} | ${b.trim()}`;
};

export default function CategoriesRow({ Categories,Shop }) {
  const data = Categories.length ? Categories : DUMMY_CATEGORIES;

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }, [data]);

  return (
    <>
      {Categories.length === 0 ? (
        <section className="w-full bg-[#fff] py-2 px-4 mt-2">
          <div className="max-w-9xl mx-auto">
            <h2 className="text-2xl font-semibold mb-1">Explore Categories</h2>
            <p className="text-sm text-gray-500 mb-6">
              Everything you’re looking for, one place
            </p>

            <Swiper
              modules={[Navigation]}
              navigation
              spaceBetween={15}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
            >
              {sorted.slice(0, 8).map((cat, index) => (
                <SwiperSlide key={cat._id || index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="group bg-white rounded-md border border-gray-300 overflow-hidden shadow-sm hover:shadow-md transition"
                  >
                    {/* IMAGE */}
                    <div className="relative h-[150px] sm:h-[250px] overflow-hidden">
                      <img
                        src={getImage(cat)}
                        alt={cat.categoryName}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />

                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />

                      <Link
                        to={cat.categoryName.trim(" ")}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                      >
                        <span className="px-4 py-2 bg-white text-sm font-medium">
                          Shop Now
                        </span>
                      </Link>
                    </div>

                    {/* TEXT */}
                    <div className="p-4">
                      <h4 className="text-md sm:text-lg font-semibold group-hover:text-green-800">
                        {cat.categoryName}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1">
                        {getMeta(cat.metaKeywords)}
                      </p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      ) : (

<section className="w-full bg-gray-50 py-6 sm:py-10 sm:my-0 my-4 sm:block hidden">
  <div className="max-w-9xl mx-auto px-4">

    {/* HEADER */}
<div className="flex items-end justify-between mb-8">
  <div>
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
      Shop by Category
    </h2>
    <div className="w-16 h-1 bg-green-600 mt-2 rounded-full"></div>
  </div>

  <Link
    to="categories"
    className="hidden sm:inline-block text-sm font-semibold text-green-700 hover:text-green-900 transition"
  >
    View All →
  </Link>
</div>
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={16}
      slidesPerView={2}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      breakpoints={{
        640: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
        1280: { slidesPerView: 5 },
      }}
      className="pb-10"
    >
      {sorted.map((cat, index) => (
<SwiperSlide key={cat._id || index}>
  <Link
    to={`/${Shop?.shopUsername}/category/${cat.slug}?view=collection`}
    className="group block"
  >
    <div className="
      relative
      bg-white
      rounded-lg
      overflow-hidden
      border border-gray-200
      shadow-sm
      hover:shadow-xl
      transition-all duration-500
      hover:scale-98
    ">

      {/* IMAGE */}
      <div className="relative h-36 sm:h-48 bg-gray-50 flex items-center justify-center overflow-hidden">
        <img
          src={getImage(cat)}
          alt={cat.categoryName}
          className="
            object-contain
            h-full
            transition-transform duration-500
            group-hover:scale-95
          "
        />

        {/* Dark Hover Overlay */}
        <div className="
          absolute inset-0
          bg-black/40
          opacity-0
          group-hover:opacity-100
          transition-all duration-500
          flex items-center justify-center
        ">
          <span className="
            text-white
            text-sm
            font-semibold
            border border-white
            px-5 py-2
            rounded-full
            backdrop-blur-sm
          ">
            Shop Now →
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-4 py-4 text-center">
        <h4 className="text-base sm:text-lg font-semibold text-gray-900">
          {cat.categoryName}
        </h4>

        {/* Optional Product Count */}
        {cat.productCount && (
          <p className="text-xs text-gray-500 mt-1">
            {cat.productCount}+ Products
          </p>
        )}
      </div>
    </div>
  </Link>
</SwiperSlide>
      ))}
    </Swiper>

    {/* Mobile View All */}
    <div className="flex justify-center sm:hidden mt-6">
      <Link
        to="categories"
        className="text-sm font-medium text-green-700 hover:underline"
      >
        View All Categories →
      </Link>
    </div>

  </div>
</section>

      )}
    </>
  );
}
