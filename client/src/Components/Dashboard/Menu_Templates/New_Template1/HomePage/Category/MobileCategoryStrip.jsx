
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode,Autoplay } from "swiper/modules";
import "swiper/css";
import {MoveRight } from 'lucide-react'
const MobileCategoryStrip = ({ Categories = [], Shop }) => {
  const scrollRef = useRef(null);
  const pauseTimeout = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const basePath =
    Shop?.customDomain && Shop?.isCustomDomainEnabled
      ? ""
      : `/${Shop?.shopUsername}`;
const flatCategories = useMemo(() => {
  if (!Categories?.length) return [];

  let list = [];

  Categories.forEach((cat) => {
    // 🔹 push parent
    list.push({
      ...cat,
      isSub: false,
    });

    // 🔹 push subcategories
    if (Array.isArray(cat.subCategories)) {
      cat.subCategories.forEach((sub) => {
        list.push({
          ...sub,
          parentSlug: cat.slug,
          isSub: true,
        });
      });
    }
  });

  return list;
}, [Categories]);
const uniqueCategories = useMemo(() => {
  const map = new Map();

  flatCategories.forEach((cat) => {
    const key = cat.slug; // unique identity
    if (!map.has(key)) {
      map.set(key, cat);
    }
  });

  return Array.from(map.values());
}, [flatCategories]);
const displayCategories = uniqueCategories.slice(0, 12);


const shouldScroll = flatCategories.length >= 4;

const loopCategories = shouldScroll
  ? [...flatCategories, ...flatCategories]
  : flatCategories;
  useEffect(() => {
  if (!shouldScroll) return; // ❌ STOP everything

  const container = scrollRef.current;
  if (!container) return;

  let animationFrame;
  let currentSpeed = 0;
  const maxSpeed = 0.4;

  const init = () => {
    const halfWidth = container.scrollWidth / 2;

    container.scrollLeft = halfWidth;

    const autoScroll = () => {
      if (!isPaused) {
        currentSpeed = Math.min(currentSpeed + 0.002, maxSpeed);
        container.scrollLeft += currentSpeed;

        if (container.scrollLeft >= halfWidth * 1.5) {
          container.scrollLeft -= halfWidth;
        }
      } else {
        currentSpeed = 0;
      }

      animationFrame = requestAnimationFrame(autoScroll);
    };

    animationFrame = requestAnimationFrame(autoScroll);
  };

  const timeout = setTimeout(init, 100);

  return () => {
    clearTimeout(timeout);
    cancelAnimationFrame(animationFrame);
  };
}, [isPaused, shouldScroll]);
const handleInteractionStart = () => {
  if (!shouldScroll) return;
  setIsPaused(true);
  if (pauseTimeout.current) clearTimeout(pauseTimeout.current);
};

const handleInteractionEnd = () => {
  if (!shouldScroll) return;

  if (pauseTimeout.current) clearTimeout(pauseTimeout.current);

  pauseTimeout.current = setTimeout(() => {
    setIsPaused(false);
  }, 1200);
};

  return (
    <>
        {/* <section className="sm:hidden bg-white">
      <div className="px-0 py-2">
        <div className="title flex justify-center place-items-center my-4">
          <h2 className="text-2xl font-semibold font-stretch-ultra-expanded">Explore Our Categories</h2>
        </div>
        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar"
          onTouchStart={handleInteractionStart}
          onTouchEnd={handleInteractionEnd}
          onMouseDown={handleInteractionStart}
          onMouseUp={handleInteractionEnd}
        >
          <div className="flex  min-w-max pr-0 will-change-transform">
            {loopCategories.map((cat, index) => {
              const image =
                cat?.ImageType === "Upload_Image"
                  ? cat?.image?.url
                  : cat?.ImageType === "Paste_Image_Address"
                  ? cat?.ImageAddress
                  : cat?.IconLink || "/placeholder.png";
              return (
                <Link
                  key={index}
                 
                  to={
  cat.isSub
    ? `${basePath}/category/${cat.parentSlug}/${cat.slug}?view=collection`
    : `${basePath}/category/${cat.slug}?view=collection`
}
                  className="shrink-0 w-[92px]"
                >
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`
                        w-[84px] h-[84px]
                        rounded-[14px]
                        
                        border border-[#D8EEFD]
                        shadow-[0_2px_10px_rgba(15,23,42,0.05)]
                        flex items-center justify-center
                        overflow-hidden
                        transition-all duration-200
                    
                        active:scale-95
                            ${cat.isSub ? "bg-[#d8fde0]" : "bg-[#D8EEFD]"}
                      `}
                    >
                      <img
                        src={image}
                        alt={cat.categoryName}
                        className="w-[68px] h-[68px] object-contain shrink-0 rounded-md"
                        loading="lazy"
                      />
                    </div>

                    <p
                      className="
                        mt-2 px-1
                        text-[10px] font-semibold text-[#1f2937]
                        leading-[1.2]
                        line-clamp-2
                        min-h-[32px]
                      "
                    >
                      {cat.categoryName}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section> */}

<section className="sm:hidden bg-white py-4">

  {/* HEADER */}
  <div className="px-4 mb-3">
    <h2 className="text-xl font-bold text-gray-900 tracking-tight">
      Explore Categories
    </h2>
    <p className="text-xs text-gray-500 mt-1">
      Find what you need faster
    </p>
  </div>

  {/* SLIDER */}
<Swiper
  modules={[FreeMode, Autoplay]}
  freeMode={true}
  slidesPerView={3}
  spaceBetween={12}
  className="px-4"
  autoplay={{
    delay: 2500, // speed of movement
    disableOnInteraction: false, // keep sliding after touch
    pauseOnMouseEnter: true, // pause on hover (desktop safety)
  }}
  speed={800} // smooth transition
  loop={true} // continuous loop
>
    {loopCategories.map((cat, index) => {
      const image =
        cat?.ImageType === "Upload_Image"
          ? cat?.image?.url
          : cat?.ImageType === "Paste_Image_Address"
          ? cat?.ImageAddress
          : cat?.IconLink || "/placeholder.png";

      return (
        <SwiperSlide key={cat.slug || index}>
          <Link
            to={
              cat.isSub
                ? `${basePath}/category/${cat.parentSlug}/${cat.slug}?view=collection`
                : `${basePath}/category/${cat.slug}?view=collection`
            }
            className="group"
          >
            <div className="flex flex-col items-center text-center mt-4">

              {/* CARD */}
              <div
                className={`
                  w-[94px] h-[94px]
                  rounded-2xl
                  flex items-center justify-center
                  shadow-md
                  border border-gray-100
                  transition-all duration-300
                  group-active:scale-95
                  group-hover:shadow-lg
                  ${cat.isSub ? "bg-green-50" : "bg-blue-50"}
                `}
              >
                <img
                  src={image}
                  alt={cat.categoryName}
                  className="w-[100%] h-[100%] object-contain transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* TITLE */}
              <div className="flex min-h-[32px] justify-center place-items-center gap-1 mt-2">
      <p className=" text-[13px]  text-gray-800 leading-tight line-clamp-2">
                {cat.categoryName}
              </p>
   

              </div>
        
            </div>
          </Link>
        </SwiperSlide>
      );
    })}
  </Swiper>
</section>
    {/* DESKTOP CATEGORY SECTION */}
<section className="hidden sm:block w-full bg-gray-50 mt-2">
  <div className="max-w-8xl mx-auto px-6">

    {/* HEADER */}
    <div className="flex items-end justify-between mb-0">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Explore Categories
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Find products faster with curated collections
        </p>
        {/* <div className="w-16 h-1 bg-green-600 mt-3 rounded-full"></div> */}
      </div>

      <Link
        to="categories"
        className="text-sm font-semibold text-green-700 hover:text-green-900 transition"
      >
        View All →
      </Link>
    </div>

    {/* GRID */}
    <div className="grid grid-cols-4 xl:grid-cols-6 gap-6 my-5">
      {displayCategories.map((cat, index) => {
        const image =
          cat?.ImageType === "Upload_Image"
            ? cat?.image?.url
            : cat?.ImageType === "Paste_Image_Address"
            ? cat?.ImageAddress
            : cat?.IconLink || "/placeholder.png";

        return (
          <Link
            key={cat.slug || index}
            to={
              cat.isSub
                ? `${basePath}/category/${cat.parentSlug}/${cat.slug}?view=collection`
                : `${basePath}/category/${cat.slug}?view=collection`
            }
            className="group"
          >
            <div className="relative bg-white rounded-lg p-4 border border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

              {/* IMAGE */}
              <div className="h-24 flex items-center justify-center mb-3">
                <img
                  src={image}
                  alt={cat.categoryName}
                  className="h-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* TITLE */}
              <p className="text-sm font-semibold text-gray-800 text-center group-hover:text-green-600 transition">
                {cat.categoryName}
              </p>

              {/* HOVER EFFECT */}
              <div className="absolute inset-0 rounded-lg border-1 border-transparent group-hover:border-green-500 transition-all duration-300" />
            </div>
          </Link>
        );
      })}
    </div>
  </div>
</section>
    </>

  );
};

export default MobileCategoryStrip;