import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { ChevronRight, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { AppContext } from "../../../../../../../Context/Global_Context";
const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const CategoryBanner = ({ Categories = [],Shop,  mobileNavbarStyle,
  themeColors,
  coreTheme }) => {
let navigate=useNavigate();
let{setPageLoading}=useContext(AppContext)
const allBanners = useMemo(() => {
  return Categories
    .filter(c => c?.showCategory && Array.isArray(c.banner) && c.banner.length > 0)
    .flatMap(c =>
      c.banner.map(b => ({
        url: b.url,
        categoryName: c.categoryName,
        slug: c.slug,
        description: c.description,
      }))
    )
    .filter(b => b.url);
}, [Categories]);
  const banners = useMemo(() => shuffleArray(allBanners), [allBanners]);

  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const intervalRef = useRef(null);

  // SLIDER LOGIC
  useEffect(() => {
    if (banners.length === 0 || hovered) return;

    intervalRef.current = setInterval(() => {
      setIndex((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [banners, hovered]);

  if (!banners.length) {
    return (
      <div className="w-full h-56 flex items-center justify-center text-gray-400">
        No Banner Available
      </div>
    );
  }

  const current = banners[index];

const manualChange = (direction) => {
  clearInterval(intervalRef.current);
  setIndex(prev => {
    if (direction === "left") {
      return prev === 0 ? banners.length - 1 : prev - 1;
    }
    return prev === banners.length - 1 ? 0 : prev + 1;
  });
};

const Description = ({ text,mobileNavbarStyle }) => {
  const ref = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    if (ref.current) {
      setIsOverflowing(ref.current.scrollHeight > ref.current.clientHeight);
    }
  }, [text]);

  return (
    <div>
      {/* DESCRIPTION */}
      <p
        ref={ref}
        className={`text-md text-gray-600 transition-all duration-300 ${
          expanded ? "" : "line-clamp-4"
        }`}
      >
        {text}
      </p>

      {/* READ MORE ROW */}
      {isOverflowing && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 flex items-end justify-end w-full gap-1 text-sm font-semibold  hover:gap-2 transition-all"
            style={{
    color:`${mobileNavbarStyle?.backgroundColor || '#000'}`
  }}
        >
          {expanded ? "Show less" : "Read more"}
          {expanded ? (
            <ChevronDown size={16} />
          ) : (
            <ChevronRight size={16} />
          )}
        </button>
      )}
    </div>
  );
};


  return (


<div className={`w-full mb-10 bg-gradient-to-br from-[#dcdfd7] via-[#ffffff] to-[#e4e4e4] py-8 md:py-0 sm:px-3 md:px-0 sm:my-5`}>
<div
  className="
    relative max-w-8xl mx-auto
    grid grid-cols-1 md:grid-cols-[40%_60%]
    h-[450px]
    max-h-[500px]
    md:h-[420px]
    overflow-hidden
    rounded-none border border-gray-200
  "
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
>

    {/* LEFT – SMALL CONTENT PANEL */}
    <div className="relative z-20 flex flex-col justify-center px-3 md:px-8 py-2 sm:py-4  backdrop-blur-sm">
      <span className="uppercase tracking-widest text-[13px] font-semibold mb-2"   style={{

    color:`${mobileNavbarStyle?.backgroundColor || '#000'}`
  }}>
        Explore Category
      </span>

      <h2 className="text-xl md:text-4xl font-bold leading-tight mb-3 text-gray-900">
        {current.categoryName}
      </h2>

      <div className="text-md text-gray-600 mb-5 line-clamp-6 sm:line-clamp-8">
  <Description text={current.description} mobileNavbarStyle={mobileNavbarStyle} />
</div>

      <div className="flex flex-row justify-center md:justify-start gap-5 w-full">
     <button
  onClick={() =>{navigate(`/${Shop?.shopUsername}/category/${current.slug}?view=collection`), NProgress.start(),setPageLoading(true)}
  }
  className="
    group relative inline-flex items-center justify-center
    px-8 py-2.5
    text-sm font-semibold
    overflow-hidden
    transition-all duration-300
    hover:bg-white hover:text-gray-700 hover:border hover:border-gray-400
  "
    style={{
    background: `${mobileNavbarStyle?.backgroundColor || "#ffffff"}`,
    color:`${mobileNavbarStyle?.color || '#000'}`
  }}
>

  {/* TEXT */}
   {/* ICON + TEXT */}
  <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover:-translate-x-2">
    <Layers
      size={16}
      className="opacity-90 group-hover:opacity-70 group-hover:-translate-x-3 transition-all duration-300 delay-75"
    />
    <span>View Collection</span>
  </span>

  {/* ARROW */}
  <span
    className="
      absolute right-3 flex items-center
      opacity-0 translate-x-3
      group-hover:opacity-100 group-hover:translate-x-0
      transition-all duration-300 delay-75

    "
  >
    <ArrowRight size={20} />
  </span>
</button>

      </div>
    </div>

    {/* RIGHT – DOMINANT IMAGE */}
  <div className="relative order-1 md:order-2 w-full h-[220px] md:h-full overflow-hidden">
      <img
        src={current.url}
        alt={current.categoryName}
        className={`w-full h-full object-cover
          transition-transform duration-[900ms] ease-out
          ${hovered ? window.innerWidth > 767 ? "scale-80" : 'scale-95' : window.innerWidth > 767 ?"scale-75" : 'scale-100'}`}
        style={{ filter: "contrast(1.1) saturate(1.15)" }}
      />

      {/* SOFT GRADIENT BLEND (LEFT EDGE) */}
      {/* <div className="absolute inset-0 bg-gradient-to-l from-black/50 via-black/20 to-transparent" /> */}

      {/* NAVIGATION */}
      <button
        onClick={() => manualChange("left")} 
        className="absolute left-16 top-1/2 -translate-y-1/2
          w-10 h-10 rounded-full bg-black/90 text-white
          hover:bg-[#476F00] hover:text-white
          transition-all z-30 md:block hidden"
      >
        ‹
      </button>

      <button
        onClick={() => manualChange("right")}
        className="absolute right-16 top-1/2 -translate-y-1/2
          w-10 h-10 rounded-full  bg-black/90 text-white
          hover:bg-[#476F00] hover:text-white
          transition-all z-30 md:block hidden"
      >
        ›
      </button>
    </div>

  </div>
</div>


  );
};

export default CategoryBanner;
