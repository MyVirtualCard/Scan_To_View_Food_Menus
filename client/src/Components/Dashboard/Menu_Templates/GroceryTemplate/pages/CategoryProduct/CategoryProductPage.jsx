import React, { useMemo, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  Check,
} from "lucide-react";

import AllProducts from "./AllProducts";
import { CategoryFilterSidebar } from "./CategoryFilterSidebar";
import SuffledAllProducts from "../AllCategoryPage/SuffledAllProducts";

const DEFAULT_FILTERS = {
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  discount: "",
  productType: null,
};

const CategoryProductPage = () => {
  const { Shop, Items = [], Categories = [] } = useOutletContext();
  const { slug } = useParams();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewType, setViewType] = useState("grid");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const selectedCategory = useMemo(
    () => Categories.find((category) => category.slug === slug),
    [Categories, slug],
  );

  // Keep this page scoped to the category selected in the URL.
  const categoryProducts = useMemo(() => {
    if (!selectedCategory || !Array.isArray(Items)) return [];

    return Items.filter(
      (item) => String(item.parentCategory) === String(selectedCategory._id),
    );
  }, [Items, selectedCategory]);

  // Extract the available price range and best discount from all product types.
  const productsWithMeta = useMemo(() => {
    return categoryProducts.map((item) => {
      const prices = [];
      const discounts = [];

      const pushData = (price, offer, discount, stock = 1) => {
        if (stock !== undefined && stock !== null && Number(stock) <= 0) {
          return;
        }

        const regularPrice = Number(price);
        const offerPrice = Number(offer);
        const finalPrice =
          offer !== undefined && offer !== null && offer !== ""
            ? offerPrice
            : regularPrice;

        if (Number.isFinite(finalPrice) && finalPrice >= 0) {
          prices.push(finalPrice);
        }

        let discountValue = Number(discount);

        if (
          (!Number.isFinite(discountValue) || discountValue <= 0) &&
          Number.isFinite(regularPrice) &&
          Number.isFinite(offerPrice) &&
          regularPrice > offerPrice &&
          regularPrice > 0
        ) {
          discountValue = Math.round(
            ((regularPrice - offerPrice) / regularPrice) * 100,
          );
        }

        if (
          Number.isFinite(discountValue) &&
          discountValue > 0 &&
          discountValue <= 100
        ) {
          discounts.push(discountValue);
        }
      };

      // Simple products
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

      // Electronics
      item.electronicVariants?.forEach((variant) =>
        pushData(
          variant.price,
          variant.offerPrice,
          variant.discount,
          variant.stock,
        ),
      );

      return {
        ...item,
        minPrice: prices.length ? Math.min(...prices) : 0,
        maxPrice: prices.length ? Math.max(...prices) : 0,
        maxDiscount: discounts.length ? Math.max(...discounts) : 0,
      };
    });
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    return productsWithMeta.filter((item) => {
      const rating = Number(item?.ratings?.average ?? item?.rating ?? 0);

      if (filters.productType && item.productType !== filters.productType) {
        return false;
      }

      // Keep products whose available variant price ranges intersect
      // the selected price range.
      if (
        filters.minPrice !== "" &&
        filters.minPrice != null &&
        item.maxPrice < Number(filters.minPrice)
      ) {
        return false;
      }

      if (
        filters.maxPrice !== "" &&
        filters.maxPrice != null &&
        item.minPrice > Number(filters.maxPrice)
      ) {
        return false;
      }

      if (
        filters.rating !== "" &&
        filters.rating != null &&
        rating < Number(filters.rating)
      ) {
        return false;
      }

      if (
        filters.discount !== "" &&
        filters.discount != null &&
        item.maxDiscount < Number(filters.discount)
      ) {
        return false;
      }

      return true;
    });
  }, [productsWithMeta, filters]);

  const activeFilterCount = [
    Boolean(filters.productType),
    filters.minPrice !== "" && filters.minPrice != null,
    filters.maxPrice !== "" && filters.maxPrice != null,
    filters.rating !== "" && filters.rating != null,
    filters.discount !== "" && filters.discount != null,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS });
  };

  const title = selectedCategory?.categoryName || "All Products";
  const subtitle = `${filteredProducts.length} ${
    filteredProducts.length === 1 ? "product" : "products"
  } available`;

  return (
    <div className="h-[calc(100dvh-95px)] w-full overflow-hidden bg-gray-50">
      <div className="flex h-full min-h-0 w-full items-start">
        {/* DESKTOP SIDEBAR — scrolls independently */}
        <aside className="hidden h-full min-h-0 w-[260px] shrink-0 flex-col place-items-start justify-start overflow-hidden border-r border-gray-200 bg-white lg:flex xl:w-[285px]">
          <div className="custom-scrollbar h-full min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain">
            <CategoryFilterSidebar
              categories={Categories}
              Items={categoryProducts}
              filters={filters}
              setFilters={setFilters}
              Shop={Shop}
            />
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden ">
          {/* MOBILE / TABLET TOOLBAR — remains fixed while products scroll */}
          <div className="sticky top-0 z-30 shrink-0 border-b border-gray-200 bg-white px-2 py-2 lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <motion.button
                type="button"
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

              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate text-xs text-gray-500">
                  {filteredProducts.length} products
                </span>

                <div className="flex shrink-0 overflow-hidden rounded-lg border border-gray-300">
                  <button
                    type="button"
                    onClick={() => setViewType("grid")}
                    aria-label="Grid view"
                    aria-pressed={viewType === "grid"}
                    className={`p-2 transition ${
                      viewType === "grid"
                        ? "bg-violet-600 text-white"
                        : "bg-white text-gray-600"
                    }`}
                  >
                    <LayoutGrid size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewType("compact")}
                    aria-label="List view"
                    aria-pressed={viewType === "compact"}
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

          {/* PRODUCT AREA — this is the only desktop/mobile content scroll region */}
          <div className="custom-scrollbar min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
            <div className="mx-auto mb-8 w-full max-w-[1600px] p-1 sm:p-1 lg:p-1">
              <AllProducts
                items={filteredProducts}
                filters={filters}
                viewType={viewType}
                setViewType={setViewType}
                title={title}
                subtitle={subtitle}
                selectedCategory={selectedCategory}
                Categories={Categories}
                Shop={Shop}
              />

              {/* Related / shuffled products remain in the same scroll area */}
              <SuffledAllProducts
                Items={Items}
                Shop={Shop}
                Categories={Categories}
              />
            </div>
          </div>
        </main>
      </div>

      {/* MOBILE FILTER DRAWER */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close filters"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-[200] bg-black/40 lg:hidden"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-[210] flex h-[100dvh] w-[82vw] max-w-[370px] flex-col overflow-hidden bg-white shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Product filters"
            >
              {/* Fixed drawer header */}
              <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-4 py-4">
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    Product Filters
                  </h2>
                  <p className="text-xs text-gray-500">
                    Refine {title.toLowerCase()} products
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-full bg-gray-100 p-2 text-gray-700 transition hover:bg-gray-200"
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer content scrolls independently */}
              <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <CategoryFilterSidebar
                  categories={Categories}
                  Items={categoryProducts}
                  filters={filters}
                  setFilters={setFilters}
                  Shop={Shop}
                />
              </div>

              {/* Fixed drawer footer */}
              <div className="flex shrink-0 gap-3 border-t border-gray-200 bg-white p-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex-1 rounded-lg border border-gray-300 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  <RotateCcw size={14} className="mr-1 inline" />
                  Reset
                </button>

                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  <Check size={14} className="mr-1 inline" />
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

export default CategoryProductPage;
