import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import toast from "react-hot-toast";
import {
  ShoppingCart,
  Heart,
  Star,
  ShoppingBag,
  Check,
  MoveRight,
} from "lucide-react";
//Suffled products parent
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import ProductCard from "../ProductCardDesign/ProductCard";

const AllProducts = ({
  items = [],
  Shop,
  isMainDomain,
  filters,
  viewType,
  setViewType,
  title,
  subtitle,
  selectedCategory,
  Categories,
}) => {
  const [sortType, setSortType] = useState("latest");
  let navigate = useNavigate();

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

  const [openVariantId, setOpenVariantId] = useState(null);

  if (!sortedProducts.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        {/* ICON */}
        <div className="text-5xl mb-4">🛍️</div>

        {/* TITLE */}
        <h2 className="text-lg font-semibold text-gray-800">
          No Products Found!
        </h2>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-500 mt-1 max-w-xs">
          This category doesn’t have any products yet. Please check back later
          or explore other categories.
        </p>

        {/* ACTION */}
        <button
          onClick={() => navigate(`/${Shop?.shopUsername}/categories`)}
          className="flex justify-center place-items-center gap-2 mt-5 px-5 py-2 text-sm font-semibold rounded-sm bg-black text-white hover:opacity-90 transition"
        >
          Explore Categories <MoveRight />
        </button>
      </div>
    );
  }

  return (
    <section className="px-0 sm:px-1 sm:py-2 max-w-9xl mx-auto">
      {/* HEADER */}
      <div className="border-b border-gray-200 pb-0 mb-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* LEFT SIDE */}
          <div className="flex flex-col gap-1">
            {/* TITLE ROW */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  {selectedCategory?.categoryName || "All Products"}
                </h1>

                {/* Subtitle */}
                <p className="text-sm text-gray-500 mt-1">
                  {items.length} {items.length === 1 ? "product" : "products"}{" "}
                  available
                </p>
              </div>
            </div>

            {/* Informational Note */}
            <div className="text-xs text-gray-400">
              Browse quality items carefully selected for this category.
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
            openVariantId={openVariantId}
            setOpenVariantId={setOpenVariantId}
            Shop={Shop}
          />
        ))}
      </div>
    </section>
  );
};

export default AllProducts;
