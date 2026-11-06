// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// //Suffled products parent
// import { Link } from "react-router-dom";
// import { IoIosArrowForward } from "react-icons/io";

// import NProgress from "nprogress";
// import "nprogress/nprogress.css";
// import ProductCard from "../ProductCardDesign/ProductCard";
// /* ---------- Main Component ---------- */

// const SuffledAllProducts = ({
//   Items = [],
//   DynamicStyling,
//   Shop,
//   Categories,
// }) => {
//   let { setPageLoading } = useContext(AppContext);
//   const navbarStyling =
//     DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

//   const isMainDomain =
//     hostname === "onlineshop4u.in" || hostname === "localhost";

//   const productsPath = isMainDomain
//     ? `/${Shop?.shopUsername}/products`
//     : `/products`;

//   const shuffleProducts = (arr) => {
//     const copy = [...arr];
//     for (let i = copy.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [copy[i], copy[j]] = [copy[j], copy[i]];
//     }
//     return copy;
//   };
//   const [openVariantId, setOpenVariantId] = useState(null);
//   /* ---------- Filter + Shuffle ---------- */
//   const randomProducts = useMemo(() => {
//     if (!Items?.length) return [];

//     const shuffled = shuffleProducts(Items);

//     return shuffled.slice(0, 10); // limit grid size
//   }, [Items]);

//   if (!randomProducts.length) return null;

//   return (
//     <section className="px-0 sm:px-2 py-10">
//       {/* HEADER */}
//       <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
//         <div>
//           <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
//             Explore More Products
//           </h2>
//           <p className="text-sm text-gray-500 mt-1">
//             Handpicked selections across all categories
//           </p>
//         </div>

//         <div className="flex flex-1  justify-end w-full items-end gap-4">
//           <Link
//             to={productsPath}
//             onClick={() => {
//               (NProgress.start(), setPageLoading(true));
//             }}
//             className="flex items-center gap-1 text-sm font-semibold text-violet-600 hover:underline"
//           >
//             View All
//             <IoIosArrowForward />
//           </Link>
//         </div>
//       </div>

//       {/* GRID */}
//       <div
//         className="
//         grid
//         grid-cols-2
//         sm:grid-cols-3
//         md:grid-cols-4
//         lg:grid-cols-5
//         gap-4
//       "
//       >
//         {randomProducts?.map((item) => (
//           <ProductCard
//             key={item._id}
//             item={item}
//             navbarStyling={navbarStyling}
//             Categories={Categories}
//             openVariantId={openVariantId}
//             setOpenVariantId={setOpenVariantId}
//             Shop={Shop}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default SuffledAllProducts;

import React, { useContext, useMemo, useState } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, ShoppingBag, MoveRight } from "lucide-react";

import NProgress from "nprogress";
import "nprogress/nprogress.css";

import { motion } from "framer-motion";
import ProductCard from "../ProductCardDesign/ProductCard";

// --------------------------------------------------
// SHUFFLE PRODUCTS
// --------------------------------------------------

const shuffleProducts = (arr) => {
  const copy = [...arr];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
};

// --------------------------------------------------
// ANIMATIONS
// --------------------------------------------------

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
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

const SuffledAllProducts = ({
  Items = [],
  DynamicStyling,
  Shop,
  Categories = [],
}) => {
  const { setPageLoading } = useContext(AppContext) || {};

  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

  const primaryColor =
    navbarStyling?.backgroundColor || Shop?.theme?.core?.primary || "#087443";

  const [openVariantId, setOpenVariantId] = useState(null);

  // --------------------------------------------------
  // DOMAIN ROUTING
  // --------------------------------------------------

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const productsPath = isMainDomain
    ? `/${Shop?.shopUsername}/products`
    : "/products";

  // --------------------------------------------------
  // SHUFFLED PRODUCTS
  // --------------------------------------------------

  const randomProducts = useMemo(() => {
    if (!Items?.length) return [];

    return shuffleProducts(Items).slice(0, 10);
  }, [Items]);

  if (!randomProducts.length) return null;

  const handleViewAll = () => {
    NProgress.start();
    setPageLoading?.(true);
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section className="relative w-full overflow-hidden bg-[#f8faf9] py-7 sm:py-9 lg:py-11">
      <div className="mx-auto w-full px-3 sm:px-5 lg:px-7">
        {/* =========================================
            SHOWCASE HEADER
        ========================================= */}

        <div className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            {/* EYEBROW */}

            <div className="mb-2 flex items-center gap-2">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: `${primaryColor}15`,
                  color: primaryColor,
                }}
              >
                <Sparkles size={13} />
              </span>

              <span
                className="text-[9px] font-extrabold uppercase tracking-[0.18em] sm:text-[10px]"
                style={{ color: primaryColor }}
              >
                JUST FOR YOU
              </span>

              <span className="h-px w-8 bg-gray-200" />

              <span className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">
                PRODUCT DISCOVERY
              </span>
            </div>

            {/* TITLE */}

            <h2 className="text-2xl font-black leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Discover More{" "}
              <span
                className="relative inline-block"
                style={{ color: primaryColor }}
              >
                To Love
                <span
                  className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full opacity-30"
                  style={{ backgroundColor: primaryColor }}
                />
              </span>
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-relaxed text-gray-500 sm:text-sm">
              Explore more handpicked products, discover new favourites, and
              find something special for every day.
            </p>
          </div>

          {/* VIEW ALL */}

          <Link
            to={productsPath}
            onClick={handleViewAll}
            className="
              group w-fit shrink-0 hidden sm:inline-flex 
              items-center justify-center gap-2
              rounded-full border border-gray-200
              bg-white px-4 py-2.5
              text-xs font-bold text-gray-800
              shadow-sm transition-all duration-300
              hover:-translate-y-1 hover:border-transparent
              hover:text-white hover:shadow-lg
            "
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primaryColor;
              e.currentTarget.style.borderColor = primaryColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.borderColor = "#e5e7eb";
            }}
          >
            View All Products
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* =========================================
            PRODUCT SHOWCASE
        ========================================= */}

        <div className="relative">
          {/* TOP ACCENT LINE */}

          <div
            className="absolute -top-2 left-0 h-[2px] w-14 rounded-full"
            style={{ backgroundColor: primaryColor }}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="
              grid grid-cols-2 gap-3
              sm:grid-cols-3 sm:gap-4
              md:grid-cols-4
              lg:grid-cols-5 lg:gap-5
            "
          >
            {randomProducts.map((item, index) => (
              <motion.div
                key={item._id}
                variants={itemVariants}
                className="min-w-0"
              >
                <div
                  className="
                  relative h-full overflow-hidden
                  rounded-xl bg-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_10px_30px_rgba(0,0,0,0.07)]
                "
                >
                  <ProductCard
                    item={item}
                    navbarStyling={navbarStyling}
                    Categories={Categories}
                    openVariantId={openVariantId}
                    setOpenVariantId={setOpenVariantId}
                    Shop={Shop}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* =========================================
            BOTTOM DISCOVERY STRIP
        ========================================= */}

        <div
          className="
          mt-6 flex items-center justify-between
          gap-3 rounded-xl border border-gray-100
          bg-white px-3 py-3 shadow-sm
          sm:px-5
        "
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: `${primaryColor}12`,
                color: primaryColor,
              }}
            >
              <ShoppingBag size={15} />
            </span>

            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-gray-800 sm:text-xs">
                More to discover, more to love
              </p>

              <p className="mt-0.5 truncate text-[9px] text-gray-400 sm:text-[10px]">
                Find your next favourite from our full collection.
              </p>
            </div>
          </div>

          <Link
            to={productsPath}
            onClick={handleViewAll}
            className="flex shrink-0 items-center gap-1 text-[10px] font-bold sm:text-xs"
            style={{ color: primaryColor }}
          >
            Explore All
            <MoveRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SuffledAllProducts;
