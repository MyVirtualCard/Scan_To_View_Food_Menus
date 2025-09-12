// import React, { useContext, useState, useEffect } from "react";
// import "./styles/Items.scss";
// import Lottie from "lottie-react";
// import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
// import categoryIcon from "../../../assets/emojii/category.png";
// import { AppContext } from "../../../../Context/Global_Context";
// import { IoMdAdd } from "react-icons/io";
// import toast from "react-hot-toast";
// import axios from "axios";
// import AddItemForm from "./Forms/AddItemForm";
// import { FaArrowLeft } from "react-icons/fa";
// import { Link } from "react-router-dom";
// import { ProgressBar } from "react-step-progress-bar";
// import "react-step-progress-bar/styles.css";
// import CategoryScroll from "./CategoryScroll";
// import ClientLoader from "../PageLoader/ClientLoader";
// import { motion } from "framer-motion";
// import { Usage } from "./Usage";
// import AddProductForm from "./Forms/AddProductForm";

// const Items = () => {
//   const { category, setCategory, shop, backendUrl } = useContext(AppContext);

//   const [ItemFormToggle, setItemFormToggle] = useState(false);
//   const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
//   const [SingleItemId, setSingleItemId] = useState(null);

//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(false); // ✅ Skeleton loading state
//   const [usage, setUsage] = useState(0);
//   const [limit, setLimit] = useState(0);
//   const [minLoadingDone, setMinLoadingDone] = useState(false);

// const [selectedSubCategory, setSelectedSubCategory] = useState(null);
//   // Ensure loader shows for at least 3s
//   useEffect(() => {
//     const timer = setTimeout(() => setMinLoadingDone(true), 500);
//     return () => clearTimeout(timer);
//   }, []);

//   let fetchAllCategory = async () => {
//     let res = await axios.get(
//       `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
//       { withCredentials: true }
//     );
//     if (res.data.success) {
//       setCategory(res.data?.data?.parentCategories);
//     } else {
//       setCategory([]);
//     }
//     console.log(res.data);
//   };
//   useEffect(() => {
//     fetchAllCategory();
//   }, []);

//   // 🔹 Fetch items by category

//   const fetchItems = async (username, controller) => {
//     if (!username) return; // ✅ skip if no shop
//     setLoading(true);
//     try {
//       const res = await axios.get(`${backendUrl}/api/item/${username}`, {
//         withCredentials: true,
//         signal: controller.signal, // ✅ cancel support
//       });

//       if (res.data.success) {
//         setItems(res.data.data || []);
//         setUsage(res.data.usage || 0);
//         setLimit(res.data.limit || 0);
//       } else {
//         toast.error(res.data.message || "Something went wrong.");
//       }
//     } catch (err) {
//       if (axios.isCancel(err)) {
//         console.log("⚠️ Request cancelled:", err.message);
//       } else {
//         toast.error(
//           err.response?.data?.message || err.message || "Unknown error"
//         );
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const username = shop?.[0]?.shopUsername;
//     if (!username) return;

//     const controller = new AbortController();
//     fetchItems(username, controller);

//     return () => controller.abort(); // ✅ cancel old requests if shop changes
//   }, [shop?.[0]?.shopUsername, backendUrl]);

//   const fetchItemsByCategory = async (cat) => {
//     if (!cat) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/item/specificItem/${cat.categoryName}`,
//         { withCredentials: true }
//       );
//       setItems(res?.data?.data || []);
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Fetch items whenever selectedCategory changes
//   useEffect(() => {
//     if (!selectedCategory) return;

//     const fetchItems = async () => {
//       setLoading(true);
//       try {
//         const res = await axios.get(
//           `${backendUrl}/api/item/specificItem/${selectedCategory.categoryName}`,
//           { withCredentials: true }
//         );
//         setItems(res?.data?.data || []);
//       } catch (error) {
//         toast.error(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchItems();
//   }, [selectedCategory, backendUrl]);

//   // ✅ Auto select first category once
//   useEffect(() => {
//     if (category?.length > 0 && !selectedCategory) {
//       setSelectedCategory(category[0]);
//     }
//   }, [category, selectedCategory]);

//   // ✅ Handle category click
//   const handleCategoryClick = (cat) => {
//   setSelectedCategory(cat);
//   setSelectedSubCategory(null); // reset subcategory
//   fetchItemsByCategory(cat.categoryName); // fetch by parent category
// };
// const handleSubCategoryClick = (sub) => {
//   setSelectedSubCategory(sub);
//   fetchItemsByCategory(sub); // fetch only items for that sub-category
// };
//   // ✅ Skeleton Row with animation
//   const SkeletonRow = ({ i }) => (
//     <motion.tr
//       key={`skeleton-${i}`}
//       className="animate-pulse bg-gray-100"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//     >
//       <td className="px-2 py-3 text-center">
//         <div className="h-4 w-6 bg-gray-300 rounded"></div>
//       </td>
//       <td className="px-2 py-3 text-center">
//         <div className="h-12 w-12 bg-gray-300 rounded mx-auto"></div>
//       </td>
//       <td className="px-2 py-3 text-center">
//         <div className="h-4 w-24 bg-gray-300 rounded mx-auto"></div>
//       </td>
//       <td className="px-2 py-3 text-center">
//         <div className="h-4 w-16 bg-gray-300 rounded mx-auto"></div>
//       </td>
//       <td className="px-2 py-3 text-center">
//         <div className="h-4 w-16 bg-gray-300 rounded mx-auto"></div>
//       </td>
//       <td className="px-2 py-3 text-center">
//         <div className="h-4 w-20 bg-gray-300 rounded mx-auto"></div>
//       </td>
//     </motion.tr>
//   );

//   const HandleDelete = async (categoryName, itemId) => {
//     const toastId = toast.loading("Deleting...");
//     try {
//       await axios.delete(
//         `${backendUrl}/api/item/delete/${categoryName}/${itemId}`,
//         { withCredentials: true }
//       );
//       toast.dismiss(toastId);
//       toast.success("Item deleted successfully");
//       fetchItems();
//       fetchItemsByCategory(selectedCategory); // refresh
//     } catch (error) {
//       toast.dismiss(toastId);
//       toast.error(error.message);
//     }
//   };

//   const CategoryUsage = ({ usage, limit }) => {
//     const percent = limit > 0 ? (usage / limit) * 100 : 0;

//     // 🎨 Dynamic colors
//     let color = "linear-gradient(to right, #22c55e, #16a34a)"; // green
//     if (percent >= 70 && percent < 90) {
//       color = "linear-gradient(to right, #facc15, #eab308)"; // yellow
//     } else if (percent >= 90) {
//       color = "linear-gradient(to right, #ef4444, #dc2626)"; // red
//     }

//     return (
//       <div className="w-full max-w-md mx-start mt-4">
//         <div className="flex justify-between items-center mb-1">
//           <span className="text-sm font-medium text-gray-700">
//             Product Usage
//           </span>
//           <span className="text-sm font-semibold text-gray-600">
//             {usage}/{limit}
//           </span>
//         </div>

//         <ProgressBar percent={percent} filledBackground={color} height="12px" />

//         <p className="text-xs text-gray-500 mt-2 text-start">
//           {percent < 90
//             ? "You still have room to add more Products 🚀"
//             : "Limit almost reached! Upgrade your plan 🔒"}
//         </p>
//       </div>
//     );
//   };

//   // ✅ single condition for both render & animation
//   const shouldShowLoader = loading || !minLoadingDone;

//   if (shouldShowLoader) {
//     return (
//       <div className="flex items-center justify-center h-full">
//         <motion.div
//           initial={{ opacity: 1 }}
//           animate={{ opacity: shouldShowLoader ? 1 : 0 }} // ✅ fixed
//           transition={{ duration: 0.5 }}
//         >
//           <ClientLoader />
//         </motion.div>
//       </div>
//     );
//   }
//   return (
//     <div className="items_container">
//       {ItemFormToggle || ItemEditFormToggle ? (
//         <div className="item_form_container">
//           <AddItemForm
//             ItemFormToggle={ItemFormToggle}
//             setItemFormToggle={setItemFormToggle}
//             selectedCategory={selectedCategory}
//             setSelectedCategory={setSelectedCategory}
//             setSelectedItem={setItems}
//             ItemEditFormToggle={ItemEditFormToggle}
//             setItemEditFormToggle={setItemEditFormToggle}
//             SingleItemId={SingleItemId}
//             setSingleItemId={setSingleItemId}
//             fetchItemsByCategory={fetchItemsByCategory}
//             fetchItems={fetchItems}
//           />
//         </div>
//       ) : (
//         <>
//           {category.length <= 0 || shop.length === 0 ? (
//             <div className="no_category_content">
//               <div className="icon">
//                 <Lottie
//                   animationData={nodataAnime}
//                   style={
//                     window.innerWidth > 776
//                       ? { width: "20%" }
//                       : { width: "50%" }
//                   }
//                   loop
//                   autoplay
//                 />
//               </div>
//               <div className="note">
//                 <p>
//                   <span>
//                     Product Category <img src={categoryIcon} alt="" /> Not
//                     Found!
//                   </span>{" "}
//                   Please Create Category in Product Categories Section....
//                   <Link
//                     to={"/client/My-Category"}
//                     className="text-sm text-blue-700 flex gap-1 place-items-center"
//                   >
//                     <FaArrowLeft /> Create Category
//                   </Link>
//                 </p>
//               </div>
//             </div>
//           ) : (
//             <>
//               {category?.length > 0 && (
//                 <>
//                   <div className="category_section my-4 w-full p-2">
//                     <h4 className="text-lg font-semibold mb-3">
//                       Your Categories
//                     </h4>

//                     {/* Responsive scrollable list on mobile, grid on desktop */}
//                     {/* Full-width scrollable row (single line) */}
//                     <CategoryScroll
//                       category={category}
//                       selectedCategory={selectedCategory}
//                       handleCategoryClick={handleCategoryClick}
//                     />

//                   </div>

//                   <div className="category_content">
//                     <div className="header_session">
//                       <div className="left">
//                         <Usage limit={limit} usage={usage} title={"Product"} />
//                       </div>
//                       <div className="right">
//                         <button onClick={() => setItemFormToggle(true)}>
//                           <IoMdAdd className="icon" /> Add Product
//                         </button>
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto w-full">
//                       <table className="min-w-full divide-y divide-gray-200 my-3 rounded-lg overflow-hidden">
//                         <thead className="bg-gray-700 text-white font-medium">
//                           <tr>
//                             <th className="px-2 py-3 text-left font-medium">
//                               S.No
//                             </th>
//                             <th className="px-4 py-3 text-center font-medium">
//                               Image
//                             </th>
//                             <th className="px-4 py-3 text-center font-medium">
//                               Name
//                             </th>
//                             <th className="px-4 py-3 text-center font-medium">
//                               Price
//                             </th>
//                             <th className="px-4 py-3 text-center font-medium">
//                               Offer Price
//                             </th>
//                             <th className="px-4 py-3 text-center font-medium">
//                               Actions
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="bg-gray-200 divide-y divide-gray-200">
//                           {loading ? (
//                             // 🔹 Show 5 skeleton rows
//                             <>
//                               <SkeletonRow />
//                               <SkeletonRow />
//                               <SkeletonRow />
//                               <SkeletonRow />
//                               <SkeletonRow />
//                             </>
//                           ) : items?.length > 0 ? (
//                             items.map((data, index) => (
//                               <tr
//                                 key={data._id}
//                                 className="text-sm text-gray-700"
//                               >
//                                 <td className="px-2 py-3 text-center">
//                                   {index + 1}
//                                 </td>
//                                 <td className="px-2 py-3 text-center">
//                                   {data.ImageType === "Upload_Image" &&
//                                     data.image?.url && (
//                                       <img
//                                         src={data.image.url}
//                                         alt="item"
//                                         className="w-auto h-16 object-cover rounded mx-auto"
//                                       />
//                                     )}
//                                   {data.ImageType === "Paste_Image_Address" &&
//                                     data.ImageAddress && (
//                                       <img
//                                         src={data.ImageAddress}
//                                         alt="item"
//                                         className="w-auto h-16 object-cover rounded mx-auto"
//                                       />
//                                     )}
//                                   {data.ImageType === "Icon_Link" &&
//                                     data.IconLink && (
//                                       <img
//                                         src={data.IconLink}
//                                         alt="icon"
//                                         className="w-auto h-16 object-cover rounded mx-auto"
//                                       />
//                                     )}
//                                 </td>
//                                 <td className="px-2 py-3 text-center">
//                                   {data.itemName}
//                                 </td>
//                                 <td className="px-2 py-3 text-center">
//                                   ₹{data.price}
//                                 </td>
//                                 <td className="px-2 py-3 text-center">
//                                   {data.offerPrice
//                                     ? `₹${data.offerPrice}`
//                                     : "-"}
//                                 </td>
//                                 <td className="px-2 py-3 text-center">
//                                   <div className="flex justify-center items-center gap-6">
//                                     <button
//                                       className="text-red-600 hover:text-red-800 flex place-items-center justify-center gap-1"
//                                       onClick={() =>
//                                         HandleDelete(
//                                           data.categoryName,
//                                           data._id
//                                         )
//                                       }
//                                     >
//                                       <svg
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                         stroke="currentColor"
//                                       >
//                                         <path
//                                           strokeLinecap="round"
//                                           strokeLinejoin="round"
//                                           strokeWidth={2}
//                                           d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-3h4m-4 0a1 1 0 00-1 1v1h6V5a1 1 0 00-1-1m-4 0h4"
//                                         />
//                                       </svg>
//                                       Delete
//                                     </button>
//                                     <button
//                                       className="text-indigo-600 hover:text-indigo-900 flex place-items-center justify-center gap-1"
//                                       onClick={() => {
//                                         setItemEditFormToggle(true);
//                                         setSingleItemId(data._id);
//                                       }}
//                                     >
//                                       <svg
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                         stroke="currentColor"
//                                       >
//                                         <path
//                                           strokeLinecap="round"
//                                           strokeLinejoin="round"
//                                           strokeWidth={2}
//                                           d="M15.232 5.232l3.536 3.536M9 11l3.536 3.536M3 21h6l12-12-6-6L3 21z"
//                                         />
//                                       </svg>
//                                       Edit
//                                     </button>
//                                   </div>
//                                 </td>
//                               </tr>
//                             ))
//                           ) : (
//                             <tr>
//                               <td
//                                 colSpan={6}
//                                 className="px-4 py-3 text-center text-red-500"
//                               >
//                                 Nothing to see... yet. Add your Item!
//                               </td>
//                             </tr>
//                           )}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default Items;
import React, { useContext, useState, useEffect } from "react";
import "./styles/Items.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import categoryIcon from "../../../assets/emojii/category.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import AddItemForm from "./Forms/AddItemForm";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { ProgressBar } from "react-step-progress-bar";
import "react-step-progress-bar/styles.css";
import CategoryScroll from "./CategoryScroll";
import ClientLoader from "../PageLoader/ClientLoader";
import { motion } from "framer-motion";
import { Usage } from "./Usage";

const Items = () => {
  const { category, setCategory, shop, backendUrl } = useContext(AppContext);

  const [ItemFormToggle, setItemFormToggle] = useState(false);
  const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
  const [SingleItemId, setSingleItemId] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [usage, setUsage] = useState(0);
  const [limit, setLimit] = useState(0);
  const [minLoadingDone, setMinLoadingDone] = useState(false);

  // Show loader minimum for UX
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadingDone(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // 🔹 Fetch all categories
  const fetchAllCategory = async () => {
    try {
      let res = await axios.get(
        `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setCategory(res.data?.data?.parentCategories || []);
      } else {
        setCategory([]);
      }
    } catch (err) {
      setCategory([]);
    }
  };
  useEffect(() => {
    fetchAllCategory();
  }, []);

  // 🔹 Fetch items (all, parent, or sub)
  const fetchItems = async (username, controller) => {
    if (!username) return;
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/api/item/shop/${username}`, {
        withCredentials: true,
        signal: controller?.signal,
      });

      if (res.data.success) {
        setItems(res.data.data || []);
        setUsage(res.data.usage || 0);
        setLimit(res.data.limit || 0);
      } else {
        toast.error(res.data.message || "Something went wrong.");
      }
    } catch (err) {
      if (!axios.isCancel(err)) {
        toast.error(err.response?.data?.message || err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const username = shop?.[0]?.shopUsername;
    if (!username) return;

    const controller = new AbortController();
    fetchItems(username, controller);

    return () => controller.abort();
  }, [shop?.[0]?.shopUsername, backendUrl]);

  // 🔹 Fetch by parent category
  const fetchItemsByCategory = async (catName) => {
    if (!catName) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `${backendUrl}/api/item/specificItem/${catName}`,
        { withCredentials: true }
      );
      setItems(res?.data?.data || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch by sub-category
  const fetchItemsBySubCategory = async (subName) => {
    if (!subName) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `${backendUrl}/api/item/specificSubItem/${subName}`, // ✅ backend must support this route
        { withCredentials: true }
      );
      setItems(res?.data?.data || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ When user selects a parent category
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setSelectedSubCategory(null);
    fetchItemsByCategory(cat.categoryName);
  };

  // ✅ When user selects a sub-category
  const handleSubCategoryClick = (sub) => {
    setSelectedSubCategory(sub);
    fetchItemsBySubCategory(sub);
  };

  // Auto select first parent category
  useEffect(() => {
    if (category?.length > 0 && !selectedCategory) {
      setSelectedCategory(category[0]);
    }
  }, [category]);

  const HandleDelete = async (categoryName, itemId) => {
    const toastId = toast.loading("Deleting...");
    try {
      await axios.delete(
        `${backendUrl}/api/item/delete/${categoryName}/${itemId}`,
        { withCredentials: true }
      );
      toast.dismiss(toastId);
      toast.success("Item deleted successfully");

      if (selectedSubCategory) {
        fetchItemsBySubCategory(selectedSubCategory);
      } else if (selectedCategory) {
        fetchItemsByCategory(selectedCategory.categoryName);
      } else {
        fetchItems(shop?.[0]?.shopUsername);
      }
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.message);
    }
  };

  const shouldShowLoader = loading || !minLoadingDone;

  if (shouldShowLoader) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.div initial={{ opacity: 1 }} animate={{ opacity: 1 }}>
          <ClientLoader />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="items_container">
      {ItemFormToggle || ItemEditFormToggle ? (
        <div className="item_form_container">
          <AddItemForm
            ItemFormToggle={ItemFormToggle}
            setItemFormToggle={setItemFormToggle}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setSelectedItem={setItems}
            ItemEditFormToggle={ItemEditFormToggle}
            setItemEditFormToggle={setItemEditFormToggle}
            SingleItemId={SingleItemId}
            setSingleItemId={setSingleItemId}
            fetchItemsByCategory={fetchItemsByCategory}
            fetchItems={fetchItems}
          />
        </div>
      ) : (
        <>
          {category.length <= 0 || shop.length === 0 ? (
            <div className="no_category_content">
              <div className="icon">
                <Lottie
                  animationData={nodataAnime}
                  style={
                    window.innerWidth > 776
                      ? { width: "20%" }
                      : { width: "50%" }
                  }
                  loop
                  autoplay
                />
              </div>
              <div className="note">
                <p>
                  <span>
                    Product Category <img src={categoryIcon} alt="" /> Not
                    Found!
                  </span>{" "}
                  Please Create Category in Product Categories Section....
                  <Link
                    to={"/client/My-Category"}
                    className="text-sm text-blue-700 flex gap-1 place-items-center"
                  >
                    <FaArrowLeft /> Create Category
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* 🔹 Parent Categories */}
              <div className="category_section my-4 w-full p-2">
                <h4 className="text-lg font-semibold mb-3">Your Categories</h4>
                <CategoryScroll
                  category={category}
                  selectedCategory={selectedCategory}
                  handleCategoryClick={handleCategoryClick}
                />
              </div>

              {/* 🔹 Sub-Categories */}
              {selectedCategory?.children?.length > 0 && (
                <div className="subcategory_section my-2 p-2">
                  <h5 className="text-md font-semibold mb-2">Sub-Categories</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedCategory.children.map((sub, idx) => (
                      <button
                        key={idx}
                        className={`px-3 py-1 rounded-md border ${
                          selectedSubCategory === sub
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700"
                        }`}
                        onClick={() => handleSubCategoryClick(sub)}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 🔹 Item Table */}
              <div className="category_content">
                <div className="header_session">
                  <div className="left">
                    <Usage limit={limit} usage={usage} title={"Product"} />
                  </div>
                  <div className="right">
                    <button onClick={() => setItemFormToggle(true)}>
                      <IoMdAdd className="icon" /> Add Product
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto w-full">
                  {/* <table className="min-w-full divide-y divide-gray-200 my-3 rounded-lg overflow-hidden">
                    <thead className="bg-gray-700 text-white font-medium">
                      <tr>
                        <th className="px-2 py-3 text-left font-medium">S.No</th>
                        <th className="px-4 py-3 text-center font-medium">Image</th>
                        <th className="px-4 py-3 text-center font-medium">Name</th>
                        <th className="px-4 py-3 text-center font-medium">Price</th>
                        <th className="px-4 py-3 text-center font-medium">
                          Offer Price
                        </th>
                        <th className="px-4 py-3 text-center font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-gray-200 divide-y divide-gray-200">
                      {items?.length > 0 ? (
                        items.map((data, index) => (
                          <tr key={data._id} className="text-sm text-gray-700">
                            <td className="px-2 py-3 text-center">{index + 1}</td>
                            <td className="px-2 py-3 text-center">
                              {data.ImageType === "Upload_Image" &&
                                data.image?.url && (
                                  <img
                                    src={data.image.url}
                                    alt="item"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                              {data.ImageType === "Paste_Image_Address" &&
                                data.ImageAddress && (
                                  <img
                                    src={data.ImageAddress}
                                    alt="item"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                              {data.ImageType === "Icon_Link" && data.IconLink && (
                                <img
                                  src={data.IconLink}
                                  alt="icon"
                                  className="w-auto h-16 object-cover rounded mx-auto"
                                />
                              )}
                            </td>
                            <td className="px-2 py-3 text-center">
                              {data.itemName}
                            </td>
                            <td className="px-2 py-3 text-center">₹{data.price}</td>
                            <td className="px-2 py-3 text-center">
                              {data.offerPrice ? `₹${data.offerPrice}` : "-"}
                            </td>
                            <td className="px-2 py-3 text-center">
                              <div className="flex justify-center items-center gap-6">
                                <button
                                  className="text-red-600 hover:text-red-800 flex place-items-center justify-center gap-1"
                                  onClick={() =>
                                    HandleDelete(data.categoryName, data._id)
                                  }
                                >
                                  Delete
                                </button>
                                <button
                                  className="text-indigo-600 hover:text-indigo-900 flex place-items-center justify-center gap-1"
                                  onClick={() => {
                                    setItemEditFormToggle(true);
                                    setSingleItemId(data._id);
                                  }}
                                >
                                  Edit
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-3 text-center text-red-500"
                          >
                            Nothing to see... yet. Add your Item!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table> */}
                  <table className="min-w-full divide-y divide-gray-200 my-3 rounded-lg overflow-hidden">
                    <thead className="bg-gray-700 text-white font-medium">
                      <tr>
                        <th className="px-2 py-3 text-left font-medium">
                          S.No
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Image
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Name
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Category
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Type
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Brand
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Price
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Offer Price
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Stock / Qty
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Unit / Size
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Tags
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-gray-200 divide-y divide-gray-200">
                      {items?.length > 0 ? (
                        items.map((data, index) => (
                          <tr key={data._id} className="text-sm text-gray-700">
                            {/* Serial Number */}
                            <td className="px-2 py-3 text-center">
                              {index + 1}
                            </td>

                            {/* Product Image */}
                            <td className="px-2 py-3 text-center">
                              {data.ImageType === "Upload_Image" &&
                                data.image?.url && (
                                  <img
                                    src={data.image.url}
                                    alt="item"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                              {data.ImageType === "Paste_Image_Address" &&
                                data.ImageAddress && (
                                  <img
                                    src={data.ImageAddress}
                                    alt="item"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                              {data.ImageType === "Icon_Link" &&
                                data.IconLink && (
                                  <img
                                    src={data.IconLink}
                                    alt="icon"
                                    className="w-auto h-16 object-cover rounded mx-auto"
                                  />
                                )}
                            </td>

                            {/* Item Name */}
                            <td className="px-2 py-3 text-center">
                              {data.itemName}
                            </td>

                            {/* Category */}
                            <td className="px-2 py-3 text-center">
                              {data.categoryName}
                            </td>

                            {/* Product Type */}
                            <td className="px-2 py-3 text-center">
                              {data.productType}
                            </td>

                            {/* Brand */}
                            <td className="px-2 py-3 text-center">
                              {data.brand ? data.brand : "-"}
                            </td>

                            {/* Price */}
                            <td className="px-2 py-3 text-center">
                              ₹{data.price}
                            </td>

                            {/* Offer Price */}
                            <td className="px-2 py-3 text-center">
                              {data.offerPrice ? `₹${data.offerPrice}` : "-"}
                            </td>

                            {/* Stock / Qty */}
                            <td className="px-2 py-3 text-center">
                              {data.productType === "Clothing"
                                ? data.stock ?? "-"
                                : data.qty ?? "-"}
                            </td>

                            {/* Unit (for Grocery) / Size (for Clothing) */}
                            <td className="px-2 py-3 text-center">
                              {data.productType === "Grocery" && data.unit
                                ? data.unit
                                : data.productType === "Clothing" &&
                                  data.size?.length > 0
                                ? data.size.join(", ")
                                : "-"}
                            </td>

                            {/* Tags */}
                            <td className="px-2 py-3 text-center">
                              {data.tags && data.tags.length > 0
                                ? data.tags.join(", ")
                                : "-"}
                            </td>

                            {/* Actions */}
                            <td className="px-2 py-3 text-center">
                              <div className="flex justify-center items-center gap-6">
                                <button
                                  className="text-red-600 hover:text-red-800 flex place-items-center justify-center gap-1"
                                  onClick={() =>
                                    HandleDelete(data.categoryName, data._id)
                                  }
                                >
                                  Delete
                                </button>
                                <button
                                  className="text-indigo-600 hover:text-indigo-900 flex place-items-center justify-center gap-1"
                                  onClick={() => {
                                    setItemEditFormToggle(true);
                                    setSingleItemId(data._id);
                                  }}
                                >
                                  Edit
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={12}
                            className="px-4 py-3 text-center text-red-500"
                          >
                            Nothing to see... yet. Add your Item!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Items;
