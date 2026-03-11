import { useEffect, useMemo, useState } from "react";
import "./ProductFilterSidebar.scss";
import {
  Shirt,
  ShoppingBasket,
  Footprints,
  Cpu,
  Package,
  RotateCcw
} from "lucide-react";
const productTypeConfig = {
  Clothing: {
    icon: Shirt,
    color: "text-pink-600",
  },
  Grocery: {
    icon: ShoppingBasket,
    color: "text-green-600",
  },
  Footwear: {
    icon: Footprints,
    color: "text-amber-600",
  },
  Electronics: {
    icon: Cpu,
    color: "text-blue-600",
  },
};

export const ProductFilterSidebar = ({
  categories = [],
  filters,
  setFilters,
  Items,
}) => {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      category: "",
      minPrice: "",
      maxPrice: "",
      rating: "",
      discount: "",
      productType: null, // 🔥 NEW
    });
  };
  //   Category Filter
  const handleCategoryClick = (id) => {
    setFilters((prev) => ({
      ...prev,
      category: prev.category === id ? "" : id,
    }));
  };

  const [expanded, setExpanded] = useState(false);

  const visibleCategories = expanded ? categories : categories.slice(0, 6);

  const filteredCategories = useMemo(() => {
    if (!filters.productType) return visibleCategories;

    return visibleCategories.filter((cat) => {
      return Items.some(
        (item) =>
          item.parentCategory === cat._id &&
          item.productType === filters.productType,
      );
    });
  }, [visibleCategories, Items, filters.productType]);
  useEffect(() => {
    if (
      filters.category &&
      !filteredCategories.some((c) => c._id === filters.category)
    ) {
      updateFilter("category", null);
    }
  }, [filteredCategories]);

  //   Price Filter

  const getItemMinPrice = (item) => {
    let prices = [];

    // Simple product
    if (item.price || item.offerPrice) {
      prices.push(item.offerPrice ?? item.price);
    }

    // Clothing
    if (item.sizes?.length) {
      item.sizes.forEach((s) => {
        if (s.stock > 0) {
          prices.push(s.offerPrice ?? s.price);
        }
      });
    }

    // Grocery
    if (item.variants?.length) {
      item.variants.forEach((v) => {
        if (v.stock > 0) {
          prices.push(v.offerPrice ?? v.price);
        }
      });
    }

    // Footwear
    if (item.footwearVariants?.length) {
      item.footwearVariants.forEach((size) => {
        size.colors?.forEach((c) => {
          if (c.stock > 0) {
            prices.push(c.offerPrice ?? c.price);
          }
        });
      });
    }

    return prices.length ? Math.min(...prices) : 0;
  };
  const getItemMaxPrice = (item) => {
    let prices = [];

    //   if (item.price || item.offerPrice) {
    //     prices.push(item.offerPrice ?? item.price);
    //   }

    if (item.sizes?.length) {
      item.sizes.forEach((s) => {
        if (s.stock > 0) {
          prices.push(s.offerPrice ?? s.price);
        }
      });
    }

    if (item.variants?.length) {
      item.variants.forEach((v) => {
        if (v.stock > 0) {
          prices.push(v.offerPrice ?? v.price);
        }
      });
    }

    if (item.footwearVariants?.length) {
      item.footwearVariants.forEach((size) => {
        size.colors?.forEach((c) => {
          if (c.stock > 0) {
            prices.push(c.offerPrice ?? c.price);
          }
        });
      });
    }

    return prices.length ? Math.max(...prices) : 0;
  };

  const prices = useMemo(() => {
    if (!Items?.length) return [0, 1000];

    const allMinPrices = Items.map(getItemMinPrice);
    const allMaxPrices = Items.map(getItemMaxPrice);

    return [Math.min(0), Math.max(...allMaxPrices)];
  }, [Items]);

  const [priceRange, setPriceRange] = useState({
    min: prices[0],
    max: prices[1],
  });

  useEffect(() => {
    setPriceRange({ min: prices[0], max: prices[1] });
  }, [prices]);
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        minPrice: priceRange.min,
        maxPrice: priceRange.max,
      }));
    }, 300);

    return () => clearTimeout(timeout);
  }, [priceRange]);
  const pricePresets = useMemo(() => {
    const [min, max] = prices;

    if (!max) return [];

    const range = max - min;

    // Smart segmentation based on max price
    let steps;

    if (max <= 1000) {
      steps = [0.25, 0.5, 0.75, 1];
    } else if (max <= 5000) {
      steps = [0.2, 0.4, 0.6, 0.8];
    } else {
      steps = [0.15, 0.3, 0.5, 0.75];
    }

    return steps.map((percent) => {
      const value = Math.round(min + range * percent);
      return {
        label: `Under ₹${value.toLocaleString()}`,
        value,
      };
    });
  }, [prices]);

  // Discounts
  const handleDiscountClick = (value) => {
    setFilters((prev) => ({
      ...prev,
      discount: prev.discount === value ? null : value,
    }));
  };
  const getMaxDiscount = (item) => {
    let discounts = [];

    // Simple product
    if (item.discount) {
      discounts.push(item.discount);
    }

    // Clothing
    item.sizes?.forEach((s) => {
      if (s.stock > 0) {
        const discount =
          s.discount ??
          (s.price && s.offerPrice
            ? Math.round(((s.price - s.offerPrice) / s.price) * 100)
            : 0);

        if (discount > 0) discounts.push(discount);
      }
    });

    // Grocery
    item.variants?.forEach((v) => {
      if (v.stock > 0) {
        const discount =
          v.discount ??
          (v.price && v.offerPrice
            ? Math.round(((v.price - v.offerPrice) / v.price) * 100)
            : 0);

        if (discount > 0) discounts.push(discount);
      }
    });

    // Footwear
    item.footwearVariants?.forEach((size) => {
      size.colors?.forEach((c) => {
        if (c.stock > 0) {
          const discount =
            c.discount ??
            (c.price && c.offerPrice
              ? Math.round(((c.price - c.offerPrice) / c.price) * 100)
              : 0);

          if (discount > 0) discounts.push(discount);
        }
      });
    });

    return discounts.length ? Math.max(...discounts) : 0;
  };
  const maxAvailableDiscount = useMemo(() => {
    if (!Items?.length) return 0;

    return Math.max(...Items.map(getMaxDiscount));
  }, [Items]);
  const discountSteps = useMemo(() => {
    if (!maxAvailableDiscount) return [];

    const steps = [];

    for (let d = 10; d <= maxAvailableDiscount; d += 10) {
      steps.push(d);
    }

    return steps;
  }, [maxAvailableDiscount]);

  //Product Type
  const DefaultIcon = Package;

  const handleProductTypeClick = (type) => {
    setFilters((prev) => ({
      ...prev,
      productType: prev.productType === type ? null : type,
    }));
  };
//   const productTypes = useMemo(() => {
//     const types = new Set();
//     Items.forEach((item) => {
//       if (item.productType) {
//         types.add(item.productType);
//       }
//     });
//     return Array.from(types);
//   }, [Items]);
const productTypes = useMemo(() => {
  const types = new Set();

  Items.forEach((item) => {
    if (item.productType) {
      types.add(item.productType);
    }
  });

  return [...Array.from(types)];
}, [Items]);

  return (
    <div
      className="
    bg-white
    border border-gray-200
    rounded-sm
    shadow-sm
    sticky top-20
    h-[calc(100vh-6rem)]
    overflow-y-auto
    sm:p-2 p-1
    filter-scroll
  "
    >
      <h3 className="sm:flex hidden text-lg font-semibold mb-4">Filters</h3>

      {/* PRODUCT TYPE */}
      <div className="sm:mb-8 mb-4">
        <div className="flex items-center justify-between mb-3">
         <h4 className="font-semibold text-[0.6rem] sm:text-sm uppercase tracking-wide text-gray-700">
            Product Type
          </h4>

          {filters.productType && (
            <button
              onClick={() => updateFilter("productType", "")}
              className="text-xs text-violet-600 hover:underline"
            >
              Clear
            </button>
          )}
        </div>

      <div className="grid grid-cols-2 gap-2">
  {productTypes.map((type) => {
    const isActive =
      type === "All"
        ? !filters.productType
        : filters.productType === type;

    const config = productTypeConfig[type] || {};
    const Icon = config.icon || DefaultIcon;

    return (
      <button
        key={type}
        onClick={() => handleProductTypeClick(type)}
        className={`
          group
          flex items-center gap-2
          px-3 py-2
          rounded-sm
          border
          transition-all duration-200
          ${
            isActive
              ? "bg-violet-600 text-white border-violet-600 shadow-md"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
          }
        `}
      >
        <Icon
          size={16}
          className={`
            transition-colors duration-200
            ${
              isActive
                ? "text-white"
                : config.color || "text-gray-500"
            }
          `}
        />

        <span className="text-xs font-medium">
          {type}
        </span>
      </button>
    );
  })}
</div>

      </div>

      {/* CATEGORY */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-[0.6rem] sm:text-sm uppercase tracking-wide text-gray-700">
            Categories
          </h4>

          {filters.category && (
            <button
              onClick={() => updateFilter("category", "")}
              className="text-xs text-violet-600 hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 max-h-150 overflow-y-auto pr-1">
          {filteredCategories.map((cat) => {
            const isActive = filters.category === cat._id;

            return (
              <button
                key={cat._id}
                onClick={() => handleCategoryClick(cat._id)}
                className={`
            group
            flex items-center gap-3
            px-3 py-2
            rounded-md
            text-sm
            transition-all duration-200
            border
            ${
              isActive
                ? "bg-violet-50 border-violet-500 text-violet-700"
                : "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300"
            }
          `}
              >
                {/* IMAGE */}
                <div
                  className={`
            w-8 h-8
            rounded-md
            overflow-hidden
            border
            ${isActive ? "border-gray-300" : "border-gray-200"}
          `}
                >
                  <img
                    src={cat?.image?.url}
                    alt={cat.categoryName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* NAME */}
                <span className="flex-1 text-left">{cat.categoryName}</span>

                {/* CHECK INDICATOR */}
                <div
                  className={`
              w-4 h-4 rounded-full border
              flex items-center justify-center
              ${
                isActive ? "border-violet-600 bg-violet-600" : "border-gray-300"
              }
            `}
                >
                  {isActive && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
              </button>
            );
          })}
          {categories.length > 6 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-gray-500 mt-2 hover:text-gray-700"
            >
              {expanded ? "Show Less" : "Show More"}
            </button>
          )}
        </div>
      </div>

      {/* PRICE FILTER */}
      <div className="mb-4 sm:mb-8">
        <h4 className="font-semibold text-[0.6rem] sm:text-sm uppercase tracking-wide text-gray-700 mb-4">
          Price Range
        </h4>

        {/* Display Values */}
        <div className="flex justify-between text-xs text-gray-600 mb-3">
          <span>₹{priceRange.min}</span>
          <span>₹{priceRange.max}</span>
        </div>

        {/* Min Slider */}
        <input
          type="range"
          min={prices[0]}
          max={prices[1]}
          value={priceRange.min}
          onChange={(e) =>
            setPriceRange((prev) => ({
              ...prev,
              min: Math.min(Number(e.target.value), prev.max - 1),
            }))
          }
          className="w-full accent-violet-600"
        />

        {/* Max Slider */}
        <input
          type="range"
          min={prices[0]}
          max={prices[1]}
          value={priceRange.max}
          onChange={(e) =>
            setPriceRange((prev) => ({
              ...prev,
              max: Math.max(Number(e.target.value), prev.min + 1),
            }))
          }
          className="w-full accent-violet-600 mt-2"
        />

        {/* Quick Presets */}
        <div className="mt-2">
          <h4 className="text-[0.6rem]  sm:text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Quick Filters
          </h4>

          <div className="grid grid-cols-2 gap-2">
            {pricePresets.map((preset) => {
              const isActive = priceRange.max === preset.value;

              return (
                <button
                  key={preset.value}
                  onClick={() => {
                    if (isActive) {
                      // Reset
                      setPriceRange({ min: prices[0], max: prices[1] });

                      setFilters((prev) => ({
                        ...prev,
                        minPrice: prices[0],
                        maxPrice: prices[1],
                      }));
                    } else {
                      setPriceRange({
                        min: prices[0],
                        max: preset.value,
                      });

                      setFilters((prev) => ({
                        ...prev,
                        minPrice: prices[0],
                        maxPrice: preset.value,
                      }));
                    }
                  }}
                  className={`
  relative
  text-xs font-medium
  px-4 py-2
  rounded-full
  transition-all duration-300
  border
  backdrop-blur-sm
  ${
    isActive
      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white border-transparent shadow-md scale-105"
      : "bg-white/70 text-gray-700 border-gray-300 hover:border-violet-400 hover:text-violet-600 hover:shadow-sm"
  }
`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear */}
        <button
          onClick={() =>
            setPriceRange({
              min: prices[0],
              max: prices[1],
            })
          }
          className="mt-4 w-full flex px-3 justify-end text-xs text-red-500 hover:underline"
        >
          Reset Price
        </button>
      </div>

      {/* DISCOUNT FILTER */}
      <div className=" mb-4 sm:mb-8">
        <h4 className="text-[0.6rem] sm:text-sm font-semibold uppercase tracking-wide text-gray-700 mb-4">
          Discount
        </h4>

        <div className="grid grid-cols-2 gap-2">
          {discountSteps.map((d) => {
            const isActive = filters.discount === d;

            return (
              <button
                key={d}
                onClick={() => handleDiscountClick(d)}
                className={`
          text-xs font-semibold
          px-3 py-2 rounded-md
          border transition-all duration-200
          ${
            isActive
              ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-transparent shadow-md"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }
        `}
              >
                {d}%+
              </button>
            );
          })}
        </div>

        {filters.discount && (
          <button
            onClick={() => handleDiscountClick(filters.discount)}
            className="mt-3 text-xs text-red-500 hover:underline"
          >
            Clear Discount
          </button>
        )}
      </div>

      {/* RESET */}

      <button
        onClick={resetFilters}
        className="
    group w-full
   hidden sm:flex items-center justify-center gap-2
    py-2.5
    text-sm font-semibold
    rounded-md
    border border-gray-300
    bg-white
    text-gray-700
    transition-all duration-200
    hover:bg-gray-50
    hover:border-gray-400
    active:scale-[0.98]
  "
      >
        <RotateCcw
          size={16}
          className="transition-transform duration-300 group-hover:rotate-180"
        />
        Reset Filters
      </button>
    </div>
  );
};
