// import React, { useState, useMemo } from "react";
// import { motion } from "framer-motion";
// import { ChevronDown } from "lucide-react";
// import {Link} from 'react-router-dom'
// // Swiper
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import "./CategoryList.scss";

// export default function CategoryList({ Categories = [] }) {
//   const [sortType, setSortType] = useState("default");

//   const getImage = (cat) =>
//     cat.ImageType === "Upload_Image"
//       ? cat?.image?.url
//       : cat.ImageType === "Paste_Image_Address"
//       ? cat?.ImageAddress
//       : cat?.IconLink;

//   // SORT LOGIC
//   const sorted = useMemo(() => {
//     let s = [...Categories];

//     switch (sortType) {
//       case "name-asc":
//         return s.sort((a, b) => a.categoryName.localeCompare(b.categoryName));
//       case "name-desc":
//         return s.sort((a, b) => b.categoryName.localeCompare(a.categoryName));
//       case "newest":
//         return s.sort(
//           (a, b) =>
//             new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
//         );
//       default:
//         return s.sort(
//           (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
//         );
//     }
//   }, [sortType, Categories]);

//   return (
//     <div className="category-wrapper w-full py-10 px-4 bg-[#f9f9fc]">



//       {/* SWIPER CAROUSEL */}
//       <Swiper
//   modules={[Navigation, Pagination, Autoplay]}
//   navigation
//   pagination={{ clickable: true }}
//   autoplay={{ delay: 10000, disableOnInteraction: false }}
//   spaceBetween={5}
//   slidesPerView={1.2}
//   slidesPerGroup={1}
//   breakpoints={{
//     640: { slidesPerView: 2, slidesPerGroup: 2 },
//     768: { slidesPerView: 3, slidesPerGroup: 3 },
//     1024: { slidesPerView: 4, slidesPerGroup: 4 },
//     1280: { slidesPerView: 4, slidesPerGroup: 4 },
//   }}
//   className="category-swiper"
// >
//         {sorted.map((cat, index) => (
//           <SwiperSlide key={cat._id || index}>
//             <motion.div
//               className="category-card group transition-all duration-300"
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.04 }}
//               whileHover={{ scale: 1 }}
              
//             >
//               <div className="img-box relative">
//                 <img src={getImage(cat)} alt={cat.categoryName} className="rounded-md  group-hover:opacity-55 transition-all duration-300"/>

//                 <div className="button absolute  left-1/2 -translate-x-1/2 top-1/2">
//                   <Link to={'/'} className="py-2 px-4 bg-gray-700 text-white hidden group-hover:block hover:bg-gray-900 transition-all duration-300">
//                   Shop Now
//                   </Link>
//                 </div>
//               </div>

//                  <h4 className="cat-title">
//       {cat.categoryName}
//     </h4>
//               <p className="cat-meta">
//                 {`${cat?.metaKeywords?.split(",")[0]} | ${
//                   cat?.metaKeywords?.split(",")[1]
//                 }`}
//               </p>
//             </motion.div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }


import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./CategoryList.scss";

export default function CategoryList({ Categories = [] }) {
  const [sortType] = useState("default");

  const getImage = (cat) =>
    cat.ImageType === "Upload_Image"
      ? cat?.image?.url
      : cat.ImageType === "Paste_Image_Address"
      ? cat?.ImageAddress
      : cat?.IconLink;

  // SORT LOGIC
  const sorted = useMemo(() => {
    let s = [...Categories];
    return s.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }, [Categories]);

  return (
    <div className="category-wrapper w-full py-10 px-4 bg-[#f9f9fc] mt-10">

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
        }}
        className="category-swiper"
      >

        {sorted.slice(0,4).map((cat, index) => {
          const floatDuration = 2 + index * 0.4; // different timing per item

          return (
            <SwiperSlide key={cat._id || index}>
              <motion.div
                className="category-card group transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.6 }}
              >
                {/* Floating Animation Container */}
                <motion.div
                  animate={{
                    y: ["0px", "-12px", "0px"],
                  }}
                  transition={{
                    duration: floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    y: 0,           // stop floating on hover
                    transition: { duration: 0.2 },
                  }}
                  className="w-full"
                >
                  <div className="img-box relative ">
                    <img
                      src={getImage(cat)}
                      alt={cat.categoryName}
                      className="rounded-md w-full h-[180px] object-cover group-hover:opacity-55 transition-all duration-300"
                    />

                    <motion.div
                      className="button absolute left-1/2 -translate-x-1/2 top-1/2"
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Link
                        to={"/"}
                        className="py-2 px-4 bg-gray-700 text-white rounded-none hidden group-hover:block hover:bg-gray-900 "
                      >
                        Shop Now
                      </Link>
                    </motion.div>
                  </div>

                  <h4 className="cat-title mt-3 font-semibold text-lg transition-all">
                    {cat.categoryName}
                  </h4>
                  <p className="cat-meta text-sm text-gray-500 transition-all">
                    {`${cat?.metaKeywords?.split(",")[0]} | ${
                      cat?.metaKeywords?.split(",")[1]
                    }`}
                  </p>
                </motion.div>
              </motion.div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
