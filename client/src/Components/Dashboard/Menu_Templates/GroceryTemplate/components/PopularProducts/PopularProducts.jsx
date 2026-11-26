import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Sparkles } from "lucide-react";
import ProductCard from "./ProductCard";

const shuffleProducts = (products = []) => {
  const shuffled = [...products];

  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

const PopularProducts = ({
  Items = [],
  DynamicStyling,
  Categories = [],
  Shop,
  title = "Popular Products",
  subtitle = "Discover products picked just for you",
  limit = 10,
}) => {
  const navigate = useNavigate();

  // Shuffle products when the component mounts or Items/limit changes
  const products = useMemo(() => {
    const validProducts = Array.isArray(Items)
      ? Items.filter((item) => item?._id)
      : [];

    return shuffleProducts(validProducts).slice(0, limit);
  }, [Items, limit]);

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#087443";

  const handleViewAll = () => {
    const username = Shop?.shopUsername || Shop?.username;

    if (username) {
      navigate(`/${username}/products`);
    }
  };

  if (!products.length) return null;

  return (
    <section
      className="mx-auto w-full max-w-8xl bg-white px-3 py-5 sm:px-5 sm:py-7 lg:px-7"
      aria-label={title}
    >
      {/* Section Header */}
      <div className="mb-4 flex items-end justify-between gap-3 sm:mb-6">
        <div className="min-w-0">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Sparkles size={13} style={{ color: primaryColor }} />
            <span
              className="text-[9px] font-extrabold uppercase tracking-[0.18em] sm:text-[10px]"
              style={{ color: primaryColor }}
            >
              Featured collection
            </span>
          </div>

          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-[10px] text-slate-700 sm:text-xs">
              {subtitle}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleViewAll}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700 sm:px-4 sm:text-xs"
        >
          View all
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Responsive Product Grid */}
      <div
        className="
          grid grid-cols-2
          gap-2
          min-[420px]:grid-cols-2
          sm:grid-cols-3 sm:gap-3
          md:grid-cols-4
          lg:grid-cols-6
          xl:grid-cols-6
          2xl:grid-cols-6
        "
      >
        {products.map((item) => (
          <div key={item._id} className="min-w-0 overflow-hidden rounded-xl">
            <ProductCard item={item} Categories={Categories} Shop={Shop} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;
