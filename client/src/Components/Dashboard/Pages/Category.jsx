import React, { useContext, useEffect, useState } from "react";
import "./styles/Category.scss";
import Lottie from "lottie-react";
import categoryAnime from "../../../assets/Lottie_Animation/category.json";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import shopIcon from "../../../assets/emojii/shop.png";
import { AppContext } from "../../../../Context/Global_Context";
import { IoMdAdd } from "react-icons/io";
import toast from "react-hot-toast";
import axios from "axios";
import AddCategoryForm from "./Forms/AddCategoryForm";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { Line, Circle } from "rc-progress";
import { ProgressBar } from "react-step-progress-bar";
import "react-step-progress-bar/styles.css";
import ClientLoader from "../PageLoader/ClientLoader";
import { motion } from "framer-motion";
import { Usage } from "./Usage";
import { AnimatePresence } from "framer-motion";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { FileJson, FileSpreadsheet } from "lucide-react";
import CategoryImport from "./CategoryImport";
import CategoryList from "./CategoryList";
const Category = () => {
  let navigate = useNavigate();
  let {
    backendUrl,
    shop,
    category,
    setReload,
    setShop,
    setCategory,
    setEnquiries,
    setItems,
    setOrders,
    plan,
  } = useContext(AppContext);
  let [CategoryFormToggle, setCategoryFormToggle] = useState(false);
  let [SelectedShop, setSelectedShop] = useState();
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteCategoryId, setDeleteCategoryId] = useState(null);
  let [SeletedCategory, setSeletedCategory] = useState();
  //Edit States:
  const [CategoryEditFormToggle, setCategoryEditFormToggle] = useState(false);
  const [SingleCategoryId, setSingleCategoryId] = useState(null);
  const [usage, setUsage] = useState(0);
  const [limit, setLimit] = useState(0);
  let [CategoryCount, setCategoryCount] = useState(0);
  let [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);
const [categoryType, setCategoryType] = useState("all");

const filteredCategories =
  categoryType === "all"
    ? category
    : category.filter((cat) => cat.categoryType === categoryType);
  // Ensure loader shows for at least 3s
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadingDone(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const CategoryUsage = ({ usage, limit }) => {
    const percent = limit > 0 ? (usage / limit) * 100 : 0;

    // 🎨 Dynamic colors
    let color = "linear-gradient(to right, #22c55e, #16a34a)"; // green
    if (percent >= 70 && percent < 90) {
      color = "linear-gradient(to right, #facc15, #eab308)"; // yellow
    } else if (percent >= 90) {
      color = "linear-gradient(to right, #ef4444, #dc2626)"; // red
    }

    return (
      <div className="w-full max-w-md mx-start mt-4 z-[2]">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">
            Categories Usage
          </span>
          <span className="text-sm font-semibold text-gray-600">
            {usage}/{limit}
          </span>
        </div>

        <ProgressBar percent={percent} filledBackground={color} height="12px" />

        <p className="text-xs text-gray-500 mt-2 text-start">
          {percent < 90
            ? "You still have room to add more categories 🚀"
            : "Limit almost reached! Upgrade your plan 🔒"}
        </p>
      </div>
    );
  };
  const FetchCategory = async () => {
    if (!shop?.[0]?.shopUsername) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `${backendUrl}/api/category/${shop[0].shopUsername}`,
        { withCredentials: true }
      );
      setCategory(res.data?.data || []);
      setUsage(res.data?.usage || 0);
      setLimit(res.data?.limit || 0);
      setSelectedShop(shop[0]);
    } catch (error) {
      console.error("❌ Category fetch failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchCategory();
  }, [shop, DeletePopupToggle]); // ✅ depend only on shop change & delete action

  let HandleCategoryDelete = async () => {
    const toastId = toast.loading("Deleting...");
    try {
      const res = await axios.delete(
        `${backendUrl}/api/category/${DeleteCategoryId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      FetchCategory();
      setCategoryCount(--CategoryCount);
      setReload((prev) => !prev); // 🔁 trigger re-fetch
      setCategoryFormToggle(false);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop");
    } finally {
      toast.dismiss(toastId);
      setDeletePopupToggle(false); // ✅ close popup
    }
  };

  // ✅ single condition for both render & animation
  const shouldShowLoader = loading || !minLoadingDone;

  if (shouldShowLoader) {
    return (
      <div className="flex items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: shouldShowLoader ? 1 : 0 }} // ✅ fixed
          transition={{ duration: 0.5 }}
        >
          <ClientLoader />
        </motion.div>
      </div>
    );
  }
  const handleExport = (type) => {
    const link = document.createElement("a");
    link.href = `${backendUrl}/api/export/${type}/${shop[0]._id}`;
    link.download = `${shop[0].shopName}-categories.${type}`; // ✅ filename as shopUsername
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="category_container w-full">
        {shop?.length <= 0 && (
          <div className="no_category_content">
            <div className="icon">
              <Lottie
                animationData={nodataAnime}
                background="transparent"
                speed="1"
                style={
                  window.innerWidth > 776 ? { width: "20%" } : { width: "50%" }
                }
                loop
                autoplay
              ></Lottie>
            </div>
            <div className="note">
              <p className="text-center text-sm">
                <span>
                  Store <img src={shopIcon} alt="" /> Not Found!
                </span>{" "}
                Please Create Your Store in My Store Section....{" "}
                <Link
                  to={"/client/My-Shop"}
                  className="text-sm text-[#35A853] flex gap-1 place-items-center"
                >
                  <FaArrowLeft /> Create Store
                </Link>{" "}
              </p>
            </div>
          </div>
        )}

        {CategoryFormToggle || CategoryEditFormToggle ? (
          <>
            <div className="category_fullWidth_container">
              <AddCategoryForm
                setCategoryFormToggle={setCategoryFormToggle}
                CategoryFormToggle={CategoryFormToggle}
                SelectedShop={SelectedShop}
                SeletedCategory={SeletedCategory}
                setSeletedCategory={setSeletedCategory}
                CategoryEditFormToggle={CategoryEditFormToggle}
                setCategoryEditFormToggle={setCategoryEditFormToggle}
                SingleCategoryId={SingleCategoryId}
                setSingleCategoryId={setSingleCategoryId}
                shop={shop}
                CategoryCount={CategoryCount}
                setCategoryCount={setCategoryCount}
                FetchCategory={FetchCategory}
              />
            </div>
          </>
        ) : (
          <>
            {shop?.length > 0 ? (
              <>
                

                <div className="category_content w-full">
  


{/* Category Page Header */}
<div
  className="
    bg-white
    rounded-2xl
    border
    border-gray-100
    shadow-[0_8px_30px_rgba(0,0,0,0.06)]

    p-2
    sm:p-2
    mb-6
  "
>


  {/* Top Section */}

  <div
    className="
      flex
      flex-col
      lg:flex-row

      justify-between
      gap-5

      lg:items-start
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

        🛍️ Store Categories

      </h2>


      <p
        className="
          mt-1

          text-sm
          text-gray-500
        "
      >

        Organize your products and manage store collections.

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

          sm:px-3
          px-1
          py-2
        "
      >

        <Usage
          limit={limit}
          usage={usage}
          title="Category"
        />


      </div>




      {/* Add Category */}

      {usage < limit && (

        <button
          onClick={() =>
            setCategoryFormToggle(true)
          }

          disabled={usage >= limit}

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

          Create Category


        </button>

      )}



    </div>



  </div>






  {/* Category Type Filters */}

  <div
    className="
      sm:mt-2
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
        name:"all",
        label:"All",
        icon:"✨"
      },

      {
        name:"Grocery",
        label:"Grocery",
        icon:"🥦"
      },

      {
        name:"Clothing",
        label:"Fashion",
        icon:"👕"
      },

      {
        name:"Footwear",
        label:"Footwear",
        icon:"👟"
      },

      {
        name:"Electronics",
        label:"Electronics",
        icon:"📱"
      }

    ].map((item)=>{


      const isActive =
        categoryType === item.name;



      return (

        <button

          key={item.name}

          onClick={() =>
            setCategoryType(item.name)
          }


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
              isActive

              ? `

              bg-gradient-to-r
              from-[#E8FFEE]
              to-[#D6F8DE]

              text-[#35A853]

              border-green-300

              shadow-md
              shadow-green-100

              `


              :

              `

              bg-gray-50

              text-gray-500

              border-gray-200


              hover:bg-green-50
              hover:text-green-600
              hover:border-green-200

              `

            }


          `}
        >


          <span className="text-base">

            {item.icon}

          </span>


          <span>

            {item.label}

          </span>


        </button>

      )

    })}


  </div>


</div>
             
                  <CategoryList
  category={filteredCategories}
  shop={shop}
  setSeletedCategory={setSeletedCategory}
  setDeleteCategoryId={setDeleteCategoryId}
  setCategoryEditFormToggle={setCategoryEditFormToggle}
  setSingleCategoryId={setSingleCategoryId}
  DeleteCategoryId={DeleteCategoryId}
  HandleCategoryDelete={HandleCategoryDelete}
/>
                </div>
              </>
            ) : (
              ""
            )}
          </>
        )}

        {/* export datas */}
        {/* {category?.length > 0 ? (
          <>
            <div className="absolute top-10 right-6  space-x-6 mt-4 hidden sm:flex">
            
              <div className="relative group sm:w-[130px]  flex justify-end">
                <button
                  onClick={() => handleExport("json")}
                  className="flex items-center gap-2 px-3 py-2 text-sm bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 active:scale-95 transition transform group"
                >
                  <FileJson className="w-4 h-4 group-hover:animate-bounce" />
                  JSON
                </button>
          
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition transform px-2 py-1 text-xs text-white bg-gray-800 rounded-md shadow w-full">
                  Download as JSON
                </span>
              </div>

         
              <div className="relative group sm:w-[130px] flex justify-end">
                <button
                  onClick={() => handleExport("csv")}
                  className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition transform group"
                >
                  <FileSpreadsheet className="w-4 h-4 group-hover:animate-bounce" />
                  CSV
                </button>
                
                <span className="absolute w-full -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition transform px-2 py-1 text-xs text-white bg-gray-800 rounded-md shadow">
                  Download as CSV
                </span>
              </div>
            </div>
          </>
        ) : (
        ''
        )} */}
      </div>
    </>
  );
};

export default Category;
