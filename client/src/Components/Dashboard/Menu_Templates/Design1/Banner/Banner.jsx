import Slider from "react-slick";
import "./Banner.scss";
import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const BannerSection = ({ Shop, Categories, Items, fetchCategoryItems }) => {
  const [sliderRef, setSliderRef] = useState(null);
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState(1);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
  };
  useEffect(() => {
    let animationFrame;

    const smoothScroll = () => {
      if (!isHovered && Categories.length > 0 && scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

        if (scrollLeft + clientWidth >= scrollWidth) {
          setDirection(-1);
        } else if (scrollLeft <= 0) {
          setDirection(1);
        }

        scrollRef.current.scrollLeft += direction * 1.2; // 👈 smaller step = smoother
      }

      animationFrame = requestAnimationFrame(smoothScroll);
    };

    animationFrame = requestAnimationFrame(smoothScroll);

    return () => cancelAnimationFrame(animationFrame);
  }, [isHovered, direction, Categories.length]);

  const hasItems = (subId) => Items.some((item) => item.subCategory === subId);
  let [arrowShow, setArrowShow] = useState(false);
  return (
    <div className="grid grid-cols-12 gap-4 px-0 md:px-4 py-3 md:py-6  max-w-[1500px] overflow-hidden">

  {/* 🧭 Category Sidebar (Desktop) */}
  {Categories?.length > 0 && (
    <div className="hidden md:block col-span-3">
      <div className="bg-white rounded-sm shadow-md md:border md:border-gray-100 overflow-hidden flex flex-col h-[360px] lg:h-[420px]">
        {/* Header */}
        <h2 className="text-center py-3 font-semibold text-white text-base bg-gradient-to-r from-[#88b86a] to-[#76a85a]">
          Browse Categories
        </h2>

        {/* Category List */}
        <ul className="flex-1 overflow-y-auto px-2 py-2 space-y-1 custom-scroll">
          {Categories.slice()
            .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
            .map((cat) => {
              const isActive = selectedCategory === cat._id;
              return (
                <li
                  key={cat._id}
                  onMouseEnter={() => setHoveredCategory(cat._id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`rounded-md cursor-pointer transition-all ${
                    isActive
                      ? "bg-orange-50 border-l-4 border-[#80AB5E] shadow-sm"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div
                    onClick={() => {
                      setSelectedCategory(cat._id);
                      navigate(`/${Shop.shopUsername}/category/${cat.slug}`);
                      fetchCategoryItems(Shop?.shopUsername, cat?.slug);
                    }}
                    className="flex items-center gap-3 px-3 py-2"
                  >
                    {/* Icon */}
                    <div
                      className={`w-10 h-10 flex items-center justify-center rounded-md border transition ${
                        isActive
                          ? "bg-[#ecf9e7] border-[#80AB5E]"
                          : "border-gray-200 bg-gray-50 hover:border-[#80AB5E]"
                      }`}
                    >
                      <img
                        src={
                          cat.ImageType === "Upload_Image"
                            ? cat?.image?.url
                            : cat.ImageType === "Paste_Image_Address"
                            ? cat?.ImageAddress
                            : cat?.IconLink
                        }
                        alt={cat.categoryName}
                        className="w-7 h-7 object-contain"
                      />
                    </div>

                    {/* Name */}
                    <span
                      className={`text-sm font-medium transition ${
                        isActive
                          ? "text-[#80AB5E]"
                          : "text-gray-700 hover:text-[#6a924f]"
                      }`}
                    >
                      {cat.categoryName}
                    </span>

                    {/* Arrow */}
                    {cat.subCategories?.length > 0 && (
                      <span
                        className={`ml-auto text-sm transition-transform ${
                          hoveredCategory === cat._id || isActive
                            ? "rotate-90 text-[#80AB5E]"
                            : "text-gray-400"
                        }`}
                      >
                        ▸
                      </span>
                    )}
                  </div>

                  {/* Subcategories */}
                  {cat.subCategories?.length > 0 &&
                    (hoveredCategory === cat._id || isActive) && (
                      <ul className="ml-6 bg-gray-50 border-l-2 border-[#80AB5E] pl-2 rounded-md mt-1 py-2">
                        {cat.subCategories
                          .filter((sub) => hasItems(sub._id))
                          .sort(
                            (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
                          )
                          .map((sub) => (
                            <li
                              key={sub._id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCategory(cat._id);
                                navigate(
                                  `/${Shop.shopUsername}/category/${cat.slug}/${sub.slug}`
                                );
                              }}
                              className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-white hover:shadow-sm transition"
                            >
                              <img
                                src={
                                  sub.ImageType === "Upload_Image"
                                    ? sub?.image?.url
                                    : sub.ImageType === "Paste_Image_Address"
                                    ? sub?.ImageAddress
                                    : sub?.IconLink
                                }
                                alt={sub.categoryName}
                                className="w-6 h-6 object-cover rounded-full"
                              />
                              <span className="text-xs text-gray-700 hover:text-[#4e6838]">
                                {sub.categoryName}
                              </span>
                            </li>
                          ))}
                      </ul>
                    )}
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  )}

  {/* 🎞️ Banner / Slider Section */}
  <div
    className={`relative col-span-12 ${
      Categories?.length > 0 ? "md:col-span-9" : "md:col-span-12"
    }`}
  >
    {!Shop?.banner ? (
      <div className="w-full h-[220px] md:h-[360px] lg:h-[420px] rounded-sm animate-pulse" />
    ) : Shop.banner.length > 1 ? (
      <div className="relative group rounded-sm overflow-hidden shadow-md">
        {/* Prev Button */}
        <button
          onClick={() => sliderRef?.slickPrev()}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition"
        >
          <FaChevronLeft className="text-gray-700 text-lg" />
        </button>

        {/* Slider */}
        <Slider ref={setSliderRef} {...settings}>
          {Shop.banner.map((banner, i) => (
            <div
              key={i}
              className="relative w-full h-[220px] md:h-[360px] lg:h-[420px]"
            >
              <img
                src={banner.url}
                alt={`Banner ${i + 1}`}
                className="w-full h-full object-cover rounded-sm transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
          ))}
        </Slider>

        {/* Next Button */}
        <button
          onClick={() => sliderRef?.slickNext()}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition"
        >
          <FaChevronRight className="text-gray-700 text-lg" />
        </button>
      </div>
    ) : (
      <div className="relative w-full h-[220px] md:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden shadow-md">
        <img
          src={Shop.banner[0].url}
          alt="Banner"
          className="w-full h-full object-cover rounded-2xl"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
    )}
  </div>

  {/* 📱 Mobile Categories */}
  <div className="block md:hidden col-span-12 mt-0">
    <div
      ref={scrollRef}
      className="flex space-x-6 overflow-x-auto no-scrollbar px-2 py-0"
    >
      {Categories?.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)).map(
        (cat) => (
          <div
            key={cat._id}
            className="flex flex-col items-center flex-shrink-0 w-16 cursor-pointer"
            onClick={() => navigate(`/${Shop.shopUsername}/category/${cat.slug}`)}
          >
            <div className="w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-sm hover:shadow-lg hover:scale-105 transition">
              <img
                src={
                  cat.ImageType === "Upload_Image"
                    ? cat?.image?.url
                    : cat.ImageType === "Paste_Image_Address"
                    ? cat?.ImageAddress
                    : cat?.IconLink
                }
                alt={cat.categoryName}
                className="w-10 h-10 object-contain"
              />
            </div>
            <small className="text-[11px] mt-1 text-gray-700 text-center truncate w-16">
              {cat.categoryName}
            </small>
          </div>
        )
      )}
    </div>
  </div>
</div>

  );
};

export default BannerSection;
