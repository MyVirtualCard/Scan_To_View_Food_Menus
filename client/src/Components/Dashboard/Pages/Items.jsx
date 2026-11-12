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
// import UpdateItemForm from "./Forms/UpdateItemForm";
// import ProductTable from "./ProductTable";
// import ImportProductsModal from "./ImportProductsModal";

// const Items = () => {
//   const { category, setCategory, shop, backendUrl } = useContext(AppContext);
//   const [products, setProducts] = useState([]);
//   const [ItemFormToggle, setItemFormToggle] = useState(false);
//   const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
//   const [SingleItemId, setSingleItemId] = useState(null);
//   const [SingleItemSlug, setSingleItemSlug] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedSubCategory, setSelectedSubCategory] = useState(null);
//   const [importModalOpen, setImportModalOpen] = useState(false);
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [usage, setUsage] = useState(0);
//   const [limit, setLimit] = useState(0);
//   const [minLoadingDone, setMinLoadingDone] = useState(false);
//   const [productType, setProductType] = useState("all");

//   const filteredProducts =
//     productType === "all"
//       ? products
//       : products.filter((cat) => cat.productType === productType);
//   const getCount = (type) => {
//     if (type === "all") return products.length;
//     return products.filter((p) => p.productType === type).length;
//   };
//   // Show loader minimum for UX
//   useEffect(() => {
//     const timer = setTimeout(() => setMinLoadingDone(true), 500);
//     return () => clearTimeout(timer);
//   }, []);

//   // 🔹 Fetch all categories
//   const fetchAllCategory = async () => {
//     try {
//       let res = await axios.get(
//         `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
//         { withCredentials: true },
//       );
//       if (res.data.success) {
//         setCategory(res.data?.data?.parentCategories || []);
//       } else {
//         setCategory([]);
//       }
//     } catch (err) {
//       setCategory([]);
//     }
//   };
//   useEffect(() => {
//     fetchAllCategory();
//   }, []);

//   // 🔹 Fetch items (all, parent, or sub)
//   const fetchItems = async (username, controller) => {
//     if (!username) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(`${backendUrl}/api/item/shop/${username}`, {
//         withCredentials: true,
//         signal: controller?.signal,
//       });

//       if (res.data.success) {
//         setItems(res.data.data || []);
//         setUsage(res.data.usage || 0);
//         setLimit(res.data.limit || 0);
//       } else {
//         toast.error(res.data.message || "Something went wrong.");
//       }
//     } catch (err) {
//       if (!axios.isCancel(err)) {
//         toast.error(err.response?.data?.message || err.message);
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

//     return () => controller.abort();
//   }, [shop?.[0]?.shopUsername, backendUrl]);

//   // 🔹 Fetch by parent category
//   const fetchItemsByCategory = async (catName) => {
//     if (!catName) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/item/specificItem/${catName}`,
//         { withCredentials: true },
//       );
//       setItems(res?.data?.data || []);
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔹 Fetch by sub-category
//   const fetchItemsBySubCategory = async (subName) => {
//     if (!subName) return;
//     setLoading(true);
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/item/specificSubItem/${subName}`, // ✅ backend must support this route
//         { withCredentials: true },
//       );
//       setItems(res?.data?.data || []);
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ When user selects a parent category
//   const handleCategoryClick = (cat) => {
//     setSelectedCategory(cat);
//     setSelectedSubCategory(null);
//     fetchItemsByCategory(cat.categoryName);
//   };

//   // ✅ When user selects a sub-category
//   const handleSubCategoryClick = (sub) => {
//     setSelectedSubCategory(sub);
//     fetchItemsBySubCategory(sub);
//   };

//   // Auto select first parent category
//   useEffect(() => {
//     if (category?.length > 0 && !selectedCategory) {
//       setSelectedCategory(category[0]);
//     }
//   }, [category]);
//   const HandleDelete = async (itemId) => {
//     const toastId = toast.loading("Deleting...");

//     try {
//       await axios.delete(`${backendUrl}/api/item/delete/${itemId}`, {
//         withCredentials: true,
//       });

//       toast.dismiss(toastId);
//       toast.success("Item deleted successfully");

//       // 🔥 CRITICAL STATE RESET
//       setItemEditFormToggle(false);
//       setItemFormToggle(false);
//       setSingleItemId(null);
//       setSingleItemSlug(null);

//       // Refresh items list
//       await fetchItems(shop?.[0]?.shopUsername);
//     } catch (error) {
//       toast.dismiss(toastId);
//       toast.error(error.response?.data?.message || error.message);
//     }
//   };

//   const shouldShowLoader = loading || !minLoadingDone;

//   if (shouldShowLoader) {
//     return (
//       <div className="flex items-center justify-center h-full">
//         <motion.div initial={{ opacity: 1 }} animate={{ opacity: 1 }}>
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
//             usage={usage}
//             limit={limit}
//             setUsage={setUsage}
//             setSingleItemSlug={setSingleItemSlug}
//             SingleItemSlug={SingleItemSlug}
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
//                 <p className="text-center text-[0.9rem]">
//                   <span>
//                     Product Category <img src={categoryIcon} alt="" /> Not
//                     Found!
//                   </span>{" "}
//                   Please Create Category in Product Categories Section....
//                   <Link
//                     to={"/client/My-Category"}
//                     className="text-sm text-[#35A853] flex gap-1 place-items-center"
//                   >
//                     <FaArrowLeft /> Create Category
//                   </Link>
//                 </p>
//               </div>
//             </div>
//           ) : (
//             <>
//               <div className="w-full mt-2 px-2 sm:px-0 relative">
//                 {/* Product Management Header */}

//                 <div
//                   className="
//     bg-white
//     rounded-2xl
//     border
//     border-gray-100
//     shadow-[0_8px_30px_rgba(0,0,0,0.06)]

//     p-0
//     sm:p-0

//     mb-3
//   "
//                 >
//                   {/* Top */}

//                   <div
//                     className="
//       flex
//       flex-col
//       lg:flex-row

//       justify-between
//       gap-5

//       lg:items-start
//       mb-3
//     "
//                   >
//                     {/* Title */}

//                     <div>
//                       <h2
//                         className="
//           text-xl
//           sm:text-2xl

//           font-black

//           text-gray-900

//           flex
//           items-center
//           gap-2
//         "
//                       >
//                         📦 Store Products
//                       </h2>

//                       <p
//                         className="
//           mt-1
//           text-sm
//           text-gray-500
//         "
//                       >
//                         Add, organize and manage your store inventory
//                       </p>
//                     </div>

//                     {/* Actions */}

//                     <div
//                       className="
//         flex
//         flex-col
//         sm:flex-row

//         gap-3

//         sm:items-center
//       "
//                     >
//                       {/* Usage */}

//                       <div
//                         className="
//           bg-green-50
//           border
//           border-green-100

//           rounded-xl

//           px-3
//           py-2
//         "
//                       >
//                         <Usage limit={limit} usage={usage} title="Product" />
//                       </div>

//                       {/* Add Product */}

//                       <button
//                         onClick={() => setItemFormToggle(true)}
//                         className="
//           group

//           flex
//           items-center
//           justify-center
//           gap-2

//           px-6
//           py-3

//           rounded-sm

//           bg-gradient-to-r
//           from-[#35A853]
//           to-[#55C96C]

//           text-white

//           text-sm
//           font-bold

//           shadow-lg
//           shadow-green-200

//           hover:-translate-y-1

//           active:scale-95

//           transition-all
//           duration-300
//         "
//                       >
//                         <IoMdAdd
//                           className="
//             text-xl

//             group-hover:rotate-90

//             transition
//           "
//                         />
//                         Add Product
//                       </button>
//                     </div>
//                   </div>

//                   <CategoryScroll
//                     category={category}
//                     selectedCategory={selectedCategory}
//                     handleCategoryClick={handleCategoryClick}
//                     products={products}
//                     setProducts={setProducts}
//                   />

//                   {/* Sub Categories */}

//                   {selectedCategory?.children?.length > 0 && (
//                     <div
//                       className="
//           mt-5

//           border-t
//           border-gray-100

//           pt-5
//         "
//                     >
//                       <h5
//                         className="
//             text-sm

//             font-bold

//             text-gray-700

//             mb-3
//           "
//                       >
//                         🗂 Sub Categories
//                       </h5>

//                       <div
//                         className="
//             flex
//             flex-wrap

//             gap-3
//           "
//                       >
//                         {selectedCategory.children.map((sub, idx) => (
//                           <button
//                             key={idx}
//                             onClick={() => handleSubCategoryClick(sub)}
//                             className={`
//                 px-4
//                 py-2

//                 rounded-full

//                 text-sm
//                 font-semibold

//                 border

//                 transition-all

//                 ${
//                   selectedSubCategory === sub
//                     ? `

//                 bg-[#35A853]

//                 text-white

//                 border-green-500

//                 shadow-md

//                 `
//                     : `

//                 bg-gray-50

//                 text-gray-500

//                 border-gray-200

//                 hover:bg-green-50
//                 hover:text-green-600

//                 `
//                 }
//               `}
//                           >
//                             {sub}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* 🔹 Sub-Categories */}
//                   {selectedCategory?.children?.length > 0 && (
//                     <div className="subcategory_section my-2 p-2 sm:p-4">
//                       <h5 className="text-[0.8rem] md:text-md lg:text-lg font-semibold mb-2">
//                         Sub-Categories
//                       </h5>
//                       <div className="flex flex-wrap gap-2 sm:gap-3 justify-start sm:justify-start">
//                         {selectedCategory.children.map((sub, idx) => (
//                           <button
//                             key={idx}
//                             className={`px-3 py-1 sm:px-4 sm:py-2 text-sm rounded-md border transition-colors duration-200
//             ${
//               selectedSubCategory === sub
//                 ? "bg-blue-600 text-white border-blue-600"
//                 : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
//             }`}
//                             onClick={() => handleSubCategoryClick(sub)}
//                           >
//                             {sub}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* Product Type Filters */}

//                   <div
//                     className="
//       sm:mt-4
// mt-4
//       flex
//       gap-3

//       overflow-x-auto

//       sm:flex-wrap

//       pb-2
//     "
//                   >
//                     {[
//                       {
//                         name: "all",
//                         icon: "✨",
//                       },
//                       {
//                         name: "Grocery",
//                         icon: "🥦",
//                       },
//                       {
//                         name: "Clothing",
//                         icon: "👕",
//                       },
//                       {
//                         name: "Footwear",
//                         icon: "👟",
//                       },
//                       {
//                         name: "Electronics",
//                         icon: "📱",
//                       },
//                     ].map((item) => {
//                       const active = productType === item.name;

//                       const count = getCount(item.name);

//                       return (
//                         <button
//                           key={item.name}
//                           onClick={() => setProductType(item.name)}
//                           className={`
//             shrink-0

//             flex
//             items-center
//             gap-2

//             px-5
//             py-2.5

//             rounded-full

//             text-sm
//             font-bold

//             border

//             transition-all
//             duration-300

//             ${
//               active
//                 ? `

//               bg-green-50

//               text-[#35A853]

//               border-green-300

//               shadow-md
//               shadow-green-100

//               `
//                 : `

//               bg-white

//               text-gray-500

//               border-gray-200

//               hover:bg-green-50
//               hover:text-green-600

//               `
//             }
//           `}
//                         >
//                           <span>{item.icon}</span>

//                           <span className="capitalize">{item.name}</span>

//                           {/* Count */}

//                           <span
//                             className={`
//               px-2
//               py-0.5

//               rounded-full

//               text-xs

//               ${
//                 active ? "bg-[#35A853] text-white" : "bg-gray-100 text-gray-500"
//               }

//             `}
//                           >
//                             {count}
//                           </span>
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>

//               {/* 🔹 Item Table */}
//               <div className="category_content w-full">
//                 <ProductTable
//                   products={filteredProducts}
//                   setItemFormToggle={setItemEditFormToggle}
//                   setItemEditFormToggle={setItemEditFormToggle}
//                   setSingleItemId={setSingleItemId}
//                   setSingleItemSlug={setSingleItemSlug}
//                   HandleDelete={HandleDelete}
//                   setUsage={setUsage}
//                 />
//               </div>
//             </>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default Items;

import React, { useContext, useEffect, useMemo, useState } from "react";
import "./styles/Items.scss";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import categoryIcon from "../../../assets/emojii/category.png";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import axios from "axios";
import AddItemForm from "./Forms/AddItemForm";
import { Link } from "react-router-dom";
import CategoryScroll from "./CategoryScroll";
import ClientLoader from "../PageLoader/ClientLoader";
import { AnimatePresence, motion } from "framer-motion";
import { Usage } from "./Usage";
import ProductTable from "./ProductTable";
import {
  Package,
  Plus,
  Search,
  Layers3,
  Sparkles,
  ShoppingBag,
  Shirt,
  Footprints,
  Smartphone,
  ChevronRight,
  FolderOpen,
  ArrowLeft,
  X,
  Upload,
} from "lucide-react";
import { MdClose } from "react-icons/md";

const productTypes = [
  { name: "all", label: "All Products", icon: Sparkles },
  { name: "Grocery", label: "Grocery", icon: ShoppingBag },
  { name: "Clothing", label: "Clothing", icon: Shirt },
  { name: "Footwear", label: "Footwear", icon: Footprints },
  { name: "Electronics", label: "Electronics", icon: Smartphone },
];

const Items = () => {
  const { category, setCategory, shop, backendUrl } = useContext(AppContext);

  // One source of truth for product data
  const [products, setProducts] = useState([]);

  const [ItemFormToggle, setItemFormToggle] = useState(false);
  const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);

  const [SingleItemId, setSingleItemId] = useState(null);
  const [SingleItemSlug, setSingleItemSlug] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);

  const [usage, setUsage] = useState(0);
  const [limit, setLimit] = useState(0);

  const [productType, setProductType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showUsage, setShowUsage] = useState(false);

  const username = shop?.[0]?.shopUsername;
  const hasShop = Boolean(username);
  const categories = Array.isArray(category) ? category : [];

  // --------------------------------------------------
  // Filter products
  // --------------------------------------------------

  const filteredProducts = useMemo(() => {
    let result = Array.isArray(products) ? products : [];

    if (productType !== "all") {
      result = result.filter((product) => product.productType === productType);
    }

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      result = result.filter((product) => {
        const name = product.productName || product.itemName || "";
        const slug = product.slug || "";
        const description = product.description || "";

        return (
          name.toLowerCase().includes(search) ||
          slug.toLowerCase().includes(search) ||
          description.toLowerCase().includes(search)
        );
      });
    }

    return result;
  }, [products, productType, searchTerm]);

  const getCount = (type) => {
    if (type === "all") return products.length;

    return products.filter((product) => product.productType === type).length;
  };

  // --------------------------------------------------
  // Minimum loader
  // --------------------------------------------------

  useEffect(() => {
    const timer = setTimeout(() => setMinLoadingDone(true), 500);
    return () => clearTimeout(timer);
  }, []);

  // --------------------------------------------------
  // Fetch categories
  // --------------------------------------------------

  useEffect(() => {
    if (!username) {
      setCategory([]);
      return;
    }

    let active = true;

    const fetchAllCategory = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/category/allcategories/${username}`,
          { withCredentials: true },
        );

        if (!active) return;

        if (res.data.success) {
          setCategory(res.data?.data?.parentCategories || []);
        } else {
          setCategory([]);
        }
      } catch (error) {
        if (active) {
          setCategory([]);
          console.error("Category fetch error:", error);
        }
      }
    };

    fetchAllCategory();

    return () => {
      active = false;
    };
  }, [username, backendUrl, setCategory]);

  // --------------------------------------------------
  // Fetch all products
  // --------------------------------------------------

  const fetchItems = async (shopUsername, controller) => {
    if (!shopUsername) return;

    setLoading(true);

    try {
      const res = await axios.get(
        `${backendUrl}/api/item/shop/${shopUsername}`,
        {
          withCredentials: true,
          signal: controller?.signal,
        },
      );

      if (res.data.success) {
        setProducts(res.data.data || []);
        setUsage(res.data.usage || 0);
        setLimit(res.data.limit || 0);
      } else {
        toast.error(res.data.message || "Unable to fetch products");
      }
    } catch (error) {
      if (!axios.isCancel(error)) {
        toast.error(error.response?.data?.message || error.message);
      }
    } finally {
      if (!controller?.signal?.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!username) {
      setProducts([]);
      return;
    }

    const controller = new AbortController();

    fetchItems(username, controller);

    return () => controller.abort();
  }, [username, backendUrl]);

  // --------------------------------------------------
  // Category selection
  // --------------------------------------------------

  const fetchItemsByCategory = async (categoryId) => {
    if (!categoryId) return;

    setLoading(true);

    try {
      const res = await axios.get(
        `${backendUrl}/api/item/parent/${categoryId}`,
        { withCredentials: true },
      );

      setProducts(res.data.success ? res.data.data || [] : []);
    } catch (error) {
      setProducts([]);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchItemsBySubCategory = async (subName) => {
    if (!subName) return;

    setLoading(true);

    try {
      const res = await axios.get(
        `${backendUrl}/api/item/specificSubItem/${encodeURIComponent(subName)}`,
        { withCredentials: true },
      );

      setProducts(res?.data?.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (cat) => {
    console.log("Selected category:", cat);
    console.log("Parent category ID:", cat?._id);

    if (!cat?._id) {
      toast.error("Category ID is missing");
      return;
    }

    setSelectedCategory(cat);
    setSelectedSubCategory(null);
    setProductType("all");
    setSearchTerm("");

    fetchItemsByCategory(cat._id);
  };
  const handleSubCategoryClick = (sub) => {
    setSelectedSubCategory(sub);
    setProductType("all");
    setSearchTerm("");

    const subName =
      typeof sub === "string" ? sub : sub?.categoryName || sub?.name;

    fetchItemsBySubCategory(subName);
  };

  // --------------------------------------------------
  // Delete product
  // --------------------------------------------------

  const HandleDelete = async (itemId) => {
    const toastId = toast.loading("Deleting product...");

    try {
      await axios.delete(`${backendUrl}/api/item/delete/${itemId}`, {
        withCredentials: true,
      });

      toast.dismiss(toastId);
      toast.success("Product deleted successfully");

      setItemEditFormToggle(false);
      setItemFormToggle(false);
      setSingleItemId(null);
      setSingleItemSlug(null);

      await fetchItems(username);
    } catch (error) {
      toast.dismiss(toastId);

      toast.error(error.response?.data?.message || error.message);
    }
  };

  // --------------------------------------------------
  // Add product
  // --------------------------------------------------

  const openAddForm = () => {
    setSingleItemId(null);
    setSingleItemSlug(null);
    setItemEditFormToggle(false);
    setItemFormToggle(true);
  };

  const closeForm = () => {
    setItemFormToggle(false);
    setItemEditFormToggle(false);
    setSingleItemId(null);
    setSingleItemSlug(null);
  };

  // --------------------------------------------------
  // Loader
  // --------------------------------------------------

  if (loading && !minLoadingDone) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ClientLoader />
      </div>
    );
  }

  if (!minLoadingDone) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ClientLoader />
      </div>
    );
  }

  // --------------------------------------------------
  // Product form
  // --------------------------------------------------

  if (ItemFormToggle || ItemEditFormToggle) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full rounded-md border border-[#f0dfeb] bg-white p-0 shadow-sm sm:p-0"
      >
        {/* <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fce7f3] text-[#c13d91]">
                <Package size={19} />
              </span>

              <div>
                <h2 className="text-base font-extrabold text-[#382b46] sm:text-lg">
                  {ItemEditFormToggle ? "Update Product" : "Create New Product"}
                </h2>

                <p className="text-xs text-[#93849a]">
                  Manage your store product information
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={closeForm}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <X size={18} />
          </button>
        </div> */}

        <AddItemForm
          ItemFormToggle={ItemFormToggle}
          setItemFormToggle={setItemFormToggle}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setSelectedItem={setProducts}
          ItemEditFormToggle={ItemEditFormToggle}
          setItemEditFormToggle={setItemEditFormToggle}
          SingleItemId={SingleItemId}
          setSingleItemId={setSingleItemId}
          fetchItemsByCategory={fetchItemsByCategory}
          fetchItems={fetchItems}
          usage={usage}
          limit={limit}
          setUsage={setUsage}
          setSingleItemSlug={setSingleItemSlug}
          SingleItemSlug={SingleItemSlug}
        />
      </motion.div>
    );
  }

  // --------------------------------------------------
  // No shop / no categories
  // --------------------------------------------------

  if (!hasShop || categories.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mt-5 flex min-h-[380px] max-w-2xl flex-col items-center justify-center rounded-2xl border border-[#f0dfeb] bg-white px-5 py-8 text-center shadow-sm"
      >
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fce7f3]">
          <FolderOpen size={30} className="text-[#bd4792]" />
        </div>

        <h2 className="text-lg font-extrabold text-[#382b46]">
          Product categories not found
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#85788c]">
          Create a product category first. Once categories are available, you
          can start adding products to your store.
        </p>

        <Link
          to="/client/My-Category"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e7489b] to-[#913ba5] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-200 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <ArrowLeft size={16} />
          Create Category
        </Link>
      </motion.div>
    );
  }

  // --------------------------------------------------
  // Main product management page
  // --------------------------------------------------

  return (
    <div className="relative w-full space-y-4 pb-8">
      {/* PAGE HEADER */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative isolate overflow-hidden rounded-md border border-[#f0dfeb] bg-gradient-to-r from-[#fff0d5] via-[#fce1e9] to-[#eadcfb] p-2 shadow-sm sm:p-2 lg:p-2"
      >
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-pink-300/20 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#a44b91]">
              <Sparkles size={12} />
              Store Management
            </div>

            <h1 className="flex items-center gap-2 text-xl font-black tracking-tight text-[#382b46] sm:text-2xl lg:text-3xl">
              <Package size={25} className="text-[#bc4792]" />
              Product Management
            </h1>

            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-[#76677f] sm:text-sm">
              Organize your inventory, manage categories and keep your store
              products updated.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/70 bg-white/60 px-2.5 py-1.5 text-xs font-semibold text-[#57465f]">
                <Package size={13} />
                {products.length} Products
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/70 bg-white/60 px-2.5 py-1.5 text-xs font-semibold text-[#57465f]">
                <Layers3 size={13} />
                {categories.length} Categories
              </span>
            </div>
          </div>

          {/* HEADER ACTIONS */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Usage popup */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowUsage((prev) => !prev)}
                className={`flex h-11 items-center gap-2 rounded-md border px-3 text-xs font-bold transition ${
                  showUsage
                    ? "border-[#d9b4d5] bg-white text-[#913ba5]"
                    : "border-white/80 bg-white/65 text-[#57465f] hover:bg-white"
                }`}
              >
                <Layers3 size={17} />
                Usage
              </button>

              <AnimatePresence>
                {showUsage && (
                  <>
                    {/* Mobile backdrop */}
                    <motion.button
                      type="button"
                      aria-label="Close usage popup"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowUsage(false)}
                      className="fixed inset-0 z-[998] bg-slate-900/20 backdrop-blur-[2px] sm:hidden"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="
          fixed left-1/2 top-1/2 z-[999]
          w-[min(300px,calc(100vw-32px))]
          -translate-x-1/2 -translate-y-1/2
          origin-center

          sm:absolute sm:left-auto sm:top-full
          sm:right-0 sm:mt-2
          sm:w-[320px]
          sm:translate-x-0 sm:translate-y-0
          sm:origin-top-right
        "
                    >
                      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xl">
                        <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-2 pb-2">
                          <span className="text-sm font-bold text-slate-800">
                            Product Usage
                          </span>

                          <button
                            type="button"
                            onClick={() => setShowUsage(false)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                            aria-label="Close usage"
                          >
                            <MdClose size={17} />
                          </button>
                        </div>

                        <Usage limit={limit} usage={usage} title="Products" />
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Add product */}
            <button
              type="button"
              onClick={openAddForm}
              className="group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#e7489b] to-[#913ba5] px-4 text-xs font-extrabold text-white shadow-md shadow-pink-200 transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95 sm:flex-none sm:px-5 sm:text-sm"
            >
              <Plus
                size={18}
                className="transition-transform group-hover:rotate-90"
              />
              Add Product
            </button>
          </div>
        </div>
      </motion.section>

      {/* CATEGORY NAVIGATION */}
      <section className="overflow-hidden rounded-md border border-[#f0dfeb] bg-white p-0 shadow-sm sm:p-0">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-extrabold text-[#382b46]">
              Browse Categories
            </h2>
            <p className="mt-0.5 text-[11px] text-[#93849a]">
              Select a category to view its products
            </p>
          </div>

          <span className="rounded-lg bg-[#fce7f3] px-2 py-1 text-[10px] font-bold text-[#b3418e]">
            {categories.length} Total
          </span>
        </div>

        <CategoryScroll
          category={categories}
          selectedCategory={selectedCategory}
          handleCategoryClick={handleCategoryClick}
          products={products}
          setProducts={setProducts}
        />

        {/* SUBCATEGORY NAVIGATION */}
        {selectedCategory?.children?.length > 0 && (
          <div className="mt-1 border-t border-slate-100 pt-1">
            <div className="mb-2.5 flex items-center gap-2">
              <Layers3 size={15} className="text-[#a04c9b]" />

              <h3 className="text-xs font-bold text-[#57465f]">
                Subcategories
              </h3>

              <ChevronRight size={13} className="text-slate-300" />

              <span className="truncate text-xs text-[#a04c9b]">
                {selectedCategory.categoryName}
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {selectedCategory.children.map((sub, index) => {
                const subName =
                  typeof sub === "string"
                    ? sub
                    : sub?.categoryName || sub?.name;

                const active = selectedSubCategory === sub;

                return (
                  <button
                    key={sub?._id || subName || index}
                    type="button"
                    onClick={() => handleSubCategoryClick(sub)}
                    className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-[#d7a5d2] bg-[#f9e9f5] text-[#963e91] shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#e9c6e3] hover:bg-[#fdf4fa] hover:text-[#963e91]"
                    }`}
                  >
                    {subName}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* FILTER + SEARCH */}
      <section className="rounded-md border border-[#f0dfeb] bg-white p-1 shadow-sm sm:p-1">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-md font-extrabold text-[#382b46]">
              Your Products
            </h2>
            <p className="mt-0.5 text-[11px] text-[#93849a]">
              Filter and find products in your inventory
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:max-w-[260px]">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aa9aaf]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="h-10 w-full rounded-md border border-[#c5c4c5] bg-[#fffbfe] pl-9 pr-9 text-xs text-[#382b46] outline-none transition placeholder:text-[#b2a5b7] focus:border-[#d58ac0] focus:bg-white focus:ring-2 focus:ring-pink-100"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Product type filters */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {productTypes.map((item) => {
            const active = productType === item.name;
            const Icon = item.icon;
            const count = getCount(item.name);

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setProductType(item.name)}
                className={`flex shrink-0 items-center gap-2 rounded-sm border px-3 py-2 text-xs font-bold transition ${
                  active
                    ? "border-[#e7bfdf] bg-[#fbedf7] text-[#963e91] shadow-sm"
                    : "border-slate-300 bg-white text-slate-500 hover:border-[#e7bfdf] hover:bg-[#fdf6fb] hover:text-[#963e91]"
                }`}
              >
                <Icon size={15} />

                <span>{item.label}</span>

                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-[#d94b9c] text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PRODUCT TABLE */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-[#f0dfeb] bg-white shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-1 py-1 sm:px-1">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fce7f3] text-[#bd4792]">
              <Package size={16} />
            </span>

            <div className="min-w-0">
              <h3 className="truncate text-xs font-extrabold text-[#382b46] sm:text-sm">
                Product Inventory
              </h3>
              <p className="text-[10px] text-[#93849a]">
                {filteredProducts.length} products displayed
              </p>
            </div>
          </div>

          {selectedCategory && (
            <span className="max-w-[45%] truncate rounded-lg bg-[#f9edf6] px-2.5 py-1.5 text-[10px] font-bold text-[#a14b94]">
              {selectedSubCategory
                ? typeof selectedSubCategory === "string"
                  ? selectedSubCategory
                  : selectedSubCategory?.categoryName ||
                    selectedSubCategory?.name
                : selectedCategory.categoryName}
            </span>
          )}
        </div>

        {loading ? (
          <div className="flex min-h-[220px] items-center justify-center">
            <ClientLoader />
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="category_content w-full">
            <ProductTable
              products={filteredProducts}
              setItemFormToggle={setItemEditFormToggle}
              setItemEditFormToggle={setItemEditFormToggle}
              setSingleItemId={setSingleItemId}
              setSingleItemSlug={setSingleItemSlug}
              HandleDelete={HandleDelete}
              setUsage={setUsage}
            />
          </div>
        ) : (
          <div className="flex min-h-[240px] flex-col items-center justify-center px-5 py-10 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fceaf5] text-[#bb5197]">
              <Package size={26} />
            </div>

            <h3 className="text-sm font-extrabold text-[#382b46]">
              {searchTerm ? "No matching products" : "No products found"}
            </h3>

            <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#93849a]">
              {searchTerm
                ? "Try another product name or clear your search."
                : "There are no products in this selection yet. Add your first product to get started."}
            </p>

            {searchTerm ? (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="mt-4 rounded-lg border border-[#e8c6df] bg-[#fdf4fa] px-4 py-2 text-xs font-bold text-[#963e91] hover:bg-[#f9e7f4]"
              >
                Clear Search
              </button>
            ) : (
              <button
                type="button"
                onClick={openAddForm}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#e7489b] to-[#913ba5] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:shadow-md"
              >
                <Plus size={15} />
                Add First Product
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Items;
