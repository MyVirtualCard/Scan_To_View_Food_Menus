import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, ImageOff } from "lucide-react";
import { motion } from "framer-motion";
const CategoryCarousel = ({ Categories, Shop }) => {
  let navigate = useNavigate();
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

  const primaryColor = Shop?.theme?.core?.primary || "#087443";

  return (
    <section className="w-full bg-white px-1 py-2 sm:px-2 sm:py-2 lg:px-2">
      <div className="mx-auto max-w-8xl  px-1 py-4 sm:px-5 sm:py-5 lg:px-7">
        {/* Section Header */}
        <div className="mb-5 flex items-center justify-between sm:mb-6">
          <div>
            <span
              className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: primaryColor }}
            >
              Explore our collection
            </span>

            <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Shop by Category
            </h2>

            <p className="mt-1 text-xs text-gray-600 sm:text-sm">
              Discover products for your everyday needs
            </p>
          </div>

          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-50"
            onClick={() => navigate(buildPath("/categories"))}
            style={{ color: primaryColor }}
          >
            <ChevronRight size={19} />
          </span>
        </div>

        {/* Category Scroll */}
        <div className="relative w-full">
          <div
            className="
      hide-scrollbar
      flex
      gap-4
      overflow-x-auto
      scroll-smooth
      px-1
      pb-5
      pt-2
      sm:gap-6
      lg:gap-20
    "
          >
            {Categories.map((cat, index) => {
              const imageUrl =
                cat.ImageType === "Paste_Image_Address"
                  ? cat.ImageAddress
                  : cat.image?.url;

              return (
                <Link
                  to={`/${Shop?.shopUsername}/category/${cat.slug}`}
                  key={cat._id}
                  className="
            group
            flex
            w-[78px]
            shrink-0
            flex-col
            items-center
            text-center
            outline-none
            sm:w-[92px]
            lg:w-[104px]
          "
                  style={{
                    animationDelay: `${index * 60}ms`,
                  }}
                >
                  {/* Category Image */}
                  <motion.div
                    className="
              relative
              mb-2
              aspect-square
              w-full
              rounded-full
            "
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                    }}
                  >
                    {/* Soft colored glow */}
                    <div
                      className="
                absolute
                inset-0
                rounded-full
                opacity-0
                blur-xl
                transition-opacity
                duration-300
                group-hover:opacity-30
              "
                      style={{
                        backgroundColor: primaryColor,
                      }}
                    />

                    {/* Outer border */}
                    <div
                      className="
                relative
                h-full
                w-full
                rounded-full
                border
                p-[4px]
                transition-all
                duration-300
                group-hover:border-transparent
                group-hover:shadow-[0_8px_22px_rgba(34,90,45,0.15)]
              "
                      style={{
                        borderColor: `${primaryColor}30`,
                        backgroundColor: "#f1f7e9",
                      }}
                    >
                      {/* Image surface */}
                      <div
                        className="
                  relative
                  h-full
                  w-full
                  overflow-hidden
                  rounded-full
                  bg-white
                  ring-1
                  ring-white/80
                "
                      >
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={cat.categoryName}
                            loading="lazy"
                            decoding="async"
                            className="
                      h-full
                      w-full
                      rounded-full
                      object-cover
                      transition-transform
                      duration-500
                      ease-out
                      group-hover:scale-110
                    "
                          />
                        ) : (
                          <div
                            className="
                      flex
                      h-full
                      w-full
                      items-center
                      justify-center
                      rounded-full
                      text-slate-300
                    "
                            style={{
                              backgroundColor: `${primaryColor}08`,
                            }}
                          >
                            <ImageOff size={24} strokeWidth={1.5} />
                          </div>
                        )}

                        {/* Image overlay */}
                        <div
                          className="
                    pointer-events-none
                    absolute
                    inset-0
                    rounded-full
                    bg-gradient-to-tr
                    from-black/[0.04]
                    via-transparent
                    to-white/20
                    opacity-70
                  "
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Category Name */}
                  <span
                    className="
              w-full
              line-clamp-2
              px-0.5
              text-[11px]
              font-bold
              leading-[1.35]
              tracking-[-0.01em]
              transition-colors
              duration-300
              sm:text-xs
              lg:text-[13px]
            "
                    style={{
                      color: "#334638",
                    }}
                  >
                    {cat.categoryName}
                  </span>

                  {/* Active hover indicator */}
                  <span
                    className="
              mt-1.5
              h-[3px]
              w-0
              rounded-full
              transition-all
              duration-300
              group-hover:w-5
            "
                    style={{
                      backgroundColor: primaryColor,
                    }}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryCarousel;
