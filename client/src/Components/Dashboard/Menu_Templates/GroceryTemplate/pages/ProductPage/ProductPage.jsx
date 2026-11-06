import React, { useMemo } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  Package,
  ShoppingBag,
} from "lucide-react";

import ProductDetails from "./ProductDetails";
import CategoryAllProducts from "./CategoryAllProducts";

const ProductPage = () => {
  const navigate = useNavigate();

  const { Shop, Items = [], Categories = [], setCartOpen } = useOutletContext();

  const { categorySlug, productSlug } = useParams();

  // --------------------------------------------------
  // DOMAIN ROUTING
  // --------------------------------------------------

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";

  const shopBase = isMainDomain ? `/${Shop?.shopUsername || ""}` : "";

  const getProductPath = (slug) =>
    `${shopBase}/collections/${categorySlug}/products/${slug}`;

  const getCategoryPath = () => `${shopBase}/category/${categorySlug}`;

  // --------------------------------------------------
  // CURRENT PRODUCT
  // --------------------------------------------------

  const product = useMemo(() => {
    return Items.find((item) => item.slug === productSlug);
  }, [Items, productSlug]);

  // --------------------------------------------------
  // CATEGORY PRODUCTS
  // --------------------------------------------------

  const categoryProducts = useMemo(() => {
    if (!product) return [];

    return Items.filter(
      (item) =>
        item.parentCategory?.toString() === product.parentCategory?.toString(),
    );
  }, [Items, product]);

  const currentIndex = useMemo(() => {
    if (!product) return -1;

    return categoryProducts.findIndex((item) => item._id === product._id);
  }, [categoryProducts, product]);

  const totalProducts = categoryProducts.length;

  const prevProduct =
    currentIndex > 0 ? categoryProducts[currentIndex - 1] : null;

  const nextProduct =
    currentIndex >= 0 && currentIndex < totalProducts - 1
      ? categoryProducts[currentIndex + 1]
      : null;

  // --------------------------------------------------
  // RELATED PRODUCTS
  // --------------------------------------------------

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    let related = [];

    // First priority: same product type
    if (product.productType) {
      related = Items.filter(
        (item) =>
          item.productType === product.productType &&
          item.slug !== product.slug,
      );
    }

    // Second priority: same parent category
    if (related.length < 6) {
      const parentMatches = Items.filter(
        (item) =>
          item.parentCategory?.toString() ===
            product.parentCategory?.toString() && item.slug !== product.slug,
      );

      const uniqueProducts = new Map();

      [...related, ...parentMatches].forEach((item) => {
        uniqueProducts.set(item._id || item.slug, item);
      });

      related = [...uniqueProducts.values()];
    }

    return related.slice(0, 20);
  }, [Items, product]);

  // --------------------------------------------------
  // ANIMATION SETTINGS
  // --------------------------------------------------

  const pageVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: "easeOut",
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35 },
    },
  };

  // --------------------------------------------------
  // PRODUCT NOT FOUND
  // --------------------------------------------------

  if (!product) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
            <ShoppingBag size={30} />
          </div>

          <h2 className="text-xl font-bold text-gray-900">Product Not Found</h2>

          <p className="mt-2 text-sm text-gray-500">
            This product may have been removed or is no longer available.
          </p>

          <button
            onClick={() => navigate(shopBase || "/")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <ArrowLeft size={16} />
            Back to Store
          </button>
        </motion.div>
      </div>
    );
  }

  // --------------------------------------------------
  // MAIN PAGE
  // --------------------------------------------------

  return (
    <motion.main
      key={product.slug}
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen overflow-hidden bg-[#fafbfa] pt-[10vh] sm:pt-4"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-72 bg-gradient-to-b from-emerald-50/70 via-white/40 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1500px] px-3 pb-12 sm:px-5 lg:px-8">
        {/* ==========================================
            TOP NAVIGATION
        ========================================== */}

        <motion.section
          variants={itemVariants}
          className="mb-5 overflow-hidden rounded-2xl border border-gray-100 bg-white/90 shadow-sm backdrop-blur-sm"
        >
          <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 overflow-hidden text-xs sm:text-sm"
            >
              <button
                onClick={() => navigate(shopBase || "/")}
                className="flex shrink-0 items-center gap-1.5 font-medium text-gray-500 transition hover:text-emerald-700"
              >
                <Home size={15} />
                <span>Home</span>
              </button>

              <ChevronRight size={14} className="shrink-0 text-gray-500" />

              <button
                onClick={() => navigate(getCategoryPath())}
                className="max-w-[100px] truncate capitalize text-gray-500 transition hover:text-emerald-700 sm:max-w-[180px]"
              >
                {categorySlug?.replace(/-/g, " ")}
              </button>

              <ChevronRight size={14} className="shrink-0 text-gray-500" />

              <span className="min-w-0 truncate font-semibold text-gray-900">
                {product.itemName}
              </span>
            </nav>

            {/* Product navigation */}
            {totalProducts > 0 && (
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="hidden text-[11px] font-semibold uppercase tracking-wider text-gray-400 sm:block">
                  Explore products
                </span>

                <div className="flex items-center gap-2">
                  {/* Previous */}
                  <motion.button
                    whileHover={prevProduct ? { x: -3 } : {}}
                    whileTap={prevProduct ? { scale: 0.94 } : {}}
                    disabled={!prevProduct}
                    onClick={() =>
                      prevProduct && navigate(getProductPath(prevProduct.slug))
                    }
                    aria-label="Previous product"
                    className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                      prevProduct
                        ? "border-gray-200 bg-white text-gray-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                        : "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300"
                    }`}
                  >
                    <ChevronLeft size={16} />
                    <span className="hidden sm:inline">Previous</span>
                  </motion.button>

                  {/* Product position */}
                  <div className="flex h-9 min-w-[68px] items-center justify-center gap-1 rounded-xl bg-emerald-50 px-3 text-xs font-bold text-emerald-800">
                    <span>{currentIndex >= 0 ? currentIndex + 1 : 0}</span>
                    <span className="text-emerald-400">/</span>
                    <span>{totalProducts}</span>
                  </div>

                  {/* Next */}
                  <motion.button
                    whileHover={nextProduct ? { x: 3 } : {}}
                    whileTap={nextProduct ? { scale: 0.94 } : {}}
                    disabled={!nextProduct}
                    onClick={() =>
                      nextProduct && navigate(getProductPath(nextProduct.slug))
                    }
                    aria-label="Next product"
                    className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                      nextProduct
                        ? "border-gray-200 bg-white text-gray-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                        : "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300"
                    }`}
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={16} />
                  </motion.button>
                </div>
              </div>
            )}
          </div>

          {/* Progress indicator */}
          {totalProducts > 1 && currentIndex >= 0 && (
            <div className="h-[3px] w-full bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${((currentIndex + 1) / totalProducts) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="h-full rounded-r-full bg-emerald-600"
              />
            </div>
          )}
        </motion.section>

        {/* ==========================================
            PRODUCT DETAILS
        ========================================== */}

        <motion.section variants={itemVariants} className="relative mb-8">
          <ProductDetails
            product={product}
            Shop={Shop}
            setCartOpen={setCartOpen}
          />
        </motion.section>

        {/* ==========================================
            RELATED PRODUCTS
        ========================================== */}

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

        {/* ==========================================
            BOTTOM NAVIGATION
        ========================================== */}

        {totalProducts > 1 && (
          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:px-6"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                Keep exploring
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-gray-800">
                {nextProduct
                  ? `Next: ${nextProduct.itemName}`
                  : "You've reached the last product"}
              </p>
            </div>

            {nextProduct ? (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate(getProductPath(nextProduct.slug))}
                className="flex shrink-0 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 sm:px-5 sm:text-sm"
              >
                Next Product
                <ArrowRight size={16} />
              </motion.button>
            ) : (
              <button
                onClick={() => navigate(getCategoryPath())}
                className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-emerald-600 hover:text-emerald-700 sm:text-sm"
              >
                <ArrowLeft size={15} />
                Back to Category
              </button>
            )}
          </motion.div>
        )}
      </div>
    </motion.main>
  );
};

export default ProductPage;
