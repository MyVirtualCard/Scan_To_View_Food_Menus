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

  // useEffect(() => {
  //   let interval;
  //   if (!isHovered && Categories.length > 0) {
  //     interval = setInterval(() => {
  //       if (scrollRef.current) {
  //         const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
  //         if (scrollLeft + clientWidth >= scrollWidth) setDirection(-1);
  //         else if (scrollLeft <= 0) setDirection(1);
  //         scrollRef.current.scrollLeft += direction * 2;
  //       }
  //     }, 80);
  //   }
  //   return () => clearInterval(interval);
  // }, [isHovered, direction, Categories.length]);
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

  return (
    <div className="grid grid-cols-12 gap-4 px-0 py-2 md:px-1 md:py-6">
      {Categories?.length > 0 && (
        <>
          {/* Desktop Categories */}
          <div className="hidden md:block col-span-12 md:col-span-3 lg:col-span-3">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden w-full h-[220px] md:h-[350px] lg:h-[400px] flex flex-col border border-gray-200">
              {/* Header */}
              <h2 className="px-4 py-3 font-bold text-gray-800 text-center bg-gradient-to-r from-[#91be6e] to-[#90c767] text-white">
                Browse Categories
              </h2>

              {/* Category List */}
              <ul className="flex-1 overflow-y-auto custom-scroll px-2 py-2 space-y-1">
                {Categories.slice()
                  .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
                  .map((cat) => {
                    const isActive = selectedCategory === cat._id; // ✅ check selected
                    return (
                      <li
                        key={cat._id}
                        className={`group rounded-lg transition duration-200 cursor-pointer ${
                          isActive
                            ? "bg-orange-50 shadow-sm border-l-4 border-[#80AB5E]"
                            : "bg-white"
                        }`}
                        onMouseEnter={() => setHoveredCategory(cat._id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                      >
                        {/* Parent Category */}
                        <div
                          onClick={() => {
                            setSelectedCategory(cat._id); // ✅ set active
                            navigate(
                              `/${Shop.shopUsername}/category/${cat.slug}`
                            );
                            fetchCategoryItems(Shop?.shopUsername, cat?.slug);
                          }}
                          className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                            isActive
                              ? "bg-orange-100 border border-[#80AB5E]"
                              : "hover:bg-orange-50 hover:border hover:border-[#91b874]"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 flex items-center justify-center rounded-lg border ${
                              isActive
                                ? "bg-orange-200 border-[#80AB5E]"
                                : "bg-gray-50 border-gray-200 group-hover:border-[#94b87a]"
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
                              className="w-8 h-8 object-contain"
                            />
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              isActive
                                ? "text-[#80AB5E] font-semibold"
                                : "text-gray-800 group-hover:text-[#84a16c]"
                            }`}
                          >
                            {cat.categoryName}
                          </span>

                          {/* Arrow for subcategories */}
                          {cat.subCategories?.some((sub) =>
                            hasItems(sub._id)
                          ) && (
                            <span
                              className={`ml-auto transition-transform duration-200 ${
                                hoveredCategory === cat._id || isActive
                                  ? "rotate-90 text-[#80AB5E]"
                                  : "rotate-0 text-gray-400"
                              }`}
                            >
                              ▸
                            </span>
                          )}
                        </div>

                        {/* Subcategories */}
                        {cat.subCategories?.length > 0 &&
                          (hoveredCategory === cat._id || isActive) && (
                            <div className="ml-6 mt-1 bg-gray-50 border-l-2 border-[#80AB5E] pl-2 rounded-md overflow-hidden transition-all duration-300">
                              <ul className="flex flex-col gap-1 py-2">
                                {cat.subCategories
                                  .filter((sub) => hasItems(sub._id))
                                  .sort(
                                    (a, b) =>
                                      (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
                                  )
                                  .map((sub) => (
                                    <li
                                      key={sub._id}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedCategory(cat._id); // ✅ keep parent highlighted
                                        navigate(
                                          `/${Shop.shopUsername}/category/${cat.slug}/${sub.slug}`
                                        );
                                      }}
                                      className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-white hover:shadow-sm cursor-pointer"
                                    >
                                      <img
                                        src={
                                          sub.ImageType === "Upload_Image"
                                            ? sub?.image?.url
                                            : sub.ImageType ===
                                              "Paste_Image_Address"
                                            ? sub?.ImageAddress
                                            : sub?.IconLink
                                        }
                                        alt={sub.categoryName}
                                        className="w-6 h-6 object-cover rounded-full"
                                      />
                                      <span className="text-xs text-gray-700 hover:text-[#566e43]">
                                        {sub.categoryName}
                                      </span>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          )}
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>

          {/* Mobile Categories */}
          <div className="block md:hidden col-span-12">
            <div
              ref={scrollRef}
              className="flex space-x-12 overflow-x-auto no-scrollbar py-3 px-2"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {Categories.slice() // clone array so original is not mutated
                .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)) // ✅ sort by sortOrder
                .map((cat) => (
                  <div
                    key={cat._id}
                    className="flex flex-col items-center flex-shrink-0 w-16 cursor-pointer transition"
                  >
                    <div
                      className="w-14 h-14 flex items-center justify-center  transition bg-white rounded-sm hover:scale-105 hover:shadow-lg"
                      onClick={() =>
                        navigate(`/${Shop.shopUsername}/category/${cat.slug}`)
                      }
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
                        className="w-12 h-12 object-cover rounded-full"
                      />
                    </div>
                    <small className="text-[11px] mt-1 text-gray-700 text-center truncate w-16">
                      {cat.categoryName}
                    </small>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}

      {/* Banner Section */}
      <div
        className={`relative overflow-hidden place-content-center ${
          Categories?.length > 0
            ? "col-span-12 md:col-span-9 lg:col-span-9"
            : "col-span-12"
        }`}
      >
        {Shop?.banner?.length > 1 ? (
          <>
            {/* Prev Button */}
            <button
              onClick={() => sliderRef?.slickPrev()}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaChevronLeft className="text-gray-700" />
            </button>

            {/* Slider */}
            <Slider ref={setSliderRef} {...settings}>
              {Shop?.banner?.map((banner, index) => (
                <div
                  key={index}
                  className={`relative w-full h-[220px] md:h-[350px] lg:h-[400px] ${
                    Categories?.length <= 0 && "md:h-auto lg:h-[500px]"
                  } overflow-hidden`}
                >
                  <img
                    src={banner.url}
                    alt="Banner Background"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110"
                  />
                  <img
                    src={banner.url}
                    alt={`Banner ${index + 1}`}
                    className="relative z-10 w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </Slider>

            {/* Next Button */}
            <button
              onClick={() => sliderRef?.slickNext()}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
            >
              <FaChevronRight className="text-gray-700" />
            </button>
          </>
        ) : (
          // ✅ If only one banner, show it normally without slider
          Shop?.banner?.length === 1 && (
            <div
              className={`relative w-full h-[220px] md:h-[350px] lg:h-[350px] ${
                Categories?.length <= 0 && "md:h-auto lg:h-[500px]"
              } overflow-hidden`}
            >
              <img
                src={Shop.banner[0].url}
                alt="Single Banner Background"
                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-100 "
              />
              <img
                src={Shop.banner[0].url}
                alt="Single Banner"
                className="relative z-10 w-full h-full object-cover object-top"
              />
            </div>
          )
        )}
      </div>

    </div>
  );
};

export default BannerSection;
