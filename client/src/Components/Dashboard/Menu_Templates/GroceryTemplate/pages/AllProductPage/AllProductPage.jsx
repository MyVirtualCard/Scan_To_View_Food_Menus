import React, { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Check,
} from "lucide-react";

import AllProducts from "./AllProducts";
import { ProductFilterSidebar } from "./ProductFilterSidebar";

const DEFAULT_FILTERS = {
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  discount: "",
  productType: null,
};

const AllProductPage = () => {
  const { Shop, Items = [], Categories = [] } = useOutletContext();
  console.log("AllProductPage.jsx rendered with Shop:", Shop);
  console.log("AllProductPage.jsx rendered with Categories:", Categories);
  console.log("AllProductPage.jsx rendered with Items:", Items);

  console.log("PRODUCTS PAGE DATA:", {
    Shop,
    Items,
    itemCount: Items.length,
    Categories,
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewType, setViewType] = useState("grid");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [openVariantId, setOpenVariantId] = useState(null);

  const extractVariantData = (item) => {
    const prices = [];
    const discounts = [];

    const pushData = (price, offer, discount, stock = 1) => {
      if (Number(stock) <= 0) return;

      const regularPrice = Number(price);
      const offerPrice = Number(offer);

      const finalPrice =
        offer != null && offer !== "" ? offerPrice : regularPrice;

      if (Number.isFinite(finalPrice) && finalPrice > 0) {
        prices.push(finalPrice);
      }

      if (Number(discount) > 0) {
        discounts.push(Number(discount));
      } else if (
        regularPrice > 0 &&
        offerPrice > 0 &&
        offerPrice < regularPrice
      ) {
        discounts.push(
          Math.round(((regularPrice - offerPrice) / regularPrice) * 100),
        );
      }
    };

    // Simple product
    pushData(item.price, item.offerPrice, item.discount, item.stock ?? 1);

    // Clothing
    item.sizes?.forEach((size) =>
      pushData(size.price, size.offerPrice, size.discount, size.stock),
    );

    // Grocery
    item.variants?.forEach((variant) =>
      pushData(
        variant.price,
        variant.offerPrice,
        variant.discount,
        variant.stock,
      ),
    );

    // Footwear
    item.footwearVariants?.forEach((size) =>
      size.colors?.forEach((color) =>
        pushData(color.price, color.offerPrice, color.discount, color.stock),
      ),
    );

    return {
      minPrice: prices.length ? Math.min(...prices) : 0,
      maxPrice: prices.length ? Math.max(...prices) : 0,
      maxDiscount: discounts.length ? Math.max(...discounts) : 0,
    };
  };

  const filteredProducts = useMemo(() => {
    return Items.filter((item) => {
      const { minPrice, maxPrice, maxDiscount } = extractVariantData(item);

      const rating = Number(item?.ratings?.average || 0);

      if (filters.productType && item.productType !== filters.productType) {
        return false;
      }

      if (
        filters.category &&
        String(item.parentCategory) !== String(filters.category)
      ) {
        return false;
      }

      if (filters.minPrice !== "" && maxPrice < Number(filters.minPrice)) {
        return false;
      }

      if (filters.maxPrice !== "" && minPrice > Number(filters.maxPrice)) {
        return false;
      }

      if (filters.rating !== "" && rating < Number(filters.rating)) {
        return false;
      }

      if (filters.discount !== "" && maxDiscount < Number(filters.discount)) {
        return false;
      }

      return true;
    });
  }, [Items, filters]);

  const activeFilterCount = Object.values(filters).filter(
    (value) => value !== "" && value !== null && value !== undefined,
  ).length;

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="w-full h-[calc(100dvh-64px)] overflow-hidden bg-gray-50">
      <div className="flex h-full place-items-start min-h-0 w-full">
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden lg:flex h-full min-h-0 w-[260px] xl:w-[285px] shrink-0 flex-col overflow-hidden border-r border-gray-200 bg-white">
          <div className="h-full min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain custom-scrollbar">
            <ProductFilterSidebar
              categories={Categories}
              Items={Items}
              filters={filters}
              setFilters={setFilters}
              Shop={Shop}
            />
          </div>
        </aside>
        {/* PRODUCT CONTENT */}
        <main className="flex-1 min-w-0 min-h-0 h-full flex flex-col overflow-hidden">
          {/* MOBILE / TABLET TOOLBAR */}
          <div className="lg:hidden shrink-0 sticky top-0 z-30 bg-white border-b border-gray-200 px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setMobileFilterOpen(true)}
                className="relative flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm"
              >
                <SlidersHorizontal size={16} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </motion.button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  {filteredProducts.length} products
                </span>

                <div className="flex overflow-hidden rounded-lg border border-gray-300">
                  <button
                    onClick={() => setViewType("grid")}
                    aria-label="Grid view"
                    className={`p-2 transition ${
                      viewType === "grid"
                        ? "bg-violet-600 text-white"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <LayoutGrid size={17} />
                  </button>

                  <button
                    onClick={() => setViewType("compact")}
                    aria-label="List view"
                    className={`p-2 transition ${
                      viewType === "compact"
                        ? "bg-violet-600 text-white"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <List size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCT GRID SCROLL AREA */}
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain custom-scrollbar">
            <div className="mx-auto w-full max-w-[1600px] p-1 sm:p-1 lg:p-1 mb-18">
              <AllProducts
                items={filteredProducts}
                filters={filters}
                viewType={viewType}
                setViewType={setViewType}
                Categories={Categories}
                Shop={Shop}
                openVariantId={openVariantId}
                setOpenVariantId={setOpenVariantId}
              />
            </div>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-[200] bg-black/20 lg:hidden"
            />

            {/* Single mobile drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-[210] flex h-[100dvh] w-[80vw] max-w-[370px] flex-col overflow-hidden bg-white shadow-2xl lg:hidden"
            >
              {/* Fixed header */}
              <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-4 py-4">
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    Product Filters
                  </h2>
                  <p className="text-xs text-gray-500">
                    Refine your product selection
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-full bg-gray-100 p-2 text-gray-700"
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable filter content */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <ProductFilterSidebar
                  categories={Categories}
                  Items={Items}
                  filters={filters}
                  setFilters={setFilters}
                  Shop={Shop}
                  setMobileFilterOpen={setMobileFilterOpen}
                />
              </div>

              {/* Fixed footer */}
              <div className="flex shrink-0 gap-3 border-t border-gray-200 bg-white p-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex-1 rounded-lg border border-gray-300 py-3 text-sm font-semibold text-gray-700"
                >
                  <RotateCcw size={14} className="mr-1 inline" />
                  Reset
                </button>

                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white"
                >
                  Show {filteredProducts.length} Products
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AllProductPage;
