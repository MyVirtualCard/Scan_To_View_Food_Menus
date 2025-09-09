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
      console.error("❌ Fetch failed:", error.response?.data?.message || error.message);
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
      fetchPlanAndShop(); // ✅ refresh state
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop");
    } finally {
      toast.dismiss(toastId);
      setDeletePopupToggle(false);
    }
  };

  // 🔹 Show loader until both `loading` is false AND 5s have passed
  // 🔹 Show loader until BOTH conditions are satisfied
  // if (loading || !minLoadingDone) {
  //   return (
  //     <div className="flex items-center justify-center h-full">
  //       <motion.div
  //         initial={{ opacity: 1 }}
  //         animate={{ opacity: loading? 1 : 0 }}
  //         transition={{ duration: 0.5 }}
  //       >
  //         <ClientLoader />
  //       </motion.div>
  //     </div>
  //   );
  // }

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

console.log(shop)
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key="shop-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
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
                      <div
                        className={`relative ${
                          FullDescription != null ? "shadowback" : ""
                        }`}
                      >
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

                        {/* Title */}
                        {!FullDescription && (
                          <h3 className="text-2xl font-bold text-gray-800 mb-6">
                            Your Shops
                          </h3>
                        )}

                        {/* Shop cards */}

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {shop.map((data, index) => (
                            <motion.div
                              key={index}
                              className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 overflow-hidden"
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1, duration: 0.4 }}
                              whileHover={{ scale: 1.03 }}
                            >
                              {/* Banner */}
                              <div
                                className="flex items-center p-4"
                                style={{ backgroundColor: data?.themeColor }}
                              >
                                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center overflow-hidden">
                                  {data.logo?.url ? (
                                    <img
                                      src={data.logo?.url}
                                      alt="logo"
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <img
                                      src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                                      alt="logo"
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                </div>
                                <div className="ml-4">
                                  <p className="text-white text-lg font-bold">
                                    {data?.shopName}
                                  </p>
                                  <small className="text-white/80">
                                    {data?.type === "Both"
                                      ? "Both Veg & Non-Veg Hotel"
                                      : data?.type}
                                  </small>
                                </div>
                              </div>

                              {/* Details */}
                              <div className="p-4 space-y-4">
                                {/* Description */}
                                <div>
                                  <div className="flex justify-between items-center text-gray-700 font-medium">
                                    <span className="flex items-center gap-2">
                                      <MdDescription /> Description
                                    </span>
                                    <button
                                      className="text-sm text-blue-600 flex items-center gap-1 hover:underline"
                                      onClick={() =>
                                        setFullDescription(data?.description)
                                      }
                                    >
                                      Read More <MdReadMore />
                                    </button>
                                  </div>
                                  <p className="mt-2 text-gray-600 text-sm">
                                    {data?.description.slice(0, 100)}...
                                  </p>
                                </div>

                                {/* Location & Contact */}
                                <div>
                                  <div className="flex justify-between items-center text-gray-700 font-medium">
                                    <span className="flex items-center gap-2">
                                      <FaMapLocationDot /> Location
                                    </span>
                                    <span className="flex items-center gap-2 text-gray-600 text-sm">
                                      <CiPhone /> {data?.phone}
                                    </span>
                                  </div>
                                  <p className="mt-2 text-gray-600 text-sm leading-snug">
                                    {data?.addressLine1},<br />
                                    {data?.state}, {data?.country} -{" "}
                                    {data?.pincode}
                                  </p>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-2 text-center">
                                  <div className="bg-gray-50 rounded-lg p-2">
                                    <p className="font-bold text-lg text-gray-800">
                                      {category?.length < 10
                                        ? "0" + category?.length
                                        : category?.length}
                                    </p>
                                    <small className="text-gray-500">
                                      Categories
                                    </small>
                                  </div>
                                  <div className="bg-gray-50 rounded-lg p-2">
                                    <p className="font-bold text-lg text-gray-800">
                                      {items?.length < 10
                                        ? "0" + items?.length
                                        : items?.length}
                                    </p>
                                    <small className="text-gray-500">
                                      Items
                                    </small>
                                  </div>
                                  <div className="bg-gray-50 rounded-lg p-2">
                                    <p className="font-bold text-green-600">
                                      Active
                                    </p>
                                    <small className="text-gray-500">
                                      Status
                                    </small>
                                  </div>
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="flex justify-between p-4 border-t border-gray-300 bg-gray-50">
                                <button
                                  onClick={() => {
                                    setDeletePopupToggle(true);
                                    setDeleteShopId(data._id);
                                  }}
                                  className=" flex place-items-center justify-center bg-red-600 gap-3 px-4 py-2 text-white border border-red-600 rounded-lg hover:bg-red-700 hover:text-white transition"
                                >
                                  <BiSolidTrash />
                                  Delete
                                </button>
                                <button
                                  onClick={() => {
                                    setShopEditFormToggle(true);
                                    setSingleShopId(data._id);
                                    setSelectedShopId(data._id);
                                  }}
                                  className="flex place-items-center justify-center gap-3 px-4 py-2 text-white rounded-lg"
                                  style={{ backgroundColor: data?.themeColor }}
                                >
                                  <CiEdit />
                                  Edit
                                </button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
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
      </AnimatePresence>
    </>
  );
};

export default Shop_Content;
