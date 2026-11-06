import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, ImageOff } from "lucide-react";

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

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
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
        <div
          className="
            hide-scrollbar flex gap-4 overflow-x-auto
            scroll-smooth pb-3
            sm:gap-6
            lg:justify-start lg:gap-20
          "
        >
          {Categories.map((cat) => {
            const imageUrl =
              cat.ImageType === "Paste_Image_Address"
                ? cat.ImageAddress
                : cat.image?.url;

            return (
              <Link
                to={`/${Shop?.shopUsername}/category/${cat.slug}`}
                key={cat._id}
                className="
                  group flex w-[78px] shrink-0
                  flex-col items-center text-center
                  sm:w-[96px]
                  lg:w-[105px]
                "
              >
                {/* Category Image */}
                <div
                  className="
                    relative mb-0
                    aspect-square w-full
                    overflow-hidden rounded-full
                    border border-[#edf2e8]
                    bg-[#f5f8ef]
                    p-1
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:shadow-lg
                  "
                  style={{
                    "--category-color": primaryColor,
                  }}
                >
                  <div className="h-full w-full overflow-hidden rounded-sm bg-white">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={cat.categoryName}
                        loading="lazy"
                        className="
                          h-full w-full rounded-sm
                          object-fit
                          transition-transform duration-500
                          group-hover:scale-105
                        "
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-300">
                        <ImageOff size={24} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Category Name */}
                <span
                  className="
                    line-clamp-2 w-full pt-1
                    text-[11px] font-semibold
                    leading-4 text-gray-900
                    transition-colors duration-300
                    group-hover:text-green-700
                    sm:text-sm
                  "
                  style={{
                    "--category-color": primaryColor,
                  }}
                >
                  {cat.categoryName}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryCarousel;
