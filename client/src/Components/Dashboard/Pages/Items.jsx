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
import UpdateItemForm from "./Forms/UpdateItemForm";
import ProductTable from "./ProductTable";

const Items = () => {
  const { category, setCategory, shop, backendUrl } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [ItemFormToggle, setItemFormToggle] = useState(false);
  const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
  const [SingleItemId, setSingleItemId] = useState(null);
  const [SingleItemSlug, setSingleItemSlug] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [usage, setUsage] = useState(0);
  const [limit, setLimit] = useState(0);
  const [minLoadingDone, setMinLoadingDone] = useState(false);
const [productType, setProductType] = useState("all");

const filteredProducts =
  productType === "all"
    ? products
    : products.filter((cat) => cat.productType === productType);
    const getCount = (type) => {
  if (type === "all") return products.length;
  return products.filter((p) => p.productType === type).length;
};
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
const HandleDelete = async (itemId) => {
  const toastId = toast.loading("Deleting...");

  try {
    await axios.delete(
      `${backendUrl}/api/item/delete/${itemId}`,
      { withCredentials: true }
    );

    toast.dismiss(toastId);
    toast.success("Item deleted successfully");

    // 🔥 CRITICAL STATE RESET
    setItemEditFormToggle(false);
    setItemFormToggle(false);
    setSingleItemId(null);
    setSingleItemSlug(null);

    // Refresh items list
    await fetchItems(shop?.[0]?.shopUsername);

  } catch (error) {
    toast.dismiss(toastId);
    toast.error(error.response?.data?.message || error.message);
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
            usage={usage}
            limit={limit}
            setUsage={setUsage}
            setSingleItemSlug={setSingleItemSlug}
            SingleItemSlug={SingleItemSlug}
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
                <p className="text-center text-[0.9rem]">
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
              <div className="category_section mx-auto w-full px-2">
                <h4 className="text-lg font-semibold mb-3">
                  Filter Your Products 
                </h4>
                <CategoryScroll
                  category={category}
                  selectedCategory={selectedCategory}
                  handleCategoryClick={handleCategoryClick}
                  products={products}
                  setProducts={setProducts}
                />
                
              </div>
<div className="w-full mt-2 px-2 sm:px-0">
  <div className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">

    {["all", "Grocery", "Clothing", "Footwear", "Electronics"].map((type) => {
      const isActive = productType === type;
      const count = getCount(type);

      return (
        <button
          key={type}
          onClick={() => setProductType(type)}
          className={`
            flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2
            rounded-full text-sm font-medium whitespace-nowrap
            transition-all duration-200 shrink-0
            ${
              isActive
                ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
            }
          `}
        >
          {/* Icon */}
          <span className="text-base">
            {type === "Grocery" && "🥦"}
            {type === "Clothing" && "👕"}
            {type === "Footwear" && "👟"}
            {type === "Electronics" && "📱"}
            {type === "all" && "✨"}
          </span>

          {/* Label */}
          <span className="capitalize">{type}</span>

          {/* 🔥 Count Badge */}
          <span
            className={`
              text-xs px-2 py-0.5 rounded-full font-semibold
              ${
                isActive
                  ? "bg-white text-violet-600"
                  : "bg-gray-200 text-gray-700"
              }
            `}
          >
            {count}
          </span>
        </button>
      );
    })}
  </div>
</div>
              {/* 🔹 Sub-Categories */}
              {selectedCategory?.children?.length > 0 && (
                <div className="subcategory_section my-2 p-2 sm:p-4">
                  <h5 className="text-[0.8rem] md:text-md lg:text-lg font-semibold mb-2">
                    Sub-Categories
                  </h5>
                  <div className="flex flex-wrap gap-2 sm:gap-3 justify-start sm:justify-start">
                    {selectedCategory.children.map((sub, idx) => (
                      <button
                        key={idx}
                        className={`px-3 py-1 sm:px-4 sm:py-2 text-sm rounded-md border transition-colors duration-200
            ${
              selectedSubCategory === sub
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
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
              <div className="category_content w-full">
                <div className="header_session flex flex-col sm:flex-row items-start sm:items-center justify-between w-full p-0 sm:p-2 gap-6 sm:gap-0">
                  {/* Left Section */}
                  <div className="left w-full sm:w-auto">
                    <Usage limit={limit} usage={usage} title={"Product"} />
                  </div>

                  {/* Right Section */}
                  <div className="right w-full sm:w-auto flex justify-end sm:justify-end">
                    <button
                      onClick={() => setItemFormToggle(true)}
                      className="flex items-center justify-center gap-2 w-50 sm:w-auto bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2.5 rounded-sm font-medium shadow-md hover:shadow-lg hover:from-green-700 hover:to-green-400 transition-all duration-300 active:scale-[0.98]"
                    >
                      <IoMdAdd className="icon" /> Add Product
                    </button>
                  </div>
                </div>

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
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Items;
