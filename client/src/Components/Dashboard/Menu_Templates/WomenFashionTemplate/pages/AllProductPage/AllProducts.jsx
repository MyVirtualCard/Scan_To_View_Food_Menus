import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  LayoutGrid,
  List,
  Search,
  ShoppingBag,
  SlidersHorizontal,
} from "lucide-react";
import ProductCard from "../ProductCardDesign/ProductCard";
import { motion } from "framer-motion";
const AllProducts = ({
  items = [],
  Shop,
  isMainDomain,
  filters,
  viewType,
  setViewType,
  Categories,
  openVariantId,
  setOpenVariantId,
}) => {
  const [sortType, setSortType] = useState("latest");

  const productsPath = isMainDomain
    ? `/${Shop?.shopUsername}/products`
    : `/products`;

  /* ---------- SORTING ---------- */
  const sortedProducts = useMemo(() => {
    if (!items?.length) return [];

    let copy = [...items];

    if (sortType === "priceLow") {
      copy.sort((a, b) => (a.price || 0) - (b.price || 0));
    }

    if (sortType === "priceHigh") {
      copy.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    if (sortType === "latest") {
      copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return copy;
  }, [items, sortType]);
  if (!sortedProducts.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex min-h-[320px] w-full items-center justify-center px-4 py-12 sm:min-h-[400px]"
      >
        <div className="flex w-full max-w-md flex-col items-center text-center">
          {/* Animated icon */}
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [0, -3, 3, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100"
          >
            <div className="absolute inset-2 rounded-full border border-dashed border-emerald-200" />

            <ShoppingBag
              size={38}
              strokeWidth={1.5}
              className="text-emerald-600"
            />

            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-amber-100 text-amber-600"
            >
              <Search size={14} strokeWidth={2.5} />
            </motion.span>
          </motion.div>

          {/* Content */}
          <h3 className="text-lg font-extrabold tracking-tight text-slate-800 sm:text-xl">
            No Products Available
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
            We couldn't find any products here right now. Try exploring another
            category or adjusting your filters.
          </p>

          {/* Decorative indicator */}
          <div className="mt-6 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-slate-600">
              More products coming soon
            </span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <section className="sm:px-1 sm:py-2 max-w-9xl mx-auto">
      {/* HEADER */}
      <div className="border-b border-gray-200 pb-0 mb-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* LEFT SIDE */}
          <div className="flex flex-col gap-1">
            {/* TITLE ROW */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  {filters.categoryName
                    ? filters.categoryName
                    : filters.productType
                      ? filters.productType
                      : "All Products"}
                </h1>

                {/* Subtitle */}
                <p className="text-sm text-gray-500 mt-1">
                  {sortedProducts.length} products available
                  {filters.productType &&
                    ` • ${filters.productType} collection`}
                  {filters.categoryName && ` • Curated selection`}
                </p>
              </div>
            </div>

            {/* Informational Note */}
            <div className="text-xs text-gray-400">
              Showing the best matches based on your selected filters and
              sorting preferences.
            </div>
          </div>

          {/* RIGHT SIDE CONTROLS */}
          <div className="hidden sm:flex flex-wrap items-center gap-4">
            {/* VIEW TOGGLE */}
            <div className="flex border border-gray-300 rounded-sm overflow-hidden">
              <button
                onClick={() => setViewType("grid")}
                className={`
            px-3 py-2
            flex items-center justify-center
            transition
            ${
              viewType === "grid"
                ? "bg-violet-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }
          `}
              >
                <LayoutGrid size={16} />
              </button>

              <button
                onClick={() => setViewType("compact")}
                className={`
            px-3 py-2
            flex items-center justify-center
            transition
            ${
              viewType === "compact"
                ? "bg-violet-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }
          `}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div
        className={`
          grid sm:gap-6 gap-x-3 gap-y-6  
          ${
            viewType === "grid"
              ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
          }
        `}
      >
        {sortedProducts.map((item) => (
          <ProductCard
            key={item._id}
            item={item}
            Categories={Categories}
            Shop={Shop}
            openVariantId={openVariantId}
            setOpenVariantId={setOpenVariantId}
          />
        ))}
      </div>
    </section>
  );
};

export default AllProducts;
