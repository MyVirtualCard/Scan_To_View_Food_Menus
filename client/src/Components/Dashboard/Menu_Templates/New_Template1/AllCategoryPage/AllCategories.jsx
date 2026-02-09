// import React, { useMemo } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import {Pagination, Autoplay } from "swiper/modules";
// import "swiper/css/pagination";

// const getImage = (cat) =>
//   cat?.ImageType === "Upload_Image"
//     ? cat?.image?.url
//     : cat?.ImageType === "Paste_Image_Address"
//       ? cat?.ImageAddress
//       : cat?.IconLink || cat?.image || "";

// const getMeta = (meta = "") => {
//   const [a = "Trending", b = "Popular"] = meta.split(",");
//   return `${a.trim()} | ${b.trim()}`;
// };

// export default function AllCategories({ Categories }) {
//   const data = Categories;

//   const sorted = useMemo(() => {
//     return [...data].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
//   }, [data]);

//   return (
//     <>


// <section className="w-full bg-[#f5f6f8] py-5 sm:py-10 px-1 sm:px-4">
//   <div className="max-w-9xl mx-auto">

//     {/* TITLE */}
//     <div className="text-start px-2 sm:text-center mb-3 sm:mb-10">
//   <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//     Discover What You Love
//   </h2>
//   <p className="mt-1 text-sm text-gray-500">
//     Browse curated categories picked just for you
//   </p>
// </div>


//     <Swiper
//       modules={[Navigation, Pagination, Autoplay]}
//       spaceBetween={window.innerWidth > 640 ? 20 : 4}
//       slidesPerView={2}
//       autoplay={{
//         delay: 2500,
//         disableOnInteraction: false,
//         pauseOnMouseEnter: true, // 🔥 THIS IS KEY
//       }}
//       pagination={{
//         clickable: true,
//       }}
//       breakpoints={{
//         640: { slidesPerView: 2 },
//         768: { slidesPerView: 3 },
//         1024: { slidesPerView: 4 },
//         1280: { slidesPerView: 5 },
//       }}
//   className="pb-1 sm:pb-16"
//     >
//       {sorted.map((cat, index) => (
//         <SwiperSlide key={cat._id || index}>
//           <Link
//             to={`/${cat.slug}`}
//             className="group block h-full"
//           >
//      <div
//   className="
//     group
//     relative
//     bg-white
//     rounded-xl
//     h-full
//     flex flex-col items-center
//     justify-center
//     p-2
//     sm:p-6
//     mb-5
//     sm:mb-10
//     transition-all duration-300 ease-out
//     hover:-translate-y-1.5
//     border border-transparent
//     hover:border-gray-300
//     cursor-pointer
//   "
// >
//   {/* IMAGE WRAPPER */}
//   <div className="relative h-[120px] w-full flex items-center justify-center mb-4 overflow-hidden">

//     {/* IMAGE */}
//     <img
//       src={getImage(cat)}
//       alt={cat.categoryName}
//       className="
//       w-full
//         max-h-full object-contain
//         transition-all duration-500
//         group-hover:scale-110
//         group-hover:opacity-80
//       "
//     />

//     {/* HOVER CTA */}
//     <div
//       className="
//         absolute inset-0
//         flex items-center justify-center
//         opacity-0
//         group-hover:opacity-100
//         transition-opacity duration-300
//       "
//     >
//       <span
//         className="
//           px-4 py-2
//           bg-violet-600 text-white
//           text-xs font-semibold
//           rounded-none
//           shadow-lg
//           translate-y-2
//           group-hover:translate-y-0
//           transition-all duration-300
//         "
//       >
//         Shop Now →
//       </span>
//     </div>
//   </div>

//   {/* TITLE */}
//   <h4 className="text-sm font-semibold text-gray-900 mt-1 text-center">
//     {cat.categoryName}
//   </h4>

//   {/* META */}
//   {cat.metaKeywords && (
//     <p className="text-xs text-gray-500 mt-1 text-center">
//       {getMeta(cat.metaKeywords)}
//     </p>
//   )}

//   {/* MICRO TRUST TEXT (optional but powerful) */}
//   <p className="text-[11px] text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition">
//     Explore trending items
//   </p>
// </div>

//           </Link>
//         </SwiperSlide>
        
//       ))}
//     </Swiper>


//   </div>
// </section>

//     </>
//   );
// }

import React, { useMemo } from "react";
import { Link } from "react-router-dom";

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

export default function AllCategories({ Categories = [] }) {
  console.log(Categories)
  const sorted = useMemo(() => {
    return [...Categories].sort(
      (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
    );
  }, [Categories]);

  if (!sorted.length) return null;

  return (
    <section className="w-full bg-[#f8f9fb] py-2 sm:py-2 px-3 sm:px-4">
      <div className="max-w-9xl mx-auto">

        {/* TITLE */}
        <div className="mb-8 text-left sm:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Explore Categories
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Find products curated for every need
          </p>
        </div>

        {/* GRID */}
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-5
            xl:grid-cols-5
            gap-4
            sm:gap-6
          "
        >
          {sorted.map((cat) => (
            <Link
              key={cat._id}
              to={`category/${cat.slug}`}
              className="group"
            >
       <div
  className="
    group
    bg-white
    rounded-sm
    border border-gray-300
    flex flex-col
    justify-between
    h-full
    min-h-[300px]
    transition-all duration-300 ease-out
    hover:shadow-lg
    hover:-translate-y-1
  "
>
  {/* IMAGE AREA */}
  <div className="relative w-full h-[200px] bg-gray-50 rounded-t-xl overflow-hidden flex items-center justify-center">

    {/* Product Count Badge */}
    {cat.productCount && (
      <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-full">
        {cat.productCount} Items
      </span>
    )}

    <img
      src={getImage(cat)}
      alt={cat.categoryName}
      className="
        max-h-[100%]
        object-contain
        transition-transform duration-500
        group-hover:scale-105
      "
      loading="lazy"
    />

    {/* Hover Overlay */}
    <div className="
      absolute inset-0
      bg-black/0
      group-hover:bg-black/5
      transition duration-300
    " />
  </div>

  {/* CONTENT AREA */}
  <div className="flex flex-col flex-grow justify-between p-4 text-center">

    <div>
      <h4 className="text-md font-semibold text-gray-900 line-clamp-1">
        {cat.categoryName}
      </h4>

      {cat.metaKeywords && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
          {getMeta(cat.metaKeywords)}
        </p>
      )}
    </div>

    {/* CTA */}
    <span
      className="
        mt-4
        text-xs
        font-medium
        text-violet-600
        opacity-0
        group-hover:opacity-100
        transition duration-300
      "
    >
      View Collection →
    </span>
  </div>
</div>

            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
