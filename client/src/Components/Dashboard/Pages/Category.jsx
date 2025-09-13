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
import {  AnimatePresence } from "framer-motion";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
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
      <div className="w-full max-w-md mx-start mt-4">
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
  return (
    <>
      <div className="category_container">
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
              <p>
                <span>
                  Store <img src={shopIcon} alt="" /> Not Found!
                </span>{" "}
                Please Create Your Store in My Store Section....{" "}
                <Link
                  to={"/client/My-Shop"}
                  className="text-sm text-blue-700 flex gap-1 place-items-center"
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
                <div className="category_shop_detail_container">
                  <div className="title">
                    <h4>Created Shops</h4>
                  </div>
                  {shop?.map((data, index) => {
                    return (
                      <div
                        className={`shop_detail`}
                        key={index}
                        id="active-shop"
                        onClick={() => setSelectedShop(data)}
                      >
                        <div className="left">
                          <div className="logo1">
                            {data?.logo?.url == null ? (
                              <img
                                src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                                alt="logo"
                              />
                            ) : (
                              <img src={data?.logo?.url} alt="logo"></img>
                            )}
                          </div>
                        </div>
                        <div className="right">
                          <h5>{data?.shopName}</h5>
                          <small>
                            {data?.type === "Both" &&
                              "Both Vegetarian & Non-Vegetarian Hotel"}
                            {data?.type}
                          </small>
                          <p className="place">
                            {data?.city} , {data?.state}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="category_content">
                  <div className="header_session">
                    <div className="left">
                  
                      <Usage limit={limit} usage={usage} title={"Category"} />
     
                    </div>
                    <div className="right">
                      {usage < limit ? (
                        <button
                          onClick={() => setCategoryFormToggle(true)}
                          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
                          disabled={usage >= limit} // just in case
                        >
                          <IoMdAdd className="icon text-lg" /> Add Category
                        </button>
                      ) : (
                    
                        ""
                      )}
                    </div>
                  </div>

                  {category?.length > 0 ? (

                    // <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    //   {category.map((data, index) => (
                    //     <div
                    //       key={index}
                    //       className="bg-white hover:shadow-md hover:scale-102 rounded-md overflow-hidden transition duration-300 border border-gray-300 shadow-gray-400"
                    //     >
                    //       {/* Title */}
                    //       <h3 className="text-lg font-semibold text-white truncate text-center py-3 w-full bg-gray-600">
                    //         {data?.categoryName?.length > 20 ? (
                    //           <> {data?.categoryName?.slice(0, 20) + "..."}</>
                    //         ) : (
                    //           <> {data?.categoryName}</>
                    //         )}
                    //       </h3>
                    //       {/* Image */}
                    //       <div className="h-30 w-auto flex items-center justify-center bg-gray-50 overflow-hidden">
                    //         <img
                    //           src={
                    //             data.ImageType === "Upload_Image" &&
                    //             data?.image?.url
                    //               ? data.image.url
                    //               : data.ImageType === "Paste_Image_Address" &&
                    //                 data?.ImageAddress.length > 0
                    //               ? data.ImageAddress
                    //               : data.ImageType === "Icon_Link" &&
                    //                 data?.IconLink.length > 0
                    //               ? data.IconLink
                    //               : "https://via.placeholder.com/150"
                    //           }
                    //           alt="Category"
                    //           className="w-auto h-full object-cover"
                    //         />
                    //       </div>

                    //       {/* Content */}
                    //       <div className="">
                    //         <div className="desc flex flex-col p-2">
                    //           <h6 className="font-semibold text-sm">
                    //             Description :
                    //           </h6>
                    //           <p className="text-sm text-gray-500 mt-1 min-h-[50px]">
                    //             {data?.description?.length > 90 ? (
                    //               <>
                    //                 {" "}
                    //                 {data?.description?.slice(0, 90) + "..."}
                    //               </>
                    //             ) : (
                    //               <> {data?.description || "No description"}</>
                    //             )}
                    //           </p>
                    //         </div>

                    //         <small className="text-blue-600 p-2 min-h[50px]">
                    //           <span className="text-gray-700 font-semibold">
                    //             Slug :{" "}
                    //           </span>
                    //           {data?.slug?.length > 50 ? (
                    //             <> {data?.slug?.slice(0, 50) + "..."}</>
                    //           ) : (
                    //             <> {data?.slug || "No Slug"}</>
                    //           )}
                    //         </small>

                   

                    //         {/* Action Buttons */}
                    //         <div className="flex justify-between mt-4 p-2">
                    //           <button
                    //             className="px-2 py-1 text-sm text-red-600 border border-red-500 rounded-md hover:bg-red-500 hover:text-white  flex place-items-center justify-center gap-1"
                    //             onClick={() => {
                    //               setSeletedCategory(data);
                    //               setDeleteCategoryId(data._id);
                    //             }}
                    //           >
                    //             <svg
                    //               xmlns="http://www.w3.org/2000/svg"
                    //               className="w-4 h-4"
                    //               fill="none"
                    //               viewBox="0 0 24 24"
                    //               stroke="currentColor"
                    //             >
                    //               <path
                    //                 strokeLinecap="round"
                    //                 strokeLinejoin="round"
                    //                 strokeWidth={2}
                    //                 d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-3h4m-4 0a1 1 0 00-1 1v1h6V5a1 1 0 00-1-1m-4 0h4"
                    //               />
                    //             </svg>
                    //             Delete
                    //           </button>
                    //           <button
                    //             className="px-2 py-1 text-sm text-indigo-600 border border-indigo-500 rounded-md hover:bg-indigo-500 hover:text-white  flex place-items-center justify-center gap-1"
                    //             onClick={() => {
                    //               setSeletedCategory(data);
                    //               setCategoryEditFormToggle(true);
                    //               setSingleCategoryId(data._id);
                    //             }}
                    //           >
                    //             <svg
                    //               xmlns="http://www.w3.org/2000/svg"
                    //               className="w-4 h-4"
                    //               fill="none"
                    //               viewBox="0 0 24 24"
                    //               stroke="currentColor"
                    //             >
                    //               <path
                    //                 strokeLinecap="round"
                    //                 strokeLinejoin="round"
                    //                 strokeWidth={2}
                    //                 d="M15.232 5.232l3.536 3.536M9 11l3.536 3.536M3 21h6l12-12-6-6L3 21z"
                    //               />
                    //             </svg>
                    //             Edit
                    //           </button>
                    //         </div>
                    //       </div>

                    //       {/* Conditional Delete Popup */}
                    //       {DeleteCategoryId === data._id && (
                    //         <div className="p-4 bg-red-50 border-t border-red-200">
                    //           <p className="text-xs text-gray-700 mb-2">
                    //             Are you sure you want to delete this category?
                    //           </p>
                    //           <div className="flex gap-2">
                    //             <button
                    //               className="px-3 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                    //               onClick={() => setDeleteCategoryId(null)}
                    //             >
                    //               Cancel
                    //             </button>
                    //             <button
                    //               className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                    //               onClick={() => {
                    //                 HandleCategoryDelete(data._id);
                    //                 setDeleteCategoryId(null);
                    //               }}
                    //             >
                    //               Delete
                    //             </button>
                    //           </div>
                    //         </div>
                    //       )}
                    //     </div>
                    //   ))}
                    // </div>
                    <div className="overflow-x-auto w-full rounded-lg mt-6">
  <table className="min-w-full divide-y divide-gray-200">
    {/* Header */}
    <thead className="bg-gray-600 text-white font-medium">
      <tr>
        <th className="px-2 py-3 text-center text-[0.9rem]">S.No</th>
        <th className="px-4 py-3 text-center text-[0.9rem]">Image</th>
        <th className="px-4 py-3 text-left text-[0.9rem]">Category Name</th>
        <th className="px-4 py-3 text-left text-[0.9rem]">Description</th>
        <th className="px-4 py-3 text-left text-[0.9rem]">Slug</th>
        {(shop[0]?.type === "Pure Veg Hotels" ||
          shop[0]?.type === "Non-Veg Specials" ||
          shop[0]?.type === "Both") && (
          <>
            <th className="px-4 py-3 text-center text-[0.9rem]">Available Days</th>
            <th className="px-4 py-3 text-center text-[0.9rem]">Time</th>
          </>
        )}
        <th className="px-4 py-3 text-center text-[0.9rem]">Actions</th>
      </tr>
    </thead>

    {/* Body */}
    <tbody className="bg-gray-100 divide-y divide-gray-200">
      <AnimatePresence>
        {category?.length > 0 ? (
          category.map((data, index) => (
            <motion.tr
              key={data._id}
              className="text-sm text-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              {/* Serial No */}
              <td className="px-2 py-3 text-center">{index + 1}</td>

              {/* Category Image */}
              <td className="px-2 py-3 text-center">
                <img
                  src={
                    data.ImageType === "Upload_Image" && data?.image?.url
                      ? data.image.url
                      : data.ImageType === "Paste_Image_Address" && data?.ImageAddress?.length > 0
                      ? data.ImageAddress
                      : data.ImageType === "Icon_Link" && data?.IconLink?.length > 0
                      ? data.IconLink
                      : "https://via.placeholder.com/100"
                  }
                  alt="Category"
                  className="w-auto h-16 object-cover rounded mx-auto shadow-sm"
                />
              </td>

              {/* Category Name */}
              <td className="px-4 py-3 text-left">{data?.categoryName}</td>

              {/* Description */}
              <td className="px-4 py-3 text-left text-gray-600">
                {data?.description?.length > 90
                  ? data.description.slice(0, 90) + "..."
                  : data?.description || "No description"}
              </td>

              {/* Slug */}
              <td className="px-4 py-3 text-left text-blue-600">
                {data?.slug?.length > 50 ? data.slug.slice(0, 50) + "..." : data?.slug || "No Slug"}
              </td>

              {/* Days & Time (Conditional) */}
              {(shop[0]?.type === "Pure Veg Hotels" ||
                shop[0]?.type === "Non-Veg Specials" ||
                shop[0]?.type === "Both") && (
                <>
                  <td className="px-4 py-3 text-center">
                    <div className="flex flex-wrap justify-center gap-1">
                      {data?.availableDays?.length > 0
                        ? data.availableDays.map((day, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full"
                            >
                              {day}
                            </span>
                          ))
                        : "-"}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-gray-600">
                    Start: {data?.startTime || "--"} <br />
                    End: {data?.endTime || "--"}
                  </td>
                </>
              )}

              {/* Actions */}
              <td className="px-2 py-3 text-center">
                <div className="flex justify-center items-center gap-4">
                  <button
                    className="text-red-600 hover:text-red-800 flex justify-center items-center gap-1"
                    onClick={() => {
                      setSeletedCategory(data);
                      setDeleteCategoryId(data._id);
                    }}
                  >
                    <MdDeleteOutline /> Delete
                  </button>
                  <button
                    className="text-indigo-600 hover:text-indigo-900 flex justify-center items-center gap-1"
                    onClick={() => {
                      setSeletedCategory(data);
                      setCategoryEditFormToggle(true);
                      setSingleCategoryId(data._id);
                    }}
                  >
                    <CiEdit /> Edit
                  </button>
                </div>

                {/* Delete Confirmation */}
                {DeleteCategoryId === data._id && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded">
                    <p className="text-xs text-gray-700 mb-2">
                      Are you sure you want to delete this category?
                    </p>
                    <div className="flex gap-2 justify-center">
                      <button
                        className="px-3 py-1 text-xs bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() => setDeleteCategoryId(null)}
                      >
                        Cancel
                      </button>
                      <button
                        className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                        onClick={() => {
                          HandleCategoryDelete(data._id);
                          setDeleteCategoryId(null);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </td>
            </motion.tr>
          ))
        ) : (
          <tr className="bg-gray-200">
            <td
              colSpan={7}
              className="px-4 py-3 text-center text-orange-500"
            >
              No categories found. Add a new one!
            </td>
          </tr>
        )}
      </AnimatePresence>
    </tbody>
  </table>
</div>

                  ) : (
                    <div className="text-center py-6">
                      <small className="text-gray-500">
                        Nothing to see... yet. Add your first category! 🚀
                      </small>
                    </div>
                  )}
                </div>
              </>
            ) : (
              ""
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Category;
