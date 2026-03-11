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

<section className="w-full bg-orange-200 py-4 sm:py-8 sm:my-8 my-4 ">
  <div className="max-w-9xl mx-auto px-4">

    {/* HEADER */}
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Shop by Category
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Handpicked collections curated for you
        </p>
      </div>

      <Link
        to="categories"
        className="hidden sm:block text-sm font-medium text-green-700 hover:underline"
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
    className="group block h-full"
  >
    <div className="
      h-full
      bg-[#fce3e3]
      rounded-lg
      overflow-hidden
      border border-gray-300
      transition-all duration-300
      hover:shadow-sm
      hover:translate-y-1
      group
      
    ">

      {/* IMAGE AREA */}
      <div className="relative h-30 sm:h-44 bg-gray-50 flex items-center justify-center overflow-hidden">
        <img
          src={getImage(cat)}
          alt={cat.categoryName}
          className="
            max-h-full object-contain
            transition-transform duration-500
            group-hover:scale-98
          "
        />

        {/* Subtle gradient hover */}
        <div className="
          absolute inset-0
          bg-gradient-to-t from-black/10 to-transparent
          opacity-0 group-hover:opacity-100
          transition
        " />
      </div>

      {/* CONTENT AREA */}
      <div className="p-2 sm:p-4 text-center">

        {/* TITLE */}
        <h4 className="text-sm sm:text-lg font-semibold text-gray-800 tracking-tight">
          {cat.categoryName}
        </h4>

        {/* META */}
        {cat.metaKeywords && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">
            {getMeta(cat.metaKeywords)}
          </p>
        )}

        {/* CTA */}
        <div className="mt-4">
          <span className="
            inline-block
            text-xs font-semibold
            text-green-700
            border border-green-600
            px-4 py-1.5
            transition-all duration-300
            group-hover:bg-green-600
            group-hover:text-white
          ">
            Explore →
          </span>
        </div>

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
