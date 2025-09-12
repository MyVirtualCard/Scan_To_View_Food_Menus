

// import { useRef, useState, useEffect, useContext } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import Select from "react-select";
// const CategoryScroll = ({products, setProducts}) => {
//   const { backendUrl, shop } = useContext(AppContext);

//   const scrollRef = useRef(null);
//   const childScrollRef = useRef(null);

//   const [selectedParent, setSelectedParent] = useState(null);
//   const [selectedChild, setSelectedChild] = useState(null);
//   const [parents, setParents] = useState([]);
//   const [children, setChildren] = useState([]);

//   // 🔹 Products
//   const [loadingProducts, setLoadingProducts] = useState(false);

//   const scroll = (ref, direction) => {
//     if (ref.current) {
//       const { scrollLeft, clientWidth } = ref.current;
//       const scrollAmount = clientWidth - 80;
//       ref.current.scrollTo({
//         left:
//           direction === "left"
//             ? scrollLeft - scrollAmount
//             : scrollLeft + scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   const fetchAllCategory = async () => {
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
//         { withCredentials: true }
//       );

//       if (res.data.success) {
//         setParents(res.data?.data?.parentCategories || []);
//         setChildren(res.data?.data?.childCategories || []);
//       } else {
//         setParents([]);
//         setChildren([]);
//       }
//     } catch (err) {
//       console.error("❌ Fetch Categories Error:", err.message);
//     }
//   };

//   useEffect(() => {
//     fetchAllCategory();
//   }, []);

//   // ✅ Get child categories of selected parent
//   const getChildCategories = (parentId) =>
//     children.filter((c) => c.parentCategory === parentId);

//   // ✅ Fetch products by parent or sub category
//   const fetchProductsByCategory = async (id, type = "parent") => {
//     try {
//       setLoadingProducts(true);
//       let url =
//         type === "parent"
//           ? `${backendUrl}/api/item/parent/${id}`
//           : `${backendUrl}/api/item/sub/${id}`;

//       const res = await axios.get(url, { withCredentials: true });
// console.log(res)
//       if (res.data.success) {
//         setProducts(res.data.data || []);
//       } else {
//         setProducts([]);
//       }
//     } catch (err) {
//       console.error("❌ Fetch Products Error:", err.message);
//       setProducts([]);
//     } finally {
//       setLoadingProducts(false);
//     }
//   };

// const fetchProducts = async (url) => {
//   try {
//     const res = await axios.get(url, { withCredentials: true });
//     if (res.data.success) {
//       setProducts(res.data.data || []);
//     }
//   } catch (err) {
//     console.error("❌ Fetch Products Error:", err.message);
//   }
// };

// // 🔹 Initial load: All products
// useEffect(() => {
 
//   if (shop[0]?.shopUsername) {
//     fetchProducts(`${backendUrl}/api/item/All/${shop[0]?._id}`);
//   }
// }, [shop]);
//   // 🔹 Handle clicks
//   const handleParentClick = (cat) => {
//     setSelectedParent(cat._id);
//     setSelectedChild(null);
//     fetchProductsByCategory(cat._id, "parent");
//   };

//   const handleChildClick = (child) => {
//     setSelectedChild(child._id);
//     fetchProductsByCategory(child._id, "sub");
//   };

//   return (
//     <div className="space-y-6 w-full">
//       {/* 🔹 Parent Categories */}
//       <div className="relative w-full">
//         <button
//           onClick={() => scroll(scrollRef, "left")}
//           className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
//         >
//           <ChevronLeft className="w-5 h-5 text-gray-700" />
//         </button>

//         <div
//           ref={scrollRef}
//           className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
//         >
//           <div className="flex gap-4 px-10 py-2">
//             {parents.map((cat) => (
//               <div
//                 key={cat._id}
//                 onClick={() => handleParentClick(cat)}
//                 className={`cursor-pointer min-w-[140px] md:min-w-[180px] rounded-xl border shadow-md flex flex-col items-center justify-center p-3 transition-all duration-300 hover:shadow-lg hover:-translate-y-1
//                   ${
//                     selectedParent === cat._id
//                       ? "border-green-600 bg-green-50"
//                       : "border-gray-200 bg-white"
//                   }
//                 `}
//               >
//                 <div className="w-15 h-15 rounded-full flex items-center justify-center bg-gray-50 overflow-hidden shadow-sm">
//                   {cat.ImageType === "Upload_Image" && cat.image?.url && (
//                     <img
//                       src={cat.image.url}
//                       alt={cat.categoryName}
//                       className="w-full h-full object-cover"
//                     />
//                   )}
//                   {cat.ImageType === "Paste_Image_Address" &&
//                     cat.ImageAddress && (
//                       <img
//                         src={cat.ImageAddress}
//                         alt={cat.categoryName}
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                   {cat.ImageType === "Icon_Link" && cat.IconLink && (
//                     <img
//                       src={cat.IconLink}
//                       alt={cat.categoryName}
//                       className="w-10 h-10"
//                     />
//                   )}
//                   {!cat.image?.url && !cat.ImageAddress && !cat.IconLink && (
//                     <span className="text-gray-400 text-sm">No Img</span>
//                   )}
//                 </div>

//                 <h5
//                   className={`mt-2 text-sm font-semibold text-center ${
//                     selectedParent === cat._id
//                       ? "text-green-700"
//                       : "text-gray-700"
//                   }`}
//                 >
//                   {cat.categoryName}
//                 </h5>
//               </div>
//             ))}
//           </div>
//         </div>

//         <button
//           onClick={() => scroll(scrollRef, "right")}
//           className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
//         >
//           <ChevronRight className="w-5 h-5 text-gray-700" />
//         </button>
//       </div>

//       {/* 🔹 Child Categories */}
//       {selectedParent && getChildCategories(selectedParent).length > 0 && (
//         <div className="relative w-full">
//           <button
//             onClick={() => scroll(childScrollRef, "left")}
//             className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
//           >
//             <ChevronLeft className="w-5 h-5 text-gray-700" />
//           </button>

//           <div
//             ref={childScrollRef}
//             className="w-full overflow-x-auto scrollbar-hide scroll-smooth"
//           >
//             <h4 className="font-medium px-10">Sub-Category</h4>
//             <div className="flex gap-4 px-10 py-2">
//               {getChildCategories(selectedParent).map((child) => (
//                 <div
//                   key={child._id}
//                   onClick={() => handleChildClick(child)}
//                   className={`cursor-pointer min-w-[120px] rounded-lg border shadow-sm flex flex-col items-center justify-center p-2 transition-all
//                     ${
//                       selectedChild === child._id
//                         ? "border-blue-600 bg-blue-50"
//                         : "border-gray-200 bg-white"
//                     }
//                   `}
//                 >
//                   <div className="w-12 h-13 rounded-full flex items-center justify-center bg-gray-50 overflow-hidden shadow-sm">
//                     {child.ImageType === "Upload_Image" && child.image?.url && (
//                       <img
//                         src={child.image.url}
//                         alt={child.categoryName}
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                     {child.ImageType === "Paste_Image_Address" &&
//                       child.ImageAddress && (
//                         <img
//                           src={child.ImageAddress}
//                           alt={child.categoryName}
//                           className="w-full h-full object-cover"
//                         />
//                       )}
//                     {child.ImageType === "Icon_Link" && child.IconLink && (
//                       <img
//                         src={child.IconLink}
//                         alt={child.categoryName}
//                         className="w-10 h-10"
//                       />
//                     )}
//                     {!child.image?.url &&
//                       !child.ImageAddress &&
//                       !child.IconLink && (
//                         <span className="text-gray-400 text-sm">No Img</span>
//                       )}
//                   </div>

//                   <h6
//                     className={`mt-1 text-xs font-medium text-center ${
//                       selectedChild === child._id
//                         ? "text-blue-700"
//                         : "text-gray-600"
//                     }`}
//                   >
//                     {child.categoryName}
//                   </h6>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <button
//             onClick={() => scroll(childScrollRef, "right")}
//             className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 hover:bg-gray-100"
//           >
//             <ChevronRight className="w-5 h-5 text-gray-700" />
//           </button>
//         </div>
//       )}

   
//     </div>
//   );
// };

// export default CategoryScroll;

import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Select from "react-select";
import { AppContext } from "../../../../Context/Global_Context";

const CategoryScroll = ({ products, setProducts }) => {
  const { backendUrl, shop } = useContext(AppContext);

  const [parents, setParents] = useState([]);
  const [children, setChildren] = useState([]);
  const [selectedParent, setSelectedParent] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);

  const [loadingProducts, setLoadingProducts] = useState(false);

  // 🔹 Fetch categories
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
    } catch (err) {
      console.error("❌ Fetch Categories Error:", err.message);
    }
  };

  useEffect(() => {
    fetchAllCategory();
  }, []);

  // 🔹 Filter child categories of selected parent
  const getChildCategories = (parentId) =>
    children.filter((c) => c.parentCategory === parentId);

  // 🔹 Format options for react-select
  const formatOptions = (list) =>
    list.map((cat) => ({
      value: cat._id,
      label: cat.categoryName,
      image:
        cat.ImageType === "Upload_Image"
          ? cat.image?.url
          : cat.ImageType === "Paste_Image_Address"
          ? cat.ImageAddress
          : cat.ImageType === "Icon_Link"
          ? cat.IconLink
          : null,
    }));

  // 🔹 Custom option rendering with image
  const customOption = (props) => {
    const { innerRef, innerProps, data } = props;
    return (
      <div
        ref={innerRef}
        {...innerProps}
        className="flex items-center gap-2 p-2 hover:bg-violet-200 cursor-pointer"
      >
        {data.image ? (
          <img
            src={data.image}
            alt={data.label}
            className="w-10  rounded-sm object-cover hover:w-20"
          />
        ) : (
          <span className="w-6 h-6 flex items-center justify-center text-gray-400 text-xs border rounded-full">
            ?
          </span>
        )}
        <span className="text-sm">{data.label}</span>
      </div>
    );
  };

  // 🔹 Fetch products by category
  const fetchProductsByCategory = async (id, type = "parent") => {
    try {
      setLoadingProducts(true);
      const url =
        type === "parent"
          ? `${backendUrl}/api/item/parent/${id}`
          : `${backendUrl}/api/item/sub/${id}`;
      const res = await axios.get(url, { withCredentials: true });
      if (res.data.success) {
        setProducts(res.data.data || []);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("❌ Fetch Products Error:", err.message);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  // 🔹 Initial load: all products
  useEffect(() => {
    if (shop[0]?._id) {
      axios
        .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, { withCredentials: true })
        .then((res) => {
          if (res.data.success) setProducts(res.data.data || []);
        })
        .catch((err) => console.error("❌ Fetch All Products Error:", err.message));
    }
  }, [shop]);

  // 🔹 Handle parent change
  const handleParentChange = (option) => {
    setSelectedParent(option);
    setSelectedChild(null);
    if (option) fetchProductsByCategory(option.value, "parent");
    else {
      // reset to all products if cleared
      axios
        .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, { withCredentials: true })
        .then((res) => setProducts(res.data.data || []))
        .catch(() => setProducts([]));
    }
  };

  // 🔹 Handle child change
  const handleChildChange = (option) => {
    setSelectedChild(option);
    if (option) fetchProductsByCategory(option.value, "sub");
    else if (selectedParent) fetchProductsByCategory(selectedParent.value, "parent");
  };

  return (
    <div className="flex gap-4 w-full mb-1">
      {/* Parent Dropdown */}
      <div className="w-1/2">
        <label className="block text-sm font-medium mb-1">Parent Category</label>
        <Select
          options={formatOptions(parents)}
          value={selectedParent}
          onChange={handleParentChange}
          components={{ Option: customOption }}
          placeholder="Select Parent Category"
          isClearable
        />
      </div>

      {/* Child Dropdown */}
      <div className="w-1/2">
        <label className="block text-sm font-medium mb-1">Sub Category</label>
        <Select
          options={formatOptions(getChildCategories(selectedParent?.value))}
          value={selectedChild}
          onChange={handleChildChange}
          components={{ Option: customOption }}
          placeholder="Select Sub Category"
          isClearable
          isDisabled={!selectedParent}
        />
      </div>
    </div>
  );
};

export default CategoryScroll;
