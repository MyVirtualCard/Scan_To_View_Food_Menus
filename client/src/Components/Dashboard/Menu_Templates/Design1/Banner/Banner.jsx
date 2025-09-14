// import Slider from "react-slick";
// import "./Banner.scss";
// import { useState, useEffect, useRef } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const BannerSection = ({
//   Shop,
//   Categories,
//   activeCategory,
//   setActiveCategory,
// }) => {
//   const [sliderRef, setSliderRef] = useState(null);
//   const scrollRef = useRef(null);
//   const [isHovered, setIsHovered] = useState(false);
//   const [direction, setDirection] = useState(1);
//   const [hoveredCategory, setHoveredCategory] = useState(null);
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     arrows: false,
//   };

//   // Auto-scroll for mobile categories
//   useEffect(() => {
//     let interval;
//     if (!isHovered && Categories.length > 0) {
//       interval = setInterval(() => {
//         if (scrollRef.current) {
//           const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
//           if (scrollLeft + clientWidth >= scrollWidth) setDirection(-1);
//           else if (scrollLeft <= 0) setDirection(1);
//           scrollRef.current.scrollLeft += direction * 2;
//         }
//       }, 100);
//     }
//     return () => clearInterval(interval);
//   }, [isHovered, direction, Categories.length]);

//   return (
//     <div className="grid grid-cols-12 gap-4 px-0 py-2 md:px-1 md:py-6">
//       {/* Desktop Categories */}
//       <div className="hidden md:block col-span-12 md:col-span-3 lg:col-span-3">
//         <div className="bg-white shadow rounded-xl h-[350px] flex flex-col">
//           <h2 className="px-4 py-2 mb-1 font-semibold text-gray-700 border-b border-gray-200">
//             Categories
//           </h2>
//           {/* <ul className="flex-1 overflow-y-auto custom-scroll">

//             {Categories.map((cat) => (
//               <li
//                 key={cat._id}
//                 onClick={() => setActiveCategory(cat._id)} // ✅ use _id
//                 className={`flex items-center gap-3 px-4 py-2 cursor-pointer rounded-md mx-2 my-1 transition 
//                   ${
//                     activeCategory === cat._id
//                       ? "bg-orange-100 border border-orange-400"
//                       : "hover:bg-gray-100"
//                   }`}
//               >
//                 <img
//                   src={
//                     cat.ImageType === "Upload_Image"
//                       ? cat?.image?.url
//                       : cat.ImageType === "Paste_Image_Address"
//                       ? cat?.ImageAddress
//                       : cat?.IconLink
//                   }
//                   alt={cat.categoryName}
//                   className="w-10 h-10 object-cover rounded-full shadow-sm"
//                 />
//                 <span className="text-gray-800 text-sm font-medium">
//                   {cat.categoryName}
//                 </span>
//               </li>
//             ))}
//           </ul> */}
// <ul className="flex-1 overflow-y-auto custom-scroll pr-1">
//   {/* All Products */}
//   {/* <li
//     onClick={() => setActiveCategory(null)}
//     className={`flex items-center gap-3 px-3 py-1 mb-2 rounded-lg cursor-pointer transition ${
//       activeCategory === null
//         ? "bg-orange-100 border border-orange-400"
//         : "hover:border border-gray-300"
//     }`}
//   >
//     <div className="w-12 h-12 flex items-center justify-center ">
//       <span className="text-sm font-medium">All</span>
//     </div>
//     <span className="text-gray-800 text-sm font-medium">Products</span>
//   </li> */}

//   {/* Categories */}
//   {Categories.map((cat) => (
//     <li
//       key={cat._id}
//       className="flex flex-col rounded-lg transition hover:bg-gray-50"
//       onMouseEnter={() => cat.subCategories?.length > 0 && setHoveredCategory(cat._id)}
//       onMouseLeave={() => setHoveredCategory(null)}
//     >
//       {/* Parent Category */}
//       <div
//         onClick={() => setActiveCategory(cat._id)}
//         className={`flex items-center gap-4 px-3 py-2 rounded-lg cursor-pointer transition ${
//           activeCategory === cat._id
//             ? "bg-orange-100 border border-orange-400"
//             : "hover:border border-gray-300"
//         }`}
//       >
//         <img
//           src={
//             cat.ImageType === "Upload_Image"
//               ? cat?.image?.url
//               : cat.ImageType === "Paste_Image_Address"
//               ? cat?.ImageAddress
//               : cat?.IconLink
//           }
//           alt={cat.categoryName}
//           className="w-12 h-12 object-cover rounded-full shadow-sm"
//         />
//         <span className="text-gray-800 text-sm font-medium">{cat.categoryName}</span>
//         {/* Arrow for subcategories */}
//         {cat.subCategories?.length > 0 && (
//           <span
//             className={`ml-auto text-gray-400 transition-transform duration-200 ${
//               hoveredCategory === cat._id ? "rotate-90" : "rotate-0"
//             }`}
//           >
//             ▸
//           </span>
//         )}
//       </div>

//       {/* Subcategories */}
//       {cat.subCategories?.length > 0 && (
//         <div
//           className={`overflow-hidden transition-all duration-300 ${
//             hoveredCategory === cat._id ? "max-h-96 mt-2" : "max-h-0"
//           }`}
//         >
//           <ul className="ml-4 flex flex-col gap-2">
//             {cat.subCategories.map((sub) => (
//               <li
//                 key={sub._id}
//                 onClick={() => setActiveCategory(sub._id)}
//                 className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition ${
//                   activeCategory === sub._id
//                     ? "bg-orange-50 font-semibold text-orange-600"
//                     : "hover:border border-gray-300 text-gray-800"
//                 }`}
//               >
//                 <img
//                   src={
//                     sub.ImageType === "Upload_Image"
//                       ? sub?.image?.url
//                       : sub.ImageType === "Paste_Image_Address"
//                       ? sub?.ImageAddress
//                       : sub?.IconLink
//                   }
//                   alt={sub.categoryName}
//                   className="w-8 h-8 object-cover rounded-full shadow-sm"
//                 />
//                 <span className="text-sm">{sub.categoryName}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </li>
//   ))}
// </ul>


//         </div>
//       </div>

//       {/* Mobile Categories */}
//       <div className="block md:hidden col-span-12">
//         <div
//           ref={scrollRef}
//           className="flex space-x-12 overflow-x-auto no-scrollbar py-3 px-2"
//           onMouseEnter={() => setIsHovered(true)}
//           onMouseLeave={() => setIsHovered(false)}
//         >
//           {/* All Products */}
//           <div
//             onClick={() => setActiveCategory(null)}
//             className={`flex flex-col items-center flex-shrink-0 w-16 cursor-pointer transition 
//               ${activeCategory === null ? "scale-105" : "hover:scale-105"}`}
//           >
//             <div
//               className={`w-14 h-14 flex items-center justify-center shadow-md transition
//                 ${
//                   activeCategory === null
//                     ? "ring-2 ring-orange-400"
//                     : "bg-white"
//                 }`}
//             >
//               <span className="text-sm font-medium">All</span>
//             </div>
//             <small className="text-[11px] mt-1 text-gray-700 text-center truncate w-16">
//               Products
//             </small>
//           </div>

//           {Categories.map((cat) => (
//             <div
//               key={cat._id}
//               onClick={() => setActiveCategory(cat._id)}
//               className={`flex flex-col items-center flex-shrink-0 w-16 cursor-pointer transition 
//                 ${
//                   activeCategory === cat._id ? "scale-105" : "hover:scale-105"
//                 }`}
//             >
//               <div
//                 className={`w-14 h-14 flex items-center justify-center shadow-md transition
//                   ${
//                     activeCategory === cat._id
//                       ? "ring-2 ring-orange-400"
//                       : "bg-white"
//                   }`}
//               >
//                 <img
//                   src={
//                     cat.ImageType === "Upload_Image"
//                       ? cat?.image?.url
//                       : cat.ImageType === "Paste_Image_Address"
//                       ? cat?.ImageAddress
//                       : cat?.IconLink
//                   }
//                   alt={cat.categoryName}
//                   className="w-12 h-12 object-cover"
//                 />
//               </div>
//               <small className="text-[11px] mt-1 text-gray-700 text-center truncate w-16">
//                 {cat.categoryName}
//               </small>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Banner Section */}
//       <div className="col-span-12 md:col-span-9 lg:col-span-9 relative">
//         {/* Left Arrow */}
//         <button
//           onClick={() => sliderRef?.slickPrev()}
//           className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
//         >
//           <FaChevronLeft className="text-gray-700" />
//         </button>

//         {/* Slider */}
//         <Slider ref={setSliderRef} {...settings}>
//           {Shop.banner.map((banner, index) => (
//             <div
//               key={index}
//               className="relative w-full h-[220px] md:h-[350px] lg:h-[350px] overflow-hidden "
//             >
//               {/* Background Blur */}
//               <img
//                 src={banner.url}
//                 alt="Banner Background"
//                 className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110"
//               />
//               {/* Actual Banner */}
//               <img
//                 src={banner.url}
//                 alt={`Banner ${index + 1}`}
//                 className="relative z-10 w-full h-full object-cover object-top"
//               />
//             </div>
//           ))}
//         </Slider>

//         {/* Right Arrow */}
//         <button
//           onClick={() => sliderRef?.slickNext()}
//           className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
//         >
//           <FaChevronRight className="text-gray-700" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default BannerSection;


import Slider from "react-slick";
import "./Banner.scss";
import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const BannerSection = ({
  Shop,
  Categories,
  activeCategory,
  setActiveCategory,
}) => {
  const [sliderRef, setSliderRef] = useState(null);
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState(1);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  // Auto-scroll for mobile categories
  useEffect(() => {
    let interval;
    if (!isHovered && Categories.length > 0) {
      interval = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth) setDirection(-1);
          else if (scrollLeft <= 0) setDirection(1);
          scrollRef.current.scrollLeft += direction * 2;
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isHovered, direction, Categories.length]);

  return (
    <div className="grid grid-cols-12 gap-4 px-0 py-2 md:px-1 md:py-6">
      {/* Desktop Categories */}
      <div className="hidden md:block col-span-12 md:col-span-3 lg:col-span-3">
        <div className="bg-white shadow rounded-xl h-[350px] flex flex-col">
          <h2 className="px-4 py-2 mb-1 font-semibold text-gray-700 border-b border-gray-200">
            Categories
          </h2>

          <ul className="flex-1 overflow-y-auto custom-scroll pr-1">
            {Categories.map((cat) => (
              <li
                key={cat._id}
                className="flex flex-col rounded-lg transition hover:bg-gray-50"
                onMouseEnter={() => cat.subCategories?.length > 0 && setHoveredCategory(cat._id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                {/* Parent Category */}
                <div
                  onClick={() => setActiveCategory(cat._id)}
                  className={`flex items-center gap-4 px-3 py-2 rounded-lg cursor-pointer transition ${
                    activeCategory === cat._id ? "bg-orange-100 border border-orange-400" : "hover:border border-gray-300"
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
                    className="w-12 h-12 object-cover rounded-full shadow-sm"
                  />
                  <span className="text-gray-800 text-sm font-medium">{cat.categoryName}</span>
                  {cat.subCategories?.length > 0 && (
                    <span className={`ml-auto text-gray-400 transition-transform duration-200 ${hoveredCategory === cat._id ? "rotate-90" : "rotate-0"}`}>
                      ▸
                    </span>
                  )}
                </div>

                {/* Subcategories */}
                {cat.subCategories?.length > 0 && (
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      hoveredCategory === cat._id ? "max-h-96 mt-2" : "max-h-0"
                    }`}
                  >
                    <ul className="ml-4 flex flex-col gap-2">
                      {cat.subCategories.map((sub) => (
                        <li
                          key={sub._id}
                          onClick={(e) => {
                            e.stopPropagation(); // Stop parent click
                            setActiveCategory(sub._id);
                          }}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition ${
                            activeCategory === sub._id
                              ? "bg-orange-50 font-semibold text-orange-600"
                              : "hover:border border-gray-300 text-gray-800"
                          }`}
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
                            className="w-8 h-8 object-cover rounded-full shadow-sm"
                          />
                          <span className="text-sm">{sub.categoryName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Categories */}
      <div className="block md:hidden col-span-12">
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto no-scrollbar py-3 px-2"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {Categories.map((cat) => (
            <div key={cat._id} className="flex flex-col items-center flex-shrink-0 w-16">
              {/* Parent */}
              <div
                onClick={() =>
                  cat.subCategories?.length > 0
                    ? setMobileDropdown(mobileDropdown === cat._id ? null : cat._id)
                    : setActiveCategory(cat._id)
                }
                className={`w-14 h-14 flex items-center justify-center shadow-md rounded-full cursor-pointer transition
                  ${activeCategory === cat._id ? "ring-2 ring-orange-400" : "bg-white"}`}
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
              <small className="text-[11px] mt-1 text-gray-700 text-center truncate w-16">{cat.categoryName}</small>

              {/* Mobile Subcategories Dropdown */}
              {cat.subCategories?.length > 0 && mobileDropdown === cat._id && (
                <ul className="mt-2 flex flex-col gap-2">
                  {cat.subCategories.map((sub) => (
                    <li
                      key={sub._id}
                      onClick={() => setActiveCategory(sub._id)}
                      className={`flex flex-col items-center w-16 cursor-pointer transition ${
                        activeCategory === sub._id ? "text-orange-600 font-semibold" : "text-gray-800"
                      }`}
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
                        className="w-10 h-10 object-cover rounded-full"
                      />
                      <small className="text-[10px] truncate mt-1">{sub.categoryName}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Banner Section */}
      <div className="col-span-12 md:col-span-9 lg:col-span-9 relative">
        <button
          onClick={() => sliderRef?.slickPrev()}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
        >
          <FaChevronLeft className="text-gray-700" />
        </button>

        <Slider ref={setSliderRef} {...settings}>
          {Shop.banner.map((banner, index) => (
            <div key={index} className="relative w-full h-[220px] md:h-[350px] lg:h-[350px] overflow-hidden">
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

        <button
          onClick={() => sliderRef?.slickNext()}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition"
        >
          <FaChevronRight className="text-gray-700" />
        </button>
      </div>
    </div>
  );
};

export default BannerSection;
