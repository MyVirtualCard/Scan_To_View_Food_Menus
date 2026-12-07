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

// import React, { useContext, useMemo, useState } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { Link } from "react-router-dom";
// import { ArrowRight, Sparkles, ShoppingBag, MoveRight } from "lucide-react";

// import NProgress from "nprogress";
// import "nprogress/nprogress.css";

// import { motion } from "framer-motion";
// import ProductCard from "../ProductCardDesign/ProductCard";

// // --------------------------------------------------
// // SHUFFLE PRODUCTS
// // --------------------------------------------------

// const shuffleProducts = (arr) => {
//   const copy = [...arr];

//   for (let i = copy.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [copy[i], copy[j]] = [copy[j], copy[i]];
//   }

//   return copy;
// };

// // --------------------------------------------------
// // ANIMATIONS
// // --------------------------------------------------

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.06,
//     },
//   },
// };

// const itemVariants = {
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

// const SuffledAllProducts = ({
//   Items = [],
//   DynamicStyling,
//   Shop,
//   Categories = [],
// }) => {
//   const { setPageLoading } = useContext(AppContext) || {};

//   const navbarStyling =
//     DynamicStyling?.topNavbar?.navbarStyle || DynamicStyling || {};

//   const primaryColor =
//     navbarStyling?.backgroundColor || Shop?.theme?.core?.primary || "#087443";

//   const [openVariantId, setOpenVariantId] = useState(null);

//   // --------------------------------------------------
//   // DOMAIN ROUTING
//   // --------------------------------------------------

//   const hostname =
//     typeof window !== "undefined"
//       ? window.location.hostname.replace(/^www\./, "").toLowerCase()
//       : "";

//   const isMainDomain =
//     hostname === "onlineshop4u.in" || hostname === "localhost";

//   const productsPath = isMainDomain
//     ? `/${Shop?.shopUsername}/products`
//     : "/products";

//   // --------------------------------------------------
//   // SHUFFLED PRODUCTS
//   // --------------------------------------------------

//   const randomProducts = useMemo(() => {
//     if (!Items?.length) return [];

//     return shuffleProducts(Items).slice(0, 10);
//   }, [Items]);

//   if (!randomProducts.length) return null;

//   const handleViewAll = () => {
//     NProgress.start();
//     setPageLoading?.(true);
//   };

//   // --------------------------------------------------
//   // RENDER
//   // --------------------------------------------------

//   return (
//     <section className="relative w-full overflow-hidden bg-[#f8faf9] py-7 sm:py-9 lg:py-11">
//       <div className="mx-auto w-full px-3 sm:px-5 lg:px-7">
//         {/* =========================================
//             SHOWCASE HEADER
//         ========================================= */}

//         <div className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
//           <div className="min-w-0">
//             {/* EYEBROW */}

//             <div className="mb-2 flex items-center gap-2">
//               <span
//                 className="flex h-6 w-6 items-center justify-center rounded-lg"
//                 style={{
//                   backgroundColor: `${primaryColor}15`,
//                   color: primaryColor,
//                 }}
//               >
//                 <Sparkles size={13} />
//               </span>

//               <span
//                 className="text-[9px] font-extrabold uppercase tracking-[0.18em] sm:text-[10px]"
//                 style={{ color: primaryColor }}
//               >
//                 JUST FOR YOU
//               </span>

//               <span className="h-px w-8 bg-gray-200" />

//               <span className="text-[9px] font-semibold uppercase tracking-wider text-gray-400">
//                 PRODUCT DISCOVERY
//               </span>
//             </div>

//             {/* TITLE */}

//             <h2 className="text-2xl font-black leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
//               Discover More{" "}
//               <span
//                 className="relative inline-block"
//                 style={{ color: primaryColor }}
//               >
//                 To Love
//                 <span
//                   className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full opacity-30"
//                   style={{ backgroundColor: primaryColor }}
//                 />
//               </span>
//             </h2>

//             <p className="mt-2 max-w-lg text-xs leading-relaxed text-gray-500 sm:text-sm">
//               Explore more handpicked products, discover new favourites, and
//               find something special for every day.
//             </p>
//           </div>

//           {/* VIEW ALL */}

//           <Link
//             to={productsPath}
//             onClick={handleViewAll}
//             className="
//               group w-fit shrink-0 hidden sm:inline-flex
//               items-center justify-center gap-2
//               rounded-full border border-gray-200
//               bg-white px-4 py-2.5
//               text-xs font-bold text-gray-800
//               shadow-sm transition-all duration-300
//               hover:-translate-y-1 hover:border-transparent
//               hover:text-white hover:shadow-lg
//             "
//             onMouseEnter={(e) => {
//               e.currentTarget.style.backgroundColor = primaryColor;
//               e.currentTarget.style.borderColor = primaryColor;
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.backgroundColor = "white";
//               e.currentTarget.style.borderColor = "#e5e7eb";
//             }}
//           >
//             View All Products
//             <ArrowRight
//               size={15}
//               className="transition-transform duration-300 group-hover:translate-x-1"
//             />
//           </Link>
//         </div>

//         {/* =========================================
//             PRODUCT SHOWCASE
//         ========================================= */}

//         <div className="relative">
//           {/* TOP ACCENT LINE */}

//           <div
//             className="absolute -top-2 left-0 h-[2px] w-14 rounded-full"
//             style={{ backgroundColor: primaryColor }}
//           />

//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.08 }}
//             className="
//               grid grid-cols-2 gap-3
//               sm:grid-cols-3 sm:gap-4
//               md:grid-cols-4
//               lg:grid-cols-5 lg:gap-5
//             "
//           >
//             {randomProducts.map((item, index) => (
//               <motion.div
//                 key={item._id}
//                 variants={itemVariants}
//                 className="min-w-0"
//               >
//                 <div
//                   className="
//                   relative h-full overflow-hidden
//                   rounded-xl bg-white
//                   transition-all duration-300
//                   hover:-translate-y-1
//                   hover:shadow-[0_10px_30px_rgba(0,0,0,0.07)]
//                 "
//                 >
//                   <ProductCard
//                     item={item}
//                     navbarStyling={navbarStyling}
//                     Categories={Categories}
//                     openVariantId={openVariantId}
//                     setOpenVariantId={setOpenVariantId}
//                     Shop={Shop}
//                   />
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* =========================================
//             BOTTOM DISCOVERY STRIP
//         ========================================= */}

//         <div
//           className="
//           mt-6 flex items-center justify-between
//           gap-3 rounded-xl border border-gray-100
//           bg-white px-3 py-3 shadow-sm
//           sm:px-5
//         "
//         >
//           <div className="flex min-w-0 items-center gap-2.5">
//             <span
//               className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
//               style={{
//                 backgroundColor: `${primaryColor}12`,
//                 color: primaryColor,
//               }}
//             >
//               <ShoppingBag size={15} />
//             </span>

//             <div className="min-w-0">
//               <p className="truncate text-[11px] font-bold text-gray-800 sm:text-xs">
//                 More to discover, more to love
//               </p>

//               <p className="mt-0.5 truncate text-[9px] text-gray-400 sm:text-[10px]">
//                 Find your next favourite from our full collection.
//               </p>
//             </div>
//           </div>

//           <Link
//             to={productsPath}
//             onClick={handleViewAll}
//             className="flex shrink-0 items-center gap-1 text-[10px] font-bold sm:text-xs"
//             style={{ color: primaryColor }}
//           >
//             Explore All
//             <MoveRight size={14} />
//           </Link>
//         </div>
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
   SHUFFLE PRODUCTS
   Fisher-Yates shuffle. The result is memoized so the
   product order does not change on every component render.
------------------------------------------------------- */

const shuffleProducts = (products = []) => {
  const copy = [...products];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
};

/* -------------------------------------------------------
   ANIMATIONS
------------------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: "easeOut",
    },
  },
};

/* -------------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------- */

const SuffledAllProducts = ({
  Items = [],
  DynamicStyling,
  Shop = {},
  Categories = [],
}) => {
  const { setPageLoading } = useContext(AppContext) || {};
  const [openVariantId, setOpenVariantId] = useState(null);

  /* -----------------------------------------------------
     FASHION THEME
     Do not use navbar background as the product theme.
     It can be a completely different color and break the
     storefront's visual consistency.
  ----------------------------------------------------- */

  const productTheme = Shop?.theme?.productCard || {};
  const navbarStyling =
    DynamicStyling?.topNavbar?.navbarStyle ||
    DynamicStyling?.navbarStyle ||
    DynamicStyling ||
    {};

  const fashionProductStyling = {
    ...navbarStyling,
    backgroundColor:
      productTheme.buttonBackground ||
      Shop?.theme?.core?.primary ||
      FASHION.burgundy,
    buttonBackground: productTheme.buttonBackground || FASHION.burgundy,
    buttonTextColor: productTheme.buttonTextColor || "#FFFFFF",
    titleColor: productTheme.titleColor || FASHION.title,
    textColor: productTheme.textColor || FASHION.text,
    priceColor: productTheme.priceColor || FASHION.burgundy,
    offerBadgeBackground: productTheme.offerBadgeBackground || FASHION.rose,
    offerBadgeText: productTheme.offerBadgeText || "#FFFFFF",
    borderColor: productTheme.borderColor || FASHION.border,
    cardBackground: productTheme.background || FASHION.surface,
  };

  const primaryColor = fashionProductStyling.backgroundColor;

  /* -----------------------------------------------------
     DOMAIN ROUTING
  ----------------------------------------------------- */

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const shopUsername = Shop?.shopUsername || Shop?.username || "";

  const productsPath = isMainDomain ? `/${shopUsername}/products` : "/products";

  /* -----------------------------------------------------
     SHUFFLED PRODUCTS
     Guard against invalid input and duplicate product IDs.
  ----------------------------------------------------- */

  const randomProducts = useMemo(() => {
    if (!Array.isArray(Items) || Items.length === 0) return [];

    const seen = new Set();
    const uniqueProducts = Items.filter((item, index) => {
      if (!item || typeof item !== "object") return false;

      const identity = item._id || item.id || item.slug || `product-${index}`;
      if (seen.has(identity)) return false;

      seen.add(identity);
      return true;
    });

    return shuffleProducts(uniqueProducts).slice(0, 25);
  }, [Items]);

  const handleViewAll = () => {
    NProgress.start();
    setPageLoading?.(true);
  };

  if (!randomProducts.length) return null;

  return (
    <section
      className="relative w-full overflow-hidden py-8 sm:py-10 lg:py-14"
      style={{ backgroundColor: FASHION.page }}
    >
      {/* Editorial background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(183, 110, 121, 0.075)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(112, 47, 64, 0.045)" }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-9">
        {/* -------------------------------------------------
            SECTION HEADER
        ------------------------------------------------- */}

        <div className="mb-5 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full"
                style={{
                  backgroundColor: FASHION.softRose,
                  color: FASHION.burgundy,
                }}
              >
                <Sparkles size={13} strokeWidth={1.7} />
              </span>

              <span
                className="text-[9px] font-bold uppercase tracking-[0.24em] sm:text-[10px]"
                style={{ color: FASHION.rose }}
              >
                The style edit
              </span>

              <span
                className="h-px w-7"
                style={{ backgroundColor: FASHION.border }}
              />

              <span
                className="text-[9px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: FASHION.muted }}
              >
                Curated for you
              </span>
            </div>

            <h2
              className="font-serif text-[28px] font-medium leading-tight tracking-[-0.045em] sm:text-3xl lg:text-[40px]"
              style={{ color: FASHION.title }}
            >
              Discover more{" "}
              <span className="italic" style={{ color: FASHION.burgundy }}>
                to love.
              </span>
            </h2>

            <p
              className="mt-2 max-w-xl text-[11px] leading-relaxed sm:text-xs"
              style={{ color: FASHION.text }}
            >
              Fresh finds, timeless favourites, and little details worth falling
              for.
            </p>
          </div>

          {/* Desktop view all */}
          <Link
            to={productsPath}
            onClick={handleViewAll}
            className="group hidden shrink-0 items-center justify-center gap-2 rounded-full border px-5 py-3 text-[10px] font-bold uppercase tracking-[0.13em] transition-all duration-300 hover:-translate-y-0.5 hover:text-white sm:inline-flex"
            style={{
              color: FASHION.burgundy,
              backgroundColor: FASHION.surface,
              borderColor: FASHION.border,
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.backgroundColor = FASHION.burgundy;
              event.currentTarget.style.borderColor = FASHION.burgundy;
              event.currentTarget.style.color = "#FFFFFF";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.backgroundColor = FASHION.surface;
              event.currentTarget.style.borderColor = FASHION.border;
              event.currentTarget.style.color = FASHION.burgundy;
            }}
          >
            View all products
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* -------------------------------------------------
            PRODUCT GRID
        ------------------------------------------------- */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
          className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5"
        >
          {randomProducts.map((item, index) => (
            <motion.div
              key={item?._id || item?.id || item?.slug || `product-${index}`}
              variants={itemVariants}
              className="min-w-0"
            >
              <div
                className="h-full overflow-hidden rounded-[18px] border bg-white transition-all duration-300 sm:rounded-[22px] sm:hover:-translate-y-1"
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
                <ProductCard
                  item={item}
                  navbarStyling={fashionProductStyling}
                  Categories={Categories}
                  openVariantId={openVariantId}
                  setOpenVariantId={setOpenVariantId}
                  Shop={Shop}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* -------------------------------------------------
            MOBILE VIEW ALL
        ------------------------------------------------- */}

        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            to={productsPath}
            onClick={handleViewAll}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white shadow-sm transition-transform active:scale-[0.98]"
            style={{ backgroundColor: FASHION.burgundy }}
          >
            <ShoppingBag size={14} />
            Explore all products
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* -------------------------------------------------
            DISCOVERY FOOTER
        ------------------------------------------------- */}

        <div
          className="mt-7 flex items-center justify-between gap-3 rounded-[18px] border px-3.5 py-3.5 sm:mt-9 sm:px-5 sm:py-4"
          style={{
            backgroundColor: FASHION.surface,
            borderColor: FASHION.border,
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{
                color: FASHION.burgundy,
                backgroundColor: FASHION.softRose,
              }}
            >
              <ShoppingBag size={15} strokeWidth={1.6} />
            </span>

            <div className="min-w-0">
              <p
                className="truncate font-serif text-[13px] font-semibold sm:text-sm"
                style={{ color: FASHION.title }}
              >
                Your next favourite is waiting
              </p>
              <p
                className="mt-0.5 hidden truncate text-[10px] sm:block"
                style={{ color: FASHION.muted }}
              >
                Browse the complete collection and find your perfect piece.
              </p>
            </div>
          </div>

          <Link
            to={productsPath}
            onClick={handleViewAll}
            className="group flex shrink-0 items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px]"
            style={{ color: FASHION.burgundy }}
          >
            Shop all
            <MoveRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SuffledAllProducts;
