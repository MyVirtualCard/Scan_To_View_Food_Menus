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
  ChevronDown,
  Check,
  Tag,
  IndianRupee,
  Layers3,
  X,
} from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";

const DEFAULT_FILTERS = {
  category: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  discount: "",
  productType: null,
};

const PRODUCT_TYPE_CONFIG = {
  Clothing: { icon: Shirt, color: "#db2777" },
  Grocery: { icon: ShoppingBasket, color: "#16a34a" },
  Footwear: { icon: Footprints, color: "#d97706" },
  Electronics: { icon: Cpu, color: "#2563eb" },
};

const getAvailablePrices = (item) => {
  const prices = [];
  const add = (price, offerPrice, stock) => {
    if (stock != null && Number(stock) <= 0) return;
    const value = Number(offerPrice ?? price);
    if (Number.isFinite(value) && value >= 0) prices.push(value);
  };

  // Simple products
  if (item?.price != null || item?.offerPrice != null) {
    add(item.price, item.offerPrice, item.stock);
  }

  // Clothing
  item?.sizes?.forEach((size) => add(size.price, size.offerPrice, size.stock));

  // Grocery
  item?.variants?.forEach((variant) =>
    add(variant.price, variant.offerPrice, variant.stock),
  );

  // Footwear
  item?.footwearVariants?.forEach((size) =>
    size.colors?.forEach((color) =>
      add(color.price, color.offerPrice, color.stock),
    ),
  );

  // Electronics (supports either array/object-style option data)
  item?.electronicVariants?.forEach((variant) =>
    add(variant.price, variant.offerPrice, variant.stock),
  );

  return prices;
};

const getProductDiscount = (item) => {
  const discounts = [];
  const add = (price, offerPrice, discount, stock) => {
    if (stock != null && Number(stock) <= 0) return;
    let value = Number(discount);
    const original = Number(price);
    const offer = Number(offerPrice);

    if (
      (!Number.isFinite(value) || value <= 0) &&
      Number.isFinite(original) &&
      Number.isFinite(offer) &&
      original > offer &&
      original > 0
    ) {
      value = Math.round(((original - offer) / original) * 100);
    }

    if (Number.isFinite(value) && value > 0 && value <= 100) {
      discounts.push(value);
    }
  };

  add(item?.price, item?.offerPrice, item?.discount, item?.stock);
  item?.sizes?.forEach((s) => add(s.price, s.offerPrice, s.discount, s.stock));
  item?.variants?.forEach((v) =>
    add(v.price, v.offerPrice, v.discount, v.stock),
  );
  item?.footwearVariants?.forEach((size) =>
    size.colors?.forEach((color) =>
      add(color.price, color.offerPrice, color.discount, color.stock),
    ),
  );
  item?.electronicVariants?.forEach((v) =>
    add(v.price, v.offerPrice, v.discount, v.stock),
  );

  return Math.max(0, ...discounts);
};

const getCategoryImage = (category) => {
  if (category?.ImageType === "Upload_Image") return category?.image?.url;
  if (category?.ImageType === "Paste_Image_Address") {
    return Array.isArray(category?.ImageAddress)
      ? category.ImageAddress[0]
      : category?.ImageAddress;
  }
  return category?.IconLink || "/placeholder.png";
};

const formatPrice = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });

const ActiveChip = ({ label, onRemove, color }) => (
  <button
    type="button"
    onClick={onRemove}
    className="inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-semibold transition hover:opacity-75"
    style={{
      color,
      borderColor: `${color}35`,
      backgroundColor: `${color}0D`,
    }}
  >
    <span className="max-w-[140px] truncate">{label}</span>
    <X size={11} />
  </button>
);

const CategoryFilterSidebar = ({
  categories = [],
  filters = DEFAULT_FILTERS,
  setFilters,
  Items = [],
  Shop,
  DynamicStyling,
  themeColors,
}) => {
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const { slug } = useParams();

  const [expandedCategories, setExpandedCategories] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    productType: true,
    category: true,
    price: true,
    discount: true,
  });

  const products = Array.isArray(Items) ? Items : [];
  const safeFilters = { ...DEFAULT_FILTERS, ...(filters || {}) };

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    Shop?.theme?.core?.primary ||
    "#087443";

  const borderColor = "#e9edf1";
  const basePath = location.pathname.split("/category")[0];

  const updateFilter = useCallback(
    (key, value) => {
      setFilters((prev) => ({
        ...DEFAULT_FILTERS,
        ...(prev || {}),
        [key]: value,
      }));
    },
    [setFilters],
  );

  const productTypes = useMemo(() => {
    const counts = {};
    products.forEach((item) => {
      if (item?.productType) {
        counts[item.productType] = (counts[item.productType] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([type, count]) => ({ type, count }));
  }, [products]);

  const handleProductType = (type) => {
    updateFilter("productType", safeFilters.productType === type ? null : type);
    updateFilter("category", "");
  };

  const categoryCounts = useMemo(() => {
    const counts = {};
    products.forEach((item) => {
      const id = String(item?.parentCategory || item?.category?._id || "");
      if (id) counts[id] = (counts[id] || 0) + 1;
    });
    return counts;
  }, [products]);

  const filteredCategories = useMemo(() => {
    const source = Array.isArray(categories) ? categories : [];
    if (!safeFilters.productType) return source;

    return source.filter((category) =>
      products.some(
        (item) =>
          String(item?.parentCategory || item?.category?._id || "") ===
            String(category?._id) &&
          item?.productType === safeFilters.productType,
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
        (category) => String(category?._id) === String(safeFilters.category),
      )
    ) {
      updateFilter("category", "");
    }
  }, [safeFilters.category, filteredCategories, updateFilter]);

  const priceBounds = useMemo(() => {
    const allPrices = products.flatMap(getAvailablePrices);
    if (!allPrices.length) return { min: 0, max: 1000 };
    return {
      min: Math.floor(Math.min(...allPrices)),
      max: Math.ceil(Math.max(...allPrices)),
    };
  }, [products]);

  const [priceRange, setPriceRange] = useState(priceBounds);

  useEffect(() => {
    setPriceRange(priceBounds);
  }, [priceBounds.min, priceBounds.max]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters((prev) => {
        const minPrice =
          priceRange.min <= priceBounds.min ? "" : priceRange.min;
        const maxPrice =
          priceRange.max >= priceBounds.max ? "" : priceRange.max;

        if (prev?.minPrice === minPrice && prev?.maxPrice === maxPrice) {
          return prev;
        }

        return {
          ...DEFAULT_FILTERS,
          ...(prev || {}),
          minPrice,
          maxPrice,
        };
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [priceRange, priceBounds.min, priceBounds.max, setFilters]);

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

    return steps
      .map((percent) => Math.round(min + range * percent))
      .filter(
        (value, index, arr) =>
          value > min && value < max && arr.indexOf(value) === index,
      )
      .map((value) => ({
        label: `Under ₹${formatPrice(value)}`,
        value,
      }));
  }, [priceBounds]);

  const setPreset = (value) => {
    setPriceRange({ min: priceBounds.min, max: value });
  };

  const resetPrice = () => setPriceRange(priceBounds);

  const maxDiscount = useMemo(
    () => Math.max(0, ...products.map(getProductDiscount)),
    [products],
  );

  const discountSteps = useMemo(() => {
    const steps = [];
    for (let value = 10; value <= maxDiscount; value += 10) {
      steps.push(value);
    }
    return steps;
  }, [maxDiscount]);

  const handleDiscount = (value) => {
    updateFilter(
      "discount",
      Number(safeFilters.discount) === value ? "" : value,
    );
  };

  const activeFilters = [
    Boolean(safeFilters.productType),
    Boolean(safeFilters.category),
    Boolean(safeFilters.discount),
    safeFilters.rating !== "" && safeFilters.rating != null,
    Number(safeFilters.minPrice) > priceBounds.min,
    Number(safeFilters.maxPrice) > 0 &&
      Number(safeFilters.maxPrice) < priceBounds.max,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS });
    setPriceRange(priceBounds);
    setExpandedCategories(false);
  };

  const toggleSection = (key) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sectionTitle = (key, title, Icon, count = 0) => (
    <button
      type="button"
      onClick={() => toggleSection(key)}
      className="flex w-full items-center justify-between gap-3 py-1.5 text-left"
      aria-expanded={expandedSections[key]}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: `${primaryColor}12`,
            color: primaryColor,
          }}
        >
          <Icon size={16} />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-extrabold text-slate-800 sm:text-sm">
            {title}
          </span>
          {count > 0 && (
            <span className="block text-[9px] text-slate-400">
              {count} selected
            </span>
          )}
        </span>
      </span>
      <motion.span
        animate={{ rotate: expandedSections[key] ? 180 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
      >
        <ChevronDown size={16} className="text-slate-400" />
      </motion.span>
    </button>
  );

  const sectionContent = (key, children) => (
    <AnimatePresence initial={false}>
      {expandedSections[key] && (
        <motion.div
          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="overflow-hidden"
        >
          <div className="pb-1 pt-3">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <aside className="sticky top-20 z-20 flex h-[calc(100vh-6rem)] w-full min-w-0 flex-col overflow-hidden rounded-sm border-r border-t !border-gray-300 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
      {/* Sidebar heading */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-2 py-2 sm:px-2">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              backgroundColor: `${primaryColor}12`,
              color: primaryColor,
            }}
          >
            <SlidersHorizontal size={18} />
          </span>
          <div>
            <h2 className="text-sm font-extrabold tracking-tight text-slate-900">
              Filters
            </h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Refine your products
            </p>
          </div>
        </div>

        {activeFilters > 0 && (
          <span
            className="flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {activeFilters}
          </span>
        )}
      </div>

      {/* Scrollable filter content */}
      <div className="min-h-0 flex-1 space-y-0 overflow-y-auto px-2 py-2 pb-10 [scrollbar-width:thin] sm:px-2">
        {activeFilters > 0 && (
          <div className="rounded-sm bg-slate-50 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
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
                      (category) =>
                        String(category._id) === String(safeFilters.category),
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
              {(safeFilters.minPrice !== "" || safeFilters.maxPrice !== "") && (
                <ActiveChip
                  label={`₹${formatPrice(safeFilters.minPrice || priceBounds.min)} – ₹${formatPrice(safeFilters.maxPrice || priceBounds.max)}`}
                  onRemove={resetPrice}
                  color={primaryColor}
                />
              )}
            </div>
          </div>
        )}

        {/* Product type */}
        <section>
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
                const config = PRODUCT_TYPE_CONFIG[type] || {};
                const Icon = config.icon || Package;
                const active = safeFilters.productType === type;

                return (
                  <motion.button
                    key={type}
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => handleProductType(type)}
                    className="flex min-w-0 items-center gap-2 rounded-sm border px-2.5 py-3 text-left transition-all"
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
                    {active ? (
                      <Check size={13} />
                    ) : (
                      <span className="text-[9px] text-slate-400">{count}</span>
                    )}
                  </motion.button>
                );
              })}
              {!productTypes.length && (
                <p className="col-span-2 py-2 text-xs text-slate-400">
                  No product types available
                </p>
              )}
            </div>,
          )}
        </section>

        <div className="border-t border-slate-100" />

        {/* Categories */}
        <section>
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
                  String(slug || "") === String(category.slug || "") ||
                  String(safeFilters.category) === String(category._id);

                const image = getCategoryImage(category);
                const categoryPath = `${basePath}/category/${category.slug}?view=collection`;

                return (
                  <Link
                    key={category._id}
                    to={categoryPath}
                    onClick={() => updateFilter("category", category._id)}
                    className="group flex w-full items-center gap-3 rounded-sm border p-2 text-left transition-all"
                    style={{
                      borderColor: active ? primaryColor : "transparent",
                      backgroundColor: active
                        ? `${primaryColor}0B`
                        : "transparent",
                    }}
                  >
                    <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                      <img
                        src={image}
                        alt={category.categoryName || "Category"}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.src = "/placeholder.png";
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span
                      className="min-w-0 flex-1 truncate text-xs font-semibold"
                      style={{ color: active ? primaryColor : "#475569" }}
                    >
                      {category.categoryName}
                    </span>
                    <span className="text-[9px] text-slate-400">
                      {categoryCounts[String(category._id)] || 0}
                    </span>
                    <span
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        borderColor: active ? primaryColor : "#cbd5e1",
                        backgroundColor: active ? primaryColor : "#fff",
                      }}
                    >
                      {active && <Check size={10} color="#fff" />}
                    </span>
                  </Link>
                );
              })}

              {filteredCategories.length > 6 && (
                <button
                  type="button"
                  onClick={() => setExpandedCategories((value) => !value)}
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
        </section>

        <div className="border-t border-slate-100" />

        {/* Price */}
        <section>
          {sectionTitle(
            "price",
            "Price Range",
            IndianRupee,
            Number(safeFilters.minPrice) > priceBounds.min ||
              (Number(safeFilters.maxPrice) > 0 &&
                Number(safeFilters.maxPrice) < priceBounds.max)
              ? 1
              : 0,
          )}
          {sectionContent(
            "price",
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <span className="block text-[9px] text-slate-400">
                    Minimum
                  </span>
                  <span className="text-xs font-extrabold text-slate-800">
                    ₹{formatPrice(priceRange.min)}
                  </span>
                </div>
                <span className="text-slate-300">—</span>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-right">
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
                    <span>Minimum price</span>
                    <span>₹{formatPrice(priceBounds.max)}</span>
                  </div>
                  <input
                    type="range"
                    min={priceBounds.min}
                    max={priceBounds.max}
                    step="1"
                    value={priceRange.min}
                    disabled={priceBounds.min === priceBounds.max}
                    onChange={(event) =>
                      setPriceRange((prev) => ({
                        ...prev,
                        min: Math.min(Number(event.target.value), prev.max),
                      }))
                    }
                    className="w-full cursor-pointer"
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
                    onChange={(event) =>
                      setPriceRange((prev) => ({
                        ...prev,
                        max: Math.max(Number(event.target.value), prev.min),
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
                          className="rounded-xl border px-2 py-2.5 text-[10px] font-semibold transition-all"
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
        </section>

        <div className="border-t border-slate-100" />

        {/* Discount */}
        <section>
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
                const active = Number(safeFilters.discount) === discount;
                return (
                  <motion.button
                    key={discount}
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                    onClick={() => handleDiscount(discount)}
                    className="rounded-full border px-3 py-2 text-[10px] font-bold transition-all"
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
        </section>

        {/* Bottom reset */}
        <button
          type="button"
          onClick={resetFilters}
          className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-xs font-bold text-slate-600 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.98]"
        >
          <RotateCcw
            size={14}
            className="transition-transform duration-500 group-hover:-rotate-90"
          />
          Reset all filters
        </button>
      </div>
    </aside>
  );
};

export { CategoryFilterSidebar };
export default CategoryFilterSidebar;
