
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode,Autoplay } from "swiper/modules";
import "swiper/css";
import {ArrowBigDown, ArrowDown, ArrowDown01, MoveRight } from 'lucide-react'
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { BiDownArrow, BiSolidDownArrow } from "react-icons/bi";
import { AppContext } from "../../../../../../../Context/Global_Context";
const MobileCategoryStrip = ({ Categories = [], Shop }) => {
  const scrollRef = useRef(null);
  const pauseTimeout = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
let{setPageLoading}=useContext(AppContext)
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


<section className="sm:hidden pt-2">

  {/* HEADER */}
  <div className="px-2 mb-1">
    <h2 className="sm:text-xl text-sm font-semibold flex justify-start place-items-center gap-1 text-gray-900 tracking-tight">
      Explore Categories <ArrowDown size={20}/>
    </h2>
    <p className="text-xs sm:block hidden text-gray-500 mt-1">
      Find what you need faster
    </p>
  </div>

  {/* SLIDER */}
<Swiper
  modules={[FreeMode, Autoplay]}
  freeMode={true}
  slidesPerView={4}
  spaceBetween={12}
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
  onClick={() => {NProgress.start(),setPageLoading(true)}}
  className="group"
>
            <div className="flex flex-col items-center text-center mt-1">

              {/* CARD */}
              <div
                className={`
                  sm:w-[94px] sm:h-[94px]
                    w-[65px] h-[65px]
                  rounded-full
                  flex items-center justify-center
                 
                  border border-gray-300
                  transition-all duration-300
                  group-active:scale-95
                  group-hover:shadow-lg
                  ${cat.isSub ? "bg-green-50" : "bg-blue-50"}
                `}
              >
                <img
                  src={image}
                  alt={cat.categoryName}
                  className="w-[100%] h-[100%] rounded-full object-contain transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* TITLE */}
              <div className="flex min-h-auto justify-center place-items-center gap-1 mt-1">
      <p className=" text-[11px]  text-gray-900 font-medium leading-tight line-clamp-2">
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
            <div className="relative bg-white rounded-lg p-4   transition-all duration-300 hover:-translate-y-1">

              {/* IMAGE */}
              <div className="h-35 flex items-center justify-center mb-3">
                <img
                  src={image}
                  alt={cat.categoryName}
                  className="h-full object-contain transition-transform rounded-full border border-gray-100 duration-300 group-hover:scale-110"
                />
              </div>

              {/* TITLE */}
              <p className="text-md font-normal text-gray-800 text-center group-hover:text-gray-900 transition">
                {cat.categoryName}
              </p>

              {/* HOVER EFFECT */}
              {/* <div className="absolute inset-0 rounded-lg border-1 border-transparent group-hover:border-green-500 transition-all duration-300" /> */}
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