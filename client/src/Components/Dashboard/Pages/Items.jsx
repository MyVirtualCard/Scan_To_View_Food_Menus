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
import ImportProductsModal from "./ImportProductsModal";

const Items = () => {
  const { category, setCategory, shop, backendUrl } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [ItemFormToggle, setItemFormToggle] = useState(false);
  const [ItemEditFormToggle, setItemEditFormToggle] = useState(false);
  const [SingleItemId, setSingleItemId] = useState(null);
  const [SingleItemSlug, setSingleItemSlug] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [importModalOpen, setImportModalOpen] = useState(false);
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
        { withCredentials: true },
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
        { withCredentials: true },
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
        { withCredentials: true },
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
      await axios.delete(`${backendUrl}/api/item/delete/${itemId}`, {
        withCredentials: true,
      });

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
                    className="text-sm text-[#35A853] flex gap-1 place-items-center"
                  >
                    <FaArrowLeft /> Create Category
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="w-full mt-2 px-2 sm:px-0 relative">
                {/* {importModalOpen && (
                  <ImportProductsModal
                    backendUrl={backendUrl}
                    shop={shop}
                    category={category}
                    onClose={() => setImportModalOpen(false)}
                    onImportSuccess={() => {
                      fetchItems(shop?.[0]?.shopUsername);
                      setImportModalOpen(false);
                    }}
                  />
                )} */}
                {/* Product Management Header */}

                <div
                  className="
    bg-white
    rounded-2xl
    border
    border-gray-100
    shadow-[0_8px_30px_rgba(0,0,0,0.06)]

    p-0
    sm:p-0

    mb-3
  "
                >
                  {/* Top */}

                  <div
                    className="
      flex
      flex-col
      lg:flex-row

      justify-between
      gap-5

      lg:items-start
      mb-3
    "
                  >
                    {/* Title */}

                    <div>
                      <h2
                        className="
          text-xl
          sm:text-2xl

          font-black

          text-gray-900

          flex
          items-center
          gap-2
        "
                      >
                        📦 Store Products
                      </h2>

                      <p
                        className="
          mt-1
          text-sm
          text-gray-500
        "
                      >
                        Add, organize and manage your store inventory
                      </p>
                    </div>

                    {/* Actions */}

                    <div
                      className="
        flex
        flex-col
        sm:flex-row

        gap-3

        sm:items-center
      "
                    >
                      {/* Usage */}

                      <div
                        className="
          bg-green-50
          border
          border-green-100

          rounded-xl

          px-3
          py-2
        "
                      >
                        <Usage limit={limit} usage={usage} title="Product" />
                      </div>

                      {/* Add Product */}

                      <button
                        onClick={() => setItemFormToggle(true)}
                        className="
          group

          flex
          items-center
          justify-center
          gap-2


          px-6
          py-3


          rounded-sm


          bg-gradient-to-r
          from-[#35A853]
          to-[#55C96C]


          text-white

          text-sm
          font-bold


          shadow-lg
          shadow-green-200


          hover:-translate-y-1

          active:scale-95


          transition-all
          duration-300
        "
                      >
                        <IoMdAdd
                          className="
            text-xl

            group-hover:rotate-90

            transition
          "
                        />
                        Add Product
                      </button>
                      {/* <button
                        onClick={() => setImportModalOpen(true)}
                        className="
    flex items-center justify-center gap-2
    px-5 py-3 rounded-xl
    border border-green-200
    bg-white text-green-700
    text-sm font-bold
    hover:bg-green-50
    transition-all
  "
                      >
                        <IoMdAdd className="text-xl" />
                        Import Products
                      </button> */}
                    </div>
                  </div>

                  <CategoryScroll
                    category={category}
                    selectedCategory={selectedCategory}
                    handleCategoryClick={handleCategoryClick}
                    products={products}
                    setProducts={setProducts}
                  />

                  {/* Sub Categories */}

                  {selectedCategory?.children?.length > 0 && (
                    <div
                      className="
          mt-5

          border-t
          border-gray-100

          pt-5
        "
                    >
                      <h5
                        className="
            text-sm

            font-bold

            text-gray-700

            mb-3
          "
                      >
                        🗂 Sub Categories
                      </h5>

                      <div
                        className="
            flex
            flex-wrap

            gap-3
          "
                      >
                        {selectedCategory.children.map((sub, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSubCategoryClick(sub)}
                            className={`
                px-4
                py-2


                rounded-full


                text-sm
                font-semibold


                border


                transition-all


                ${
                  selectedSubCategory === sub
                    ? `

                bg-[#35A853]

                text-white

                border-green-500

                shadow-md

                `
                    : `

                bg-gray-50

                text-gray-500

                border-gray-200

                hover:bg-green-50
                hover:text-green-600

                `
                }
              `}
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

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

                  {/* Product Type Filters */}

                  <div
                    className="
      sm:mt-4
mt-4
      flex
      gap-3

      overflow-x-auto

      sm:flex-wrap

      pb-2
    "
                  >
                    {[
                      {
                        name: "all",
                        icon: "✨",
                      },
                      {
                        name: "Grocery",
                        icon: "🥦",
                      },
                      {
                        name: "Clothing",
                        icon: "👕",
                      },
                      {
                        name: "Footwear",
                        icon: "👟",
                      },
                      {
                        name: "Electronics",
                        icon: "📱",
                      },
                    ].map((item) => {
                      const active = productType === item.name;

                      const count = getCount(item.name);

                      return (
                        <button
                          key={item.name}
                          onClick={() => setProductType(item.name)}
                          className={`
            shrink-0

            flex
            items-center
            gap-2


            px-5
            py-2.5


            rounded-full


            text-sm
            font-bold


            border


            transition-all
            duration-300


            ${
              active
                ? `

              bg-green-50

              text-[#35A853]

              border-green-300

              shadow-md
              shadow-green-100

              `
                : `

              bg-white

              text-gray-500

              border-gray-200


              hover:bg-green-50
              hover:text-green-600

              `
            }
          `}
                        >
                          <span>{item.icon}</span>

                          <span className="capitalize">{item.name}</span>

                          {/* Count */}

                          <span
                            className={`
              px-2
              py-0.5

              rounded-full

              text-xs

              ${
                active ? "bg-[#35A853] text-white" : "bg-gray-100 text-gray-500"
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
              </div>

              {/* 🔹 Item Table */}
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
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Items;
