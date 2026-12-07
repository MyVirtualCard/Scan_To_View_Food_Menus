// import React, { useMemo } from "react";
// import { useNavigate, useOutletContext, useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   Home,
//   ChevronRight,
//   ChevronLeft,
//   ArrowLeft,
//   ArrowRight,
//   Package,
//   ShoppingBag,
// } from "lucide-react";

// import ProductDetails from "./ProductDetails";
// import CategoryAllProducts from "./CategoryAllProducts";

// const ProductPage = () => {
//   const navigate = useNavigate();

//   const { Shop, Items = [], Categories = [], setCartOpen } = useOutletContext();

//   const { categorySlug, productSlug } = useParams();

//   // --------------------------------------------------
//   // DOMAIN ROUTING
//   // --------------------------------------------------

//   const hostname =
//     typeof window !== "undefined"
//       ? window.location.hostname.replace(/^www\./, "").toLowerCase()
//       : "";

//   const isMainDomain =
//     hostname === "onlineshop4u.in" || hostname === "localhost";

//   const shopBase = isMainDomain ? `/${Shop?.shopUsername || ""}` : "";

//   const getProductPath = (slug) =>
//     `${shopBase}/collections/${categorySlug}/products/${slug}`;

//   const getCategoryPath = () => `${shopBase}/category/${categorySlug}`;

//   // --------------------------------------------------
//   // CURRENT PRODUCT
//   // --------------------------------------------------

//   const product = useMemo(() => {
//     return Items.find((item) => item.slug === productSlug);
//   }, [Items, productSlug]);

//   // --------------------------------------------------
//   // CATEGORY PRODUCTS
//   // --------------------------------------------------

//   const categoryProducts = useMemo(() => {
//     if (!product) return [];

//     return Items.filter(
//       (item) =>
//         item.parentCategory?.toString() === product.parentCategory?.toString(),
//     );
//   }, [Items, product]);

//   const currentIndex = useMemo(() => {
//     if (!product) return -1;

//     return categoryProducts.findIndex((item) => item._id === product._id);
//   }, [categoryProducts, product]);

//   const totalProducts = categoryProducts.length;

//   const prevProduct =
//     currentIndex > 0 ? categoryProducts[currentIndex - 1] : null;

//   const nextProduct =
//     currentIndex >= 0 && currentIndex < totalProducts - 1
//       ? categoryProducts[currentIndex + 1]
//       : null;

//   // --------------------------------------------------
//   // RELATED PRODUCTS
//   // --------------------------------------------------

//   const relatedProducts = useMemo(() => {
//     if (!product) return [];

//     let related = [];

//     // First priority: same product type
//     if (product.productType) {
//       related = Items.filter(
//         (item) =>
//           item.productType === product.productType &&
//           item.slug !== product.slug,
//       );
//     }

//     // Second priority: same parent category
//     if (related.length < 6) {
//       const parentMatches = Items.filter(
//         (item) =>
//           item.parentCategory?.toString() ===
//             product.parentCategory?.toString() && item.slug !== product.slug,
//       );

//       const uniqueProducts = new Map();

//       [...related, ...parentMatches].forEach((item) => {
//         uniqueProducts.set(item._id || item.slug, item);
//       });

//       related = [...uniqueProducts.values()];
//     }

//     return related.slice(0, 20);
//   }, [Items, product]);

//   // --------------------------------------------------
//   // ANIMATION SETTINGS
//   // --------------------------------------------------

//   const pageVariants = {
//     hidden: { opacity: 0, y: 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.45,
//         ease: "easeOut",
//         staggerChildren: 0.08,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 12 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.35 },
//     },
//   };

//   // --------------------------------------------------
//   // PRODUCT NOT FOUND
//   // --------------------------------------------------

//   if (!product) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center px-4">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.94, y: 15 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm"
//         >
//           <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
//             <ShoppingBag size={30} />
//           </div>

//           <h2 className="text-xl font-bold text-gray-900">Product Not Found</h2>

//           <p className="mt-2 text-sm text-gray-500">
//             This product may have been removed or is no longer available.
//           </p>

//           <button
//             onClick={() => navigate(shopBase || "/")}
//             className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
//           >
//             <ArrowLeft size={16} />
//             Back to Store
//           </button>
//         </motion.div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // MAIN PAGE
//   // --------------------------------------------------

//   return (
//     <motion.main
//       key={product.slug}
//       variants={pageVariants}
//       initial="hidden"
//       animate="visible"
//       className="relative min-h-screen overflow-hidden bg-[#fafbfa]"
//     >
//       {/* Subtle background decoration */}
//       <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-72 bg-gradient-to-b from-emerald-50/70 via-white/40 to-transparent" />

//       <div className="relative mx-auto w-full max-w-[1500px] px-3 pb-12 sm:px-5 lg:px-8">
//         {/* ==========================================
//             TOP NAVIGATION
//         ========================================== */}

//         <motion.section
//           variants={itemVariants}
//           initial="hidden"
//           animate="visible"
//           className="mb-5 overflow-hidden rounded-md border border-slate-200/80 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.045)]"
//         >
//           {/* Main navigation area */}
//           <div className="p-3 sm:p-4 lg:px-5 lg:py-4">
//             <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//               {/* Breadcrumb */}
//               <nav
//                 aria-label="Breadcrumb"
//                 className="flex min-w-0 items-center gap-2 overflow-hidden"
//               >
//                 <motion.button
//                   type="button"
//                   whileHover={{ y: -1 }}
//                   whileTap={{ scale: 0.96 }}
//                   onClick={() => navigate(shopBase || "/")}
//                   className="flex h-9 shrink-0 items-center gap-2 rounded-lg bg-slate-50 px-3 text-xs font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 sm:text-sm"
//                 >
//                   <Home size={15} />
//                   <span>Home</span>
//                 </motion.button>

//                 <ChevronRight size={15} className="shrink-0 text-slate-700" />

//                 <motion.button
//                   type="button"
//                   whileHover={{ color: "#63854a" }}
//                   onClick={() => navigate(getCategoryPath())}
//                   className="max-w-[105px] truncate text-xs font-medium capitalize text-slate-500 transition sm:max-w-[180px] sm:text-sm"
//                 >
//                   {categorySlug?.replace(/-/g, " ") || "Category"}
//                 </motion.button>

//                 <ChevronRight size={15} className="shrink-0 text-slate-700" />

//                 <span
//                   title={product?.itemName}
//                   className="min-w-0 truncate text-xs font-bold text-blue-900 sm:text-sm"
//                 >
//                   {product?.itemName}
//                 </span>
//               </nav>

//               {/* Product navigation */}
//               {totalProducts > 0 && (
//                 <div className="flex items-center justify-between w-full sm:w-auto  gap-3 border-t border-slate-100 sm:pt-3 lg:justify-end lg:border-0 lg:pt-0 ">
//                   {/* Label */}
//                   <div className="hidden xl:block">
//                     <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
//                       Product navigation
//                     </p>
//                     <p className="mt-0.5 text-xs font-semibold text-slate-600">
//                       Explore more products
//                     </p>
//                   </div>

//                   <div className="flex justify-between place-items-center  items-center w-full sm:w-auto gap-2">
//                     {/* Previous */}
//                     <motion.button
//                       type="button"
//                       whileHover={prevProduct ? { x: -2 } : {}}
//                       whileTap={prevProduct ? { scale: 0.94 } : {}}
//                       disabled={!prevProduct}
//                       onClick={() =>
//                         prevProduct &&
//                         navigate(getProductPath(prevProduct.slug))
//                       }
//                       aria-label="Previous product"
//                       className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-all sm:px-4 ${
//                         prevProduct
//                           ? "border-slate-400 bg-white text-slate-700 shadow-sm hover:border-[#63854a]/40 hover:bg-[#63854a]/5 hover:text-[#63854a]"
//                           : "cursor-not-allowed border-slate-300 bg-slate-50 text-slate-700"
//                       }`}
//                     >
//                       <ChevronLeft size={17} />
//                       <span className="hidden sm:inline">Previous</span>
//                     </motion.button>

//                     {/* Position indicator */}
//                     <div className="flex h-10 min-w-[82px] items-center justify-center gap-1.5 rounded-xl border border-[#63854a]/15 bg-[#63854a]/[0.07] px-3">
//                       <motion.span
//                         key={currentIndex}
//                         initial={{ opacity: 0, y: 5 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         className="text-base font-black tabular-nums text-[#63854a]"
//                       >
//                         {currentIndex >= 0 ? currentIndex + 1 : 0}
//                       </motion.span>

//                       <span className="text-xs font-medium text-slate-400">
//                         /
//                       </span>

//                       <span className="text-xs font-bold tabular-nums text-slate-600">
//                         {totalProducts}
//                       </span>
//                     </div>

//                     {/* Next */}
//                     <motion.button
//                       type="button"
//                       whileHover={nextProduct ? { x: 2 } : {}}
//                       whileTap={nextProduct ? { scale: 0.94 } : {}}
//                       disabled={!nextProduct}
//                       onClick={() =>
//                         nextProduct &&
//                         navigate(getProductPath(nextProduct.slug))
//                       }
//                       aria-label="Next product"
//                       className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-all sm:px-4 ${
//                         nextProduct
//                           ? "border-[#63854a] bg-[#63854a] text-white shadow-sm shadow-[#63854a]/20 hover:bg-[#52733e]"
//                           : "cursor-not-allowed border-slate-300 bg-slate-50 text-slate-700"
//                       }`}
//                     >
//                       <span className="hidden sm:inline">Next</span>
//                       <ChevronRight size={17} />
//                     </motion.button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Product progress */}
//           {totalProducts > 1 && currentIndex >= 0 && (
//             <div className="relative h-1 w-full overflow-hidden bg-slate-100">
//               <motion.div
//                 initial={{ width: 0 }}
//                 animate={{
//                   width: `${Math.min(
//                     100,
//                     ((currentIndex + 1) / totalProducts) * 100,
//                   )}%`,
//                 }}
//                 transition={{
//                   duration: 0.55,
//                   ease: [0.22, 1, 0.36, 1],
//                 }}
//                 className="relative h-full rounded-r-full bg-gradient-to-r from-[#80AB5E] to-[#456b36]"
//               >
//                 <span className="absolute right-0 top-0 h-full w-8 bg-white/30 blur-sm" />
//               </motion.div>
//             </div>
//           )}
//         </motion.section>

//         {/* ==========================================
//             PRODUCT DETAILS
//         ========================================== */}

//         <motion.section variants={itemVariants} className="relative mb-8">
//           <ProductDetails
//             product={product}
//             Shop={Shop}
//             setCartOpen={setCartOpen}
//           />
//         </motion.section>

//         {/* ==========================================
//             RELATED PRODUCTS
//         ========================================== */}

//         {relatedProducts.length > 0 && (
//           <motion.section variants={itemVariants} className="mt-1">
//             <CategoryAllProducts
//               Items={relatedProducts}
//               Shop={Shop}
//               Categories={Categories}
//               categorySlug={categorySlug}
//             />
//           </motion.section>
//         )}

//         {/* ==========================================
//             BOTTOM NAVIGATION
//         ========================================== */}

//         {totalProducts > 1 && (
//           <motion.div
//             variants={itemVariants}
//             className="mt-1 flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:px-6"
//           >
//             <div className="min-w-0">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">
//                 Keep exploring
//               </p>
//               <p className="mt-1 truncate text-sm font-semibold text-gray-800">
//                 {nextProduct
//                   ? `Next: ${nextProduct.itemName}`
//                   : "You've reached the last product"}
//               </p>
//             </div>

//             {nextProduct ? (
//               <motion.button
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.96 }}
//                 onClick={() => navigate(getProductPath(nextProduct.slug))}
//                 className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 sm:px-5 sm:text-sm"
//               >
//                 Next Product
//                 <ArrowRight size={16} />
//               </motion.button>
//             ) : (
//               <button
//                 onClick={() => navigate(getCategoryPath())}
//                 className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-emerald-600 hover:text-emerald-700 sm:text-sm"
//               >
//                 <ArrowLeft size={15} />
//                 Back to Category
//               </button>
//             )}
//           </motion.div>
//         )}
//       </div>
//     </motion.main>
//   );
// };

// export default ProductPage;

import React, { useMemo } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import ProductDetails from "./ProductDetails";
import CategoryAllProducts from "./CategoryAllProducts";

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
};

const getId = (value) => {
  if (!value) return "";
  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }
  return String(value);
};

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.35,
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const ProductPage = () => {
  const navigate = useNavigate();
  const outletContext = useOutletContext() || {};

  const { Shop = {}, Items = [], Categories = [], setCartOpen } = outletContext;

  const { categorySlug, productSlug } = useParams();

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
  const shopBase = isMainDomain && shopUsername ? `/${shopUsername}` : "";

  const getProductPath = (slug) =>
    `${shopBase}/collections/${categorySlug || "all"}/products/${slug}`;

  const getCategoryPath = () =>
    categorySlug
      ? `${shopBase}/category/${categorySlug}`
      : `${shopBase}/products`;

  /* -----------------------------------------------------
     CURRENT PRODUCT
  ----------------------------------------------------- */

  const product = useMemo(
    () => Items.find((item) => item?.slug === productSlug) || null,
    [Items, productSlug],
  );

  /* -----------------------------------------------------
     CATEGORY PRODUCTS + PREVIOUS / NEXT
  ----------------------------------------------------- */

  const categoryProducts = useMemo(() => {
    if (!product) return [];

    const parentId = getId(product.parentCategory);
    const subCategoryId = getId(product.subCategory);

    return Items.filter((item) => {
      const sameParent = parentId && getId(item?.parentCategory) === parentId;
      const sameSubCategory =
        subCategoryId && getId(item?.subCategory) === subCategoryId;

      return sameParent || sameSubCategory;
    });
  }, [Items, product]);

  const currentIndex = useMemo(() => {
    if (!product) return -1;

    return categoryProducts.findIndex((item) => getId(item) === getId(product));
  }, [categoryProducts, product]);

  const totalProducts = categoryProducts.length;
  const prevProduct =
    currentIndex > 0 ? categoryProducts[currentIndex - 1] : null;
  const nextProduct =
    currentIndex >= 0 && currentIndex < totalProducts - 1
      ? categoryProducts[currentIndex + 1]
      : null;

  /* -----------------------------------------------------
     RELATED PRODUCTS
  ----------------------------------------------------- */

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    const currentId = getId(product);
    const sameType = product.productType
      ? Items.filter(
          (item) =>
            item.productType === product.productType &&
            getId(item) !== currentId,
        )
      : [];

    const sameParent = Items.filter(
      (item) =>
        getId(item?.parentCategory) === getId(product.parentCategory) &&
        getId(item) !== currentId,
    );

    const unique = new Map();

    [...sameType, ...sameParent].forEach((item) => {
      const key = getId(item) || item.slug;
      if (key) unique.set(key, item);
    });

    return [...unique.values()].slice(0, 20);
  }, [Items, product]);

  /* -----------------------------------------------------
     PRODUCT NOT FOUND
  ----------------------------------------------------- */

  if (!product) {
    return (
      <main
        className="flex min-h-[75vh] items-center justify-center px-4 py-12"
        style={{ backgroundColor: FASHION.page }}
      >
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="w-full max-w-md rounded-[28px] border px-7 py-10 text-center shadow-sm"
          style={{
            backgroundColor: FASHION.surface,
            borderColor: FASHION.border,
          }}
        >
          <div
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              color: FASHION.burgundy,
              backgroundColor: FASHION.softRose,
            }}
          >
            <ShoppingBag size={27} strokeWidth={1.4} />
          </div>

          <p
            className="mb-2 text-[9px] font-bold uppercase tracking-[0.23em]"
            style={{ color: FASHION.rose }}
          >
            Product unavailable
          </p>

          <h2
            className="font-serif text-2xl font-semibold"
            style={{ color: FASHION.title }}
          >
            We couldn't find this piece
          </h2>

          <p
            className="mx-auto mt-2 max-w-xs text-xs leading-6"
            style={{ color: FASHION.text }}
          >
            This product may have been removed or is no longer available.
            Explore the store to find something similar.
          </p>

          <button
            type="button"
            onClick={() => navigate(shopBase || "/")}
            className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-white transition hover:opacity-90"
            style={{ backgroundColor: FASHION.burgundy }}
          >
            <ArrowLeft size={14} />
            Back to store
          </button>
        </motion.div>
      </main>
    );
  }

  const productPosition = currentIndex >= 0 ? currentIndex + 1 : 0;
  const progress =
    totalProducts > 1 && currentIndex >= 0
      ? (productPosition / totalProducts) * 100
      : 0;

  return (
    <motion.main
      key={product.slug}
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen w-full overflow-hidden py-4 sm:py-6 lg:py-8"
      style={{ backgroundColor: FASHION.page }}
    >
      {/* Subtle editorial background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-20 h-80 w-80 rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(183, 110, 121, 0.055)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-[38rem] h-80 w-80 rounded-full blur-3xl"
        style={{ backgroundColor: "rgba(112, 47, 64, 0.035)" }}
      />

      <div className="relative mx-auto w-full max-w-[1500px] px-3 pb-12 sm:px-5 lg:px-8">
        {/* -------------------------------------------------
            BREADCRUMB + PRODUCT NAVIGATION
        ------------------------------------------------- */}

        <motion.section
          variants={itemVariants}
          className="mb-5 overflow-hidden rounded-[20px] border bg-white sm:mb-7 sm:rounded-[24px]"
          style={{
            borderColor: FASHION.border,
            boxShadow: "0 4px 20px rgba(73, 52, 58, 0.035)",
          }}
        >
          <div className="flex flex-col gap-3 p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between lg:px-5">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => navigate(shopBase || "/")}
                className="flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-[10px] font-semibold transition hover:bg-[#F8E9E8] sm:text-xs"
                style={{
                  color: FASHION.burgundy,
                  backgroundColor: FASHION.soft,
                }}
              >
                <Home size={14} />
                <span>Home</span>
              </button>

              <ChevronRight
                size={14}
                className="shrink-0"
                style={{ color: "#C9B5B8" }}
              />

              <button
                type="button"
                onClick={() => navigate(getCategoryPath())}
                className="max-w-[105px] truncate text-[10px] font-medium capitalize transition hover:underline sm:max-w-[180px] sm:text-xs"
                style={{ color: FASHION.text }}
              >
                {categorySlug?.replace(/-/g, " ") || "Collection"}
              </button>

              <ChevronRight
                size={14}
                className="shrink-0"
                style={{ color: "#C9B5B8" }}
              />

              <span
                title={product.itemName || product.productName}
                className="min-w-0 truncate text-[10px] font-bold sm:text-xs"
                style={{ color: FASHION.title }}
              >
                {product.itemName || product.productName || "Product"}
              </span>
            </nav>

            {/* Previous / next */}
            {totalProducts > 1 && (
              <div
                className="flex items-center justify-between gap-3 border-t pt-3 lg:justify-end lg:border-0 lg:pt-0"
                style={{ borderColor: FASHION.border }}
              >
                <div className="hidden xl:block">
                  <p
                    className="text-[9px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: FASHION.muted }}
                  >
                    Keep browsing
                  </p>
                  <p
                    className="mt-0.5 text-[11px] font-medium"
                    style={{ color: FASHION.text }}
                  >
                    More from this collection
                  </p>
                </div>

                <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                  <button
                    type="button"
                    disabled={!prevProduct}
                    onClick={() =>
                      prevProduct && navigate(getProductPath(prevProduct.slug))
                    }
                    aria-label="Previous product"
                    className="flex h-9 items-center justify-center gap-1.5 rounded-full border px-3 text-[10px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:px-4 sm:text-xs"
                    style={{
                      color: FASHION.burgundy,
                      borderColor: FASHION.border,
                      backgroundColor: FASHION.surface,
                    }}
                  >
                    <ChevronLeft size={15} />
                    <span>Previous</span>
                  </button>

                  <div
                    className="flex h-9 min-w-[76px] items-center justify-center gap-1.5 rounded-full px-3 sm:h-10"
                    style={{ backgroundColor: FASHION.softRose }}
                  >
                    <span
                      className="text-sm font-bold tabular-nums"
                      style={{ color: FASHION.burgundy }}
                    >
                      {productPosition}
                    </span>
                    <span
                      className="text-[10px]"
                      style={{ color: FASHION.muted }}
                    >
                      /
                    </span>
                    <span
                      className="text-[10px] font-semibold tabular-nums"
                      style={{ color: FASHION.text }}
                    >
                      {totalProducts}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={!nextProduct}
                    onClick={() =>
                      nextProduct && navigate(getProductPath(nextProduct.slug))
                    }
                    aria-label="Next product"
                    className="flex h-9 items-center justify-center gap-1.5 rounded-full px-3 text-[10px] font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:px-4 sm:text-xs"
                    style={{ backgroundColor: FASHION.burgundy }}
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Product progress */}
          {totalProducts > 1 && currentIndex >= 0 && (
            <div
              className="h-[3px] w-full"
              style={{ backgroundColor: FASHION.softRose }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="h-full rounded-r-full"
                style={{ backgroundColor: FASHION.rose }}
              />
            </div>
          )}
        </motion.section>

        {/* -------------------------------------------------
            PRODUCT DETAILS
            ProductDetails owns gallery, variants, pricing,
            cart and purchase behavior. Keep its API intact.
        ------------------------------------------------- */}

        <motion.section variants={itemVariants} className="relative mb-8">
          <ProductDetails
            product={product}
            Shop={Shop}
            setCartOpen={setCartOpen}
          />
        </motion.section>

        {/* -------------------------------------------------
            RELATED PRODUCTS
        ------------------------------------------------- */}

        {relatedProducts.length > 0 && (
          <motion.section variants={itemVariants} className="mt-8">
            <CategoryAllProducts
              Items={relatedProducts}
              Shop={Shop}
              Categories={Categories}
              categorySlug={categorySlug}
            />
          </motion.section>
        )}

        {/* -------------------------------------------------
            BOTTOM DISCOVERY STRIP
        ------------------------------------------------- */}

        {totalProducts > 1 && (
          <motion.div
            variants={itemVariants}
            className="mt-8 flex items-center justify-between gap-3 rounded-[20px] border bg-white p-4 sm:px-6 sm:py-5"
            style={{
              borderColor: FASHION.border,
              boxShadow: "0 4px 20px rgba(73, 52, 58, 0.035)",
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                style={{
                  color: FASHION.burgundy,
                  backgroundColor: FASHION.softRose,
                }}
              >
                <Sparkles size={16} strokeWidth={1.5} />
              </span>

              <div className="min-w-0">
                <p
                  className="text-[9px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: FASHION.rose }}
                >
                  Keep exploring
                </p>
                <p
                  className="mt-1 truncate font-serif text-sm font-semibold sm:text-base"
                  style={{ color: FASHION.title }}
                >
                  {nextProduct
                    ? `Up next: ${nextProduct.itemName || nextProduct.productName || "Another find"}`
                    : "You've reached the end of this collection"}
                </p>
              </div>
            </div>

            {nextProduct ? (
              <button
                type="button"
                onClick={() => navigate(getProductPath(nextProduct.slug))}
                className="flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white transition hover:opacity-90 sm:px-5 sm:text-[10px]"
                style={{ backgroundColor: FASHION.burgundy }}
              >
                Next piece
                <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate(getCategoryPath())}
                className="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] transition hover:bg-[#FFF6F5] sm:px-5 sm:text-[10px]"
                style={{
                  color: FASHION.burgundy,
                  borderColor: FASHION.border,
                }}
              >
                <ArrowLeft size={13} />
                Collection
              </button>
            )}
          </motion.div>
        )}
      </div>
    </motion.main>
  );
};

export default ProductPage;
