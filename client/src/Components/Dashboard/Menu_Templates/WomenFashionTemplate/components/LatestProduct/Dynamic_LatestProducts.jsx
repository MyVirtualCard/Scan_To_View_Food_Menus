import React, { useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { useFashionTheme } from "../../FashionTheme";
import ProductCard from "./ProductCard";
import FashionProductCard from "./FashionProductCard";

const Dynamic_LatestProducts = ({
  Items = [],
  Categories = [],
  Shop = {},
  title = "Latest Arrivals",
  subtitle = "Fresh styles, thoughtfully selected for your wardrobe.",
  limit = 10,
}) => {
  const theme = useFashionTheme();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const products = useMemo(() => {
    return [...(Array.isArray(Items) ? Items : [])]
      .sort((a, b) => new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0))
      .slice(0, limit);
  }, [Items, limit]);

  const primary = theme?.primary || "#B94B70";
  const pageBackground = theme?.pageBackground || "#FFF5F7";
  const surface = theme?.surface || "#FFFFFF";
  const textColor = theme?.heroText || "#292431";
  const mutedColor = theme?.textMuted || "#77717A";

  const username = Shop?.shopUsername || Shop?.username || "";

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isPlatformDomain = [
    "localhost",
    "127.0.0.1",
    "onlineshop4u.in",
  ].includes(hostname);

  const buildPath = (path) => {
    if (isPlatformDomain && username) {
      return `/${username}${path}`;
    }

    return path || "/";
  };

  const canScroll = products.length > 1;

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction * Math.max(scrollRef.current.clientWidth * 0.75, 260),
      behavior: "smooth",
    });
  };

  if (!products.length) return null;

  return (
    <section
      aria-label={title}
      className="w-full"
      style={{ backgroundColor: pageBackground }}
    >
      <div
        className="
          mx-auto w-full max-w-8xl
          px-2 py-4
          sm:px-4 sm:py-4
          lg:px-6 lg:py-5
          xl:px-10
        "
      >
        {/* Editorial heading */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div className="min-w-0">
            <span
              className="
                mb-2 inline-flex items-center
                gap-2 text-[10px]
                font-bold uppercase
                tracking-[0.22em]
                sm:text-xs
              "
              style={{ color: primary }}
            >
              <Sparkles size={14} />
              The latest edit
            </span>

            <h2
              className="
                font-serif text-2xl
                font-semibold tracking-tight
                sm:text-3xl lg:text-4xl
              "
              style={{ color: textColor }}
            >
              {title}
            </h2>

            {subtitle && (
              <p
                className="
                  mt-2 max-w-lg
                  text-xs leading-6
                  sm:text-sm
                "
                style={{ color: mutedColor }}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* View all */}
          <button
            type="button"
            onClick={() => navigate(buildPath("/products"))}
            className="
              group inline-flex shrink-0
              items-center gap-2
              pb-1 text-xs font-semibold
              transition-colors sm:text-sm
            "
            style={{ color: primary }}
          >
            <span className="hidden sm:inline">View all</span>

            <span
              className="
                flex h-9 w-9 items-center
                justify-center rounded-full
                border transition-all duration-300
                group-hover:-translate-y-0.5
              "
              style={{
                backgroundColor: surface,
                borderColor: `${primary}35`,
              }}
            >
              <ArrowUpRight size={17} />
            </span>
          </button>
        </div>

        {/* Product rail */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="
              flex snap-x snap-mandatory
              gap-3 overflow-x-auto
              scroll-smooth
              pb-3 pt-1
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:gap-4
              lg:gap-5
            "
          >
            {products.map((item) => (
              <div
                key={item?._id}
                className="
                  w-[160px] shrink-0
                  snap-start
                  min-[380px]:w-[172px]
                  sm:w-[200px]
                  md:w-[210px]
                  lg:w-[230px]
                "
              >
                <FashionProductCard
                  item={item}
                  Categories={Categories}
                  Shop={Shop}
                />
              </div>
            ))}
          </div>

          {/* Desktop scroll controls */}
          {canScroll && (
            <div className="absolute -top-[54px] right-0 hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Scroll latest products left"
                onClick={() => scroll(-1)}
                className="
                  grid h-9 w-9 place-items-center
                  rounded-full border
                  transition-all duration-300
                  hover:-translate-y-0.5
                "
                style={{
                  backgroundColor: surface,
                  borderColor: `${primary}30`,
                  color: primary,
                }}
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                aria-label="Scroll latest products right"
                onClick={() => scroll(1)}
                className="
                  grid h-9 w-9 place-items-center
                  rounded-full border
                  transition-all duration-300
                  hover:-translate-y-0.5
                "
                style={{
                  backgroundColor: surface,
                  borderColor: `${primary}30`,
                  color: primary,
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile swipe hint */}
        {canScroll && (
          <p
            className="
              mt-2 text-center
              text-[10px] font-medium
              sm:hidden
            "
            style={{ color: mutedColor }}
          >
            Swipe to discover more styles
          </p>
        )}
      </div>
    </section>
  );
};

export default Dynamic_LatestProducts;
