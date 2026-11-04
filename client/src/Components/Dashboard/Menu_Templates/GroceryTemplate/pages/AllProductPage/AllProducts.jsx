import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import ProductCard from "../ProductCardDesign/ProductCard";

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

  if (!sortedProducts.length) return null;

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
