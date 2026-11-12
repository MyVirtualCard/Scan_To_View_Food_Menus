import React, { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers3, Package, ChevronRight, FolderOpen } from "lucide-react";

const getCategoryImage = (cat) => {
  if (cat?.ImageType === "Upload_Image") {
    return cat?.image?.url || null;
  }

  if (cat?.ImageType === "Paste_Image_Address") {
    return cat?.ImageAddress || null;
  }

  if (cat?.ImageType === "Icon_Link") {
    return cat?.IconLink || null;
  }

  return null;
};

const CategoryScroll = ({
  category = [],
  selectedCategory,
  handleCategoryClick,
  products = [],
  setProducts,
}) => {
  const categories = Array.isArray(category) ? category : [];

  const selectedId = selectedCategory?._id;

  const productCount = useMemo(() => {
    const counts = {};

    products.forEach((product) => {
      const categoryId =
        product?.category?._id || product?.category || product?.categoryId;

      if (categoryId) {
        counts[categoryId] = (counts[categoryId] || 0) + 1;
      }
    });

    return counts;
  }, [products]);

  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#eadde9] bg-[#fffbfe] px-4 py-7 text-center">
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#fce7f3] text-[#bd4792]">
          <FolderOpen size={21} />
        </div>

        <p className="text-sm font-bold text-[#382b46]">
          No categories available
        </p>

        <p className="mt-1 text-xs text-[#93849a]">
          Create a category to organize your products.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      {/* CATEGORY HEADING */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fce7f3] text-[#bd4792]">
            <Layers3 size={16} />
          </span>

          <div>
            <h3 className="text-xs font-extrabold text-[#382b46] sm:text-sm">
              Product Categories
            </h3>
            <p className="text-[10px] text-[#93849a]">
              Choose a category to explore products
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-lg bg-[#f9edf6] px-2.5 py-1 text-[10px] font-bold text-[#a14b94]">
          {categories.length} Categories
        </span>
      </div>

      {/* CATEGORY CARDS */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-[#e9c6df] scrollbar-track-transparent">
        {categories.map((cat, index) => {
          const active = selectedId === cat._id;
          const image = getCategoryImage(cat);
          const count = productCount[cat._id] || 0;

          return (
            <motion.button
              key={cat._id || index}
              type="button"
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.2,
                delay: Math.min(index * 0.025, 0.15),
              }}
              onClick={() => handleCategoryClick?.(cat)}
              className={`
                group relative flex w-[130px] shrink-0 flex-col place-items-center
                overflow-hidden rounded-xl border p-2.5 text-left
                transition-all duration-200
                sm:w-[150px] sm:p-3
                ${
                  active
                    ? "border-[#dba7d1] bg-gradient-to-br from-[#fff3fa] to-[#f8eafa] shadow-sm ring-1 ring-[#e9c6df]"
                    : "border-slate-200 bg-white hover:border-[#e8c5df] hover:bg-[#fffafd] hover:shadow-sm"
                }
              `}
            >
              {/* Selected indicator */}
              {active && (
                <span className="absolute right-2 top-2 z-10 h-2 w-2 rounded-full bg-[#d94b9c] ring-4 ring-[#f8dcec]" />
              )}

              {/* Category image */}
              <div
                className={`
                  mb-2 flex h-[75px] w-full  items-center justify-center
                  overflow-hidden rounded-lg border
                  ${
                    active
                      ? "border-[#efd2e7] bg-white"
                      : "border-slate-100 bg-slate-50"
                  }
                `}
              >
                {image ? (
                  <img
                    src={image}
                    alt={cat.categoryName || "Category"}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextElementSibling?.classList.remove(
                        "hidden",
                      );
                    }}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : null}

                <div
                  className={`flex h-full w-full items-center justify-center ${
                    image ? "hidden" : ""
                  }`}
                >
                  <Package
                    size={25}
                    className={active ? "text-[#bd4792]" : "text-slate-300"}
                  />
                </div>
              </div>

              {/* Category name */}
              <p
                className={`w-full truncate text-xs font-bold ${
                  active ? "text-[#963e91]" : "text-[#51445a]"
                }`}
                title={cat.categoryName}
              >
                {cat.categoryName || "Untitled"}
              </p>

              {/* Category details */}
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <span
                  className={`text-[10px] font-medium ${
                    active ? "text-[#a34b98]" : "text-slate-400"
                  }`}
                >
                  {cat.children?.length || 0} Subcategories
                </span>

                <ChevronRight
                  size={13}
                  className={`shrink-0 transition-transform ${
                    active
                      ? "translate-x-0.5 text-[#bd4792]"
                      : "text-slate-300 group-hover:translate-x-0.5"
                  }`}
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* SELECTED CATEGORY INFO */}
      <AnimatePresence mode="wait">
        {selectedCategory && (
          <motion.div
            key={selectedCategory._id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex flex-wrap items-center gap-2 rounded-lg border border-[#f0dfeb] bg-[#fffbfe] px-3 py-2"
          >
            <span className="text-[10px] font-semibold text-[#93849a]">
              SELECTED
            </span>

            <ChevronRight size={12} className="text-[#c3a4bd]" />

            <span className="max-w-[200px] truncate text-xs font-bold text-[#963e91]">
              {selectedCategory.categoryName}
            </span>

            <span className="ml-auto rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-[#8e7c94]">
              {selectedCategory.children?.length || 0} Subcategories
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryScroll;
