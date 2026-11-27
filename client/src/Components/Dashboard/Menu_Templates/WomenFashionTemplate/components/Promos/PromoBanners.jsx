import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import { useFashionTheme } from "../../FashionTheme";

import "swiper/css";
import "swiper/css/pagination";
import "./PromoBanners.css";

const getCategoryImage = (category) => {
  if (
    category?.BannerImageType === "Paste_Image_Address" &&
    category?.BannerImageAddress
  ) {
    return category.BannerImageAddress;
  }

  return (
    category?.banner?.[0]?.url ||
    category?.BannerImageAddress ||
    category?.ImageAddress ||
    category?.image?.url ||
    ""
  );
};

const getFashionDescription = (name = "") => {
  const value = name.toLowerCase();

  if (value.includes("dress")) return "Elegant silhouettes for every occasion.";

  if (value.includes("women")) return "Discover refined styles made for you.";

  if (value.includes("men")) return "Modern essentials with effortless style.";

  if (value.includes("footwear") || value.includes("shoe"))
    return "Step into comfort and contemporary style.";

  if (value.includes("bag") || value.includes("handbag"))
    return "The finishing touch to every outfit.";

  if (value.includes("jewel") || value.includes("accessor"))
    return "Beautiful details that make a statement.";

  if (value.includes("ethnic") || value.includes("traditional"))
    return "Celebrate timeless elegance and tradition.";

  if (value.includes("western"))
    return "Fresh silhouettes for your everyday wardrobe.";

  if (value.includes("beauty") || value.includes("cosmetic"))
    return "Little luxuries for your daily ritual.";

  if (value.includes("watch")) return "Classic details, made to stand out.";

  return `Explore our ${name.toLowerCase()} edit and find your new favourite.`;
};

const PromoBanners = ({ Shop = {}, Categories = [] }) => {
  const swiperRef = useRef(null);
  const theme = useFashionTheme();

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : true,
  );

  const [reducedMotion, setReducedMotion] = useState(false);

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

  // Responsive viewport
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(media.matches);
    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  // Accessibility: respect reduced motion
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    setReducedMotion(media.matches);
    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  // Prepare fashion collection banners
  const banners = useMemo(() => {
    return Categories.filter(
      (category) =>
        category?.showCategory !== false && getCategoryImage(category),
    ).map((category) => ({
      id: category?._id || category?.categoryName,
      name: category?.categoryName || "Collection",
      slug: category?.slug || category?._id,
      description: getFashionDescription(category?.categoryName || ""),
      image: getCategoryImage(category),
      count: category?.items?.length || 0,
    }));
  }, [Categories]);

  if (!banners.length) return null;

  const slidesPerView = isMobile ? 1 : 2;
  const isCarousel = banners.length > slidesPerView;

  const autoplayConfig =
    !isMobile && isCarousel && !reducedMotion
      ? {
          delay: 6500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
          waitForTransition: true,
        }
      : false;

  return (
    <section
      aria-label="Fashion collection campaigns"
      className="fashion-promo-section w-full"
      style={{ backgroundColor: pageBackground }}
    >
      <div
        className="
          mx-auto w-full max-w-8xl          px-2 py-4
          sm:px-2 sm:py-4
          lg:px-5 lg:py-5
          xl:px-10
        "
      >
        {/* Editorial header */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div className="min-w-0">
            <div
              className="
                mb-3 inline-flex items-center
                gap-2 text-[10px]
                font-bold uppercase
                tracking-[0.22em]
                sm:text-xs
              "
              style={{ color: primary }}
            >
              <Sparkles size={14} />
              The seasonal edit
            </div>

            <h2
              className="
                font-serif text-2xl
                font-semibold tracking-tight
                sm:text-3xl lg:text-4xl
              "
              style={{ color: textColor }}
            >
              Discover your
              <span style={{ color: primary }}> next favourite.</span>
            </h2>

            <p
              className="
                mt-2 max-w-lg
                text-xs leading-6
                sm:text-sm
              "
              style={{ color: mutedColor }}
            >
              A considered collection of styles for every mood and moment.
            </p>
          </div>

          <div
            className="
              hidden shrink-0 items-center
              gap-3 border-l pl-4
              sm:flex
            "
            style={{ borderColor: `${primary}25` }}
          >
            <span className="font-serif text-3xl" style={{ color: primary }}>
              {String(banners.length).padStart(2, "0")}
            </span>

            <span
              className="
                max-w-[70px] text-[9px]
                font-semibold uppercase
                leading-4 tracking-wider
              "
              style={{ color: mutedColor }}
            >
              Curated collections
            </span>
          </div>
        </div>

        {/* Campaign carousel */}
        <div className="fashion-promo-carousel relative">
          <Swiper
            modules={[Autoplay, Pagination, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onBeforeDestroy={() => {
              swiperRef.current = null;
            }}
            slidesPerView={slidesPerView}
            slidesPerGroup={1}
            spaceBetween={isMobile ? 14 : 22}
            speed={reducedMotion ? 0 : 700}
            rewind={isCarousel}
            watchOverflow
            grabCursor={isCarousel}
            allowTouchMove={isCarousel}
            touchStartPreventDefault={false}
            resistanceRatio={0.65}
            autoplay={autoplayConfig}
            pagination={
              isCarousel
                ? {
                    clickable: true,
                  }
                : false
            }
            className="fashion-promo-swiper"
          >
            {banners.map((banner, index) => {
              const productsLink = buildPath(
                `/products?category=${encodeURIComponent(banner.name)}`,
              );

              return (
                <SwiperSlide key={banner.id}>
                  <article
                    className="
                      fashion-promo-card
                      group relative isolate
                      flex min-h-[200px]
                      items-center overflow-hidden
                      rounded-md
                      sm:min-h-[300px]
                      lg:min-h-[310px]
                    "
                    style={{
                      backgroundColor: `${primary}0D`,
                    }}
                  >
                    {/* Campaign image */}
                    <img
                      src={banner.image}
                      alt={`${banner.name} fashion collection`}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      className="
                        absolute inset-0 z-0
                        h-full w-full
                        object-cover
                        object-[65%_center]
                        transition-transform
                        duration-700 ease-out
                        group-hover:scale-[1.03]
                      "
                    />

                    {/* Editorial image shade */}
                    <div
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute inset-0 z-[1]
                      "
                      style={{
                        background: `
                          linear-gradient(
                            90deg,
                            rgba(255,245,247,0.98) 0%,
                            rgba(255,245,247,0.90) 35%,
                            rgba(255,245,247,0.48) 58%,
                            rgba(255,245,247,0.04) 100%
                          )
                        `,
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute inset-0 z-[1]
                      "
                      style={{
                        background:
                          "linear-gradient(0deg, rgba(30,20,25,0.12), transparent 45%)",
                      }}
                    />

                    {/* Campaign content */}
                    <div
                      className="
                        relative z-10
                        w-[80%] max-w-[390px]
                        px-3 py-4
                        sm:w-[78%] sm:px-8
                        lg:px-8
                      "
                    >
                      <span
                        className="
                          text-[9px] font-bold
                          uppercase tracking-[0.2em]
                          sm:text-[10px]
                        "
                        style={{ color: primary }}
                      >
                        A style to remember
                      </span>

                      <h3
                        className="
                          mt-3 line-clamp-2
                          font-serif text-3xl
                          font-semibold leading-[1.05]
                          tracking-tight
                          sm:text-4xl
                          lg:text-[46px]
                        "
                        style={{ color: textColor }}
                      >
                        {banner.name}
                      </h3>

                      <p
                        className="
                          mt-3 max-w-[260px]
                          text-xs leading-6
                          sm:mt-4 sm:text-sm
                        "
                        style={{ color: textColor }}
                      >
                        {banner.description}
                      </p>

                      {banner.count > 0 && (
                        <p
                          className="
                            mt-3 text-[10px]
                            font-medium tracking-wide
                            sm:text-xs
                          "
                          style={{ color: mutedColor }}
                        >
                          {banner.count} styles to explore
                        </p>
                      )}

                      <Link
                        to={productsLink}
                        aria-label={`Explore ${banner.name}`}
                        className="
                          group/button mt-6
                          inline-flex min-h-11
                          items-center gap-3
                          rounded-full px-5 py-3
                          text-xs font-semibold
                          transition-all duration-300
                          hover:-translate-y-0.5
                          active:scale-[0.98]
                          sm:mt-7 sm:px-6
                        "
                        style={{
                          backgroundColor: primary,
                          color: theme?.badgeText || "#FFFFFF",
                          boxShadow: `0 10px 24px ${primary}25`,
                        }}
                      >
                        Explore collection
                        <ArrowUpRight
                          size={16}
                          className="
                            transition-transform
                            duration-300
                            group-hover/button:translate-x-0.5
                            group-hover/button:-translate-y-0.5
                          "
                        />
                      </Link>
                    </div>

                    {/* Campaign number */}
                    <span
                      aria-hidden="true"
                      className="
                        absolute bottom-4 right-5
                        z-10 font-serif
                        text-4xl font-semibold
                        sm:bottom-6 sm:right-7
                      "
                      style={{ color: `${primary}65` }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Desktop controls */}
          {!isMobile && isCarousel && (
            <>
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous collections"
                className="
                  fashion-promo-nav
                  absolute left-2 top-1/2
                  z-20 flex h-10 w-10
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full border
                  shadow-md transition-all
                  hover:-translate-y-[55%]
                  lg:-left-5
                "
                style={{
                  backgroundColor: surface,
                  borderColor: `${primary}25`,
                  color: primary,
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next collections"
                className="
                  fashion-promo-nav
                  absolute right-2 top-1/2
                  z-20 flex h-10 w-10
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full border
                  shadow-md transition-all
                  hover:-translate-y-[55%]
                  lg:-right-5
                "
                style={{
                  backgroundColor: surface,
                  borderColor: `${primary}25`,
                  color: primary,
                }}
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Mobile swipe indicator */}
        {isMobile && isCarousel && (
          <div
            className="
              mt-4 flex items-center
              justify-center gap-2
              text-[10px] font-medium
              sm:hidden
            "
            style={{ color: mutedColor }}
          >
            <ChevronLeft size={13} />
            Swipe to discover
            <ChevronRight size={13} />
          </div>
        )}
      </div>
    </section>
  );
};

export default PromoBanners;
