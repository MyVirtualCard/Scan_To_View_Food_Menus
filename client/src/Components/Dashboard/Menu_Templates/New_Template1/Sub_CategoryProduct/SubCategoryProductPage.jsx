import React, { useMemo, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { ProductFilterSidebar } from "./ProductFilterSidebar";
import { Delete, Layout, List } from "lucide-react";
import { RotateCcw, Check } from "lucide-react";
import { motion } from "framer-motion";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import AllProducts from "./AllProducts";
import SuffledAllProducts from "../AllCategoryPage/SuffledAllProducts";

const SubCategoryProductPage = () => {
  const { Shop, Items, Categories } = useOutletContext();
const { parentSlug, subSlug } = useParams();

// ✅ find parent category
const selectedParent = useMemo(() => {
  return Categories?.find((cat) => cat.slug === parentSlug);
}, [Categories, parentSlug]);

// ✅ find subcategory
const selectedSubCategory = useMemo(() => {
  return selectedParent?.subCategories?.find(
    (sub) => sub.slug === subSlug
  );
}, [selectedParent, subSlug]);

// ✅ filter ONLY subcategory products
const categoryProducts = useMemo(() => {
  if (!selectedSubCategory || !Items?.length) return [];

  return Items.filter(
    (item) =>
      String(item.subCategory) === String(selectedSubCategory._id)
  );
}, [Items, selectedSubCategory]);
  const productsWithMeta = useMemo(() => {
    return categoryProducts.map((item) => {
      const prices = [];
      const discounts = [];

      const pushData = (price, offer, discount, stock = 1) => {
        if (!stock || stock <= 0) return;

        const finalPrice = offer ?? price;
        if (typeof finalPrice === "number" && finalPrice > 0) {
          prices.push(finalPrice);
        }

        if (typeof discount === "number" && discount > 0) {
          discounts.push(discount);
        } else if (
          typeof price === "number" &&
          typeof offer === "number" &&
          offer < price
        ) {
          discounts.push(Math.round(((price - offer) / price) * 100));
        }
      };

      pushData(item.price, item.offerPrice, item.discount, item.stock);

      item.sizes?.forEach((s) =>
        pushData(s.price, s.offerPrice, s.discount, s.stock),
      );

      item.variants?.forEach((v) =>
        pushData(v.price, v.offerPrice, v.discount, v.stock),
      );

      item.footwearVariants?.forEach((size) =>
        size.colors?.forEach((c) =>
          pushData(c.price, c.offerPrice, c.discount, c.stock),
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

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewType, setViewType] = useState("grid"); // grid | compact
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
    discount: "",
    productType: null, // 🔥 NEW
  });
  const filteredProducts = useMemo(() => {
    return productsWithMeta.filter((item) => {
      const rating = item?.ratings?.average || 0;

      // if (filters.productType && item.productType !== filters.productType)
      //   return false;

      if (filters.minPrice && item.maxPrice < filters.minPrice) return false;

      if (filters.maxPrice && item.minPrice > filters.maxPrice) return false;

      if (filters.rating && rating < filters.rating) return false;

      if (filters.discount && item.maxDiscount < filters.discount) return false;

      return true;
    });
  }, [productsWithMeta, filters]);

const title =
  selectedSubCategory?.categoryName ||
  selectedParent?.categoryName ||
  "Products";

const subtitle = `${filteredProducts.length} ${
  filteredProducts.length === 1 ? "product" : "products"
} available`;

  return (
    <>
      <div className="w-full max-w-9xl  h-full relative">
        <div className="flex sm:flex-row flex-col gap-6">
          {/* LEFT SIDENAV */}
          <div className="hidden lg:block w-70 min-h-screen  ">
            <ProductFilterSidebar
              categories={Categories}
              Items={Items}
              filters={filters}
              setFilters={setFilters}
              Shop={Shop}
            />
          </div>

          {/* MOBILE FILTER / SORT BAR */}
          <div className="lg:hidden sticky top-18 z-40 bg-white border-b border-gray-200 py-2 px-2">
            <div className="flex items-center justify-between px-0 py-1">
              {/* LEFT SIDE */}
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setMobileFilterOpen(true)}
                className="
        flex items-center gap-2
        text-sm font-semibold
        py-1
        border border-gray-300
        bg-white
        shadow-sm
        transition-all duration-200
        hover:bg-gray-50
        px-2

      "
              >
                <SlidersHorizontal size={16} />
                Filters
                {Object.values(filters).some(Boolean) && (
                  <span
                    className="
          ml-1
          bg-violet-600 text-white
          text-[10px]
          px-1.5 py-0.5
          rounded-full
        "
                  >
                    {Object.values(filters).filter(Boolean).length}
                  </span>
                )}
              </motion.button>

              {/* RIGHT SIDE CONTROLS */}
              <div className="flex sm:hidden flex-wrap items-center gap-4">
                {/* VIEW TOGGLE */}
                <div className="flex border border-gray-300 rounded-none overflow-hidden">
                  <button
                    onClick={() => setViewType("grid")}
                    className={`
            px-3 py-1
            flex items-center justify-center
            transition
            ${
              viewType === "grid"
                ? "bg-violet-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }
          `}
                  >
                    <Layout size={16} />
                  </button>

                  <button
                    onClick={() => setViewType("compact")}
                    className={`
            px-3 py-1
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

          {/* MOBILE FILTER DRAWER */}
          {mobileFilterOpen && (
            <>
              {/* Overlay */}
              <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={() => setMobileFilterOpen(false)}
              />

              {/* Drawer */}
              <div
                className="
      fixed top-0 left-0
      h-full w-[70%] max-w-sm
      bg-white z-999
      shadow-xl
      overflow-y-auto
      transition-transform duration-300
    "
              >
                {/* Header */}
                <div className="flex items-center justify-between px-2 py-3 border-b border-gray-300">
                  <h2 className="font-semibold text-md">Filters</h2>

                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="text-sm text-red-500 cursor-pointer hover:text-red-600"
                  >
                    <Delete />
                  </button>
                </div>

                {/* Filter Content */}
                <div className="p-1 z-999">
                  <ProductFilterSidebar
                    categories={Categories}
                    Items={Items}
                    filters={filters}
                    setFilters={setFilters}
                    Shop={Shop}
                  />
                </div>

                {/* Footer Actions */}
                <div className="sticky bottom-0 bg-gray-300 border-t border-gray-300 p-2 flex gap-3 z-10">
                  <button
                    onClick={() => {
                      (setFilters({
                        category: "",
                        minPrice: "",
                        maxPrice: "",
                        rating: "",
                        discount: "",
                        productType: null,
                      }),
                        setMobileFilterOpen(false));
                    }}
                    className="flex-1 py-2 flex place-items-center justify-center gap-2 rounded-none text-sm bg-orange-600 text-white hover:bg-orange-500"
                  >
                    <RotateCcw size={16} />
                    Reset
                  </button>

                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="flex-1 py-2 flex place-items-center justify-center gap-2  bg-green-700 hover:bg-green-800 text-white rounded-none text-sm"
                  >
                    <Check size={16} />
                    Apply Filters
                  </button>
                </div>
              </div>
            </>
          )}

          {/* PRODUCTS */}
          <div className="flex-1 flex-col p-2 sm:pt-[10vh]">
            <AllProducts
              items={filteredProducts}
              filters={filters}
              viewType={viewType}
              setViewType={setViewType}
              title={title}
              subtitle={subtitle}
              selectedCategory={selectedSubCategory}
              Categories={Categories}
              Shop={Shop}
            />
                      <SuffledAllProducts Items={Items} Shop={Shop} Categories={Categories} />
          </div>

        </div>
      </div>
    </>
  );
};

export default SubCategoryProductPage;
