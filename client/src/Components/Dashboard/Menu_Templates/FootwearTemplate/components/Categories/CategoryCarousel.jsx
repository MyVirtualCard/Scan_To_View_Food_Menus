import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ImageOff, ArrowUpRight, Footprints } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../FootwearTheme";

const CategoryCarousel = ({ Categories = [], Shop = {} }) => {
  const theme = useTheme();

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

  const buildPath = (path = "/") => {
    if (isPlatformDomain && username) {
      return `/${username}${path}`;
    }

    return path;
  };

  if (!Categories?.length) return null;

  const primary = theme?.primary || "#5B0A8B";
  const primarySoft = theme?.primarySoft || "#F0E7FA";
  const pageBackground = theme?.pageBackground || "#FAF8FF";
  const surface = theme?.surface || "#FFFFFF";
  const textColor = theme?.text || "#21182B";
  const mutedColor = theme?.textMuted || "#756B80";
  const borderColor = theme?.border || "#E7DDF0";
  const cardRadius = theme?.radius?.lg || 18;
  const cardShadow = theme?.shadow?.card || "0 4px 18px rgba(75,25,110,0.05)";

  return (
    <section
      aria-label="Footwear categories"
      className="w-full overflow-hidden"
      style={{ backgroundColor: pageBackground }}
    >
      <div className="mx-auto w-full max-w-[1500px] px-3 py-7 sm:px-5 sm:py-9 lg:px-8 lg:py-12">
        {/* Section heading */}
        <div className="mb-5 flex items-end justify-between gap-3 sm:mb-7">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span
                className="h-[2px] w-6 rounded-full"
                style={{ backgroundColor: primary }}
              />
              <span
                className="text-[10px] font-extrabold uppercase tracking-[0.2em] sm:text-xs"
                style={{ color: primary }}
              >
                Find your fit
              </span>
            </div>

            <h2
              className="text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl"
              style={{ color: textColor }}
            >
              Shop by category
            </h2>

            <p
              className="mt-1.5 max-w-md text-xs leading-5 sm:text-sm"
              style={{ color: mutedColor }}
            >
              Discover footwear for every step, style and occasion.
            </p>
          </div>

          <Link
            to={buildPath("/categories")}
            className="group inline-flex shrink-0 items-center gap-2 pb-1 text-xs font-bold sm:text-sm"
            style={{ color: primary }}
          >
            <span className="hidden sm:inline">Explore all</span>

            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md"
              style={{
                backgroundColor: surface,
                borderColor,
              }}
            >
              <ArrowUpRight size={17} />
            </span>
          </Link>
        </div>

        {/* Category carousel */}
        <div
          className="hide-scrollbar flex gap-3 overflow-x-auto scroll-smooth pb-3 pt-1 sm:gap-5 lg:gap-6"
          style={{ scrollbarWidth: "none" }}
        >
          {Categories.map((cat, index) => {
            const imageUrl =
              cat?.ImageType === "Paste_Image_Address"
                ? cat?.ImageAddress
                : cat?.image?.url;

            const categoryName = cat?.categoryName || "Footwear";
            const categorySlug = cat?.slug || cat?._id;

            return (
              <Link
                key={cat?._id || categorySlug || index}
                to={buildPath(`/category/${categorySlug}`)}
                className="group block w-[138px] shrink-0 outline-none sm:w-[170px] lg:w-[195px]"
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                  }}
                  className="relative aspect-[4/4.6] w-full overflow-hidden"
                  style={{
                    backgroundColor: primarySoft,
                    borderRadius: cardRadius,
                    boxShadow: cardShadow,
                  }}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={`${categoryName} footwear`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center gap-2"
                      style={{ color: primary }}
                    >
                      <Footprints size={34} strokeWidth={1.3} />
                      <ImageOff size={15} strokeWidth={1.5} />
                    </div>
                  )}

                  {/* Image overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

                  {/* Category label */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                    {/* <span className="mb-1 inline-flex rounded-full bg-white/90 px-2 py-1 text-[8px] font-extrabold uppercase tracking-wider text-purple-900 backdrop-blur-sm sm:text-[9px]">
                      Footwear collection
                    </span> */}

                    <h3 className="line-clamp-2 text-sm font-extrabold leading-5 text-white drop-shadow sm:text-base">
                      {categoryName}
                    </h3>
                  </div>

                  {/* Hover arrow */}
                  <div
                    className="absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    style={{ color: primary }}
                  >
                    <ArrowUpRight size={16} />
                  </div>
                </motion.div>

                {/* Category footer */}
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3
                      className="truncate text-xs font-extrabold sm:text-sm"
                      style={{ color: textColor }}
                    >
                      {categoryName}
                    </h3>
                    <p
                      className="mt-0.5 text-[10px] font-medium sm:text-xs"
                      style={{ color: mutedColor }}
                    >
                      Explore collection
                    </p>
                  </div>

                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1"
                    style={{
                      backgroundColor: primarySoft,
                      color: primary,
                    }}
                  >
                    <ChevronRight size={15} />
                  </span>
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
