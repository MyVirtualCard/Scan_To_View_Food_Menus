import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Shirt,
  ShoppingBasket,
  Footprints,
  Cpu,
  Package,
  RotateCcw,
  SlidersHorizontal,
  X,
  ChevronDown,
  Check,
  Tag,
  IndianRupee,
  Layers3,
} from "lucide-react";

const productTypeConfig = {
  Clothing: { icon: Shirt, color: "#db2777" },
  Grocery: { icon: ShoppingBasket, color: "#16a34a" },
  Footwear: { icon: Footprints, color: "#d97706" },
  Electronics: { icon: Cpu, color: "#2563eb" },
};

const DEFAULT_FILTERS = {
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  discount: "",
  productType: null,
};

const getProductPrices = (item) => {
  const prices = [];

  const addPrice = (price, offerPrice, stock = true) => {
    if (stock === false || (stock != null && Number(stock) <= 0)) return;

    const value = Number(offerPrice ?? price);

    if (Number.isFinite(value) && value >= 0) {
      prices.push(value);
    }
  };

  // Simple product
  if (item.price != null || item.offerPrice != null) {
    addPrice(item.price, item.offerPrice);
  }

  // Clothing
  item.sizes?.forEach((size) => {
    addPrice(size.price, size.offerPrice, Number(size.stock) > 0);
  });

  // Grocery
  item.variants?.forEach((variant) => {
    addPrice(variant.price, variant.offerPrice, Number(variant.stock) > 0);
  });

  // Footwear
  item.footwearVariants?.forEach((size) => {
    size.colors?.forEach((color) => {
      addPrice(color.price, color.offerPrice, Number(color.stock) > 0);
    });
  });

  return prices;
};

const getProductDiscount = (item) => {
  const discounts = [];

  const addDiscount = (price, offerPrice, discount) => {
    let value = Number(discount);

    if (!Number.isFinite(value) || value <= 0) {
      const original = Number(price);
      const offer = Number(offerPrice);

      if (
        Number.isFinite(original) &&
        Number.isFinite(offer) &&
        original > offer &&
        original > 0
      ) {
        value = Math.round(((original - offer) / original) * 100);
      }
    }

    if (value > 0 && value <= 100) {
      discounts.push(value);
    }
  };

  addDiscount(item.price, item.offerPrice, item.discount);

  item.sizes?.forEach((size) => {
    if (size.stock == null || Number(size.stock) > 0) {
      addDiscount(size.price, size.offerPrice, size.discount);
    }
  });

  item.variants?.forEach((variant) => {
    if (variant.stock == null || Number(variant.stock) > 0) {
      addDiscount(variant.price, variant.offerPrice, variant.discount);
    }
  });

  item.footwearVariants?.forEach((size) => {
    size.colors?.forEach((color) => {
      if (color.stock == null || Number(color.stock) > 0) {
        addDiscount(color.price, color.offerPrice, color.discount);
      }
    });
  });

  return Math.max(0, ...discounts);
};

const getCategoryImage = (category) => {
  if (category?.ImageType === "Upload_Image") {
    return category?.image?.url;
  }

  if (category?.ImageType === "Paste_Image_Address") {
    return category?.ImageAddress;
  }

  return category?.IconLink || "/placeholder.png";
};

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });

const ProductFilterSidebar = ({
  categories = [],
  filters = DEFAULT_FILTERS,
  setFilters,
  Items = [],
  DynamicStyling,
  themeColors,
}) => {
  const reduceMotion = useReducedMotion();

  const [expandedCategories, setExpandedCategories] = useState(false);

  const [sections, setSections] = useState({
    productType: true,
    category: true,
    price: true,
    discount: true,
  });

  const products = Array.isArray(Items) ? Items : [];

  const safeFilters = {
    ...DEFAULT_FILTERS,
    ...filters,
  };

  // Theme
  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    "#087443";

  const borderColor = "#e9edf1";

  const currency = "₹";

  // -------------------------------------------
  // UPDATE FILTER
  // -------------------------------------------

  const updateFilter = useCallback(
    (key, value) => {
      setFilters((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    [setFilters],
  );

  // -------------------------------------------
  // PRODUCT TYPE
  // -------------------------------------------

  const productTypes = useMemo(() => {
    const counts = {};

    products.forEach((item) => {
      if (item.productType) {
        counts[item.productType] = (counts[item.productType] || 0) + 1;
      }
    });

    return Object.entries(counts).map(([type, count]) => ({
      type,
      count,
    }));
  }, [products]);

  const handleProductType = (type) => {
    updateFilter("productType", safeFilters.productType === type ? null : type);
  };

  // -------------------------------------------
  // CATEGORY
  // -------------------------------------------

  const categoryCounts = useMemo(() => {
    const counts = {};

    products.forEach((item) => {
      const id = String(item.parentCategory || item.category?._id || "");

      if (id) {
        counts[id] = (counts[id] || 0) + 1;
      }
    });

    return counts;
  }, [products]);

  const filteredCategories = useMemo(() => {
    if (!safeFilters.productType) {
      return categories;
    }

    return categories.filter((category) =>
      products.some(
        (item) =>
          String(item.parentCategory) === String(category._id) &&
          item.productType === safeFilters.productType,
      ),
    );
  }, [categories, products, safeFilters.productType]);

  const visibleCategories = expandedCategories
    ? filteredCategories
    : filteredCategories.slice(0, 6);

  useEffect(() => {
    if (
      safeFilters.category &&
      !filteredCategories.some(
        (category) => String(category._id) === String(safeFilters.category),
      )
    ) {
      updateFilter("category", "");
    }
  }, [safeFilters.category, filteredCategories, updateFilter]);

  const handleCategory = (id) => {
    updateFilter(
      "category",
      String(safeFilters.category) === String(id) ? "" : id,
    );
  };

  // -------------------------------------------
  // PRICE RANGE
  // -------------------------------------------

  const priceBounds = useMemo(() => {
    const allPrices = products.flatMap(getProductPrices);

    if (!allPrices.length) {
      return { min: 0, max: 1000 };
    }

    return {
      min: Math.min(...allPrices),
      max: Math.max(...allPrices),
    };
  }, [products]);

  const [priceRange, setPriceRange] = useState(priceBounds);

  useEffect(() => {
    setPriceRange(priceBounds);
  }, [priceBounds.min, priceBounds.max]);

  // Update parent filters after user finishes adjusting.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters((prev) => {
        const minPrice =
          priceRange.min <= priceBounds.min ? "" : priceRange.min;
        const maxPrice =
          priceRange.max >= priceBounds.max ? "" : priceRange.max;

        if (prev.minPrice === minPrice && prev.maxPrice === maxPrice) {
          return prev;
        }

        return {
          ...prev,
          minPrice,
          maxPrice,
        };
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [priceRange, setFilters]);

  const pricePresets = useMemo(() => {
    const { min, max } = priceBounds;

    if (max <= min) return [];

    const range = max - min;

    const steps =
      max <= 1000
        ? [0.25, 0.5, 0.75]
        : max <= 5000
          ? [0.2, 0.4, 0.6, 0.8]
          : [0.15, 0.3, 0.5, 0.75];

    return steps.map((percent) => {
      const value = Math.round(min + range * percent);

      return {
        label: `Under ${currency}${formatPrice(value)}`,
        value,
      };
    });
  }, [priceBounds]);

  const setPreset = (value) => {
    setPriceRange({
      min: priceBounds.min,
      max: value,
    });
  };

  const resetPrice = () => {
    setPriceRange(priceBounds);
  };

  // -------------------------------------------
  // DISCOUNT
  // -------------------------------------------

  const maxDiscount = useMemo(() => {
    return Math.max(0, ...products.map(getProductDiscount));
  }, [products]);

  const discountSteps = useMemo(() => {
    const steps = [];

    for (let value = 10; value <= maxDiscount; value += 10) {
      steps.push(value);
    }

    return steps;
  }, [maxDiscount]);

  const handleDiscount = (value) => {
    updateFilter("discount", safeFilters.discount === value ? "" : value);
  };

  // -------------------------------------------
  // ACTIVE FILTERS
  // -------------------------------------------

  const activeFilters = [
    Boolean(safeFilters.productType),
    Boolean(safeFilters.category),
    Boolean(safeFilters.discount),
    safeFilters.rating !== "" && safeFilters.rating != null,
    Number(safeFilters.minPrice) > priceBounds.min,
    Number(safeFilters.maxPrice) < priceBounds.max,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS });

    setPriceRange(priceBounds);
    setExpandedCategories(false);
  };

  const toggleSection = (key) => {
    setSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // -------------------------------------------
  // UI HELPERS
  // -------------------------------------------

  const sectionTitle = (key, title, Icon, count) => (
    <button
      type="button"
      onClick={() => toggleSection(key)}
      className="flex w-full items-center justify-between gap-2 py-1 text-left"
      aria-expanded={sections[key]}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: `${primaryColor}12`,
            color: primaryColor,
          }}
        >
          <Icon size={16} />
        </div>

        <div className="min-w-0">
          <h3 className="text-xs font-extrabold text-slate-800 sm:text-sm">
            {title}
          </h3>

          {count > 0 && (
            <p className="text-[9px] text-slate-400">{count} selected</p>
          )}
        </div>
      </div>

      <motion.div
        animate={{
          rotate: sections[key] ? 180 : 0,
        }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
      >
        <ChevronDown size={16} className="text-slate-400" />
      </motion.div>
    </button>
  );

  // const sectionContent = (key, children) => (
  //   <AnimatePresence initial={false}>
  //     {sections[key] && (
  //       <motion.div
  //         initial={reduceMotion ? false : { height: 0, opacity: 0 }}
  //         animate={{ height: "auto", opacity: 1 }}
  //         exit={{ height: 0, opacity: 0 }}
  //         transition={{ duration: reduceMotion ? 0 : 0.22 }}
  //         className="overflow-hidden"
  //       >
  //         <div className="pb-1 pt-4">{children}</div>
  //       </motion.div>
  //     )}
  //   </AnimatePresence>
  // );

  const sectionContent = (key, children) => {
    if (!sections[key]) return null;

    return <div className="w-full min-w-0 pb-3 pt-4">{children}</div>;
  };

  // -------------------------------------------
  // SIDEBAR CONTENT
  // -------------------------------------------

  const SidebarContent = () => {
    return (
      <div className="flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-300 bg-white px-4 py-4 sm:px-5">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-sm"
              style={{
                backgroundColor: `${primaryColor}12`,
                color: primaryColor,
              }}
            >
              <SlidersHorizontal size={18} />
            </div>

            <div>
              <h2 className="text-sm font-extrabold text-slate-900">Filters</h2>

              <p className="text-[10px] text-slate-400">Refine your products</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeFilters > 0 && (
              <span
                className="flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white"
                style={{ backgroundColor: primaryColor }}
              >
                {activeFilters}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1 px-2 py-2 sm:px-2 pb-15">
          {/* Active filters */}
          {activeFilters > 0 && (
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Active filters
                </span>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[10px] font-bold"
                  style={{ color: primaryColor }}
                >
                  Clear all
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {safeFilters.productType && (
                  <ActiveChip
                    label={safeFilters.productType}
                    onRemove={() => updateFilter("productType", null)}
                    color={primaryColor}
                  />
                )}

                {safeFilters.category && (
                  <ActiveChip
                    label={
                      categories.find(
                        (c) => String(c._id) === String(safeFilters.category),
                      )?.categoryName || "Category"
                    }
                    onRemove={() => updateFilter("category", "")}
                    color={primaryColor}
                  />
                )}

                {safeFilters.discount && (
                  <ActiveChip
                    label={`${safeFilters.discount}%+ off`}
                    onRemove={() => updateFilter("discount", "")}
                    color={primaryColor}
                  />
                )}
              </div>
            </div>
          )}

          {/* PRODUCT TYPE */}
          <div>
            {sectionTitle(
              "productType",
              "Product Type",
              Layers3,
              safeFilters.productType ? 1 : 0,
            )}

            {sectionContent(
              "productType",
              <div className="grid grid-cols-2 gap-2">
                {productTypes.map(({ type, count }) => {
                  const config = productTypeConfig[type] || {};
                  const Icon = config.icon || Package;
                  const active = safeFilters.productType === type;

                  return (
                    <motion.button
                      key={type}
                      type="button"
                      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                      onClick={() => handleProductType(type)}
                      className="flex min-w-0 items-center gap-2 rounded-md border px-2 py-3 text-left transition-all duration-200"
                      style={{
                        borderColor: active ? primaryColor : borderColor,
                        backgroundColor: active ? `${primaryColor}0D` : "#fff",
                        color: active ? primaryColor : "#475569",
                      }}
                    >
                      <Icon
                        size={17}
                        className="shrink-0"
                        style={{
                          color: active
                            ? primaryColor
                            : config.color || "#64748b",
                        }}
                      />

                      <span className="min-w-0 flex-1 truncate text-[10px] font-bold sm:text-xs">
                        {type}
                      </span>

                      {active && <Check size={13} />}
                      {!active && (
                        <span className="text-[9px] text-slate-400">
                          {count}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>,
            )}
          </div>

          <div className="border-t border-slate-100" />

          {/* CATEGORIES */}
          <div>
            {sectionTitle(
              "category",
              "Categories",
              ShoppingBasket,
              safeFilters.category ? 1 : 0,
            )}

            {sectionContent(
              "category",
              <div className="space-y-1">
                {visibleCategories.map((category) => {
                  const active =
                    String(safeFilters.category) === String(category._id);

                  return (
                    <button
                      key={category._id}
                      type="button"
                      onClick={() => handleCategory(category._id)}
                      className="group flex w-full items-center gap-3 rounded-sm border p-2 text-left transition-all duration-200"
                      style={{
                        borderColor: active ? primaryColor : "transparent",
                        backgroundColor: active
                          ? `${primaryColor}0B`
                          : "transparent",
                      }}
                    >
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                        <img
                          src={getCategoryImage(category)}
                          alt={category.categoryName || "Category"}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder.png";
                          }}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      <span
                        className="min-w-0 flex-1 truncate text-xs font-semibold"
                        style={{
                          color: active ? primaryColor : "#475569",
                        }}
                      >
                        {category.categoryName}
                      </span>

                      <span className="text-[9px] text-slate-400">
                        {categoryCounts[String(category._id)] || 0}
                      </span>

                      <div
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                        style={{
                          borderColor: active ? primaryColor : "#cbd5e1",
                          backgroundColor: active ? primaryColor : "white",
                        }}
                      >
                        {active && <Check size={10} color="white" />}
                      </div>
                    </button>
                  );
                })}

                {filteredCategories.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setExpandedCategories(!expandedCategories)}
                    className="mt-2 w-full rounded-lg py-2 text-center text-[11px] font-bold transition hover:bg-slate-50"
                    style={{ color: primaryColor }}
                  >
                    {expandedCategories
                      ? "Show less"
                      : `Show all ${filteredCategories.length} categories`}
                  </button>
                )}

                {!filteredCategories.length && (
                  <p className="py-3 text-center text-xs text-slate-400">
                    No categories available
                  </p>
                )}
              </div>,
            )}
          </div>

          <div className="border-t border-slate-100" />

          {/* PRICE */}
          <div>
            {sectionTitle(
              "price",
              "Price Range",
              IndianRupee,
              Number(safeFilters.minPrice) > priceBounds.min ||
                Number(safeFilters.maxPrice) < priceBounds.max
                ? 1
                : 0,
            )}

            {sectionContent(
              "price",
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="block text-[9px] text-slate-400">
                      Minimum
                    </span>
                    <span className="text-xs font-extrabold text-slate-800">
                      ₹{formatPrice(priceRange.min)}
                    </span>
                  </div>

                  <span className="text-slate-300">—</span>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-right">
                    <span className="block text-[9px] text-slate-400">
                      Maximum
                    </span>
                    <span className="text-xs font-extrabold text-slate-800">
                      ₹{formatPrice(priceRange.max)}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                      <span>Min price</span>
                      <span>₹{formatPrice(priceBounds.max)}</span>
                    </div>

                    <input
                      type="range"
                      min={priceBounds.min}
                      max={priceBounds.max}
                      step="1"
                      value={priceRange.min}
                      disabled={priceBounds.min === priceBounds.max}
                      onChange={(e) =>
                        setPriceRange((prev) => ({
                          ...prev,
                          min: Math.min(Number(e.target.value), prev.max),
                        }))
                      }
                      className="w-full cursor-pointer accent-emerald-600"
                      style={{ accentColor: primaryColor }}
                      aria-label="Minimum price"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                      <span>Maximum price</span>
                      <span>₹{formatPrice(priceBounds.max)}</span>
                    </div>

                    <input
                      type="range"
                      min={priceBounds.min}
                      max={priceBounds.max}
                      step="1"
                      value={priceRange.max}
                      disabled={priceBounds.min === priceBounds.max}
                      onChange={(e) =>
                        setPriceRange((prev) => ({
                          ...prev,
                          max: Math.max(Number(e.target.value), prev.min),
                        }))
                      }
                      className="w-full cursor-pointer"
                      style={{ accentColor: primaryColor }}
                      aria-label="Maximum price"
                    />
                  </div>
                </div>

                {pricePresets.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                      Quick price filters
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {pricePresets.map((preset) => {
                        const active = priceRange.max === preset.value;

                        return (
                          <button
                            key={preset.value}
                            type="button"
                            onClick={() =>
                              setPreset(active ? priceBounds.max : preset.value)
                            }
                            className="rounded-sm border px-2 py-2 text-[10px] font-semibold transition-all"
                            style={{
                              borderColor: active ? primaryColor : borderColor,
                              color: active ? primaryColor : "#64748b",
                              backgroundColor: active
                                ? `${primaryColor}0D`
                                : "#fff",
                            }}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={resetPrice}
                  className="mt-4 text-[10px] font-bold text-slate-400 transition hover:text-red-500"
                >
                  Reset price range
                </button>
              </div>,
            )}
          </div>

          <div className="border-t border-slate-100" />

          {/* DISCOUNT */}
          <div>
            {sectionTitle(
              "discount",
              "Discount & Offers",
              Tag,
              safeFilters.discount ? 1 : 0,
            )}

            {sectionContent(
              "discount",
              <div className="flex flex-wrap gap-2">
                {discountSteps.map((discount) => {
                  const active = safeFilters.discount === discount;

                  return (
                    <motion.button
                      key={discount}
                      type="button"
                      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                      onClick={() => handleDiscount(discount)}
                      className="rounded-full border px-3 py-2 text-[10px] font-bold transition-all duration-200"
                      style={{
                        borderColor: active ? primaryColor : borderColor,
                        color: active ? "#fff" : "#64748b",
                        backgroundColor: active ? primaryColor : "#fff",
                      }}
                    >
                      {discount}% OFF
                    </motion.button>
                  );
                })}

                {!discountSteps.length && (
                  <p className="text-xs text-slate-400">
                    No discounts currently available
                  </p>
                )}
              </div>,
            )}
          </div>

          {/* RESET BUTTON */}
          <button
            type="button"
            onClick={resetFilters}
            className="group flex w-full items-center justify-center gap-2 rounded-sm border py-3 text-xs font-bold text-slate-600 transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.98]"
          >
            <RotateCcw
              size={15}
              className="transition-transform duration-500 group-hover:rotate-[-90deg]"
            />
            Reset all filters
          </button>
        </div>
      </div>
    );
  };

  // This component only renders filter controls. All drawer and sidebar layout
  // is owned by AllProductPage, preventing nested drawers and duplicate animations.
  return <div className="w-full min-w-0 bg-white">{SidebarContent()}</div>;
};

// -------------------------------------------
// ACTIVE FILTER CHIP
// -------------------------------------------

const ActiveChip = ({ label, onRemove, color }) => (
  <button
    type="button"
    onClick={onRemove}
    className="inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-semibold"
    style={{
      color,
      borderColor: `${color}30`,
      backgroundColor: `${color}0D`,
    }}
  >
    <span className="truncate">{label}</span>
    <X size={11} />
  </button>
);
export { ProductFilterSidebar };
export default ProductFilterSidebar;
