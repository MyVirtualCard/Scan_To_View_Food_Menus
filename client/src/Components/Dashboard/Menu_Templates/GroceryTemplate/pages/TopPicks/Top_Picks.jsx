// import React, { useMemo } from "react";
// import { useOutletContext } from "react-router-dom";
// import ProductCard from "../ProductCardDesign/ProductCard";
// import { Loader, SplineIcon } from "lucide-react";

// const Top_Picks = () => {
//   const { Shop, Items, Categories, mobileNavbarStyle } = useOutletContext();
//   const getDiscount = (item) => {
//     let maxDiscount = 0;

//     // ✅ CASE 1: Simple product (Electronics / Grocery direct)
//     if (item.price && item.offerPrice) {
//       if (item.offerPrice < item.price) {
//         const d = Math.round(
//           ((item.price - item.offerPrice) / item.price) * 100,
//         );
//         maxDiscount = Math.max(maxDiscount, d);
//       }
//     }

//     // ✅ CASE 2: Flat variants (Grocery / Electronics variants)
//     if (Array.isArray(item.variants)) {
//       item.variants.forEach((v) => {
//         if (v.price && v.offerPrice && v.offerPrice < v.price) {
//           const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
//           maxDiscount = Math.max(maxDiscount, d);
//         }
//       });
//     }

//     // ✅ CASE 3: Clothing (variants + colors)
//     if (Array.isArray(item.footwearVariants)) {
//       item.footwearVariants.forEach((v) => {
//         if (Array.isArray(v.colors)) {
//           v.colors.forEach((c) => {
//             if (c.price && c.offerPrice && c.offerPrice < c.price) {
//               const d = Math.round(((c.price - c.offerPrice) / c.price) * 100);
//               maxDiscount = Math.max(maxDiscount, d);
//             }
//           });
//         }
//       });
//     }

//     // ✅ CASE 4: Footwear (footwearVariants)
//     if (Array.isArray(item.sizes)) {
//       item.sizes.forEach((v) => {
//         if (v.price && v.offerPrice && v.offerPrice < v.price) {
//           const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
//           maxDiscount = Math.max(maxDiscount, d);
//         }

//         if (Array.isArray(v.colors)) {
//           v.colors.forEach((c) => {
//             if (c.price && c.offerPrice && c.offerPrice < c.price) {
//               const d = Math.round(((c.price - c.offerPrice) / c.price) * 100);
//               maxDiscount = Math.max(maxDiscount, d);
//             }
//           });
//         }
//       });
//     }
//     // ✅ CASE 2: Flat variants (Electronics variants)
//     if (Array.isArray(item.electronicsVariants)) {
//       item.electronicsVariants.forEach((v) => {
//         if (v.price && v.offerPrice && v.offerPrice < v.price) {
//           const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
//           maxDiscount = Math.max(maxDiscount, d);
//         }
//       });
//     }

//     return maxDiscount;
//   };
//   const availableTypes = useMemo(() => {
//     return [...new Set(Items.map((i) => i.productType).filter(Boolean))];
//   }, [Items]);
//   const [activeType, setActiveType] = React.useState("All");
//   const ITEMS_PER_PAGE = 10;
//   const [visibleCount, setVisibleCount] = React.useState(ITEMS_PER_PAGE);
//   const topPicks = useMemo(() => {
//     return Items.map((item) => ({
//       ...item,
//       discount: getDiscount(item),
//     }))
//       .filter((item) => item.discount > 0)
//       .filter((item) =>
//         activeType === "All" ? true : item.productType === activeType,
//       )
//       .sort((a, b) => b.discount - a.discount);
//   }, [Items, activeType]);
//   const visibleItems = topPicks.slice(0, visibleCount);
//   console.log(mobileNavbarStyle);
//   return (
//     <>
//       <div className="px-3 py-4">
//         <div className="mb-3">
//           <h2 className="text-xl font-bold text-gray-900">
//             🔥 Top Deals for You
//           </h2>
//           <p className="text-xs text-gray-500 mt-1">
//             Grab the biggest discounts across categories before they’re gone
//           </p>
//         </div>
//         <div className="flex gap-2 overflow-x-auto mb-4">
//           {/* ALL */}
//           <button
//             onClick={() => setActiveType("All")}
//             className={`px-3 py-1 text-xs rounded-full border border-gray-600 ${
//               activeType === "All"
//                 ? "border-transparent"
//                 : "bg-white text-gray-500"
//             }`}
//             style={
//               activeType === "All"
//                 ? {
//                     backgroundColor: mobileNavbarStyle?.backgroundColor,
//                     color: mobileNavbarStyle?.color,
//                   }
//                 : {}
//             }
//           >
//             All
//           </button>

//           {/* TYPES */}
//           {availableTypes.map((type) => (
//             <button
//               key={type}
//               onClick={() => setActiveType(type)}
//               className={`px-3 py-1 text-xs rounded-full border ${
//                 activeType === "All"
//                   ? "border border-gray-500"
//                   : "bg-white text-gray-700"
//               }`}
//               style={
//                 activeType === type
//                   ? {
//                       backgroundColor: mobileNavbarStyle?.backgroundColor,
//                       color: mobileNavbarStyle?.color,
//                     }
//                   : {}
//               }
//             >
//               {type}
//             </button>
//           ))}
//         </div>

//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
//           {visibleItems.map((item) => {
//             return (
//               <div key={item._id}>
//                 <ProductCard
//                   key={item._id}
//                   item={item}
//                   navbarStyling={mobileNavbarStyle}
//                   Categories={Categories}
//                   Shop={Shop}
//                 />
//               </div>
//             );
//           })}
//         </div>
//         {visibleCount < topPicks.length && (
//           <div className="flex flex-col items-center place-items-center justify-center mt-6 gap-2 w-full">
//             <button
//               onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
//               className="px-6 py-2 text-sm font-semibold rounded-full text-blue-600 hover:opacity-90 transition flex justify-center place-items-center gap-2"
//             >
//               Load More Deals <Loader />
//             </button>

//             <p className="text-xs text-gray-500">
//               Showing {visibleItems.length} of {topPicks.length} deals
//             </p>
//           </div>
//         )}
//       </div>
//     </>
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

// --------------------------------------------------
// Helpers
// --------------------------------------------------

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

  // Simple products
  checkPrice(item);

  // Flat variants
  [item.variants, item.electronicsVariants].forEach((variants) => {
    if (Array.isArray(variants)) {
      variants.forEach(checkPrice);
    }
  });

  // Clothing variants and colors
  if (Array.isArray(item.footwearVariants)) {
    item.footwearVariants.forEach((variant) => {
      checkPrice(variant);

      if (Array.isArray(variant.colors)) {
        variant.colors.forEach(checkPrice);
      }
    });
  }

  // Size-based / footwear variants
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

// --------------------------------------------------
// Animation Variants
// --------------------------------------------------

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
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
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

// --------------------------------------------------
// Component
// --------------------------------------------------

const Top_Picks = () => {
  const {
    Shop,
    Items = [],
    Categories,
    mobileNavbarStyle,
  } = useOutletContext();

  const [activeType, setActiveType] = useState("All");
  const [visibleCount, setVisibleCount] = useState(10);
  const [sortBy, setSortBy] = useState("discount");

  const ITEMS_PER_PAGE = 10;

  const primaryColor = mobileNavbarStyle?.backgroundColor || "#63854a";

  const textColor = mobileNavbarStyle?.color || "#ffffff";

  // --------------------------------------------------
  // Product types
  // --------------------------------------------------

  const availableTypes = useMemo(() => {
    const types = Items.map((item) => item.productType).filter(Boolean);

    return [...new Set(types)].sort((a, b) =>
      String(a).localeCompare(String(b)),
    );
  }, [Items]);

  // --------------------------------------------------
  // Calculate product discounts
  // --------------------------------------------------

  const discountedProducts = useMemo(() => {
    return Items.map((item) => ({
      ...item,
      discount: getProductDiscount(item),
    })).filter((item) => item.discount > 0);
  }, [Items]);

  // --------------------------------------------------
  // Filter and sort products
  // --------------------------------------------------

  const topPicks = useMemo(() => {
    let filtered = discountedProducts.filter((item) => {
      return activeType === "All" || item.productType === activeType;
    });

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

  // --------------------------------------------------
  // Reset pagination when filter changes
  // --------------------------------------------------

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

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <section className="min-h-screen w-full overflow-hidden bg-[#f7f9f6]">
      <div className="mx-auto w-full max-w-8xl px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
        {/* =========================================
            HERO SECTION
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative mb-6 overflow-hidden rounded-md"
          style={{
            background: `linear-gradient(115deg, ${primaryColor} 0%, #263d2c 100%)`,
          }}
        >
          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />

          <div className="pointer-events-none absolute -bottom-28 right-1/4 h-56 w-56 rounded-full bg-white/[0.06] blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:px-8 sm:py-8 lg:px-10">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
                <Sparkles size={13} className="text-yellow-300" />
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-white">
                  Special offers
                </span>
              </div>

              <h1 className="flex flex-wrap items-center gap-2 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                Top Deals
                <Flame
                  size={27}
                  className="fill-orange-400 text-orange-400 sm:h-9 sm:w-9"
                />
              </h1>

              <p className="mt-2 max-w-md text-xs leading-6 text-white/75 sm:text-sm">
                Discover amazing offers and save more on your favorite products.
                Find the best deals in one place.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 backdrop-blur-sm">
                  <Tag size={15} className="text-yellow-300" />
                  <span className="text-xs font-semibold text-white">
                    {topPicks.length} active deals
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 backdrop-blur-sm">
                  <Percent size={15} className="text-green-200" />
                  <span className="text-xs font-semibold text-white">
                    Up to{" "}
                    {topPicks.length
                      ? Math.max(...topPicks.map((item) => item.discount))
                      : 0}
                    % OFF
                  </span>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <motion.div
              animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden shrink-0 items-center justify-center sm:flex"
            >
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md lg:h-40 lg:w-40">
                <div className="text-center">
                  <Flame
                    size={43}
                    className="mx-auto fill-orange-400 text-orange-400 lg:h-12 lg:w-12"
                  />
                  <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-white">
                    Hot Deals
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* =========================================
            FILTER HEADER
        ========================================= */}

        <div className="mb-4 flex flex-nowrap items-center justify-between place-items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div
                className="h-5 w-1 rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
              <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                Explore Offers
              </h2>
            </div>

            <p className="mt-1 pl-3 text-[11px] text-slate-500 sm:text-xs">
              Choose a category and discover your deals
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5">
              <SlidersHorizontal size={14} className="text-slate-500" />

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="max-w-[115px] bg-transparent text-[11px] font-semibold text-slate-700 outline-none sm:max-w-none"
                aria-label="Sort offers"
              >
                <option value="discount">Biggest discount</option>
                <option value="name">Product name</option>
              </select>
            </div>

            {(activeType !== "All" || sortBy !== "discount") && (
              <button
                type="button"
                onClick={handleReset}
                className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-600 transition hover:border-red-200 hover:text-red-500"
              >
                <RotateCcw size={13} />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* =========================================
            CATEGORY FILTER
        ========================================= */}

        <div className="mb-6">
          <div className="hide-scrollbar flex items-center gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setActiveType("All")}
              style={
                activeType === "All"
                  ? {
                      backgroundColor: primaryColor,
                      color: textColor,
                      borderColor: primaryColor,
                    }
                  : {}
              }
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 ${
                activeType === "All"
                  ? "shadow-md shadow-black/10"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              All Offers
              <span className="ml-2 opacity-75">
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
                  style={
                    isActive
                      ? {
                          backgroundColor: primaryColor,
                          color: textColor,
                          borderColor: primaryColor,
                        }
                      : {}
                  }
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "shadow-md shadow-black/10"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {type}
                  <span className="text-[10px] opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================
            PRODUCT COUNT
        ========================================= */}

        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag size={15} className="text-slate-400" />
            <p className="text-xs font-semibold text-slate-600">
              {topPicks.length} {topPicks.length === 1 ? "product" : "products"}{" "}
              available
            </p>
          </div>

          <p className="text-[10px] text-slate-400">
            {topPicks.length > 0
              ? `Showing ${visibleItems.length} of ${topPicks.length}`
              : "No offers"}
          </p>
        </div>

        {/* =========================================
            PRODUCT GRID
        ========================================= */}

        {topPicks.length > 0 ? (
          <>
            <motion.div
              key={activeType + sortBy}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
            >
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => (
                  <motion.div
                    key={item._id}
                    variants={cardVariants}
                    layout
                    className="min-w-0"
                  >
                    <ProductCard
                      item={item}
                      navbarStyling={mobileNavbarStyle}
                      Categories={Categories}
                      Shop={Shop}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* =====================================
                LOAD MORE
            ===================================== */}

            {hasMore && (
              <div className="mt-9 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  style={{
                    backgroundColor: primaryColor,
                    color: textColor,
                  }}
                  className="group flex items-center gap-3 rounded-full px-7 py-3 text-xs font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                >
                  Load More Deals
                  <ChevronDown
                    size={16}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </button>

                <div className="h-1.5 w-40 overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(visibleItems.length / topPicks.length) * 100}%`,
                    }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  />
                </div>

                <p className="text-[10px] font-medium text-slate-400">
                  {visibleItems.length} of {topPicks.length} deals displayed
                </p>
              </div>
            )}
          </>
        ) : (
          /* =====================================
              EMPTY STATE
          ===================================== */

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center shadow-sm"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#edf4e8] text-[#63854a]">
              <Tag size={34} strokeWidth={1.5} />
            </div>

            <h3 className="mt-5 text-lg font-extrabold text-slate-800">
              No deals available right now
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
              {activeType !== "All"
                ? `There are currently no discounted products in ${activeType}. Try another category.`
                : "There are no discounted products available at the moment. Check back soon for exciting offers."}
            </p>

            {activeType !== "All" && (
              <button
                type="button"
                onClick={() => setActiveType("All")}
                className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                style={{ backgroundColor: primaryColor }}
              >
                View all deals
                <ArrowRight size={14} />
              </button>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Top_Picks;
