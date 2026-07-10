import React, { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { OffersProductCard } from "../ProductCardDesigns/OffersProductCard";
import { Loader, SplineIcon } from "lucide-react";

const Top_Picks = () => {
  const { Shop, Items, Categories, mobileNavbarStyle } = useOutletContext();
  const getDiscount = (item) => {
    let maxDiscount = 0;

    // ✅ CASE 1: Simple product (Electronics / Grocery direct)
    if (item.price && item.offerPrice) {
      if (item.offerPrice < item.price) {
        const d = Math.round(
          ((item.price - item.offerPrice) / item.price) * 100,
        );
        maxDiscount = Math.max(maxDiscount, d);
      }
    }

    // ✅ CASE 2: Flat variants (Grocery / Electronics variants)
    if (Array.isArray(item.variants)) {
      item.variants.forEach((v) => {
        if (v.price && v.offerPrice && v.offerPrice < v.price) {
          const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
          maxDiscount = Math.max(maxDiscount, d);
        }
      });
    }

    // ✅ CASE 3: Clothing (variants + colors)
    if (Array.isArray(item.footwearVariants)) {
      item.footwearVariants.forEach((v) => {
        if (Array.isArray(v.colors)) {
          v.colors.forEach((c) => {
            if (c.price && c.offerPrice && c.offerPrice < c.price) {
              const d = Math.round(((c.price - c.offerPrice) / c.price) * 100);
              maxDiscount = Math.max(maxDiscount, d);
            }
          });
        }
      });
    }

    // ✅ CASE 4: Footwear (footwearVariants)
    if (Array.isArray(item.sizes)) {
      item.sizes.forEach((v) => {
        if (v.price && v.offerPrice && v.offerPrice < v.price) {
          const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
          maxDiscount = Math.max(maxDiscount, d);
        }

        if (Array.isArray(v.colors)) {
          v.colors.forEach((c) => {
            if (c.price && c.offerPrice && c.offerPrice < c.price) {
              const d = Math.round(((c.price - c.offerPrice) / c.price) * 100);
              maxDiscount = Math.max(maxDiscount, d);
            }
          });
        }
      });
    }
        // ✅ CASE 2: Flat variants (Electronics variants)
    if (Array.isArray(item.electronicsVariants)) {
      item.electronicsVariants.forEach((v) => {
        if (v.price && v.offerPrice && v.offerPrice < v.price) {
          const d = Math.round(((v.price - v.offerPrice) / v.price) * 100);
          maxDiscount = Math.max(maxDiscount, d);
        }
      });
    }

    return maxDiscount;
  };
  const availableTypes = useMemo(() => {
    return [...new Set(Items.map((i) => i.productType).filter(Boolean))];
  }, [Items]);
  const [activeType, setActiveType] = React.useState("All");
  const ITEMS_PER_PAGE = 10;
  const [visibleCount, setVisibleCount] = React.useState(ITEMS_PER_PAGE);
  const topPicks = useMemo(() => {
    return Items.map((item) => ({
      ...item,
      discount: getDiscount(item),
    }))
      .filter((item) => item.discount > 0)
      .filter((item) =>
        activeType === "All" ? true : item.productType === activeType,
      )
      .sort((a, b) => b.discount - a.discount);
  }, [Items, activeType]);
  const visibleItems = topPicks.slice(0, visibleCount);
  console.log(mobileNavbarStyle);
  return (
    <>
      <div className="px-3 py-4">
        <div className="mb-3">
          <h2 className="text-xl font-bold text-gray-900">
            🔥 Top Deals for You
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Grab the biggest discounts across categories before they’re gone
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto mb-4">
          {/* ALL */}
          <button
            onClick={() => setActiveType("All")}
            className={`px-3 py-1 text-xs rounded-full border border-gray-600 ${
              activeType === "All"
                ? "border-transparent"
                : "bg-white text-gray-500"
            }`}
            style={
              activeType === "All"
                ? {
                    backgroundColor: mobileNavbarStyle?.backgroundColor,
                    color: mobileNavbarStyle?.color,
                  }
                : {}
            }
          >
            All
          </button>

          {/* TYPES */}
          {availableTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
             
                    className={`px-3 py-1 text-xs rounded-full border ${
              activeType === "All"
                ? "border border-gray-500"
                : "bg-white text-gray-700"
            }`}
            style={
              activeType === type
                ? {
                    backgroundColor: mobileNavbarStyle?.backgroundColor,
                    color: mobileNavbarStyle?.color,
                  }
                : {}
            }
            >
              {type}
            </button>
          ))}
        </div>

        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {visibleItems.map((item) => {
            return (
              <div key={item._id}>
                <OffersProductCard
                  key={item._id}
                  item={item}
                  navbarStyling={mobileNavbarStyle}
                  Categories={Categories}
                  Shop={Shop}
                />
              </div>
            );
          })}
        </div>
        {visibleCount < topPicks.length && (
          <div className="flex flex-col items-center place-items-center justify-center mt-6 gap-2 w-full">
            <button
              onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
              className="px-6 py-2 text-sm font-semibold rounded-full text-blue-600 hover:opacity-90 transition flex justify-center place-items-center gap-2"
            >
              Load More Deals <Loader />
            </button>

            <p className="text-xs text-gray-500">
              Showing {visibleItems.length} of {topPicks.length} deals
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Top_Picks;
