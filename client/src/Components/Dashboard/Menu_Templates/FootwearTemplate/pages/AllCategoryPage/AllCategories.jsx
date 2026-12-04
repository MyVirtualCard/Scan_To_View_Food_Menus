// import React, { useContext, useMemo } from "react";
// import { Link, useOutletContext } from "react-router-dom";
// import NProgress from "nprogress";
// import "nprogress/nprogress.css";
// import { AppContext } from "../../../../../../../Context/Global_Context";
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

// export default function AllCategories({ Categories = [], Shop, Items }) {
//   let { setPageLoading } = useContext(AppContext);
//   let { mobileNavbarStyle } = useOutletContext();
//   const validCategories = useMemo(() => {
//     if (!Categories?.length || !Items?.length) return [];

//     return Categories.filter((cat) => {
//       // ✅ Direct products in category
//       const hasDirectProducts = Items.some(
//         (item) => String(item?.parentCategory) === String(cat._id),
//       );

//       // ✅ Products inside subcategories
//       const hasSubProducts = cat.subCategories?.some((sub) =>
//         Items.some((item) => String(item?.subCategory) === String(sub._id)),
//       );

//       return hasDirectProducts || hasSubProducts;
//     });
//   }, [Categories, Items]);
//   const sorted = useMemo(() => {
//     return [...validCategories].sort(
//       (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
//     );
//   }, [validCategories]);
//   const getProductCount = (cat) => {
//     const uniqueIds = new Set();

//     Items.forEach((item) => {
//       const isDirect = String(item.parentCategory) === String(cat._id);

//       const isSub = cat.subCategories?.some(
//         (sub) => String(item.subCategory) === String(sub._id),
//       );

//       if (isDirect || isSub) {
//         uniqueIds.add(String(item._id)); // 🔥 avoid duplicates
//       }
//     });

//     return uniqueIds.size;
//   };

//   if (!sorted.length) return null;

//   return (
//     <section className="w-full bg-[#f8f9fb] py-1 sm:py-2 px-0 sm:px-2">
//       <div className="max-w-9xl mx-auto">
//         {/* TITLE */}
//         <div className="mb-8 text-left sm:text-left">
//           <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
//             Explore Categories
//           </h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Find products curated for every need
//           </p>
//         </div>

//         {/* GRID */}
//         <div
//           className="
//             grid
//             grid-cols-2
//             sm:grid-cols-3
//             md:grid-cols-4
//             lg:grid-cols-5
//             xl:grid-cols-5
//             gap-4
//             sm:gap-6
//           "
//         >
//           {sorted.map((cat) => {
//             const count = getProductCount(cat);

//             if (!count) return null;

//             const validSubs = cat.subCategories?.filter((sub) =>
//               Items.some(
//                 (item) => String(item.subCategory) === String(sub._id),
//               ),
//             );

//             return (
//               <Link
//                 key={cat._id}
//                 to={`/${Shop?.shopUsername}/category/${cat.slug}?view=collection`}
//                 onClick={() => {
//                   (NProgress.start(), setPageLoading(true));
//                 }}
//                 className="group"
//               >
//                 <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
//                   {/* IMAGE */}
//                   <div className="relative h-[140px] bg-gray-50 flex items-center justify-center">
//                     {/* COUNT BADGE */}
//                     <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-full z-[50]">
//                       {count} items
//                     </span>

//                     <img
//                       src={getImage(cat)}
//                       alt={cat.categoryName}
//                       className="max-h-full object-contain transition duration-500 group-hover:scale-105"
//                     />
//                   </div>

//                   {/* CONTENT */}
//                   <div className="p-3 space-y-2">
//                     {/* TITLE */}
//                     <h4 className="text-sm font-semibold text-gray-900 line-clamp-1">
//                       {cat.categoryName}
//                     </h4>

//                     {/* META */}
//                     {cat.metaKeywords && (
//                       <p className="text-[11px] text-gray-500 line-clamp-1">
//                         {getMeta(cat.metaKeywords)}
//                       </p>
//                     )}

//                     {/* 🔥 SUBCATEGORY PREVIEW (KEY UPGRADE) */}
//                     {validSubs?.length > 0 && (
//                       <div className="flex flex-wrap gap-1 pt-1">
//                         {validSubs.slice(0, 3).map((sub) => (
//                           <span
//                             key={sub._id}
//                             className="text-[10px] bg-gray-100 px-2 py-[2px] rounded"
//                           >
//                             {sub.categoryName}
//                           </span>
//                         ))}
//                       </div>
//                     )}

//                     {/* CTA */}
//                     <div
//                       className="text-[11px] font-medium pt-2 opacity-80 group-hover:opacity-100"
//                       style={{ color: mobileNavbarStyle?.backgroundColor }}
//                     >
//                       Explore →
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useContext, useMemo, useRef } from "react";

import { Link, useOutletContext } from "react-router-dom";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Package,
  Sparkles,
} from "lucide-react";

import { motion } from "framer-motion";

import NProgress from "nprogress";
import "nprogress/nprogress.css";

import { AppContext } from "../../../../../../../Context/Global_Context";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

const getImage = (cat) => {
  if (cat?.ImageType === "Upload_Image") {
    return cat?.image?.url || "";
  }

  if (cat?.ImageType === "Paste_Image_Address") {
    return cat?.ImageAddress || "";
  }

  if (typeof cat?.IconLink === "string" && cat.IconLink) {
    return cat.IconLink;
  }

  if (typeof cat?.image === "string") {
    return cat.image;
  }

  return cat?.image?.url || "";
};

const getMeta = (meta = "") => {
  if (!meta) return "";

  return meta
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(" · ");
};

// --------------------------------------------------
// ANIMATION
// --------------------------------------------------

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function AllCategories({ Categories = [], Shop, Items = [] }) {
  const { setPageLoading } = useContext(AppContext) || {};

  const outletContext = useOutletContext() || {};
  const mobileNavbarStyle = outletContext.mobileNavbarStyle;

  const scrollRef = useRef(null);

  const primaryColor =
    mobileNavbarStyle?.backgroundColor ||
    Shop?.theme?.core?.primary ||
    "#087443";

  const shopUrl = Shop?.shopUsername || "";

  // --------------------------------------------------
  // CALCULATE CATEGORY PRODUCTS
  // --------------------------------------------------

  const categoryData = useMemo(() => {
    if (!Categories.length || !Items.length) return [];

    return Categories.map((cat) => {
      const subCategoryIds = new Set(
        (cat.subCategories || []).map((sub) => getId(sub._id)),
      );

      const uniqueProducts = new Set();

      Items.forEach((item, index) => {
        const parentId = getId(item?.parentCategory);
        const subId = getId(item?.subCategory);

        const isDirect = parentId === getId(cat._id);
        const isSubCategory = subCategoryIds.has(subId);

        if (isDirect || isSubCategory) {
          uniqueProducts.add(
            getId(item?._id) || `${parentId}-${subId}-${index}`,
          );
        }
      });

      const count = uniqueProducts.size;

      const validSubs = (cat.subCategories || []).filter((sub) =>
        Items.some((item) => getId(item?.subCategory) === getId(sub._id)),
      );

      return {
        ...cat,
        productCount: count,
        validSubs,
        imageUrl: getImage(cat),
      };
    })
      .filter((cat) => cat.productCount > 0)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }, [Categories, Items]);

  // --------------------------------------------------
  // SCROLL CONTROLS
  // --------------------------------------------------

  const scrollCategories = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "next" ? 300 : -300,
      behavior: "smooth",
    });
  };

  // --------------------------------------------------
  // EMPTY STATE
  // --------------------------------------------------

  if (!categoryData.length) return null;

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section className="relative w-full overflow-hidden bg-white py-4 sm:py-5">
      <div className="mx-auto w-full px-3 sm:px-5 lg:px-7">
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <div className="mb-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1.5 flex items-center gap-1.5">
              <Sparkles size={13} style={{ color: primaryColor }} />

              <span
                className="text-[9px] font-extrabold uppercase tracking-[0.18em]"
                style={{ color: primaryColor }}
              >
                FIND YOUR FAVOURITES
              </span>
            </div>

            <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
              Shop by <span style={{ color: primaryColor }}>Category</span>
            </h2>

            <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
              Explore our collections and discover something you love.
            </p>
          </div>

          {/* CATEGORY COUNT */}

          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-2 sm:flex">
            <Package size={15} style={{ color: primaryColor }} />

            <span className="text-xs font-bold text-gray-700">
              {categoryData.length} Categories
            </span>
          </div>
        </div>

        {/* ==========================================
            CATEGORY CAROUSEL
        ========================================== */}

        <div className="group/slider relative">
          {/* LEFT ARROW */}

          <button
            type="button"
            onClick={() => scrollCategories("prev")}
            aria-label="Previous categories"
            className="
              absolute left-0 top-1/2 z-20
              hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2
              items-center justify-center
              rounded-full border border-gray-200
              bg-white text-gray-700 shadow-md
              transition-all duration-300
              hover:scale-110 hover:text-white
              sm:flex
            "
            style={{
              "--hover-color": primaryColor,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primaryColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
            }}
          >
            <ChevronLeft size={19} />
          </button>

          {/* SCROLL AREA */}

          <motion.div
            ref={scrollRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="
              flex w-full gap-3
              overflow-x-auto overflow-y-hidden
              scroll-smooth
              snap-x snap-mandatory
              pb-3 pt-1
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {categoryData.map((cat, index) => {
              const categoryLink = `/${shopUrl}/category/${cat.slug}?view=collection`;

              const meta = getMeta(cat.metaKeywords);

              return (
                <motion.div
                  key={cat._id}
                  variants={cardVariants}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.2 },
                  }}
                  className="
                    w-[132px] shrink-0 snap-start
                    sm:w-[155px]
                    md:w-[165px]
                    lg:w-[175px]
                  "
                >
                  <Link
                    to={categoryLink}
                    onClick={() => {
                      NProgress.start();
                      setPageLoading?.(true);
                    }}
                    className="
                      group/card relative flex h-full
                      flex-col overflow-hidden
                      rounded-2xl border border-gray-100
                      bg-white
                      shadow-[0_2px_12px_rgba(0,0,0,0.045)]
                      transition-all duration-300
                      hover:border-gray-200
                      hover:shadow-[0_10px_25px_rgba(0,0,0,0.09)]
                    "
                  >
                    {/* IMAGE AREA */}

                    <div
                      className="
                      relative flex h-[105px]
                      items-center justify-center
                      overflow-hidden
                      bg-gradient-to-br from-gray-50 to-gray-100
                      sm:h-[120px]
                    "
                    >
                      {/* IMAGE BACKGROUND DECORATION */}

                      <div
                        className="
                          absolute -right-7 -top-8
                          h-24 w-24 rounded-full
                          opacity-[0.06] blur-xl
                        "
                        style={{ backgroundColor: primaryColor }}
                      />

                      {cat.imageUrl ? (
                        <img
                          src={cat.imageUrl}
                          alt={cat.categoryName}
                          loading="lazy"
                          decoding="async"
                          className="
                            relative z-10
                            h-[85%] w-[85%]
                            object-contain
                            transition-transform duration-500
                            group-hover/card:scale-110
                          "
                        />
                      ) : (
                        <Package
                          size={34}
                          strokeWidth={1.3}
                          className="text-gray-300"
                        />
                      )}

                      {/* PRODUCT COUNT */}

                      <span
                        className="
                          absolute right-2 top-2 z-10
                          rounded-full
                          bg-white/95
                          px-2 py-1
                          text-[9px] font-bold
                          text-gray-700
                          shadow-sm
                          backdrop-blur-sm
                        "
                      >
                        {cat.productCount} items
                      </span>

                      {/* IMAGE BOTTOM ACCENT */}

                      <div
                        className="
                          absolute bottom-0 left-0
                          h-[2px] w-0
                          transition-all duration-500
                          group-hover/card:w-full
                        "
                        style={{ backgroundColor: primaryColor }}
                      />
                    </div>

                    {/* CONTENT */}

                    <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                      {/* CATEGORY NAME */}

                      <h3
                        className="
                        truncate text-xs font-extrabold
                        tracking-tight text-gray-900
                        sm:text-sm
                      "
                      >
                        {cat.categoryName}
                      </h3>

                      {/* META KEYWORDS */}

                      <p
                        className="
                        mt-1 min-h-[14px]
                        truncate text-[9px]
                        font-medium text-gray-400
                        sm:text-[10px]
                      "
                      >
                        {meta || "Explore collection"}
                      </p>

                      {/* SUBCATEGORY PREVIEW */}

                      {cat.validSubs?.length > 0 && (
                        <div className="mt-2 flex min-w-0 items-center gap-1 overflow-hidden">
                          {cat.validSubs.slice(0, 2).map((sub) => (
                            <span
                              key={sub._id}
                              className="
                                max-w-[75px] truncate
                                rounded-md bg-gray-50
                                px-1.5 py-1
                                text-[8px] font-medium
                                text-gray-500
                                sm:text-[9px]
                              "
                            >
                              {sub.categoryName}
                            </span>
                          ))}

                          {cat.validSubs.length > 2 && (
                            <span className="shrink-0 text-[9px] text-gray-400">
                              +{cat.validSubs.length - 2}
                            </span>
                          )}
                        </div>
                      )}

                      {/* EXPLORE CTA */}

                      <div
                        className="
                          mt-3 flex items-center justify-between
                          border-t border-gray-100
                          pt-2
                          text-[10px] font-bold
                          transition-colors
                        "
                        style={{ color: primaryColor }}
                      >
                        <span>Explore</span>

                        <ArrowRight
                          size={13}
                          className="
                            transition-transform duration-300
                            group-hover/card:translate-x-1
                          "
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* RIGHT ARROW */}

          <button
            type="button"
            onClick={() => scrollCategories("next")}
            aria-label="Next categories"
            className="
              absolute right-0 top-1/2 z-20
              hidden h-9 w-9 translate-x-1/2 -translate-y-1/2
              items-center justify-center
              rounded-full border border-gray-200
              bg-white text-gray-700 shadow-md
              transition-all duration-300
              hover:scale-110 hover:text-white
              sm:flex
            "
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primaryColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
            }}
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* MOBILE SCROLL HINT */}

        <div className="mt-1 flex items-center justify-between sm:hidden">
          <span className="text-[9px] font-medium text-gray-400">
            Swipe to explore more categories
          </span>

          <span
            className="text-[10px] font-bold"
            style={{ color: primaryColor }}
          >
            {categoryData.length} Categories
          </span>
        </div>
      </div>
    </section>
  );
}
