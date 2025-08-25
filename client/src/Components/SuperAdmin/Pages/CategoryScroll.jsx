import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // install lucide-react

const CategoryScroll = ({ category, selectedCategory, handleCategoryClick }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth - 80; // scroll by container width
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full p-1">
      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-100"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>

      {/* Category Row */}
      <div
        ref={scrollRef}
        className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
      >
        <div className="flex gap-4 px-10 pb-2">
          {category.map((cat, index) => (
            <div
              key={index}
              onClick={() => handleCategoryClick(cat)}
              className={`cursor-pointer min-w-[140px] sm:min-w-[160px] md:min-w-[180px] rounded-xl border shadow-sm flex flex-col items-center justify-center p-3 transition-all duration-300 hover:shadow-md hover:translate-y-1 ${
                selectedCategory?._id === cat._id
                  ? "border-green-600 bg-indigo-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              {/* Image / Icon */}
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-100 overflow-hidden">
                {cat.ImageType === "Upload_Image" && cat.image?.url && (
                  <img
                    src={cat.image.url}
                    alt={cat.categoryName}
                    className="w-full h-full object-cover"
                  />
                )}
                {cat.ImageType === "Paste_Image_Address" && cat.ImageAddress && (
                  <img
                    src={cat.ImageAddress}
                    alt={cat.categoryName}
                    className="w-full h-full object-cover"
                  />
                )}
                {cat.ImageType === "Icon_Link" && cat.IconLink && (
                  <img
                    src={cat.IconLink}
                    alt={cat.categoryName}
                    className="w-10 h-10"
                  />
                )}
                {!cat.image?.url && !cat.ImageAddress && !cat.IconLink && (
                  <span className="text-gray-400 text-sm">No Img</span>
                )}
              </div>

              {/* Name */}
              <h5
                className={`mt-2 text-sm font-medium text-center ${
                  selectedCategory?._id === cat._id
                    ? "text-green-700"
                    : "text-gray-700"
                }`}
              >
                {cat.categoryName}
              </h5>
            </div>
          ))}
        </div>
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-100"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>
    </div>
  );
};

export default CategoryScroll;
