// import React, { useContext, useMemo, useRef } from "react";

// import { Link, useOutletContext } from "react-router-dom";

// import {
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
//   Package,
//   Sparkles,
// } from "lucide-react";

// import { motion } from "framer-motion";

// import NProgress from "nprogress";
// import "nprogress/nprogress.css";

// import { AppContext } from "../../../../../../../Context/Global_Context";

// // --------------------------------------------------
// // HELPERS
// // --------------------------------------------------

// const getId = (value) => {
//   if (!value) return "";

//   if (typeof value === "object") {
//     return String(value._id || value.id || "");
//   }

//   return String(value);
// };

// const getImage = (cat) => {
//   if (cat?.ImageType === "Upload_Image") {
//     return cat?.image?.url || "";
//   }

//   if (cat?.ImageType === "Paste_Image_Address") {
//     return cat?.ImageAddress || "";
//   }

//   if (typeof cat?.IconLink === "string" && cat.IconLink) {
//     return cat.IconLink;
//   }

//   if (typeof cat?.image === "string") {
//     return cat.image;
//   }

//   return cat?.image?.url || "";
// };

// const getMeta = (meta = "") => {
//   if (!meta) return "";

//   return meta
//     .split(",")
//     .map((item) => item.trim())
//     .filter(Boolean)
//     .slice(0, 2)
//     .join(" · ");
// };

// // --------------------------------------------------
// // ANIMATION
// // --------------------------------------------------

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.07,
//     },
//   },
// };

// const cardVariants = {
//   hidden: {
//     opacity: 0,
//     y: 18,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.4,
//       ease: "easeOut",
//     },
//   },
// };

// // --------------------------------------------------
// // MAIN COMPONENT
// // --------------------------------------------------

// export default function AllCategories({ Categories = [], Shop, Items = [] }) {
//   const { setPageLoading } = useContext(AppContext) || {};

//   const outletContext = useOutletContext() || {};
//   const mobileNavbarStyle = outletContext.mobileNavbarStyle;

//   const scrollRef = useRef(null);

//   const primaryColor =
//     mobileNavbarStyle?.backgroundColor ||
//     Shop?.theme?.core?.primary ||
//     "#087443";

//   const shopUrl = Shop?.shopUsername || "";

//   // --------------------------------------------------
//   // CALCULATE CATEGORY PRODUCTS
//   // --------------------------------------------------

//   const categoryData = useMemo(() => {
//     if (!Categories.length || !Items.length) return [];

//     return Categories.map((cat) => {
//       const subCategoryIds = new Set(
//         (cat.subCategories || []).map((sub) => getId(sub._id)),
//       );

//       const uniqueProducts = new Set();

//       Items.forEach((item, index) => {
//         const parentId = getId(item?.parentCategory);
//         const subId = getId(item?.subCategory);

//         const isDirect = parentId === getId(cat._id);
//         const isSubCategory = subCategoryIds.has(subId);

//         if (isDirect || isSubCategory) {
//           uniqueProducts.add(
//             getId(item?._id) || `${parentId}-${subId}-${index}`,
//           );
//         }
//       });

//       const count = uniqueProducts.size;

//       const validSubs = (cat.subCategories || []).filter((sub) =>
//         Items.some((item) => getId(item?.subCategory) === getId(sub._id)),
//       );

//       return {
//         ...cat,
//         productCount: count,
//         validSubs,
//         imageUrl: getImage(cat),
//       };
//     })
//       .filter((cat) => cat.productCount > 0)
//       .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
//   }, [Categories, Items]);

//   // --------------------------------------------------
//   // SCROLL CONTROLS
//   // --------------------------------------------------

//   const scrollCategories = (direction) => {
//     if (!scrollRef.current) return;

//     scrollRef.current.scrollBy({
//       left: direction === "next" ? 300 : -300,
//       behavior: "smooth",
//     });
//   };

//   // --------------------------------------------------
//   // EMPTY STATE
//   // --------------------------------------------------

//   if (!categoryData.length) return null;

//   // --------------------------------------------------
//   // RENDER
//   // --------------------------------------------------

//   return (
//     <section className="relative w-full overflow-hidden bg-white py-4 sm:py-5">
//       <div className="mx-auto w-full px-3 sm:px-5 lg:px-7">
//         {/* ==========================================
//             SECTION HEADER
//         ========================================== */}

//         <div className="mb-4 flex items-end justify-between gap-3">
//           <div className="min-w-0">
//             <div className="mb-1.5 flex items-center gap-1.5">
//               <Sparkles size={13} style={{ color: primaryColor }} />

//               <span
//                 className="text-[9px] font-extrabold uppercase tracking-[0.18em]"
//                 style={{ color: primaryColor }}
//               >
//                 FIND YOUR FAVOURITES
//               </span>
//             </div>

//             <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
//               Shop by <span style={{ color: primaryColor }}>Category</span>
//             </h2>

//             <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
//               Explore our collections and discover something you love.
//             </p>
//           </div>

//           {/* CATEGORY COUNT */}

//           <div className="hidden shrink-0 items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-2 sm:flex">
//             <Package size={15} style={{ color: primaryColor }} />

//             <span className="text-xs font-bold text-gray-700">
//               {categoryData.length} Categories
//             </span>
//           </div>
//         </div>

//         {/* ==========================================
//             CATEGORY CAROUSEL
//         ========================================== */}

//         <div className="group/slider relative">
//           {/* LEFT ARROW */}

//           <button
//             type="button"
//             onClick={() => scrollCategories("prev")}
//             aria-label="Previous categories"
//             className="
//               absolute left-0 top-1/2 z-20
//               hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2
//               items-center justify-center
//               rounded-full border border-gray-200
//               bg-white text-gray-700 shadow-md
//               transition-all duration-300
//               hover:scale-110 hover:text-white
//               sm:flex
//             "
//             style={{
//               "--hover-color": primaryColor,
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.backgroundColor = primaryColor;
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.backgroundColor = "white";
//             }}
//           >
//             <ChevronLeft size={19} />
//           </button>

//           {/* SCROLL AREA */}

//           <motion.div
//             ref={scrollRef}
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             className="
//               flex w-full gap-3
//               overflow-x-auto overflow-y-hidden
//               scroll-smooth
//               snap-x snap-mandatory
//               pb-3 pt-1
//               [scrollbar-width:none]
//               [&::-webkit-scrollbar]:hidden
//             "
//           >
//             {categoryData.map((cat, index) => {
//               const categoryLink = `/${shopUrl}/category/${cat.slug}?view=collection`;

//               const meta = getMeta(cat.metaKeywords);

//               return (
//                 <motion.div
//                   key={cat._id}
//                   variants={cardVariants}
//                   whileHover={{
//                     y: -5,
//                     transition: { duration: 0.2 },
//                   }}
//                   className="
//                     w-[132px] shrink-0 snap-start
//                     sm:w-[155px]
//                     md:w-[165px]
//                     lg:w-[175px]
//                   "
//                 >
//                   <Link
//                     to={categoryLink}
//                     onClick={() => {
//                       NProgress.start();
//                       setPageLoading?.(true);
//                     }}
//                     className="
//                       group/card relative flex h-full
//                       flex-col overflow-hidden
//                       rounded-2xl border border-gray-100
//                       bg-white
//                       shadow-[0_2px_12px_rgba(0,0,0,0.045)]
//                       transition-all duration-300
//                       hover:border-gray-200
//                       hover:shadow-[0_10px_25px_rgba(0,0,0,0.09)]
//                     "
//                   >
//                     {/* IMAGE AREA */}

//                     <div
//                       className="
//                       relative flex h-[105px]
//                       items-center justify-center
//                       overflow-hidden
//                       bg-gradient-to-br from-gray-50 to-gray-100
//                       sm:h-[120px]
//                     "
//                     >
//                       {/* IMAGE BACKGROUND DECORATION */}

//                       <div
//                         className="
//                           absolute -right-7 -top-8
//                           h-24 w-24 rounded-full
//                           opacity-[0.06] blur-xl
//                         "
//                         style={{ backgroundColor: primaryColor }}
//                       />

//                       {cat.imageUrl ? (
//                         <img
//                           src={cat.imageUrl}
//                           alt={cat.categoryName}
//                           loading="lazy"
//                           decoding="async"
//                           className="
//                             relative z-10
//                             h-[85%] w-[85%]
//                             object-contain
//                             transition-transform duration-500
//                             group-hover/card:scale-110
//                           "
//                         />
//                       ) : (
//                         <Package
//                           size={34}
//                           strokeWidth={1.3}
//                           className="text-gray-300"
//                         />
//                       )}

//                       {/* PRODUCT COUNT */}

//                       <span
//                         className="
//                           absolute right-2 top-2 z-10
//                           rounded-full
//                           bg-white/95
//                           px-2 py-1
//                           text-[9px] font-bold
//                           text-gray-700
//                           shadow-sm
//                           backdrop-blur-sm
//                         "
//                       >
//                         {cat.productCount} items
//                       </span>

//                       {/* IMAGE BOTTOM ACCENT */}

//                       <div
//                         className="
//                           absolute bottom-0 left-0
//                           h-[2px] w-0
//                           transition-all duration-500
//                           group-hover/card:w-full
//                         "
//                         style={{ backgroundColor: primaryColor }}
//                       />
//                     </div>

//                     {/* CONTENT */}

//                     <div className="flex flex-1 flex-col p-2.5 sm:p-3">
//                       {/* CATEGORY NAME */}

//                       <h3
//                         className="
//                         truncate text-xs font-extrabold
//                         tracking-tight text-gray-900
//                         sm:text-sm
//                       "
//                       >
//                         {cat.categoryName}
//                       </h3>

//                       {/* META KEYWORDS */}

//                       <p
//                         className="
//                         mt-1 min-h-[14px]
//                         truncate text-[9px]
//                         font-medium text-gray-400
//                         sm:text-[10px]
//                       "
//                       >
//                         {meta || "Explore collection"}
//                       </p>

//                       {/* SUBCATEGORY PREVIEW */}

//                       {cat.validSubs?.length > 0 && (
//                         <div className="mt-2 flex min-w-0 items-center gap-1 overflow-hidden">
//                           {cat.validSubs.slice(0, 2).map((sub) => (
//                             <span
//                               key={sub._id}
//                               className="
//                                 max-w-[75px] truncate
//                                 rounded-md bg-gray-50
//                                 px-1.5 py-1
//                                 text-[8px] font-medium
//                                 text-gray-500
//                                 sm:text-[9px]
//                               "
//                             >
//                               {sub.categoryName}
//                             </span>
//                           ))}

//                           {cat.validSubs.length > 2 && (
//                             <span className="shrink-0 text-[9px] text-gray-400">
//                               +{cat.validSubs.length - 2}
//                             </span>
//                           )}
//                         </div>
//                       )}

//                       {/* EXPLORE CTA */}

//                       <div
//                         className="
//                           mt-3 flex items-center justify-between
//                           border-t border-gray-100
//                           pt-2
//                           text-[10px] font-bold
//                           transition-colors
//                         "
//                         style={{ color: primaryColor }}
//                       >
//                         <span>Explore</span>

//                         <ArrowRight
//                           size={13}
//                           className="
//                             transition-transform duration-300
//                             group-hover/card:translate-x-1
//                           "
//                         />
//                       </div>
//                     </div>
//                   </Link>
//                 </motion.div>
//               );
//             })}
//           </motion.div>

//           {/* RIGHT ARROW */}

//           <button
//             type="button"
//             onClick={() => scrollCategories("next")}
//             aria-label="Next categories"
//             className="
//               absolute right-0 top-1/2 z-20
//               hidden h-9 w-9 translate-x-1/2 -translate-y-1/2
//               items-center justify-center
//               rounded-full border border-gray-200
//               bg-white text-gray-700 shadow-md
//               transition-all duration-300
//               hover:scale-110 hover:text-white
//               sm:flex
//             "
//             onMouseEnter={(e) => {
//               e.currentTarget.style.backgroundColor = primaryColor;
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.backgroundColor = "white";
//             }}
//           >
//             <ChevronRight size={19} />
//           </button>
//         </div>

//         {/* MOBILE SCROLL HINT */}

//         <div className="mt-1 flex items-center justify-between sm:hidden">
//           <span className="text-[9px] font-medium text-gray-400">
//             Swipe to explore more categories
//           </span>

//           <span
//             className="text-[10px] font-bold"
//             style={{ color: primaryColor }}
//           >
//             {categoryData.length} Categories
//           </span>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useContext, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Package,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

import { AppContext } from "../../../../../../../Context/Global_Context";

/* -------------------------------------------------------
   FASHION DESIGN TOKENS
   Ivory · Blush · Dusty Rose · Burgundy · Charcoal
------------------------------------------------------- */

const FASHION = {
  page: "#FFFCFB",
  surface: "#FFFFFF",
  soft: "#FFF6F5",
  softRose: "#F8E9E8",
  rose: "#B76E79",
  burgundy: "#702F40",
  burgundyDark: "#542333",
  title: "#49343A",
  text: "#8A7479",
  muted: "#A58B90",
  border: "#F0E3E1",
  shadow: "0 12px 34px rgba(83, 42, 54, 0.075)",
};

const getId = (value) => {
  if (!value) return "";
  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }
  return String(value);
};

const getImage = (category) => {
  if (category?.ImageType === "Upload_Image") {
    return category?.image?.url || "";
  }

  if (category?.ImageType === "Paste_Image_Address") {
    return category?.ImageAddress || "";
  }

  if (typeof category?.IconLink === "string" && category.IconLink) {
    return category.IconLink;
  }

  if (typeof category?.image === "string") {
    return category.image;
  }

  return category?.image?.url || "";
};

const getMeta = (meta = "") =>
  typeof meta === "string"
    ? meta
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean)
        .slice(0, 2)
        .join(" · ")
    : "";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.065 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: "easeOut" },
  },
};

export default function AllCategories({
  Categories = [],
  Shop = {},
  Items = [],
}) {
  const { setPageLoading } = useContext(AppContext) || {};
  const scrollRef = useRef(null);

  /*
   * Keep the fashion palette consistent across the storefront.
   * A configured store primary color can override the burgundy accent,
   * but navbar styling is intentionally not used as the section theme.
   */
  const primary = Shop?.theme?.primaryColor || FASHION.burgundy;

  const shopUrl = Shop?.shopUsername || Shop?.username || "";

  const categoryData = useMemo(() => {
    if (!Categories.length || !Items.length) return [];

    return Categories.map((category) => {
      const subCategoryIds = new Set(
        (category.subCategories || []).map((sub) => getId(sub?._id || sub)),
      );

      const productIds = new Set();

      Items.forEach((item, index) => {
        const parentId = getId(item?.parentCategory);
        const subId = getId(item?.subCategory);

        if (
          parentId === getId(category?._id) ||
          (subId && subCategoryIds.has(subId))
        ) {
          productIds.add(getId(item?._id) || `${parentId}-${subId}-${index}`);
        }
      });

      const validSubs = (category.subCategories || []).filter((sub) =>
        Items.some(
          (item) => getId(item?.subCategory) === getId(sub?._id || sub),
        ),
      );

      return {
        ...category,
        productCount: productIds.size,
        validSubs,
        imageUrl: getImage(category),
      };
    })
      .filter((category) => category.productCount > 0)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }, [Categories, Items]);

  const scrollCategories = (direction) => {
    if (!scrollRef.current) return;

    const distance = Math.max(
      260,
      Math.round(scrollRef.current.clientWidth * 0.72),
    );

    scrollRef.current.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  if (!categoryData.length) return null;

  return (
    <section
      className="relative w-full overflow-hidden py-8 sm:py-10 lg:py-14"
      style={{ backgroundColor: FASHION.page }}
    >
      {/* Soft editorial background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "rgba(183, 110, 121, 0.075)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "rgba(112, 47, 64, 0.045)" }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-9">
        {/* Header */}
        <div className="mb-5 flex items-end justify-between gap-4 sm:mb-7 lg:mb-8">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span
                className="h-px w-7"
                style={{ backgroundColor: FASHION.rose }}
              />
              <span
                className="text-[9px] font-bold uppercase tracking-[0.25em] sm:text-[10px]"
                style={{ color: FASHION.rose }}
              >
                Curated for your style
              </span>
              <Sparkles
                size={12}
                strokeWidth={1.7}
                style={{ color: FASHION.rose }}
              />
            </div>

            <h2
              className="font-serif text-[27px] font-medium leading-tight tracking-[-0.045em] sm:text-3xl lg:text-[38px]"
              style={{ color: FASHION.title }}
            >
              Discover your{" "}
              <span className="italic" style={{ color: primary }}>
                style
              </span>
            </h2>

            <p
              className="mt-1.5 max-w-xl text-[11px] leading-relaxed sm:text-xs"
              style={{ color: FASHION.text }}
            >
              Explore thoughtfully selected collections made for every moment.
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <span
              className="rounded-full border px-3.5 py-2 text-[10px] font-semibold tracking-wide"
              style={{
                color: FASHION.burgundy,
                backgroundColor: FASHION.surface,
                borderColor: FASHION.border,
              }}
            >
              {categoryData.length} COLLECTIONS
            </span>
            <button
              type="button"
              onClick={() => scrollCategories("prev")}
              aria-label="Previous categories"
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-white transition hover:-translate-y-0.5 hover:text-white"
              style={{ borderColor: FASHION.border, color: FASHION.burgundy }}
              onMouseEnter={(event) => {
                event.currentTarget.style.backgroundColor = primary;
                event.currentTarget.style.borderColor = primary;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.backgroundColor = "#FFFFFF";
                event.currentTarget.style.borderColor = FASHION.border;
              }}
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => scrollCategories("next")}
              aria-label="Next categories"
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-white transition hover:-translate-y-0.5 hover:text-white"
              style={{ borderColor: FASHION.border, color: FASHION.burgundy }}
              onMouseEnter={(event) => {
                event.currentTarget.style.backgroundColor = primary;
                event.currentTarget.style.borderColor = primary;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.backgroundColor = "#FFFFFF";
                event.currentTarget.style.borderColor = FASHION.border;
              }}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {/* Category rail */}
        <div className="relative">
          <motion.div
            ref={scrollRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4 lg:gap-5"
          >
            {categoryData.map((category, index) => {
              const categoryLink = `/${shopUrl}/category/${category.slug}?view=collection`;
              const meta = getMeta(category.metaKeywords);

              return (
                <motion.article
                  key={category._id || category.slug || index}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  className="w-[156px] shrink-0 snap-start sm:w-[190px] md:w-[205px] lg:w-[220px]"
                >
                  <Link
                    to={categoryLink}
                    onClick={() => {
                      NProgress.start();
                      setPageLoading?.(true);
                    }}
                    className="group relative block h-full overflow-hidden rounded-[20px] border bg-white transition-all duration-300 sm:rounded-[24px]"
                    style={{
                      borderColor: FASHION.border,
                      boxShadow: "0 3px 16px rgba(73, 52, 58, 0.035)",
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.boxShadow = FASHION.shadow;
                      event.currentTarget.style.borderColor = "#E4C9C9";
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.boxShadow =
                        "0 3px 16px rgba(73, 52, 58, 0.035)";
                      event.currentTarget.style.borderColor = FASHION.border;
                    }}
                  >
                    {/* Image */}
                    <div
                      className="relative aspect-[4/4.35] overflow-hidden"
                      style={{ backgroundColor: FASHION.soft }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl"
                        style={{ backgroundColor: "rgba(183, 110, 121, .14)" }}
                      />

                      {category.imageUrl ? (
                        <img
                          src={category.imageUrl}
                          alt={category.categoryName || "Category"}
                          loading="lazy"
                          decoding="async"
                          className="relative z-[1] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                        />
                      ) : (
                        <div className="relative z-[1] flex h-full w-full items-center justify-center">
                          <Package
                            size={38}
                            strokeWidth={1.1}
                            style={{ color: "#D6BFC0" }}
                          />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#2E1720]/35 via-transparent to-transparent opacity-70" />

                      <span
                        className="absolute left-2.5 top-2.5 z-10 rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.13em] text-white shadow-sm sm:left-3 sm:top-3 sm:text-[9px]"
                        style={{ backgroundColor: "rgba(84, 35, 51, .78)" }}
                      >
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(categoryData.length).padStart(2, "0")}
                      </span>

                      <span className="absolute bottom-2.5 right-2.5 z-10 rounded-full border border-white/60 bg-white/90 px-2.5 py-1 text-[9px] font-semibold text-[#702F40] backdrop-blur-sm sm:bottom-3 sm:right-3">
                        {category.productCount} items
                      </span>
                    </div>

                    {/* Card information */}
                    <div className="relative flex min-h-[116px] flex-col p-3 sm:min-h-[132px] sm:p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3
                            className="truncate font-serif text-[16px] font-semibold leading-tight tracking-[-0.02em] sm:text-[18px]"
                            style={{ color: FASHION.title }}
                          >
                            {category.categoryName}
                          </h3>
                          <p
                            className="mt-1.5 truncate text-[9px] font-medium tracking-wide sm:text-[10px]"
                            style={{ color: FASHION.muted }}
                          >
                            {meta || "Explore the edit"}
                          </p>
                        </div>

                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-45 group-hover:text-white"
                          style={{
                            color: primary,
                            backgroundColor: FASHION.softRose,
                          }}
                        >
                          <ArrowUpRight size={15} />
                        </span>
                      </div>

                      {category.validSubs?.length > 0 && (
                        <div className="mt-3 flex min-w-0 items-center gap-1.5 overflow-hidden">
                          {category.validSubs.slice(0, 2).map((sub) => (
                            <span
                              key={sub?._id || sub?.slug || sub?.categoryName}
                              className="max-w-[86px] truncate rounded-full px-2 py-1 text-[8px] font-medium sm:text-[9px]"
                              style={{
                                color: FASHION.text,
                                backgroundColor: FASHION.soft,
                              }}
                            >
                              {sub.categoryName}
                            </span>
                          ))}
                          {category.validSubs.length > 2 && (
                            <span
                              className="shrink-0 text-[9px] font-semibold"
                              style={{ color: FASHION.rose }}
                            >
                              +{category.validSubs.length - 2}
                            </span>
                          )}
                        </div>
                      )}

                      <div
                        className="mt-auto pt-3 text-[9px] font-bold uppercase tracking-[0.16em]"
                        style={{ color: primary }}
                      >
                        Explore collection
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                      style={{ backgroundColor: primary }}
                    />
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Mobile hint */}
        <div className="mt-1 flex items-center justify-between sm:hidden">
          <span
            className="text-[9px] font-medium"
            style={{ color: FASHION.muted }}
          >
            Swipe to discover more
          </span>
          <span
            className="text-[9px] font-bold uppercase tracking-[0.13em]"
            style={{ color: primary }}
          >
            {categoryData.length} collections
          </span>
        </div>
      </div>
    </section>
  );
}
