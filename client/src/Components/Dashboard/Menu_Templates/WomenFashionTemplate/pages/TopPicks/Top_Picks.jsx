// import React, { useMemo, useState, useEffect } from "react";
// import { useOutletContext } from "react-router-dom";
// import {
//   Flame,
//   Tag,
//   ArrowRight,
//   ChevronDown,
//   Sparkles,
//   ShoppingBag,
//   SlidersHorizontal,
//   RotateCcw,
//   Percent,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// import ProductCard from "../ProductCardDesign/ProductCard";

// // --------------------------------------------------
// // Helpers
// // --------------------------------------------------

// const getNumber = (value) => {
//   const number = Number(value);
//   return Number.isFinite(number) ? number : 0;
// };

// const getDiscountPercentage = (price, offerPrice) => {
//   const original = getNumber(price);
//   const offer = getNumber(offerPrice);

//   if (original <= 0 || offer <= 0 || offer >= original) return 0;

//   return Math.round(((original - offer) / original) * 100);
// };

// const getProductDiscount = (item) => {
//   let maxDiscount = 0;

//   const checkPrice = (variant) => {
//     if (!variant) return;

//     const discount = getDiscountPercentage(variant.price, variant.offerPrice);

//     maxDiscount = Math.max(maxDiscount, discount);
//   };

//   // Simple products
//   checkPrice(item);

//   // Flat variants
//   [item.variants, item.electronicsVariants].forEach((variants) => {
//     if (Array.isArray(variants)) {
//       variants.forEach(checkPrice);
//     }
//   });

//   // Clothing variants and colors
//   if (Array.isArray(item.footwearVariants)) {
//     item.footwearVariants.forEach((variant) => {
//       checkPrice(variant);

//       if (Array.isArray(variant.colors)) {
//         variant.colors.forEach(checkPrice);
//       }
//     });
//   }

//   // Size-based / footwear variants
//   if (Array.isArray(item.sizes)) {
//     item.sizes.forEach((size) => {
//       checkPrice(size);

//       if (Array.isArray(size.colors)) {
//         size.colors.forEach(checkPrice);
//       }
//     });
//   }

//   return maxDiscount;
// };

// // --------------------------------------------------
// // Animation Variants
// // --------------------------------------------------

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.045,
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
//       duration: 0.35,
//       ease: "easeOut",
//     },
//   },
// };

// // --------------------------------------------------
// // Component
// // --------------------------------------------------

// const Top_Picks = () => {
//   const {
//     Shop,
//     Items = [],
//     Categories,
//     mobileNavbarStyle,
//   } = useOutletContext();

//   const [activeType, setActiveType] = useState("All");
//   const [visibleCount, setVisibleCount] = useState(10);
//   const [sortBy, setSortBy] = useState("discount");

//   const ITEMS_PER_PAGE = 10;

//   const primaryColor = mobileNavbarStyle?.backgroundColor || "#63854a";

//   const textColor = mobileNavbarStyle?.color || "#ffffff";

//   // --------------------------------------------------
//   // Product types
//   // --------------------------------------------------

//   const availableTypes = useMemo(() => {
//     const types = Items.map((item) => item.productType).filter(Boolean);

//     return [...new Set(types)].sort((a, b) =>
//       String(a).localeCompare(String(b)),
//     );
//   }, [Items]);

//   // --------------------------------------------------
//   // Calculate product discounts
//   // --------------------------------------------------

//   const discountedProducts = useMemo(() => {
//     return Items.map((item) => ({
//       ...item,
//       discount: getProductDiscount(item),
//     })).filter((item) => item.discount > 0);
//   }, [Items]);

//   // --------------------------------------------------
//   // Filter and sort products
//   // --------------------------------------------------

//   const topPicks = useMemo(() => {
//     let filtered = discountedProducts.filter((item) => {
//       return activeType === "All" || item.productType === activeType;
//     });

//     if (sortBy === "discount") {
//       filtered.sort((a, b) => b.discount - a.discount);
//     } else if (sortBy === "name") {
//       filtered.sort((a, b) =>
//         String(a.itemName || a.productName || "").localeCompare(
//           String(b.itemName || b.productName || ""),
//         ),
//       );
//     }

//     return filtered;
//   }, [discountedProducts, activeType, sortBy]);

//   // --------------------------------------------------
//   // Reset pagination when filter changes
//   // --------------------------------------------------

//   useEffect(() => {
//     setVisibleCount(ITEMS_PER_PAGE);
//   }, [activeType, sortBy]);

//   const visibleItems = topPicks.slice(0, visibleCount);

//   const handleLoadMore = () => {
//     setVisibleCount((previous) =>
//       Math.min(previous + ITEMS_PER_PAGE, topPicks.length),
//     );
//   };

//   const handleReset = () => {
//     setActiveType("All");
//     setSortBy("discount");
//     setVisibleCount(ITEMS_PER_PAGE);
//   };

//   const hasMore = visibleCount < topPicks.length;

//   // --------------------------------------------------
//   // UI
//   // --------------------------------------------------

//   return (
//     <section className="min-h-screen w-full overflow-hidden bg-[#f7f9f6]">
//       <div className="mx-auto w-full max-w-8xl px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
//         {/* =========================================
//             HERO SECTION
//         ========================================= */}

//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.45 }}
//           className="relative mb-6 overflow-hidden rounded-md"
//           style={{
//             background: `linear-gradient(115deg, ${primaryColor} 0%, #263d2c 100%)`,
//           }}
//         >
//           {/* Decorative background */}
//           <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />

//           <div className="pointer-events-none absolute -bottom-28 right-1/4 h-56 w-56 rounded-full bg-white/[0.06] blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:px-8 sm:py-8 lg:px-10">
//             <div className="max-w-xl">
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
//                 <Sparkles size={13} className="text-yellow-300" />
//                 <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-white">
//                   Special offers
//                 </span>
//               </div>

//               <h1 className="flex flex-wrap items-center gap-2 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Top Deals
//                 <Flame
//                   size={27}
//                   className="fill-orange-400 text-orange-400 sm:h-9 sm:w-9"
//                 />
//               </h1>

//               <p className="mt-2 max-w-md text-xs leading-6 text-white/75 sm:text-sm">
//                 Discover amazing offers and save more on your favorite products.
//                 Find the best deals in one place.
//               </p>

//               <div className="mt-5 flex flex-wrap items-center gap-3">
//                 <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 backdrop-blur-sm">
//                   <Tag size={15} className="text-yellow-300" />
//                   <span className="text-xs font-semibold text-white">
//                     {topPicks.length} active deals
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 backdrop-blur-sm">
//                   <Percent size={15} className="text-green-200" />
//                   <span className="text-xs font-semibold text-white">
//                     Up to{" "}
//                     {topPicks.length
//                       ? Math.max(...topPicks.map((item) => item.discount))
//                       : 0}
//                     % OFF
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Hero visual */}
//             <motion.div
//               animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
//               transition={{
//                 duration: 3.5,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="hidden shrink-0 items-center justify-center sm:flex"
//             >
//               <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md lg:h-40 lg:w-40">
//                 <div className="text-center">
//                   <Flame
//                     size={43}
//                     className="mx-auto fill-orange-400 text-orange-400 lg:h-12 lg:w-12"
//                   />
//                   <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-white">
//                     Hot Deals
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>

//         {/* =========================================
//             FILTER HEADER
//         ========================================= */}

//         <div className="mb-4 flex flex-nowrap items-center justify-between place-items-center gap-3">
//           <div>
//             <div className="flex items-center gap-2">
//               <div
//                 className="h-5 w-1 rounded-full"
//                 style={{ backgroundColor: primaryColor }}
//               />
//               <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
//                 Explore Offers
//               </h2>
//             </div>

//             <p className="mt-1 pl-3 text-[11px] text-slate-500 sm:text-xs">
//               Choose a category and discover your deals
//             </p>
//           </div>

//           <div className="flex items-center gap-2">
//             <div className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5">
//               <SlidersHorizontal size={14} className="text-slate-500" />

//               <select
//                 value={sortBy}
//                 onChange={(event) => setSortBy(event.target.value)}
//                 className="max-w-[115px] bg-transparent text-[11px] font-semibold text-slate-700 outline-none sm:max-w-none"
//                 aria-label="Sort offers"
//               >
//                 <option value="discount">Biggest discount</option>
//                 <option value="name">Product name</option>
//               </select>
//             </div>

//             {(activeType !== "All" || sortBy !== "discount") && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-600 transition hover:border-red-200 hover:text-red-500"
//               >
//                 <RotateCcw size={13} />
//                 <span className="hidden sm:inline">Reset</span>
//               </button>
//             )}
//           </div>
//         </div>

//         {/* =========================================
//             CATEGORY FILTER
//         ========================================= */}

//         <div className="mb-6">
//           <div className="hide-scrollbar flex items-center gap-2 overflow-x-auto pb-2">
//             <button
//               type="button"
//               onClick={() => setActiveType("All")}
//               style={
//                 activeType === "All"
//                   ? {
//                       backgroundColor: primaryColor,
//                       color: textColor,
//                       borderColor: primaryColor,
//                     }
//                   : {}
//               }
//               className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 ${
//                 activeType === "All"
//                   ? "shadow-md shadow-black/10"
//                   : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
//               }`}
//             >
//               All Offers
//               <span className="ml-2 opacity-75">
//                 {discountedProducts.length}
//               </span>
//             </button>

//             {availableTypes.map((type) => {
//               const isActive = activeType === type;

//               const count = discountedProducts.filter(
//                 (item) => item.productType === type,
//               ).length;

//               return (
//                 <button
//                   key={type}
//                   type="button"
//                   onClick={() => setActiveType(type)}
//                   style={
//                     isActive
//                       ? {
//                           backgroundColor: primaryColor,
//                           color: textColor,
//                           borderColor: primaryColor,
//                         }
//                       : {}
//                   }
//                   className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
//                     isActive
//                       ? "shadow-md shadow-black/10"
//                       : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
//                   }`}
//                 >
//                   {type}
//                   <span className="text-[10px] opacity-70">{count}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* =========================================
//             PRODUCT COUNT
//         ========================================= */}

//         <div className="mb-4 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <ShoppingBag size={15} className="text-slate-400" />
//             <p className="text-xs font-semibold text-slate-600">
//               {topPicks.length} {topPicks.length === 1 ? "product" : "products"}{" "}
//               available
//             </p>
//           </div>

//           <p className="text-[10px] text-slate-400">
//             {topPicks.length > 0
//               ? `Showing ${visibleItems.length} of ${topPicks.length}`
//               : "No offers"}
//           </p>
//         </div>

//         {/* =========================================
//             PRODUCT GRID
//         ========================================= */}

//         {topPicks.length > 0 ? (
//           <>
//             <motion.div
//               key={activeType + sortBy}
//               variants={containerVariants}
//               initial="hidden"
//               animate="visible"
//               className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
//             >
//               <AnimatePresence mode="popLayout">
//                 {visibleItems.map((item) => (
//                   <motion.div
//                     key={item._id}
//                     variants={cardVariants}
//                     layout
//                     className="min-w-0"
//                   >
//                     <ProductCard
//                       item={item}
//                       navbarStyling={mobileNavbarStyle}
//                       Categories={Categories}
//                       Shop={Shop}
//                     />
//                   </motion.div>
//                 ))}
//               </AnimatePresence>
//             </motion.div>

//             {/* =====================================
//                 LOAD MORE
//             ===================================== */}

//             {hasMore && (
//               <div className="mt-9 flex flex-col items-center gap-3">
//                 <button
//                   type="button"
//                   onClick={handleLoadMore}
//                   style={{
//                     backgroundColor: primaryColor,
//                     color: textColor,
//                   }}
//                   className="group flex items-center gap-3 rounded-full px-7 py-3 text-xs font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
//                 >
//                   Load More Deals
//                   <ChevronDown
//                     size={16}
//                     className="transition-transform group-hover:translate-y-0.5"
//                   />
//                 </button>

//                 <div className="h-1.5 w-40 overflow-hidden rounded-full bg-slate-200">
//                   <motion.div
//                     initial={{ width: 0 }}
//                     animate={{
//                       width: `${(visibleItems.length / topPicks.length) * 100}%`,
//                     }}
//                     className="h-full rounded-full"
//                     style={{ backgroundColor: primaryColor }}
//                   />
//                 </div>

//                 <p className="text-[10px] font-medium text-slate-400">
//                   {visibleItems.length} of {topPicks.length} deals displayed
//                 </p>
//               </div>
//             )}
//           </>
//         ) : (
//           /* =====================================
//               EMPTY STATE
//           ===================================== */

//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center shadow-sm"
//           >
//             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#edf4e8] text-[#63854a]">
//               <Tag size={34} strokeWidth={1.5} />
//             </div>

//             <h3 className="mt-5 text-lg font-extrabold text-slate-800">
//               No deals available right now
//             </h3>

//             <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
//               {activeType !== "All"
//                 ? `There are currently no discounted products in ${activeType}. Try another category.`
//                 : "There are no discounted products available at the moment. Check back soon for exciting offers."}
//             </p>

//             {activeType !== "All" && (
//               <button
//                 type="button"
//                 onClick={() => setActiveType("All")}
//                 className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
//                 style={{ backgroundColor: primaryColor }}
//               >
//                 View all deals
//                 <ArrowRight size={14} />
//               </button>
//             )}
//           </motion.div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default Top_Picks;

import React, { useMemo, useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Flame,
  Tag,
  ArrowRight,
  ChevronDown,
  Sparkles,
  ShoppingBag,
  SlidersHorizontal,
  RotateCcw,
  Percent,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import ProductCard from "../ProductCardDesign/ProductCard";

/* -------------------------------------------------------
   WOMEN'S FASHION DESIGN TOKENS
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

/* -------------------------------------------------------
   PRICE / DISCOUNT HELPERS
------------------------------------------------------- */

const getNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

const getDiscountPercentage = (price, offerPrice) => {
  const original = getNumber(price);
  const offer = getNumber(offerPrice);

  if (original <= 0 || offer <= 0 || offer >= original) return 0;

  return Math.round(((original - offer) / original) * 100);
};

const getProductDiscount = (item) => {
  let maxDiscount = 0;

  const checkPrice = (variant) => {
    if (!variant) return;

    const discount = getDiscountPercentage(variant.price, variant.offerPrice);

    maxDiscount = Math.max(maxDiscount, discount);
  };

  // Simple product
  checkPrice(item);

  // Flat variants
  [item.variants, item.electronicsVariants].forEach((variants) => {
    if (Array.isArray(variants)) {
      variants.forEach(checkPrice);
    }
  });

  // Footwear variants and nested colors
  if (Array.isArray(item.footwearVariants)) {
    item.footwearVariants.forEach((variant) => {
      checkPrice(variant);
      if (Array.isArray(variant.colors)) {
        variant.colors.forEach(checkPrice);
      }
    });
  }

  // Clothing sizes and nested colors
  if (Array.isArray(item.sizes)) {
    item.sizes.forEach((size) => {
      checkPrice(size);
      if (Array.isArray(size.colors)) {
        size.colors.forEach(checkPrice);
      }
    });
  }

  return maxDiscount;
};

/* -------------------------------------------------------
   MOTION
------------------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: "easeOut" },
  },
};

/* -------------------------------------------------------
   COMPONENT
------------------------------------------------------- */

const Top_Picks = () => {
  const outletContext = useOutletContext() || {};
  const {
    Shop = {},
    Items = [],
    Categories = [],
    mobileNavbarStyle = {},
  } = outletContext;

  const [activeType, setActiveType] = useState("All");
  const [visibleCount, setVisibleCount] = useState(25);
  const [sortBy, setSortBy] = useState("discount");

  const ITEMS_PER_PAGE = 10;

  /*
   * Product section uses the fashion palette, not navbar colors.
   * Navbar colors are used only as a fallback if the shop explicitly
   * configures a primary brand color.
   */
  const productTheme = Shop?.theme?.productCard || {};
  const primaryColor =
    productTheme.buttonBackground ||
    Shop?.theme?.core?.primary ||
    FASHION.burgundy;

  const fashionProductStyling = {
    ...mobileNavbarStyle,
    backgroundColor: primaryColor,
    buttonBackground: primaryColor,
    buttonTextColor: productTheme.buttonTextColor || "#FFFFFF",
    titleColor: productTheme.titleColor || FASHION.title,
    textColor: productTheme.textColor || FASHION.text,
    priceColor: productTheme.priceColor || FASHION.burgundy,
    offerBadgeBackground: productTheme.offerBadgeBackground || FASHION.rose,
    offerBadgeText: productTheme.offerBadgeText || "#FFFFFF",
    borderColor: productTheme.borderColor || FASHION.border,
    cardBackground: productTheme.background || FASHION.surface,
  };

  /* -----------------------------------------------------
     PRODUCT TYPES
  ----------------------------------------------------- */

  const availableTypes = useMemo(() => {
    const types = Items.map((item) => item?.productType).filter(Boolean);

    return [...new Set(types)].sort((a, b) =>
      String(a).localeCompare(String(b)),
    );
  }, [Items]);

  /* -----------------------------------------------------
     DISCOUNTED PRODUCTS
  ----------------------------------------------------- */

  const discountedProducts = useMemo(() => {
    return Items.map((item) => ({
      ...item,
      discount: getProductDiscount(item),
    })).filter((item) => item.discount > 0);
  }, [Items]);

  /* -----------------------------------------------------
     FILTER + SORT
  ----------------------------------------------------- */

  const topPicks = useMemo(() => {
    const filtered = discountedProducts.filter(
      (item) => activeType === "All" || item.productType === activeType,
    );

    if (sortBy === "discount") {
      filtered.sort((a, b) => b.discount - a.discount);
    } else if (sortBy === "name") {
      filtered.sort((a, b) =>
        String(a.itemName || a.productName || "").localeCompare(
          String(b.itemName || b.productName || ""),
        ),
      );
    }

    return filtered;
  }, [discountedProducts, activeType, sortBy]);

  /* -----------------------------------------------------
     PAGINATION
  ----------------------------------------------------- */

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [activeType, sortBy]);

  const visibleItems = topPicks.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((previous) =>
      Math.min(previous + ITEMS_PER_PAGE, topPicks.length),
    );
  };

  const handleReset = () => {
    setActiveType("All");
    setSortBy("discount");
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const hasMore = visibleCount < topPicks.length;
  const maxDiscount = topPicks.length
    ? Math.max(...topPicks.map((item) => item.discount))
    : 0;

  return (
    <section
      className="min-h-screen w-full overflow-hidden py-7 sm:py-9 lg:py-12"
      style={{ backgroundColor: FASHION.page }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-9">
        {/* -------------------------------------------------
            EDITORIAL HERO
        ------------------------------------------------- */}

        <motion.header
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
          className="relative mb-7 overflow-hidden rounded-[24px] border sm:mb-9 sm:rounded-[30px]"
          style={{
            borderColor: FASHION.border,
            background:
              "linear-gradient(115deg, #702F40 0%, #542333 58%, #3F202D 100%)",
            boxShadow: "0 16px 38px rgba(84, 35, 51, 0.13)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[34px] border-white/[0.055]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-[22%] h-64 w-64 rounded-full blur-3xl"
            style={{ backgroundColor: "rgba(183, 110, 121, .22)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full blur-3xl"
            style={{ backgroundColor: "rgba(255, 246, 245, .08)" }}
          />

          <div className="relative flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:px-8 sm:py-9 lg:px-11 lg:py-10">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                <Sparkles size={12} style={{ color: "#F3D9D9" }} />
                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/90">
                  The offer edit
                </span>
              </div>

              <h1 className="font-serif text-[34px] font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-4xl lg:text-[50px]">
                Beautiful finds.
                <br />
                <span className="italic text-[#F1C9CC]">Better prices.</span>
              </h1>

              <p className="mt-3 max-w-lg text-[11px] leading-6 text-white/70 sm:text-sm">
                Explore special prices on pieces worth adding to your wardrobe.
                A little something lovely, for less.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-sm">
                  <Tag size={13} className="text-[#F1C9CC]" />
                  <span className="text-[10px] font-semibold text-white sm:text-xs">
                    {topPicks.length} active offers
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-sm">
                  <Percent size={13} className="text-[#F1C9CC]" />
                  <span className="text-[10px] font-semibold text-white sm:text-xs">
                    Up to {maxDiscount}% off
                  </span>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden shrink-0 items-center justify-center pr-5 sm:flex"
            >
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] backdrop-blur-md lg:h-40 lg:w-40">
                <div className="absolute inset-2 rounded-full border border-dashed border-white/20" />
                <div className="relative text-center">
                  <Flame
                    size={38}
                    className="mx-auto text-[#F1C9CC]"
                    strokeWidth={1.4}
                  />
                  <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                    Special edit
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.header>

        {/* -------------------------------------------------
            FILTER TOOLBAR
        ------------------------------------------------- */}

        <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="h-5 w-[3px] rounded-full"
                style={{ backgroundColor: FASHION.rose }}
              />
              <h2
                className="font-serif text-xl font-semibold tracking-tight sm:text-2xl"
                style={{ color: FASHION.title }}
              >
                Explore the offers
              </h2>
            </div>
            <p
              className="mt-1 pl-3 text-[10px] sm:text-xs"
              style={{ color: FASHION.muted }}
            >
              Find something special at a lovely price
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <label
              className="flex h-10 items-center gap-2 rounded-full border px-3"
              style={{
                backgroundColor: FASHION.surface,
                borderColor: FASHION.border,
              }}
            >
              <SlidersHorizontal size={13} style={{ color: FASHION.rose }} />
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="max-w-[135px] bg-transparent text-[10px] font-semibold outline-none sm:max-w-none sm:text-xs"
                style={{ color: FASHION.title }}
                aria-label="Sort offers"
              >
                <option value="discount">Biggest discount</option>
                <option value="name">Product name</option>
              </select>
            </label>

            {(activeType !== "All" || sortBy !== "discount") && (
              <button
                type="button"
                onClick={handleReset}
                className="flex h-10 items-center gap-1.5 rounded-full border bg-white px-3 text-[10px] font-semibold transition hover:bg-[#FFF6F5]"
                style={{
                  color: FASHION.burgundy,
                  borderColor: FASHION.border,
                }}
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* -------------------------------------------------
            PRODUCT TYPE FILTERS
        ------------------------------------------------- */}

        <div className="mb-6 sm:mb-7">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => setActiveType("All")}
              className="shrink-0 rounded-full border px-4 py-2.5 text-[10px] font-bold transition-all sm:text-[11px]"
              style={
                activeType === "All"
                  ? {
                      color: "#FFFFFF",
                      backgroundColor: FASHION.burgundy,
                      borderColor: FASHION.burgundy,
                      boxShadow: "0 5px 14px rgba(112, 47, 64, .16)",
                    }
                  : {
                      color: FASHION.text,
                      backgroundColor: FASHION.surface,
                      borderColor: FASHION.border,
                    }
              }
            >
              All offers
              <span className="ml-2 opacity-70">
                {discountedProducts.length}
              </span>
            </button>

            {availableTypes.map((type) => {
              const isActive = activeType === type;
              const count = discountedProducts.filter(
                (item) => item.productType === type,
              ).length;

              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveType(type)}
                  className="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[10px] font-semibold transition-all sm:text-[11px]"
                  style={
                    isActive
                      ? {
                          color: "#FFFFFF",
                          backgroundColor: FASHION.burgundy,
                          borderColor: FASHION.burgundy,
                          boxShadow: "0 5px 14px rgba(112, 47, 64, .16)",
                        }
                      : {
                          color: FASHION.text,
                          backgroundColor: FASHION.surface,
                          borderColor: FASHION.border,
                        }
                  }
                >
                  {type}
                  <span className="text-[9px] opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* -------------------------------------------------
            RESULTS META
        ------------------------------------------------- */}

        <div
          className="mb-4 flex items-center justify-between border-b pb-3"
          style={{ borderColor: FASHION.border }}
        >
          <div className="flex items-center gap-2">
            <ShoppingBag size={14} style={{ color: FASHION.rose }} />
            <p
              className="text-[10px] font-semibold sm:text-xs"
              style={{ color: FASHION.title }}
            >
              {topPicks.length} {topPicks.length === 1 ? "piece" : "pieces"} to
              discover
            </p>
          </div>

          <p
            className="text-[9px] font-medium sm:text-[10px]"
            style={{ color: FASHION.muted }}
          >
            {topPicks.length > 0
              ? `Showing ${visibleItems.length} of ${topPicks.length}`
              : "No offers found"}
          </p>
        </div>

        {/* -------------------------------------------------
            PRODUCT GRID
        ------------------------------------------------- */}

        {topPicks.length > 0 ? (
          <>
            <motion.div
              key={`${activeType}-${sortBy}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
            >
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item, index) => (
                  <motion.div
                    key={item._id || item.id || item.slug || `offer-${index}`}
                    variants={cardVariants}
                    layout
                    className="min-w-0"
                  >
                    <div
                      className="h-full overflow-hidden rounded-[18px] border bg-white transition-shadow duration-300 sm:rounded-[21px]"
                      style={{
                        borderColor: FASHION.border,
                        boxShadow: "0 3px 16px rgba(73, 52, 58, 0.035)",
                      }}
                    >
                      <ProductCard
                        item={item}
                        navbarStyling={fashionProductStyling}
                        Categories={Categories}
                        Shop={Shop}
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Load more */}
            {hasMore && (
              <div className="mt-9 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="group flex items-center gap-3 rounded-full px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
                  style={{ backgroundColor: FASHION.burgundy }}
                >
                  Discover more offers
                  <ChevronDown
                    size={15}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </button>

                <div
                  className="h-1 w-36 overflow-hidden rounded-full"
                  style={{ backgroundColor: FASHION.softRose }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${
                        (visibleItems.length / topPicks.length) * 100
                      }%`,
                    }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: FASHION.rose }}
                  />
                </div>

                <p
                  className="text-[9px] font-medium"
                  style={{ color: FASHION.muted }}
                >
                  {visibleItems.length} of {topPicks.length} offers displayed
                </p>
              </div>
            )}
          </>
        ) : (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[26px] border border-dashed px-5 py-16 text-center"
            style={{
              borderColor: "#E8D4D4",
              backgroundColor: FASHION.surface,
            }}
          >
            <div
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full"
              style={{
                color: FASHION.burgundy,
                backgroundColor: FASHION.softRose,
              }}
            >
              <Tag size={31} strokeWidth={1.3} />
            </div>

            <h3
              className="mt-5 font-serif text-xl font-semibold"
              style={{ color: FASHION.title }}
            >
              No special offers right now
            </h3>

            <p
              className="mx-auto mt-2 max-w-sm text-[11px] leading-6 sm:text-xs"
              style={{ color: FASHION.text }}
            >
              {activeType !== "All"
                ? `There are currently no discounted products in ${activeType}. Explore another collection.`
                : "There are no discounted products available at the moment. Please check back soon for new offers."}
            </p>

            {activeType !== "All" && (
              <button
                type="button"
                onClick={() => setActiveType("All")}
                className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:opacity-90"
                style={{ backgroundColor: FASHION.burgundy }}
              >
                View all offers
                <ArrowRight size={13} />
              </button>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Top_Picks;
