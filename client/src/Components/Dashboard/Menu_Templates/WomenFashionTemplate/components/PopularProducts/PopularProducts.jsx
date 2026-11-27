import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

import FashionProductCard from "./FashionProductCard";
import { useFashionTheme } from "../../FashionTheme";

const PopularProducts = ({
  Items = [],
  DynamicStyling,
  Categories = [],
  Shop,
  title = "Popular Products",
  subtitle = "Pieces you'll love, styles worth keeping.",
  limit = 10,
}) => {
  const navigate = useNavigate();
  const fashionTheme = useFashionTheme();

  const theme = fashionTheme?.product || fashionTheme || {};

  const colors = {
    background: theme.pageBackground || theme.background || "#FFF8FA",

    surface: theme.surface || "#FFFFFF",

    primary:
      theme.primary ||
      DynamicStyling?.topNavbar?.navbarStyle?.primary ||
      DynamicStyling?.primary ||
      "#B84C68",

    primaryHover: theme.primaryHover || "#963B55",

    text: theme.text || "#29232A",

    muted: theme.muted || "#8A7480",

    border: theme.border || "#F0DDE4",

    accentSoft: theme.surfaceSoft || theme.accentSoft || "#FCEAF0",
  };

  // Preserve the supplied product order.
  // Avoid random sorting: products should not jump on rerender.
  const products = useMemo(() => {
    const validProducts = Array.isArray(Items)
      ? Items.filter((item) => item?._id)
      : [];

    return validProducts.slice(0, Math.max(0, limit));
  }, [Items, limit]);

  const handleViewAll = () => {
    const username = Shop?.shopUsername || Shop?.username;

    if (!username) return;

    navigate(`/${username}/products`);
  };

  if (!products.length) return null;

  return (
    <section
      aria-label={title}
      className="relative w-full overflow-hidden py-2 sm:py-4 lg:py-6"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {/* Soft fashion editorial background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
        style={{
          backgroundColor: colors.accentSoft,
          opacity: 0.55,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full blur-3xl"
        style={{
          backgroundColor: colors.accentSoft,
          opacity: 0.35,
        }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-8">
        {/* Editorial section header */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8 lg:mb-10">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span
                className="h-px w-6 sm:w-9"
                style={{ backgroundColor: colors.primary }}
              />

              <span
                className="text-[9px] font-bold uppercase tracking-[0.22em] sm:text-[10px]"
                style={{ color: colors.primary }}
              >
                The style edit
              </span>

              <Sparkles
                size={12}
                strokeWidth={1.7}
                style={{ color: colors.primary }}
              />
            </div>

            <h2
              className="text-[23px] font-semibold leading-tight tracking-[-0.04em] sm:text-3xl lg:text-4xl"
              style={{
                color: colors.text,
                fontFamily: "Georgia, 'Times New Roman', serif",
              }}
            >
              {title}
            </h2>

            {subtitle && (
              <p
                className="mt-2 max-w-xl text-[11px] leading-relaxed sm:text-sm"
                style={{ color: colors.muted }}
              >
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleViewAll}
            className="
              group inline-flex shrink-0 items-center gap-2
              rounded-full border px-3.5 py-2.5
              text-[10px] font-semibold
              transition-all duration-300
              hover:-translate-y-0.5
              sm:px-5 sm:py-3 sm:text-xs
            "
            style={{
              color: colors.primary,
              borderColor: colors.border,
              backgroundColor: colors.surface,
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.backgroundColor = colors.primary;
              event.currentTarget.style.color = "#FFFFFF";
              event.currentTarget.style.borderColor = colors.primary;
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.backgroundColor = colors.surface;
              event.currentTarget.style.color = colors.primary;
              event.currentTarget.style.borderColor = colors.border;
            }}
          >
            <span>View all</span>

            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </button>
        </div>

        {/* Fashion product grid */}
        <div
          className="
            grid grid-cols-2
            gap-x-2.5 gap-y-5
            min-[480px]:gap-x-3
            sm:grid-cols-3 sm:gap-x-4 sm:gap-y-7
            lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9
            xl:grid-cols-5
          "
        >
          {products.map((item, index) => (
            <div
              key={item._id}
              className="min-w-0"
              style={{
                animationDelay: `${Math.min(index, 8) * 50}ms`,
              }}
            >
              <FashionProductCard
                item={item}
                Categories={Categories}
                Shop={Shop}
              />
            </div>
          ))}
        </div>

        {/* Minimal bottom divider */}
        <div
          className="mt-8 h-px w-full sm:mt-11"
          style={{
            backgroundColor: colors.border,
          }}
        />
      </div>
    </section>
  );
};

export default PopularProducts;
