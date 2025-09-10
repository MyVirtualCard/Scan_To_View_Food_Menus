// import { useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // install lucide-react

// const CategoryScroll = ({ category, selectedCategory, handleCategoryClick }) => {
//   const scrollRef = useRef(null);

//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       const { scrollLeft, clientWidth } = scrollRef.current;
//       const scrollAmount = clientWidth - 80; // scroll by container width
//       scrollRef.current.scrollTo({
//         left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="relative w-full p-1">
//       {/* Left Arrow */}
//       <button
//         onClick={() => scroll("left")}
//         className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-100"
//       >
//         <ChevronLeft className="w-5 h-5 text-gray-700" />
//       </button>

//       {/* Category Row */}
//       <div
//         ref={scrollRef}
//         className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
//       >
//         <div className="flex gap-4 px-10 pb-2">
//           {category.map((cat, index) => (
//             <div
//               key={index}
//               onClick={() => handleCategoryClick(cat)}
//               className={`cursor-pointer min-w-[140px] sm:min-w-[160px] md:min-w-[180px] rounded-xl border shadow-sm flex flex-col items-center justify-center p-3 transition-all duration-300 hover:shadow-md hover:translate-y-1 ${
//                 selectedCategory?._id === cat._id
//                   ? "border-green-600 bg-indigo-50"
//                   : "border-gray-200 bg-white"
//               }`}
//             >
//               {/* Image / Icon */}
//               <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-100 overflow-hidden">
//                 {cat.ImageType === "Upload_Image" && cat.image?.url && (
//                   <img
//                     src={cat.image.url}
//                     alt={cat.categoryName}
//                     className="w-full h-full object-cover"
//                   />
//                 )}
//                 {cat.ImageType === "Paste_Image_Address" && cat.ImageAddress && (
//                   <img
//                     src={cat.ImageAddress}
//                     alt={cat.categoryName}
//                     className="w-full h-full object-cover"
//                   />
//                 )}
//                 {cat.ImageType === "Icon_Link" && cat.IconLink && (
//                   <img
//                     src={cat.IconLink}
//                     alt={cat.categoryName}
//                     className="w-10 h-10"
//                   />
//                 )}
//                 {!cat.image?.url && !cat.ImageAddress && !cat.IconLink && (
//                   <span className="text-gray-400 text-sm">No Img</span>
//                 )}
//               </div>

//               {/* Name */}
//               <h5
//                 className={`mt-2 text-sm font-medium text-center ${
//                   selectedCategory?._id === cat._id
//                     ? "text-green-700"
//                     : "text-gray-700"
//                 }`}
//               >
//                 {cat.categoryName}
//               </h5>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Right Arrow */}
//       <button
//         onClick={() => scroll("right")}
//         className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:bg-gray-100"
//       >
//         <ChevronRight className="w-5 h-5 text-gray-700" />
//       </button>
//     </div>
//   );
// };

// export default CategoryScroll;

import { useRef, useState, useEffect, useContext } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";

const CategoryScroll = () => {
  const { backendUrl, shop } = useContext(AppContext);

  const scrollRef = useRef(null);
  const childScrollRef = useRef(null);

  const [selectedParent, setSelectedParent] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);
  const [parents, setParents] = useState([]);
  const [children, setChildren] = useState([]);

  const scroll = (ref, direction) => {
    if (ref.current) {
      const { scrollLeft, clientWidth } = ref.current;
      const scrollAmount = clientWidth - 80;
      ref.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleParentClick = (cat) => {
    setSelectedParent(cat._id);
    setSelectedChild(null);
  };

  const handleChildClick = (child) => {
    setSelectedChild(child._id);
  };

  const fetchAllCategory = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        setParents(res.data?.data?.parentCategories || []);
        setChildren(res.data?.data?.childCategories || []);
      } else {
        setParents([]);
        setChildren([]);
      }
      console.log("Fetched categories:", res.data);
    } catch (err) {
      console.error("❌ Fetch Categories Error:", err.message);
    }
  };

  useEffect(() => {
    fetchAllCategory();
  }, []);

  // ✅ Get child categories of selected parent
  const getChildCategories = (parentId) =>
    children.filter((c) => c.parentCategory === parentId);

  return (
    <div className="space-y-6 w-full">
      {/* 🔹 Parent Categories */}
      <div className="relative w-full">
        <button
          onClick={() => scroll(scrollRef, "left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>

        <div
          ref={scrollRef}
          className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
        >
          <div className="flex gap-4 px-10 py-2">
            {parents.map((cat) => (
              <div
                key={cat._id}
                onClick={() => handleParentClick(cat)}
                className={`cursor-pointer min-w-[140px] md:min-w-[180px] rounded-xl border shadow-md flex flex-col items-center justify-center p-3 transition-all duration-300 hover:shadow-lg hover:-translate-y-1
                  ${
                    selectedParent === cat._id
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <div className="w-15 h-15 rounded-full flex items-center justify-center bg-gray-50 overflow-hidden shadow-sm">
                  {cat.ImageType === "Upload_Image" && cat.image?.url && (
                    <img
                      src={cat.image.url}
                      alt={cat.categoryName}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {cat.ImageType === "Paste_Image_Address" &&
                    cat.ImageAddress && (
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

                <h5
                  className={`mt-2 text-sm font-semibold text-center ${
                    selectedParent === cat._id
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

        <button
          onClick={() => scroll(scrollRef, "right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
      </div>

    
      {/* 🔹 Child Categories */}
      {selectedParent && getChildCategories(selectedParent).length > 0 && (
        <div className="relative w-full">
          <button
            onClick={() => scroll(childScrollRef, "left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>

          <div
            ref={childScrollRef}
            className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
          >
              <h4 className="font-medium">Sub-Category</h4>
            <div className="flex gap-4 px-10 py-2">
              {getChildCategories(selectedParent).map((child) => (
                <div
                  key={child._id}
                  onClick={() => handleChildClick(child)}
                  className={`cursor-pointer min-w-[120px] rounded-lg border shadow-sm flex flex-col items-center justify-center p-2 transition-all
                    ${
                      selectedChild === child._id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 bg-white"
                    }
                  `}
                >
                  <div className="w-12 h-13 rounded-full flex items-center justify-center bg-gray-50 overflow-hidden shadow-sm">
                    {child.ImageType === "Upload_Image" && child.image?.url && (
                      <img
                        src={child.image.url}
                        alt={child.categoryName}
                        className="w-full h-full object-cover"
                      />
                    )}
                    {child.ImageType === "Paste_Image_Address" &&
                      child.ImageAddress && (
                        <img
                          src={child.ImageAddress}
                          alt={child.categoryName}
                          className="w-full h-full object-cover"
                        />
                      )}
                    {child.ImageType === "Icon_Link" && child.IconLink && (
                      <img
                        src={child.IconLink}
                        alt={child.categoryName}
                        className="w-10 h-10"
                      />
                    )}
                    {!child.image?.url &&
                      !child.ImageAddress &&
                      !child.IconLink && (
                        <span className="text-gray-400 text-sm">No Img</span>
                      )}
                  </div>

                  <h6
                    className={`mt-1 text-xs font-medium text-center ${
                      selectedChild === child._id
                        ? "text-blue-700"
                        : "text-gray-600"
                    }`}
                  >
                    {child.categoryName}
                  </h6>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => scroll(childScrollRef, "right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      )}
    </div>
  );
};

export default CategoryScroll;
