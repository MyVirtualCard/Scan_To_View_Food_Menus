import React, { useState, useEffect } from "react";
import "./styles/Shop.scss";
import { FcShop } from "react-icons/fc";
import { FaPlus, FaSquarePhone, FaUserCheck } from "react-icons/fa6";
import AddShopForm from "./Forms/AddShopForm";
import { useContext } from "react";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";
import { MdDescription } from "react-icons/md";
import { MdReadMore } from "react-icons/md";
import { IoIosCloseCircle } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import { AiOutlineDelete } from "react-icons/ai";
import { CiPhone } from "react-icons/ci";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { BiSolidFoodMenu } from "react-icons/bi";
import Lottie from "lottie-react";
import shopAnime from "../../../assets/Lottie_Animation/shop.json";
import { useLocation } from "react-router-dom";
import PlanComponent from "./Plan";
import { motion, AnimatePresence } from "framer-motion";
import { BiSolidTrash } from "react-icons/bi";
import { CiEdit } from "react-icons/ci";
import ClientLoader from "../PageLoader/ClientLoader";
const Shop_Content = () => {
  let location = useLocation();
  let {
    backendUrl,
    shop,
    setShop,

    category,
    items,
    CurrentShopData,
    setCurrentShopData,
    setReload,
    plan,
    setPlan,
    user,
  } = useContext(AppContext);
  let [OpenForm, setOpenForm] = useState(false);
  let [FullDescription, setFullDescription] = useState(null);
  let [EditFormToggle, setEditToggle] = useState(false);
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteShopId, setDeleteShopId] = useState(null);

  //Edit States:
  const [ShopEditFormToggle, setShopEditFormToggle] = useState(false);
  const [SingleShopId, setSingleShopId] = useState(null);
  const [selectedShopId, setSelectedShopId] = useState(null);
  const [hasActivePlan, setHasActivePlan] = useState(false);
  let [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);

  // Ensure loader shows for at least 3s
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadingDone(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const fetchPlanAndShop = async () => {
    setLoading(true); // start spinner
    try {
      // Step 1: Check subscription
      const { data: planData } = await axios.get(
        `${backendUrl}/api/subscription/check`,
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      setHasActivePlan(planData?.hasActivePlan || false);
      setPlan(planData || []);

      // Step 2: If plan active → fetch shop details
      if (planData?.hasActivePlan) {
        const shopRes = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        });

        if (shopRes.data?.success && shopRes.data?.data?.length > 0) {
          setShop(shopRes.data.data); // ✅ store whole array
          setOpenForm(false);
          setShopEditFormToggle(false);
          setCurrentShopData(shopRes.data.data[0]); // keep first as current
        } else {
          setShop([]);
          console.warn("⚠️ No shop data found!");
          setCurrentShopData(null);
        }
      } else {
        setShop([]); // clear shop if no plan
      }
    } catch (error) {
      console.error(
        "❌ Fetch failed:",
        error.response?.data?.message || error.message
      );
      // toast.error(error.response?.data?.message || "Failed to fetch subscription/shop data");
    } finally {
      setLoading(false); // stop spinner
    }
  };

  useEffect(() => {
    fetchPlanAndShop();
  }, [location.pathname]); // rerun when path changes

  const HandleShopDelete = async () => {
    const toastId = toast.loading("Deleting...");
    try {
      await axios.delete(`${backendUrl}/api/shop/${DeleteShopId}`, {
        withCredentials: true,
      });
      toast.success("Shop deleted successfully");
      setOpenForm(false);
      setShop([]);
      fetchPlanAndShop(); // ✅ refresh state
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop");
    } finally {
      toast.dismiss(toastId);
      setDeletePopupToggle(false);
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
      <AnimatePresence mode="wait" >
        {/* //Desktop */}
        <motion.div
          key="shop-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden md:block"
        >
          {hasActivePlan ? (
            <>
              {/*If No Shop Found Display Add Shop Note */}
              {!OpenForm && shop?.length <= 0 && (
                <div className="shop_container">
                  <div className="icon">
                    <Lottie
                      animationData={shopAnime}
                      background="transparent"
                      speed="1"
                      style={
                        window.innerWidth > 776
                          ? { width: "25%" }
                          : { width: "50%" }
                      }
                      loop
                      autoplay
                    ></Lottie>
                  </div>
                  {/* Note */}
                  <motion.div
                    className="note mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    <p className="text-gray-700 text-lg md:text-xl font-medium text-center">
                      Your business journey starts here! 🚀 <br />
                      <span className="text-purple-600 font-semibold text-center text-sm">
                        Ready to add your first Shop?
                      </span>
                    </p>
                  </motion.div>

                  {/* Action Button */}
                  <motion.div
                    className="action"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <motion.button
                      onClick={() => setOpenForm(true)}
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all text-lg font-semibold"
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaPlus className="icon" /> Create Shop
                    </motion.button>
                  </motion.div>
                </div>
              )}

              {/* //Shop Create Form And Edit Form */}
              {OpenForm || ShopEditFormToggle ? (
                <>
                  <div className="addshop_container">
                    <AddShopForm
                      setOpenForm={setOpenForm}
                      OpenForm={OpenForm}
                      ShopEditFormToggle={ShopEditFormToggle}
                      setShopEditFormToggle={setShopEditFormToggle}
                      SingleShopId={SingleShopId}
                      setSingleShopId={setSingleShopId}
                      selectedShopId={selectedShopId}
                      fetchPlanAndShop={fetchPlanAndShop}
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Created Shop Detail Box page */}

                  <div className="p-6">
                    {shop?.length > 0 && (
                      <>
                        {/* Title */}
                        {!FullDescription && (
                          <h3 className="text-2xl font-bold text-gray-800 mb-6">
                            Your Shops
                          </h3>
                        )}

                        {/* Full description popup */}
                        <AnimatePresence>
                          {FullDescription && (
                            <motion.div
                              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                            >
                              <motion.div
                                className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-6"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <div className="flex justify-between items-center border-b pb-3">
                                  <h4 className="text-xl font-semibold">
                                    Shop Description
                                  </h4>
                                  <button
                                    className="text-gray-500 hover:text-red-500 text-2xl"
                                    onClick={() => setFullDescription(null)}
                                  >
                                    <IoIosCloseCircle />
                                  </button>
                                </div>
                                <div className="mt-4 text-gray-700 leading-relaxed">
                                  <p>{FullDescription}</p>
                                </div>
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="overflow-x-auto mt-10">
                          <table className="table-auto w-full border-collapse">
                            <thead className="bg-violet-500 text-white font-medium text-sm sticky top-0 z-10 rounded rounded-tl-xl rounded-tr-xl">
                              <tr >
                                <th className="px-4 py-3 text-left w-[220px">
                                  Shop
                                </th>
                                <th className="px-4 py-3 text-left">
                                  Description
                                </th>
                                <th className="px-4 py-3 text-left">
                                  Location
                                </th>
                                <th className="px-4 py-3">Categories</th>
                                <th className="px-4 py-3">Items</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-center">
                                  Actions
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-gray-200 hover:bg-gray-350 transition transform">
                              {shop.map((data, index) => (
                                <tr key={index}>
                                  {/* Shop Name + Logo */}
                                  <td className="px-4 py-3 flex flex-col items-start gap-1 w-[220px]">
                                    <img
                                      src={
                                        data.logo?.url ||
                                        "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                                      }
                                      alt="logo"
                                      className="w-12  rounded-lg object-cover border border-gray-300 shadow-sm"
                                    />
                                    <div>
                                      <p className="font-bold text-gray-800 font-medium">
                                        {data.shopName}
                                      </p>
                                      <small className="text-gray-500">
                                        {data.type}
                                      </small>
                                    </div>
                                  </td>

                                  {/* Description */}
                                  <td className="px-4 py-3 text-sm text-gray-600">
                                    {data.description.length > 50
                                      ? data.description.slice(0, 100) + "..."
                                      : data.description}
                                    <button
                                      className="text-blue-600 text-xs ml-2 hover:underline"
                                      onClick={() =>
                                        setFullDescription(data.description)
                                      }
                                    >
                                      Read More
                                    </button>
                                  </td>

                                  {/* Location */}
                                  <td className="px-4 py-3 text-sm text-gray-600 leading-snug">
                                    {data.addressLine1}, {data.state},{" "}
                                    {data.country} - {data.pincode}
                                    <div className="text-gray-500 text-xs flex items-center gap-1 mt-1">
                                      <CiPhone /> {data.phone}
                                    </div>
                                  </td>

                                  {/* Categories */}
                                  <td className="px-4 py-3 text-center font-semibold text-gray-800">
                                    {category?.length < 10 &&
                                    category?.length > 0
                                      ? "0" + category?.length
                                      : category?.length}
                                  </td>

                                  {/* Items */}
                                  <td className="px-4 py-3 text-center font-semibold text-gray-800  ">
                                    {items?.length < 10 && items?.length > 0
                                      ? "0" + items?.length
                                      : items?.length}
                                  </td>

                                  {/* Status */}
                                  <td className="px-4 py-3 text-center">
                                    <span
                                      className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
                                        data.shopName
                                          ? "bg-green-100 text-green-700"
                                          : "bg-red-100 text-red-700"
                                      }`}
                                    >
                                      Active
                                    </span>
                                  </td>

                                  {/* Actions */}
                                  <td className="px-4 py-3 text-center">
                                    <div className="flex justify-center gap-2">
                                      <button
                                        onClick={() => {
                                          setShopEditFormToggle(true);
                                          setSingleShopId(data._id);
                                        }}
                                        className="text-gray-500 px-3 flex justify-center place-items-center gap-1 py-1 rounded-md text-sm hover:text-gray-600 transform hover:scale-105 transition"
                                      >
                                        <CiEdit />
                                        Edit
                                      </button>
                                      <button
                                        onClick={() => {
                                          setDeletePopupToggle(true);
                                          setDeleteShopId(data._id);
                                        }}
                                        className="text-red-500 flex justify-center place-items-center gap-1 px-3 py-1 rounded-md text-sm hover:text-red-600 transform hover:scale-105 transition"
                                      >
                                        <AiOutlineDelete />
                                        Delete
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                    {/* Delete Confirmation */}
                    <AnimatePresence>
                      {DeletePopupToggle && (
                        <motion.div
                          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <motion.div
                            className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full text-center"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="text-gray-700 mb-4">
                              Are you sure you want to delete this shop?
                            </p>
                            <div className="flex justify-center gap-4">
                              <button
                                className="px-4 py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-100"
                                onClick={() => setDeletePopupToggle(false)}
                              >
                                Cancel
                              </button>
                              <button
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                                onClick={() => HandleShopDelete()}
                              >
                                Delete
                              </button>
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <div className="plan_container">
                <PlanComponent
                  hasActivePlan={hasActivePlan}
                  setHasActivePlan={setHasActivePlan}
                />
              </div>
            </>
          )}
        </motion.div>

        {/* //Mobile */}
  <motion.div
    key="shop-content"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="w-full px-1 sm:px:2 lg:px-2 py-2 md:hidden block"
  >
    {hasActivePlan ? (
      <>
        {/* ❌ No Shops */}
        {!OpenForm && shop?.length <= 0 && (
          <div className="flex flex-col items-center justify-center gap-6 text-center mt-10">
            <div className="w-full max-w-xs sm:max-w-sm">
              <Lottie
                animationData={shopAnime}
                background="transparent"
                speed={1}
                style={{ width: "100%" }}
                loop
                autoplay
              />
            </div>

            <motion.p
              className="text-gray-700 text-base sm:text-lg font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Your business journey starts here! 🚀 <br />
              <span className="text-purple-600 font-semibold text-sm sm:text-base">
                Ready to add your first Shop?
              </span>
            </motion.p>

            <motion.button
              onClick={() => setOpenForm(true)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all text-base sm:text-lg font-semibold"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus className="icon" /> Create Shop
            </motion.button>
          </div>
        )}
        
        {/* ➕ Add/Edit Shop Form */}
        {(OpenForm || ShopEditFormToggle) && (
          <div className="w-full  mx-auto mt-0">
            <AddShopForm
              setOpenForm={setOpenForm}
              OpenForm={OpenForm}
              ShopEditFormToggle={ShopEditFormToggle}
              setShopEditFormToggle={setShopEditFormToggle}
              SingleShopId={SingleShopId}
              setSingleShopId={setSingleShopId}
              selectedShopId={selectedShopId}
              fetchPlanAndShop={fetchPlanAndShop}
            />
          </div>
        )}

        {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && <>
            {/* Title */}
                        {!FullDescription && (
                          <h3 className="text-xl font-bold text-gray-800 mb-1 p-2">
                            Your Shops
                          </h3>
                        )}

                        {/* Full description popup */}
                        <AnimatePresence>
                          {FullDescription && (
                            <motion.div
                              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                            >
                              <motion.div
                                className="bg-white rounded-sm  max-w-lg w-full p-6 m-2"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <div className="flex justify-between items-center border-b border-gray-300 pb-2">
                                  <h4 className="text-xl font-semibold">
                                    Shop Description
                                  </h4>
                                  <button
                                    className="text-red-400 hover:text-red-500 text-2xl"
                                    onClick={() => setFullDescription(null)}
                                  >
                                    <IoIosCloseCircle />
                                  </button>
                                </div>
                                <div className="mt-2 text-gray-700 text-sm leading-relaxed">
                                  <p>{FullDescription}</p>
                                </div>
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                         {/* Delete Confirmation */}
                    <AnimatePresence>
                      {DeletePopupToggle && (
                        <motion.div
                          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <motion.div
                            className="bg-white rounded-xl shadow-lg p-6 m-5 max-w-sm w-full text-center"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <p className="text-gray-700 mb-4 text-sm">
                              Are you sure you want to delete this shop?
                            </p>
                            <div className="flex justify-between text-sm gap-4">
                              <button
                                className="px-4 py-2 rounded-sm border border-gray-400 text-gray-600 hover:bg-gray-100"
                                onClick={() => setDeletePopupToggle(false)}
                              >
                                Cancel
                              </button>
                              <button
                                className="px-4 py-2 rounded-sm bg-red-600 text-white hover:bg-red-700"
                                onClick={() => HandleShopDelete()}
                              >
                                Delete
                              </button>
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

        </>}

        {/* 🏬 Shops Card List */}
        {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
            {shop.map((data, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-md border border-gray-300  p-4 flex flex-col gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                {/* Logo + Name */}
                <div className="flex items-center gap-3">
                  <img
                    src={
                      data.logo?.url ||
                      "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                    }
                    alt="logo"
                    className="w-12 h-12 rounded-md object-cover border border-gray-300"
                  />
                  <div>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">
                      {data.shopName}
                    </p>
                    <small className="text-gray-500 text-xs">{data.type}</small>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base leading-snug">
                  {data.description.length > 60
                    ? data.description.slice(0, 80) + "..."
                    : data.description}
                  {data.description.length > 80 && (
                    <button
                      className="text-blue-600 text-xs ml-1 hover:underline"
                      onClick={() => setFullDescription(data.description)}
                    >
                      Read More
                    </button>
                  )}
                </p>

                {/* Location */}
                <div className="text-gray-500 text-xs sm:text-sm flex flex-col gap-1">
                  <p>
                    {data.addressLine1}, <br/>{data.state},{data.country} - {data.pincode}
                  </p>
                  <p className="flex items-center gap-1">
                    <CiPhone className="text-md text-blue-500" /> {data.phone}
                  </p>
                </div>

                {/* Stats */}
                <div className="flex justify-between items-center mt-2 text-gray-700 text-sm sm:text-base">
                  <span className="font-semibold">
                    Categories: {category?.length || 0}
                  </span>
                  <span className="font-semibold">Items: {items?.length || 0}</span>
                </div>

                {/* Status */}
                <div className="mt-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      data.shopName ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    Active
                  </span>
                </div>

                {/* Actions */}
                <div className="flex justify-between gap-2 mt-3">
                  <button
                    onClick={() => {
                      setShopEditFormToggle(true);
                      setSingleShopId(data._id);
                    }}
                    className="flex-1 text-gray-600 flex justify-center items-center gap-1 px-3 py-2 rounded-md text-sm hover:text-gray-700 hover:shadow-md transition"
                  >
                    <CiEdit /> Edit
                  </button>
                  <button
                    onClick={() => {
                      setDeletePopupToggle(true);
                      setDeleteShopId(data._id);
                    }}
                    className="flex-1 text-red-500 flex justify-center items-center gap-1 px-3 py-2 rounded-md text-sm hover:text-red-700 hover:shadow-md transition"
                  >
                    <AiOutlineDelete /> Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </>
    ) : (
      <div className="w-full flex justify-center items-center mt-10">
        <PlanComponent hasActivePlan={hasActivePlan} setHasActivePlan={setHasActivePlan} />
      </div>
    )}
  </motion.div>
      </AnimatePresence>
    </>
  );
};

export default Shop_Content;



  // <motion.div
  //   key="shop-content"
  //   initial={{ opacity: 0, y: 30 }}
  //   animate={{ opacity: 1, y: 0 }}
  //   exit={{ opacity: 0, y: -20 }}
  //   transition={{ duration: 0.6, ease: "easeOut" }}
  //   className="w-full px-1 sm:px:2 lg:px-2 py-2 md:hidden block"
  // >
  //   {hasActivePlan ? (
  //     <>
  //       {/* ❌ No Shops */}
  //       {!OpenForm && shop?.length <= 0 && (
  //         <div className="flex flex-col items-center justify-center gap-6 text-center mt-10">
  //           <div className="w-full max-w-xs sm:max-w-sm">
  //             <Lottie
  //               animationData={shopAnime}
  //               background="transparent"
  //               speed={1}
  //               style={{ width: "100%" }}
  //               loop
  //               autoplay
  //             />
  //           </div>

  //           <motion.p
  //             className="text-gray-700 text-base sm:text-lg font-medium"
  //             initial={{ opacity: 0, y: 20 }}
  //             animate={{ opacity: 1, y: 0 }}
  //             transition={{ delay: 0.3, duration: 0.6 }}
  //           >
  //             Your business journey starts here! 🚀 <br />
  //             <span className="text-purple-600 font-semibold text-sm sm:text-base">
  //               Ready to add your first Shop?
  //             </span>
  //           </motion.p>

  //           <motion.button
  //             onClick={() => setOpenForm(true)}
  //             className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all text-base sm:text-lg font-semibold"
  //             whileHover={{ scale: 1.05, y: -3 }}
  //             whileTap={{ scale: 0.95 }}
  //           >
  //             <FaPlus className="icon" /> Create Shop
  //           </motion.button>
  //         </div>
  //       )}
        
  //       {/* ➕ Add/Edit Shop Form */}
  //       {(OpenForm || ShopEditFormToggle) && (
  //         <div className="w-full  mx-auto mt-0">
  //           <AddShopForm
  //             setOpenForm={setOpenForm}
  //             OpenForm={OpenForm}
  //             ShopEditFormToggle={ShopEditFormToggle}
  //             setShopEditFormToggle={setShopEditFormToggle}
  //             SingleShopId={SingleShopId}
  //             setSingleShopId={setSingleShopId}
  //             selectedShopId={selectedShopId}
  //             fetchPlanAndShop={fetchPlanAndShop}
  //           />
  //         </div>
  //       )}

  //       {!OpenForm && !ShopEditFormToggle && shop?.length && <>
  //           {/* Title */}
  //                       {!FullDescription && (
  //                         <h3 className="text-2xl font-bold text-gray-800 mb-6">
  //                           Your Shops
  //                         </h3>
  //                       )}

  //                       {/* Full description popup */}
  //                       <AnimatePresence>
  //                         {FullDescription && (
  //                           <motion.div
  //                             className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  //                             initial={{ opacity: 0 }}
  //                             animate={{ opacity: 1 }}
  //                             exit={{ opacity: 0 }}
  //                           >
  //                             <motion.div
  //                               className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-6"
  //                               initial={{ scale: 0.8, opacity: 0 }}
  //                               animate={{ scale: 1, opacity: 1 }}
  //                               exit={{ scale: 0.8, opacity: 0 }}
  //                               transition={{ duration: 0.3 }}
  //                             >
  //                               <div className="flex justify-between items-center border-b pb-3">
  //                                 <h4 className="text-xl font-semibold">
  //                                   Shop Description
  //                                 </h4>
  //                                 <button
  //                                   className="text-gray-500 hover:text-red-500 text-2xl"
  //                                   onClick={() => setFullDescription(null)}
  //                                 >
  //                                   <IoIosCloseCircle />
  //                                 </button>
  //                               </div>
  //                               <div className="mt-4 text-gray-700 leading-relaxed">
  //                                 <p>{FullDescription}</p>
  //                               </div>
  //                             </motion.div>
  //                           </motion.div>
  //                         )}
  //                       </AnimatePresence>
  //                        {/* Delete Confirmation */}
  //                   <AnimatePresence>
  //                     {DeletePopupToggle && (
  //                       <motion.div
  //                         className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
  //                         initial={{ opacity: 0 }}
  //                         animate={{ opacity: 1 }}
  //                         exit={{ opacity: 0 }}
  //                       >
  //                         <motion.div
  //                           className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full text-center"
  //                           initial={{ scale: 0.8, opacity: 0 }}
  //                           animate={{ scale: 1, opacity: 1 }}
  //                           exit={{ scale: 0.8, opacity: 0 }}
  //                           transition={{ duration: 0.3 }}
  //                         >
  //                           <p className="text-gray-700 mb-4">
  //                             Are you sure you want to delete this shop?
  //                           </p>
  //                           <div className="flex justify-center gap-4">
  //                             <button
  //                               className="px-4 py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-100"
  //                               onClick={() => setDeletePopupToggle(false)}
  //                             >
  //                               Cancel
  //                             </button>
  //                             <button
  //                               className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
  //                               onClick={() => HandleShopDelete()}
  //                             >
  //                               Delete
  //                             </button>
  //                           </div>
  //                         </motion.div>
  //                       </motion.div>
  //                     )}
  //                   </AnimatePresence>

  //       </>}

  //       {/* 🏬 Shops Card List */}
  //       {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && (
  //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
  //           {shop.map((data, index) => (
  //             <motion.div
  //               key={index}
  //               className="bg-white rounded-xl border border-gray-300 shadow-md p-4 flex flex-col gap-3"
  //               initial={{ opacity: 0, y: 20 }}
  //               animate={{ opacity: 1, y: 0 }}
  //               exit={{ opacity: 0, y: -10 }}
  //               transition={{ duration: 0.3, delay: index * 0.05 }}
  //             >
  //               {/* Logo + Name */}
  //               <div className="flex items-center gap-3">
  //                 <img
  //                   src={
  //                     data.logo?.url ||
  //                     "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
  //                   }
  //                   alt="logo"
  //                   className="w-12 h-12 rounded-md object-cover border border-gray-300"
  //                 />
  //                 <div>
  //                   <p className="font-semibold text-gray-800 text-sm sm:text-base">
  //                     {data.shopName}
  //                   </p>
  //                   <small className="text-gray-500 text-xs">{data.type}</small>
  //                 </div>
  //               </div>

  //               {/* Description */}
  //               <p className="text-gray-600 text-sm sm:text-base leading-snug">
  //                 {data.description.length > 60
  //                   ? data.description.slice(0, 80) + "..."
  //                   : data.description}
  //                 {data.description.length > 80 && (
  //                   <button
  //                     className="text-blue-600 text-xs ml-1 hover:underline"
  //                     onClick={() => setFullDescription(data.description)}
  //                   >
  //                     Read More
  //                   </button>
  //                 )}
  //               </p>

  //               {/* Location */}
  //               <div className="text-gray-500 text-xs sm:text-sm flex flex-col gap-1">
  //                 <p>
  //                   {data.addressLine1}, {data.state}, {data.country} - {data.pincode}
  //                 </p>
  //                 <p className="flex items-center gap-1">
  //                   <CiPhone /> {data.phone}
  //                 </p>
  //               </div>

  //               {/* Stats */}
  //               <div className="flex justify-between items-center mt-2 text-gray-700 text-sm sm:text-base">
  //                 <span className="font-semibold">
  //                   Categories: {category?.length || 0}
  //                 </span>
  //                 <span className="font-semibold">Items: {items?.length || 0}</span>
  //               </div>

  //               {/* Status */}
  //               <div className="mt-2">
  //                 <span
  //                   className={`px-2 py-1 rounded-full text-xs font-semibold ${
  //                     data.shopName ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
  //                   }`}
  //                 >
  //                   Active
  //                 </span>
  //               </div>

  //               {/* Actions */}
  //               <div className="flex justify-between gap-2 mt-3">
  //                 <button
  //                   onClick={() => {
  //                     setShopEditFormToggle(true);
  //                     setSingleShopId(data._id);
  //                   }}
  //                   className="flex-1 text-gray-500 flex justify-center items-center gap-1 px-3 py-2 rounded-md text-sm hover:text-gray-600 shadow-sm hover:shadow-md transition"
  //                 >
  //                   <CiEdit /> Edit
  //                 </button>
  //                 <button
  //                   onClick={() => {
  //                     setDeletePopupToggle(true);
  //                     setDeleteShopId(data._id);
  //                   }}
  //                   className="flex-1 text-red-500 flex justify-center items-center gap-1 px-3 py-2 rounded-md text-sm hover:text-red-600 shadow-sm hover:shadow-md transition"
  //                 >
  //                   <AiOutlineDelete /> Delete
  //                 </button>
  //               </div>
  //             </motion.div>
  //           ))}
  //         </div>
  //       )}
  //     </>
  //   ) : (
  //     <div className="w-full flex justify-center items-center mt-10">
  //       <PlanComponent hasActivePlan={hasActivePlan} setHasActivePlan={setHasActivePlan} />
  //     </div>
  //   )}
  // </motion.div>