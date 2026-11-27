import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, ImageOff, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useFashionTheme } from "../../FashionTheme";

const CategoryCarousel = ({ Categories = [], Shop = {} }) => {
  const navigate = useNavigate();
  const theme = useFashionTheme();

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

  if (!Categories?.length) return null;

  const primary = theme?.primary || "#B94B70";
  const pageBackground = theme?.pageBackground || "#FFF5F7";
  const surface = theme?.surface || "#FFFFFF";
  const textColor = theme?.heroText || "#292431";
  const mutedColor = theme?.textMuted || "#77717A";

  return (
    <section
      aria-label="Fashion categories"
      className="w-full"
      style={{ backgroundColor: pageBackground }}
    >
      <div
        className="
          mx-auto w-full max-w-8xl
          px-2 py2
          sm:px-4 sm:py-5
          lg:px-8 lg:py-5
          xl:px-8
        "
      >
        {/* Editorial section heading */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div className="min-w-0">
            <span
              className="
                mb-2 block text-[10px]
                font-bold uppercase
                tracking-[0.24em]
                sm:text-xs
              "
              style={{ color: primary }}
            >
              The edit
            </span>

            <h2
              className="
                font-serif text-2xl
                font-semibold tracking-tight
                sm:text-3xl lg:text-4xl
              "
              style={{ color: textColor }}
            >
              Explore the collection
            </h2>

            <p
              className="
                mt-2 max-w-md
                text-xs leading-6
                sm:text-sm
              "
              style={{ color: mutedColor }}
            >
              Find your style, one collection at a time.
            </p>
          </div>

          <Link
            to={buildPath("/categories")}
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
                borderColor: `${primary}35`,
                backgroundColor: surface,
              }}
            >
              <ArrowUpRight size={17} />
            </span>
          </Link>
        </div>

        {/* Horizontal fashion category rail */}
        <div
          className="
            hide-scrollbar
            flex w-full gap-4
            overflow-x-auto
            scroll-smooth
            pb-3 pt-1
            sm:gap-5
            lg:gap-6
          "
        >
          {Categories.map((cat, index) => {
            const imageUrl =
              cat?.ImageType === "Paste_Image_Address"
                ? cat?.ImageAddress
                : cat?.image?.url;

            const categoryName = cat?.categoryName || "Collection";

            const categorySlug = cat?.slug || cat?._id;

            return (
              <Link
                key={cat?._id || categorySlug || index}
                to={buildPath(`/category/${categorySlug}`)}
                className="
                  group block w-[132px]
                  shrink-0 outline-none
                  sm:w-[160px]
                  lg:w-[190px]
                "
              >
                {/* Category image */}
                <motion.div
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                  }}
                  className="
                    relative aspect-[4/5]
                    w-full overflow-hidden
                    rounded-xl
                    sm:rounded-2xl
                  "
                  style={{
                    backgroundColor: `${primary}0D`,
                  }}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={categoryName}
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full w-full
                        object-cover
                        transition-transform
                        duration-700 ease-out
                        group-hover:scale-105
                      "
                    />
                  ) : (
                    <div
                      className="
                        flex h-full w-full
                        items-center justify-center
                      "
                      style={{ color: `${primary}80` }}
                    >
                      <ImageOff size={28} strokeWidth={1.4} />
                    </div>
                  )}

                  {/* Soft image overlay */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0
                      bg-gradient-to-t
                      from-black/25
                      via-transparent
                      to-white/10
                    "
                  />

                  {/* Small collection label */}
                  <div
                    className="
                      absolute bottom-3 left-3
                      rounded-full px-2.5 py-1
                      text-[9px] font-semibold
                      uppercase tracking-wider
                      backdrop-blur-md
                      sm:bottom-4 sm:left-4
                      sm:px-3 sm:py-1.5
                    "
                    style={{
                      backgroundColor: "rgba(255,255,255,0.88)",
                      color: textColor,
                    }}
                  >
                    Collection
                  </div>
                </motion.div>

                {/* Category title */}
                <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                  <h3
                    className="
                      line-clamp-2 min-w-0
                      text-xs font-semibold
                      leading-5
                      sm:text-sm
                    "
                    style={{ color: textColor }}
                  >
                    {categoryName}
                  </h3>

                  <ChevronRight
                    size={16}
                    className="
                      shrink-0
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                    style={{ color: primary }}
                  />
                </div>

                {/* Underline accent */}
                <div
                  className="
                    mt-2 h-px w-full
                    overflow-hidden
                  "
                  style={{ backgroundColor: `${primary}20` }}
                >
                  <div
                    className="
                      h-full w-0
                      transition-all duration-500
                      group-hover:w-full
                    "
                    style={{ backgroundColor: primary }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryCarousel;
