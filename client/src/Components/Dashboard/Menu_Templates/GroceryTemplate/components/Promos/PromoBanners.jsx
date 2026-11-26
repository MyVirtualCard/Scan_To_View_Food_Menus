// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   ArrowRight,
//   Package,
//   ChevronLeft,
//   ChevronRight,
//   Sparkles,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, A11y, Keyboard } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";
// import "./PromoBanners.css";

// // Helpers outside component
// const getCategoryImage = (category) => {
//   if (
//     category.BannerImageType === "Paste_Image_Address" &&
//     category.BannerImageAddress
//   ) {
//     return category.BannerImageAddress;
//   }

//   return (
//     category.banner?.[0]?.url ||
//     category.BannerImageAddress ||
//     category.ImageAddress ||
//     category.image?.url ||
//     ""
//   );
// };

// const getCategoryDescription = (name = "") => {
//   const value = name.toLowerCase();

//   if (value.includes("fruit"))
//     return "Fresh picks, naturally delicious and full of goodness.";

//   if (value.includes("vegetable"))
//     return "Farm-fresh goodness for your everyday meals.";

//   if (value.includes("dairy"))
//     return "Discover everyday dairy essentials for your family.";

//   if (value.includes("cloth"))
//     return "Explore styles and everyday fashion favourites.";

//   if (value.includes("footwear"))
//     return "Find the perfect comfort and style for every step.";

//   if (value.includes("electronic"))
//     return "Discover smart essentials for everyday living.";

//   if (value.includes("canned"))
//     return "Everyday convenience, great taste and lasting freshness.";

//   return `Explore our ${name.toLowerCase()} collection and find your favourites.`;
// };

// const PromoBanners = ({ Shop, Categories = [] }) => {
//   const swiperRef = useRef(null);

//   const primaryColor = Shop?.theme?.core?.primary || "#087443";

//   const shopUrl = Shop?.shopUsername ? `/${Shop.shopUsername}` : "";

//   const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768);

//   const [reducedMotion, setReducedMotion] = useState(false);

//   // Responsive breakpoint
//   useEffect(() => {
//     const media = window.matchMedia("(min-width: 768px)");

//     const update = () => setIsDesktop(media.matches);

//     update();
//     media.addEventListener("change", update);

//     return () => media.removeEventListener("change", update);
//   }, []);

//   // Respect reduced motion preference
//   useEffect(() => {
//     const media = window.matchMedia("(prefers-reduced-motion: reduce)");

//     const update = () => setReducedMotion(media.matches);

//     update();
//     media.addEventListener("change", update);

//     return () => media.removeEventListener("change", update);
//   }, []);

//   // Prepare dynamic banners
//   const banners = useMemo(() => {
//     return Categories.filter(
//       (category) =>
//         category.showCategory !== false && getCategoryImage(category),
//     ).map((category) => ({
//       id: category._id || category.categoryName,
//       name: category.categoryName,
//       description: getCategoryDescription(category.categoryName),
//       image: getCategoryImage(category),
//       count: category.items?.length || 0,
//     }));
//   }, [Categories]);

//   if (!banners.length) return null;

//   const slidesPerView = isDesktop ? 2 : 1;

//   const isCarousel = banners.length > slidesPerView;

//   return (
//     <section className="promo-section w-full px-2 sm:px-3 lg:px-5">
//       {/* SECTION SHOWCASE HEADER */}
//       <div className="mb-2 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
//         <div className="min-w-0">
//           {/* Eyebrow */}
//           <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1">
//             <Sparkles size={13} style={{ color: primaryColor }} />
//             <span
//               className="text-[9px] font-extrabold uppercase tracking-[0.16em]"
//               style={{ color: primaryColor }}
//             >
//               CURATED FOR YOU
//             </span>
//           </div>

//           {/* Main title */}
//           <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl lg:text-3xl">
//             Explore Our <span style={{ color: primaryColor }}>Collections</span>
//           </h2>

//           {/* Description */}
//           <p className="mt-1 max-w-xl text-xs leading-relaxed text-gray-500 sm:text-sm">
//             Discover your favourites, explore exciting categories, and find
//             everything you need in one place.
//           </p>
//         </div>

//         {/* Category count */}
//         <div className="sm:flex hidden shrink-0 items-center gap-2 self-start rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm sm:self-auto">
//           <span
//             className="flex h-7 w-7 items-center justify-center rounded-full"
//             style={{
//               backgroundColor: `${primaryColor}15`,
//               color: primaryColor,
//             }}
//           >
//             <Package size={15} />
//           </span>

//           <div>
//             <p className="text-sm font-extrabold leading-none text-gray-900">
//               {banners.length}
//             </p>
//             <p className="mt-1 text-[9px] font-semibold uppercase tracking-wide text-gray-500">
//               Categories
//             </p>
//           </div>
//         </div>
//       </div>
//       <div className="relative">
//         {/* SWIPER */}
//         <Swiper
//           modules={[Autoplay, Pagination, A11y, Keyboard]}
//           onSwiper={(swiper) => {
//             swiperRef.current = swiper;
//           }}
//           slidesPerView={1}
//           slidesPerGroup={1}
//           spaceBetween={12}
//           breakpoints={{
//             768: {
//               slidesPerView: 2,
//               spaceBetween: 16,
//             },
//           }}
//           speed={reducedMotion ? 0 : 800}
//           rewind={true}
//           grabCursor={isCarousel}
//           allowTouchMove={isCarousel}
//           watchOverflow={true}
//           keyboard={{
//             enabled: true,
//             onlyInViewport: true,
//           }}
//           autoplay={
//             isCarousel && !reducedMotion
//               ? {
//                   delay: isDesktop ? 6500 : 8000,
//                   disableOnInteraction: false,
//                   pauseOnMouseEnter: true,
//                   waitForTransition: true,
//                   stopOnLastSlide: false,
//                 }
//               : false
//           }
//           pagination={
//             isCarousel
//               ? {
//                   clickable: true,
//                   dynamicBullets: true,
//                 }
//               : false
//           }
//           className="promo-swiper"
//         >
//           {banners.map((banner, index) => {
//             const productsLink = `${shopUrl}/products?category=${encodeURIComponent(
//               banner.name,
//             )}`;

//             return (
//               <SwiperSlide key={banner.id}>
//                 <article
//                   className="
//                     promo-card
//                     group relative isolate
//                     flex items-center
//                     min-h-[160px]
//                     sm:min-h-[190px]
//                     lg:min-h-[220px]
//                     overflow-hidden
//                     rounded-xl
//                     border border-gray-100
//                     bg-[#f1f7e9]
//                     shadow-sm
//                     transition-shadow duration-300
//                     hover:shadow-lg
//                   "
//                 >
//                   {/* BACKGROUND IMAGE */}
//                   <img
//                     src={banner.image}
//                     alt={`${banner.name} collection`}
//                     loading={index < 2 ? "eager" : "lazy"}
//                     decoding="async"
//                     fetchPriority={index === 0 ? "high" : "auto"}
//                     className="
//                       absolute inset-0 -z-20
//                       h-full w-full
//                       object-cover
//                       object-center
//                       transition-transform
//                       duration-700
//                       group-hover:scale-105
//                     "
//                   />

//                   {/* LEFT CONTENT GRADIENT */}
//                   {/* <div
//                     className="
//                       absolute inset-0 -z-10
//                       bg-gradient-to-r
//                       from-white/95
//                       via-white/85
//                       via-45%
//                       to-transparent
//                     "
//                   /> */}

//                   {/* CONTENT */}
//                   <div
//                     className="
//                       relative z-10
//                       w-[72%]
//                       max-w-[340px]
//                       py-5
//                       pl-4
//                       sm:pl-5
//                       lg:pl-7
//                     "
//                   >
//                     <span
//                       className="
//                         text-[9px]
//                         sm:text-[10px]
//                         font-bold
//                         uppercase
//                         tracking-[0.15em]
//                         text-gray-500
//                       "
//                     >
//                       EXPLORE COLLECTION
//                     </span>

//                     <h3
//                       className="
//                         mt-1
//                         font-serif
//                         text-xl
//                         sm:text-2xl
//                         lg:text-[27px]
//                         font-bold
//                         leading-tight
//                         text-gray-900
//                         line-clamp-2
//                       "
//                     >
//                       {banner.name}
//                     </h3>

//                     <p
//                       className="
//                         mt-2
//                         max-w-[260px]
//                         text-[10px]
//                         sm:text-xs
//                         leading-relaxed
//                         font-medium
//                         text-gray-600
//                         line-clamp-2
//                       "
//                     >
//                       {banner.description}
//                     </p>

//                     {banner.count > 0 && (
//                       <div
//                         className="
//                           mt-2
//                           flex items-center gap-1
//                           text-[10px]
//                           font-semibold
//                           text-gray-500
//                         "
//                       >
//                         <Package size={12} />
//                         {banner.count} Products Available
//                       </div>
//                     )}

//                     {/* SHOP BUTTON */}
//                     <Link
//                       to={productsLink}
//                       style={{
//                         backgroundColor: primaryColor,
//                       }}
//                       aria-label={`Shop ${banner.name}`}
//                       className="
//                         mt-3
//                         inline-flex
//                         items-center
//                         justify-center
//                         gap-2
//                         rounded-full
//                         px-3.5
//                         py-2
//                         text-[10px]
//                         sm:text-xs
//                         font-bold
//                         text-white
//                         shadow-md
//                         transition-all
//                         duration-300
//                         hover:-translate-y-1
//                         hover:shadow-lg
//                         active:scale-95
//                       "
//                     >
//                       Shop {banner.name}
//                       <ArrowRight
//                         size={14}
//                         className="
//                           transition-transform
//                           duration-300
//                           group-hover:translate-x-1
//                         "
//                       />
//                     </Link>
//                   </div>
//                 </article>
//               </SwiperSlide>
//             );
//           })}
//         </Swiper>

//         {/* PREVIOUS BUTTON */}
//         {isCarousel && (
//           <button
//             type="button"
//             onClick={() => swiperRef.current?.slidePrev()}
//             aria-label="Previous category banners"
//             className="
//               promo-nav promo-prev
//               absolute left-1 sm:-left-3
//               top-1/2 -translate-y-1/2
//               z-20
//               flex items-center justify-center
//               h-8 w-8 sm:h-10 sm:w-10
//               rounded-full
//               bg-white
//               border border-gray-200
//               text-gray-700
//               shadow-lg
//               hover:bg-green-600
//               hover:text-white
//               transition-all duration-300
//             "
//           >
//             <ChevronLeft size={20} />
//           </button>
//         )}

//         {/* NEXT BUTTON */}
//         {isCarousel && (
//           <button
//             type="button"
//             onClick={() => swiperRef.current?.slideNext()}
//             aria-label="Next category banners"
//             className="
//               promo-nav promo-next
//               absolute right-1 sm:-right-3
//               top-1/2 -translate-y-1/2
//               z-20
//               flex items-center justify-center
//               h-8 w-8 sm:h-10 sm:w-10
//               rounded-full
//               bg-white
//               border border-gray-200
//               text-gray-700
//               shadow-lg
//               hover:bg-green-600
//               hover:text-white
//               transition-all duration-300
//             "
//           >
//             <ChevronRight size={20} />
//           </button>
//         )}
//       </div>
//     </section>
//   );
// };

// export default PromoBanners;

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Package,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./PromoBanners.css";

// Get category banner image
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

// Category descriptions
const getCategoryDescription = (name = "") => {
  const value = name.toLowerCase();

  if (value.includes("fruit"))
    return "Fresh picks, naturally delicious and full of goodness.";

  if (value.includes("vegetable"))
    return "Farm-fresh goodness for your everyday meals.";

  if (value.includes("dairy"))
    return "Discover everyday dairy essentials for your family.";

  if (value.includes("cloth"))
    return "Explore styles and everyday fashion favourites.";

  if (value.includes("footwear"))
    return "Find the perfect comfort and style for every step.";

  if (value.includes("electronic"))
    return "Discover smart essentials for everyday living.";

  if (value.includes("canned"))
    return "Everyday convenience, great taste and lasting freshness.";

  if (value.includes("snack"))
    return "Discover delicious snacks for every occasion.";

  if (value.includes("beverage"))
    return "Refresh yourself with your favourite drinks.";

  if (value.includes("baking"))
    return "Everything you need for delicious baking.";

  return `Explore our ${name.toLowerCase()} collection and find your favourites.`;
};

const PromoBanners = ({ Shop, Categories = [] }) => {
  const swiperRef = useRef(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : true,
  );

  const [reducedMotion, setReducedMotion] = useState(false);

  const primaryColor = Shop?.theme?.core?.primary || "#087443";

  const shopUrl = Shop?.shopUsername ? `/${Shop.shopUsername}` : "";

  // Responsive detection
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

  // Reduced motion accessibility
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

  // Prepare banners
  const banners = useMemo(() => {
    return Categories.filter(
      (category) =>
        category?.showCategory !== false && getCategoryImage(category),
    ).map((category) => ({
      id: category._id || category.categoryName,
      name: category.categoryName || "Explore",
      description: getCategoryDescription(category.categoryName || ""),
      image: getCategoryImage(category),
      count: category.items?.length || 0,
    }));
  }, [Categories]);

  if (!banners.length) return null;

  const slidesPerView = isMobile ? 1 : 2;
  const isCarousel = banners.length > slidesPerView;

  // IMPORTANT:
  // Mobile autoplay is completely disabled.
  // Desktop autoplay runs every 7 seconds.
  const autoplayConfig =
    !isMobile && isCarousel && !reducedMotion
      ? {
          delay: 7000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
          waitForTransition: true,
        }
      : false;

  return (
    <section className="promo-section w-full px-2 sm:px-3 lg:px-5">
      {/* HEADER */}
      <div className="mb-3 flex items-end justify-between gap-3 sm:mb-5">
        <div className="min-w-0">
          <div
            className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1"
            style={{
              backgroundColor: `${primaryColor}12`,
            }}
          >
            <Sparkles size={13} style={{ color: primaryColor }} />

            <span
              className="text-[9px] font-extrabold uppercase tracking-[0.16em]"
              style={{ color: primaryColor }}
            >
              CURATED FOR YOU
            </span>
          </div>

          <h2 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl lg:text-3xl">
            Explore Our <span style={{ color: primaryColor }}>Collections</span>
          </h2>

          <p className="mt-1 max-w-xl text-xs leading-relaxed text-gray-700 sm:text-sm">
            Discover your favourites, explore exciting categories, and find
            everything you need in one place.
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm sm:flex">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${primaryColor}15`,
              color: primaryColor,
            }}
          >
            <Package size={15} />
          </span>

          <div>
            <p className="text-sm font-extrabold leading-none text-gray-900">
              {banners.length}
            </p>

            <p className="mt-1 text-[9px] font-semibold uppercase tracking-wide text-gray-500">
              Categories
            </p>
          </div>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="promo-carousel relative">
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
          spaceBetween={12}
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
                  dynamicBullets: false,
                }
              : false
          }
          className="promo-swiper"
        >
          {banners.map((banner, index) => {
            const productsLink = `${shopUrl}/products?category=${encodeURIComponent(
              banner.name,
            )}`;

            return (
              <SwiperSlide key={banner.id}>
                <article className="promo-card group relative isolate flex min-h-[165px] items-center overflow-hidden rounded-xl border border-gray-100 bg-[#f1f7e9] shadow-sm sm:min-h-[190px] lg:min-h-[220px]">
                  {/* BACKGROUND IMAGE */}
                  <img
                    src={banner.image}
                    alt={`${banner.name} collection`}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
                  />

                  {/* CONTENT GRADIENT */}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/50 sm:via-white/10 via-80% sm:via-80% to-transparent" />

                  {/* CONTENT */}
                  <div className="relative z-10 w-[78%] max-w-[340px] py-2 pl-2 sm:pl-5 lg:pl-7">
                    <span
                      className="text-[9px] font-bold uppercase tracking-[0.15em] sm:text-[10px]"
                      style={{ color: primaryColor }}
                    >
                      EXPLORE COLLECTION
                    </span>

                    <h3 className="mt-1 line-clamp-2 font-serif text-xl font-bold leading-tight text-gray-900 sm:text-2xl lg:text-[27px]">
                      {banner.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 max-w-[150px] sm:max-w-[260px] text-[10px] font-medium leading-relaxed text-gray-800 sm:text-xs">
                      {banner.description.slice(0, 60)}
                    </p>

                    {banner.count > 0 && (
                      <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-blue-600">
                        <Package size={13} />
                        {banner.count} Products Available
                      </div>
                    )}

                    {/* SHOP BUTTON */}
                    <Link
                      to={productsLink}
                      style={{
                        backgroundColor: primaryColor,
                      }}
                      aria-label={`Shop ${banner.name}`}
                      className="mt-3 inline-flex items-center justify-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-bold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 sm:text-xs"
                    >
                      Shop {banner.name}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* DESKTOP NAVIGATION */}
        {!isMobile && isCarousel && (
          <>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous banners"
              className="promo-nav promo-prev absolute left-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-lg transition hover:bg-green-700 hover:text-white lg:-left-3"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next banners"
              className="promo-nav promo-next absolute right-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-lg transition hover:bg-green-700 hover:text-white lg:-right-3"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* MOBILE SWIPE HINT */}
      {isMobile && isCarousel && (
        <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-medium text-gray-400">
          <ChevronLeft size={13} />
          Swipe to explore more collections
          <ChevronRight size={13} />
        </div>
      )}
    </section>
  );
};

export default PromoBanners;
