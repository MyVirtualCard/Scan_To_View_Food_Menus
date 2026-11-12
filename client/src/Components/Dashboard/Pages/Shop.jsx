// import React, { useState, useEffect } from "react";
// import "./styles/Shop.scss";
// import { FcShop } from "react-icons/fc";
// import { FaPlus, FaSquarePhone, FaUserCheck } from "react-icons/fa6";
// import AddShopForm from "./Forms/AddShopForm";
// import { useContext } from "react";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../../Context/Global_Context";
// import axios from "axios";
// import { MdDescription } from "react-icons/md";
// import { MdReadMore } from "react-icons/md";
// import { IoIosCloseCircle } from "react-icons/io";
// import { FaMapLocationDot } from "react-icons/fa6";
// import { AiOutlineDelete } from "react-icons/ai";
// import { CiLocationOn, CiPhone } from "react-icons/ci";
// import { BiSolidCategoryAlt } from "react-icons/bi";
// import { BiSolidFoodMenu } from "react-icons/bi";
// import Lottie from "lottie-react";
// import shopAnime from "../../../assets/Lottie_Animation/shop.json";
// import { useLocation, useNavigate } from "react-router-dom";
// import PlanComponent from "./Plan";
// import { motion, AnimatePresence } from "framer-motion";
// import { BiSolidTrash } from "react-icons/bi";
// import { CiEdit } from "react-icons/ci";
// import ClientLoader from "../PageLoader/ClientLoader";
// const Shop_Content = () => {
//   let location = useLocation();
//   let {
//     backendUrl,
//     shop,
//     setShop,

//     category,
//     items,
//     CurrentShopData,
//     setCurrentShopData,
//     setReload,
//     plan,
//     setPlan,
//     user,
//       hasActivePlan,
//   hasActiveDemo,
//   demoExpired,setHasActivePlan
//   } = useContext(AppContext);
//   let navigate = useNavigate();
//   let [OpenForm, setOpenForm] = useState(false);
//   let [FullDescription, setFullDescription] = useState(null);
//   let [EditFormToggle, setEditToggle] = useState(false);
//   let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
//   let [DeleteShopId, setDeleteShopId] = useState(null);

//   //Edit States:
//   const [ShopEditFormToggle, setShopEditFormToggle] = useState(false);
//   const [SingleShopId, setSingleShopId] = useState(null);
//   const [selectedShopId, setSelectedShopId] = useState(null);
//   let [loading, setLoading] = useState(false);
//   const [minLoadingDone, setMinLoadingDone] = useState(false);

//   // Ensure loader shows for at least 3s
//   useEffect(() => {
//     const timer = setTimeout(() => setMinLoadingDone(true), 500);
//     return () => clearTimeout(timer);
//   }, []);
// const fetchPlanAndShop = async () => {
//   setLoading(true);

//   try {
//     // Step 1: Check subscription/demo
//     const { data: planData } = await axios.get(
//       `${backendUrl}/api/subscription/check`,
//       {
//         withCredentials: true,
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       }
//     );

//     setHasActivePlan(planData?.hasActivePlan || false);
//     setPlan(planData);

//     const canAccessStore =
//       planData?.hasActivePlan || planData?.hasActiveDemo;

//     // Demo expired
//     if (!canAccessStore && planData?.demoExpired) {
//       toast.error("Your Free Demo has expired. Subscribe to continue.");
//       navigate("/subscription-plans");
//       return;
//     }

//     // No subscription or demo
//     if (!canAccessStore) {
//       setShop([]);
//       setCurrentShopData(null);
//       return;
//     }

//     // Step 2: Fetch shop (Paid OR Demo)
//     const shopRes = await axios.get(`${backendUrl}/api/shop`, {
//       withCredentials: true,
//     });

//     if (shopRes.data?.success && shopRes.data?.data?.length > 0) {
//       setShop(shopRes.data.data);
//       setCurrentShopData(shopRes.data.data[0]);
//       setOpenForm(false);
//       setShopEditFormToggle(false);
//     } else {
//       setShop([]);
//       setCurrentShopData(null);
//       console.warn("⚠️ No shop data found!");
//     }
//   } catch (error) {
//     console.error(
//       "❌ Fetch failed:",
//       error.response?.data?.message || error.message
//     );
//   } finally {
//     setLoading(false);
//   }
// };

// useEffect(() => {
//   fetchPlanAndShop();
// }, [location.pathname]);

//   const HandleShopDelete = async () => {
//     setDeletePopupToggle(false);
//     const toastId = toast.loading("Deleting...");
//     try {
//       await axios.delete(`${backendUrl}/api/shop/${DeleteShopId}`, {
//         withCredentials: true,
//       });
//       toast.success("Shop deleted successfully!");
//       setOpenForm(false);
//       setShop([]);
//       fetchPlanAndShop(); // ✅ refresh state
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to delete shop!");
//     } finally {
//       toast.dismiss(toastId);
//       setDeletePopupToggle(false);
//     }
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
// const canAccessStore = hasActivePlan || hasActiveDemo;

//   return (
//     <>
//       <AnimatePresence>
//         {/* //Desktop */}
//         <motion.div
//           key="shop-content-desktop"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -20 }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//           className="block md:block z-[10] "
//         >
//           {canAccessStore ? (
//             <>
//               {/* If No Shop Found Display Add Shop Note */}
//               {!OpenForm && shop?.length <= 0 && (
//                 <div className="flex flex-col items-center justify-center text-center min-h-[70vh] px-4 py-2 md:py-2 bg-gradient-to-b from-gray-50 to-white">
//                   {/* Animation */}
//                   <motion.div
//                     className="icon mb-1 md:mb-1"
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ duration: 0.8 }}
//                   >
//                     <Lottie
//                       animationData={shopAnime}
//                       background="transparent"
//                       speed="1"
//                       style={
//                         window.innerWidth > 776
//                           ? { width: "320px", height: "320px" }
//                           : { width: "200px", height: "200px" }
//                       }
//                       loop
//                       autoplay
//                     />
//                   </motion.div>

//                   {/* Motivational Text */}
//                   <motion.div
//                     className="note mb-6 md:mb-8"
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.3, duration: 0.8 }}
//                   >
//                     <h2 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#35A853] to-[#289144] mb-3 drop-shadow-sm">
//                       Start Your Online Business Today 🚀
//                     </h2>
//                     <p className="text-gray-600 text-base md:text-sm max-w-xl mx-auto leading-relaxed">
//                       Bring your brand to life in minutes — create your online
//                       store, showcase your products, and start selling to
//                       customers anywhere, anytime.
//                     </p>
//                   </motion.div>

//                   {/* CTA Button */}
//                   <motion.div
//                     className="action flex flex-col items-center"
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.6, duration: 0.8 }}
//                   >
//                     <motion.button
//                       onClick={() => setOpenForm(true)}
//                       className="flex items-center gap-2  bg-gradient-to-r from-[#35A853] to-[#289144] text-white px-4 py-3 rounded-sm shadow-lg hover:shadow-xl hover:from-[#289144] hover:to-[#35A853] transition-all text-md font-semibold"
//                       whileHover={{ scale: 1.05, y: -4 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       <FaPlus className="text-xl" /> Launch Your First Store
//                     </motion.button>

//                     <p className="text-gray-500 text-sm mt-3 max-w-md">
//                       It’s completely free to start — no coding, no setup fees.
//                       Let’s build your dream business together!
//                     </p>
//                   </motion.div>

//                   {/* Decorative Floating Shapes */}
//                   <motion.div
//                     className="absolute bottom-10 right-10 hidden md:block"
//                     animate={{ y: [0, -10, 0] }}
//                     transition={{ duration: 4, repeat: Infinity }}
//                   >
//                     <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-300 to-indigo-300 blur-xl opacity-70"></div>
//                   </motion.div>

//                   <motion.div
//                     className="absolute top-20 left-16 hidden md:block"
//                     animate={{ y: [0, 10, 0] }}
//                     transition={{ duration: 5, repeat: Infinity }}
//                   >
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-purple-400 blur-lg opacity-60"></div>
//                   </motion.div>
//                 </div>
//               )}

//               {/* //Shop Create Form And Edit Form */}
//               {OpenForm || ShopEditFormToggle ? (
//                 <>
//                   <div className="addshop_container z-[10000]">
//                     <AddShopForm
//                       setOpenForm={setOpenForm}
//                       OpenForm={OpenForm}
//                       ShopEditFormToggle={ShopEditFormToggle}
//                       setShopEditFormToggle={setShopEditFormToggle}
//                       SingleShopId={SingleShopId}
//                       setSingleShopId={setSingleShopId}
//                       selectedShopId={selectedShopId}
//                       fetchPlanAndShop={fetchPlanAndShop}
//                     />
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   {/* Created Shop Detail Box page */}

//                   <div className="p-2 sm:p-6">
//                     {shop?.length > 0 && (
//                       <>
// {/* Shop Basic Info */}

// {!FullDescription && (
//   <div className="mb-6">

//     <h3
//       className="
//         text-2xl
//         font-black
//         text-gray-900
//       "
//     >
//       🏪 Your Store Overview
//     </h3>

//     <p className="text-sm text-gray-500 mt-1">
//       Manage your store details, products and settings
//     </p>

//   </div>
// )}
//                         {/* Full description popup */}
//                         <AnimatePresence>
//                           {FullDescription && (
//                             <motion.div
//                               className="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
//                               initial={{ opacity: 0 }}
//                               animate={{ opacity: 1 }}
//                               exit={{ opacity: 0 }}
//                             >
//                               <motion.div
//                                 className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-6"
//                                 initial={{ scale: 0.8, opacity: 0 }}
//                                 animate={{ scale: 1, opacity: 1 }}
//                                 exit={{ scale: 0.8, opacity: 0 }}
//                                 transition={{ duration: 0.3 }}
//                               >
//                                 <div className="flex justify-between items-center border-b pb-3">
//                                   <h4 className="text-xl font-semibold">
//                                     Shop Description
//                                   </h4>
//                                   <button
//                                     className="text-gray-500 hover:text-red-500 text-2xl"
//                                     onClick={() => setFullDescription(null)}
//                                   >
//                                     <IoIosCloseCircle />
//                                   </button>
//                                 </div>
//                                 <div className="mt-4 text-gray-700 leading-relaxed">
//                                   <p>{FullDescription}</p>
//                                 </div>
//                               </motion.div>
//                             </motion.div>
//                           )}
//                         </AnimatePresence>

// <div
//   className="
//     bg-white
//     rounded-lg
//     sm:rounded-lg
//     border
//     border-gray-100

//     shadow-[0_10px_35px_rgba(0,0,0,0.08)]

//     overflow-hidden
//   "
// >

// <div className="overflow-x-auto">

// <table className="w-full">

// {/* HEADER */}

// <thead
// className="
//  bg-gradient-to-r
//  from-[#c5f7d5]
//  to-[#D7F8DF]

//  text-gray-700

//  text-sm
// "
// >

// <tr>

// {[
// "Shop",
// "Description",
// "Location",
// "Categories",
// "Items",
// "Status",
// "Actions"

// ].map((head)=>(

// <th
// key={head}
// className="
//  px-5
//  py-4
//  sm:text-center
//  text-center
//  font-semibold
//  w-[250px] sm:w-auto
// "
// >
// {head}
// </th>

// ))}

// </tr>

// </thead>

// <tbody className="

//  text-start
// ">

// {shop.map((data,index)=>(

// <motion.tr

// key={index}

// initial={{
// opacity:0,
// y:15
// }}

// animate={{
// opacity:1,
// y:0
// }}

// transition={{
// delay:index * 0.1
// }}

// className="
//  border-b
//  border-gray-100

//  hover:bg-green-50/40

//  transition-all
//  duration-300
// "

// >

// {/* SHOP */}

// <td className="px-5 py-5 min-w-[250px]  sm:min-w-[280px]">

// <div className="flex items-center gap-2">

// <img

// src={
// data.logo?.url ||
// "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
// }

// className="
//  w-14
//  h-14

//  rounded-md

//  object-cover

//  border
//  border-green-100

//  shadow-md
// "

// />

// <div className="flex flex-col justify-start place-items-start">

// <h6
// className="
// font-semibold
// text-sm
// text-gray-900
// "
// >

// {data.shopName}

// </h6>

// <p
// className="
// text-[10px]
// text-gray-500
// "
// >
// {data.type}
// </p>

// </div>

// </div>

// </td>

// {/* Description */}

// <td
// className="
// px-5
// py-5

// text-xs
// text-gray-600

// min-w-[150px]
//  sm:min-w-auto
// "

// >

// {data.description.length > 20

// ? data.description.slice(0,20)+"..."

// :data.description

// }

// {data.description.length > 20 && (

// <button

// onClick={()=>
// setFullDescription(data.description)
// }

// className="
// ml-2
// text-green-600
// font-semibold
// text-xs
// "

// >

// Read More

// </button>

// )}

// </td>

// {/* Location */}

// <td
// className="
// px-5
// py-5
// text-xs
// text-gray-600
// flex
// flex-col
// text-start
// min-w-[250px]
//  sm:min-w-[200px]
// "
// >

// <div className="flex place-items-start justify-start gap-2">
// <CiLocationOn/>{data.addressLine1},
// {data.state}

// </div>

// <div
// className="
// mt-2
// text-xs
// text-green-600
// flex
// items-center
// gap-2
// "

// >

// <CiPhone/>

// {data.phone}

// </div>

// </td>

// {/* Category */}

// <td
// className="
// px-5
// py-5
// font-semibold
// text-center
// "

// >

// {category?.length
// ?.toString()
// .padStart(1,"0")}

// </td>

// {/* Items */}

// <td
// className="
// px-5
// py-5
// font-semibold
// text-center
// "
// >

// {items?.length
// ?.toString()
// .padStart(1,"0")}

// </td>

// {/* Status */}

// <td className="px-5 py-5">

// <span
// className="
// inline-flex
// items-center
// gap-1

// bg-green-100
// text-green-700

// px-4
// py-1.5

// rounded-full

// text-xs
// font-bold
// min-w-[80px]
// "

// >

// ● Active

// </span>

// </td>

// {/* ACTIONS */}

// <td className="px-5 py-5">

// <div className="flex gap-2">

// <button

// onClick={()=>{
// setShopEditFormToggle(true);
// setSingleShopId(data._id);
// }}

// className="
// flex
// items-center
// gap-1

// px-4
// py-2

// rounded-sm

// bg-gray-100

// text-gray-600

// hover:bg-gray-100
// hover:text-gray-800

// transition
// "

// >

// <CiEdit/>

// Edit

// </button>

// <button

// onClick={()=>{

// setDeletePopupToggle(true);

// setDeleteShopId(data._id);

// }}

// className="
// flex
// items-center
// gap-1

// px-4
// py-2

// rounded-sm

// bg-red-50

// text-red-500

// hover:bg-red-50
// hover:text-red-800

// transition
// "

// >

// <AiOutlineDelete/>

// Delete

// </button>

// </div>

// </td>

// </motion.tr>

// ))}

// </tbody>

// </table>

// </div>

// </div>
//                       </>
//                     )}

//                    {/* Delete Confirmation */}
// <AnimatePresence>

//   {DeletePopupToggle && (

//     <motion.div
//       className="
//         fixed
//         inset-0

//         bg-black/20
//         backdrop-blur-sm

//         flex
//         items-center
//         justify-center

//         z-[999]

//         px-4
//       "

//       initial={{
//         opacity:0
//       }}

//       animate={{
//         opacity:1
//       }}

//       exit={{
//         opacity:0
//       }}
//     >

//       <motion.div

//         initial={{
//           scale:0.8,
//           opacity:0,
//           y:40
//         }}

//         animate={{
//           scale:1,
//           opacity:1,
//           y:0
//         }}

//         exit={{
//           scale:0.8,
//           opacity:0,
//           y:40
//         }}

//         transition={{
//           duration:0.25,
//           ease:"easeOut"
//         }}

//         className="
//           bg-white

//           rounded-md

//           shadow-[0_20px_60px_rgba(0,0,0,.25)]

//           max-w-md
//           w-full

//           p-8

//           text-center

//           border
//           border-gray-100
//         "

//       >

//         {/* Icon */}

//         <motion.div

//           initial={{
//             rotate:-20,
//             scale:.8
//           }}

//           animate={{
//             rotate:0,
//             scale:1
//           }}

//           className="
//             mx-auto

//             w-20
//             h-20

//             rounded-full

//             bg-red-50

//             flex
//             items-center
//             justify-center

//             mb-5
//           "

//         >

//           <AiOutlineDelete
//             size={42}
//             className="
//               text-red-500
//             "
//           />

//         </motion.div>

//         {/* Title */}

//    <h2
//   className="
//     text-2xl
//     font-black
//     text-gray-900
//   "
// >
//   Delete Store Permanently?
// </h2>

//         {/* Description */}

//    <p
//   className="
//     mt-3
//     text-sm
//     text-gray-500
//     leading-6
//   "
// >

//   Are you sure you want to permanently delete this store?

//   <br />
//   <br />

//   Deleting this store will erase all related data including
//   <span className="font-bold text-red-500">
//     {" "}categories, products, items, orders, customers/users,
//     store settings and all business information.
//   </span>

//   <br />
//   <br />

//   This action cannot be undone.

// </p>

//         {/* Buttons */}

//         <div
//           className="
//             flex
//             gap-3

//             mt-8
//           "
//         >

//           <button

//             onClick={()=>setDeletePopupToggle(false)}

//             className="
//               flex-1

//               py-3

//               rounded-xl

//               bg-gray-100

//               text-gray-700

//               font-semibold

//               hover:bg-gray-200

//               transition
//             "

//           >

//             Cancel

//           </button>

//           <button

//             onClick={HandleShopDelete}

//             className="
//               flex-1

//               py-3

//               rounded-sm

//               bg-gradient-to-r
//               from-red-500
//               to-red-600

//               text-white

//               font-semibold

//               shadow-lg
//               shadow-red-200

//               hover:-translate-y-1

//               active:scale-95

//               transition-all
//             "

//           >

//             Delete Forever

//           </button>

//         </div>

//       </motion.div>

//     </motion.div>

//   )}

// </AnimatePresence>
//                   </div>
//                 </>
//               )}
//             </>
//           ) : (
//             <>
//               <div className="plan_container">
//                 <PlanComponent
//                   hasActivePlan={hasActivePlan}
//                   setHasActivePlan={setHasActivePlan}
//                 />
//               </div>
//             </>
//           )}
//         </motion.div>

//         {/* //Mobile */}
//         <motion.div
//           key="shop-content-mobile"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -20 }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//           className="w-full px-1 sm:px-2 lg:px-2 py-2 md:hidden hidden"
//         >
//           {canAccessStore  ? (
//             <>
//               {/* ❌ No Shops */}
//               {!OpenForm && shop?.length <= 0 && (
//                 <div className="flex flex-col items-center justify-center gap-6 text-center mt-10">
//                   <div className="w-full max-w-xs sm:max-w-sm">
//                     <Lottie
//                       animationData={shopAnime}
//                       background="transparent"
//                       speed={1}
//                       style={{ width: "100%" }}
//                       loop
//                       autoplay
//                     />
//                   </div>

//                   <motion.p
//                     className="text-gray-700 text-base sm:text-lg font-medium"
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.3, duration: 0.6 }}
//                   >
//                     Your business journey starts here! 🚀 <br />
//                     <span className="text-[#35A853] font-semibold text-sm sm:text-base">
//                       Ready to add your first Shop?
//                     </span>
//                   </motion.p>

//                   <motion.button
//                     onClick={() => setOpenForm(true)}
//                     className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-sm shadow-lg hover:shadow-xl transition-all text-base sm:text-lg font-semibold"
//                     whileHover={{ scale: 1.05, y: -3 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <FaPlus className="icon" /> Create Your Shop
//                   </motion.button>
//                 </div>
//               )}

//               {/* ➕ Add/Edit Shop Form */}
//               {(OpenForm || ShopEditFormToggle) && (
//                 <div className="w-full  mx-auto mt-0">
//                   <AddShopForm
//                     setOpenForm={setOpenForm}
//                     OpenForm={OpenForm}
//                     ShopEditFormToggle={ShopEditFormToggle}
//                     setShopEditFormToggle={setShopEditFormToggle}
//                     SingleShopId={SingleShopId}
//                     setSingleShopId={setSingleShopId}
//                     selectedShopId={selectedShopId}
//                     fetchPlanAndShop={fetchPlanAndShop}
//                   />
//                 </div>
//               )}

//               {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && (
//                 <>
//                   {/* Title */}
//                   {!FullDescription && (
//                     <h3 className="text-xl font-semibold text-gray-800 mb-1 p-2">
//                       Your Shop Basic Info
//                     </h3>
//                   )}

//                   {/* Full description popup */}
//                   <AnimatePresence>
//                     {FullDescription && (
//                       <motion.div
//                         className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                       >
//                         <motion.div
//                           className="bg-white rounded-sm  max-w-lg w-full p-6 m-2"
//                           initial={{ scale: 0.8, opacity: 0 }}
//                           animate={{ scale: 1, opacity: 1 }}
//                           exit={{ scale: 0.8, opacity: 0 }}
//                           transition={{ duration: 0.3 }}
//                         >
//                           <div className="flex justify-between items-center border-b border-gray-300 pb-2">
//                             <h4 className="text-xl font-semibold">
//                               Shop Description
//                             </h4>
//                             <button
//                               className="text-red-400 hover:text-red-500 text-2xl"
//                               onClick={() => setFullDescription(null)}
//                             >
//                               <IoIosCloseCircle />
//                             </button>
//                           </div>
//                           <div className="mt-2 text-gray-700 text-sm leading-relaxed">
//                             <p>{FullDescription}</p>
//                           </div>
//                         </motion.div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                   {/* Delete Confirmation */}
//                   <AnimatePresence>
//                     {DeletePopupToggle && (
//                       <motion.div
//                         className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                       >
//                         <motion.div
//                           className="bg-white rounded-sm shadow-lg p-6 m-5 max-w-sm w-full text-center"
//                           initial={{ scale: 0.8, opacity: 0 }}
//                           animate={{ scale: 1, opacity: 1 }}
//                           exit={{ scale: 0.8, opacity: 0 }}
//                           transition={{ duration: 0.3 }}
//                         >
//                           <p className="text-gray-700 mb-4 text-sm">
//                             Are you sure you want to delete this shop?
//                           </p>
//                           <div className="flex justify-between text-sm gap-4">
//                             <button
//                               className="px-4 py-2 rounded-sm border border-gray-400 text-gray-600 hover:bg-gray-100"
//                               onClick={() => setDeletePopupToggle(false)}
//                             >
//                               Cancel
//                             </button>
//                             <button
//                               className="px-4 py-2 rounded-sm bg-red-600 text-white hover:bg-red-700"
//                               onClick={() => {
//                                 HandleShopDelete();
//                               }}
//                             >
//                               Delete
//                             </button>
//                           </div>
//                         </motion.div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </>
//               )}

//               {/* 🏬 Shops Card List */}
//               {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
//                   {shop.map((data, index) => (
//                     <motion.div
//                       key={index}
//                       className="bg-white rounded-md border border-gray-300  p-2 flex flex-col gap-3"
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.3, delay: index * 0.05 }}
//                     >
//                       {/* Logo + Name */}
//                       <div className="flex flex-col items-start gap-0 w-full ">
//                         <img
//                           src={
//                             data?.logo?.url ||
//                             "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
//                           }
//                           alt="logo"
//                           className="max-w-[110px] h-auto max-h-[80px] rounded-sm object-cover mb-2  "
//                         />

//                         <small className="text-gray-800 text-[1rem] font-medium">
//                           {data.shopName}
//                         </small>
//                         <small className="text-blue-800 text-[0.8rem] font-medium">
//                           {data.type}
//                         </small>
//                       </div>

//                       {/* Description */}
//                       <p className="text-gray-600 text-sm sm:text-base leading-snug">
//                         {data.description.length > 60
//                           ? data.description.slice(0, 80) + "..."
//                           : data.description}
//                         {data.description.length > 80 && (
//                           <button
//                             className="text-blue-600 text-xs ml-1 hover:underline"
//                             onClick={() => setFullDescription(data.description)}
//                           >
//                             Read More
//                           </button>
//                         )}
//                       </p>

//                       {/* Location */}
//                       <div className="text-gray-500 text-xs sm:text-sm flex flex-col gap-1">
//                         <p>
//                           {data.addressLine1}, <br />
//                           {data.state},{data.country} - {data.pincode}
//                         </p>
//                         <p className="flex items-center gap-1">
//                           <CiPhone className="text-md text-blue-500" />{" "}
//                           {data.phone}
//                         </p>
//                       </div>

//                       {/* Stats */}
//                       <div className="flex justify-between items-center mt-2 text-gray-700 text-sm sm:text-base">
//                         <span className="font-semibold">
//                           Categories: {category?.length || 0}
//                         </span>
//                         <span className="font-semibold">
//                           Items: {items?.length || 0}
//                         </span>
//                       </div>

//                       {/* Status */}
//                       <div className="mt-2">
//                         <span
//                           className={`px-2 py-1 rounded-full text-xs font-semibold ${
//                             data.shopName
//                               ? "bg-green-100 text-green-700"
//                               : "bg-red-100 text-red-700"
//                           }`}
//                         >
//                           Active
//                         </span>
//                       </div>

//                       {/* Actions */}
//                       <div className="flex justify-between gap-2 mt-3 border-t border-gray-300">
//                         <button
//                           onClick={() => {
//                             setShopEditFormToggle(true);
//                             setSingleShopId(data._id);
//                           }}
//                           className="flex-1 text-gray-600 flex justify-center items-center gap-1 px-3 py-2 text-sm hover:text-gray-800  transition font-semibold text-[0.9rem]"
//                         >
//                           <CiEdit /> Edit
//                         </button>
//                         <button
//                           onClick={() => {
//                             setDeletePopupToggle(true);
//                             setDeleteShopId(data._id);
//                           }}
//                           className="flex-1 text-red-500 flex justify-center items-center gap-1 px-3 py-2 text-sm hover:text-red-700 transition text-[0.9rem] font-semibold"
//                         >
//                           <AiOutlineDelete /> Delete
//                         </button>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               )}
//             </>
//           ) : (
//             <div className="w-full flex justify-center items-center mt-10">
//               <PlanComponent
//                 hasActivePlan={hasActivePlan}
//                 setHasActivePlan={setHasActivePlan}
//               />
//             </div>
//           )}
//         </motion.div>
//       </AnimatePresence>
//     </>
//   );
// };

// export default Shop_Content;

import React, { useState, useEffect, useContext, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import Lottie from "lottie-react";

import {
  Store,
  Plus,
  Search,
  MapPin,
  Phone,
  Package,
  Layers,
  Pencil,
  Trash2,
  ExternalLink,
  Crown,
  Sparkles,
  X,
  AlertTriangle,
  CheckCircle2,
  Building2,
  ArrowUpRight,
  ChevronRight,
  Globe,
  ShoppingBag,
  FileText,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";
import AddShopForm from "./Forms/AddShopForm";
import PlanComponent from "./Plan";
import ClientLoader from "../PageLoader/ClientLoader";

import shopAnime from "../../../assets/Lottie_Animation/shop.json";

const Shop_Content = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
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
    hasActivePlan,
    hasActiveDemo,
    demoExpired,
    setHasActivePlan,
  } = useContext(AppContext);

  // --------------------------------------------------
  // STATES
  // --------------------------------------------------

  const [openForm, setOpenForm] = useState(false);
  const [shopEditFormToggle, setShopEditFormToggle] = useState(false);

  const [fullDescription, setFullDescription] = useState(null);

  const [deletePopupToggle, setDeletePopupToggle] = useState(false);
  const [deleteShopId, setDeleteShopId] = useState(null);

  const [singleShopId, setSingleShopId] = useState(null);
  const [selectedShopId, setSelectedShopId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const canAccessStore = hasActivePlan || hasActiveDemo;
  const shops = Array.isArray(shop) ? shop : [];

  // --------------------------------------------------
  // INITIAL LOADER
  // --------------------------------------------------

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadingDone(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // --------------------------------------------------
  // FETCH SUBSCRIPTION & SHOP
  // --------------------------------------------------

  const fetchPlanAndShop = useCallback(async () => {
    setLoading(true);

    try {
      const { data: planData } = await axios.get(
        `${backendUrl}/api/subscription/check`,
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      setHasActivePlan(Boolean(planData?.hasActivePlan));
      setPlan(planData);

      const hasAccess =
        Boolean(planData?.hasActivePlan) || Boolean(planData?.hasActiveDemo);

      if (!hasAccess && planData?.demoExpired) {
        toast.error("Your free demo has expired. Subscribe to continue.");
        navigate("/subscription-plans");
        return;
      }

      if (!hasAccess) {
        setShop([]);
        setCurrentShopData(null);
        return;
      }

      const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
        withCredentials: true,
      });

      const shopList = shopResponse.data?.data || [];

      if (shopResponse.data?.success && shopList.length > 0) {
        setShop(shopList);
        setCurrentShopData(shopList[0]);
        setOpenForm(false);
        setShopEditFormToggle(false);
      } else {
        setShop([]);
        setCurrentShopData(null);
      }
    } catch (error) {
      console.error(
        "Shop fetch failed:",
        error.response?.data?.message || error.message,
      );
    } finally {
      setLoading(false);
    }
  }, [
    backendUrl,
    navigate,
    setHasActivePlan,
    setPlan,
    setShop,
    setCurrentShopData,
  ]);

  useEffect(() => {
    fetchPlanAndShop();
  }, [location.pathname, fetchPlanAndShop]);

  // --------------------------------------------------
  // DELETE SHOP
  // --------------------------------------------------

  const handleShopDelete = async () => {
    if (!deleteShopId) return;

    const toastId = toast.loading("Deleting your store...");

    try {
      await axios.delete(`${backendUrl}/api/shop/${deleteShopId}`, {
        withCredentials: true,
      });

      toast.dismiss(toastId);
      toast.success("Store deleted successfully!");

      setDeletePopupToggle(false);
      setDeleteShopId(null);

      setOpenForm(false);
      setShopEditFormToggle(false);

      await fetchPlanAndShop();
    } catch (error) {
      toast.dismiss(toastId);

      toast.error(error.response?.data?.message || "Failed to delete store.");
    }
  };

  // --------------------------------------------------
  // EDIT SHOP
  // --------------------------------------------------

  const handleEditShop = (shopData) => {
    setSingleShopId(shopData._id);
    setSelectedShopId(shopData._id);
    setShopEditFormToggle(true);
    setOpenForm(false);
  };

  const handleCreateShop = () => {
    setSingleShopId(null);
    setSelectedShopId(null);
    setShopEditFormToggle(false);
    setOpenForm(true);
  };

  const closeShopForm = () => {
    setOpenForm(false);
    setShopEditFormToggle(false);
    setSingleShopId(null);
  };

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------

  const filteredShops = shops.filter((item) => {
    const search = searchQuery.toLowerCase().trim();

    if (!search) return true;

    return [
      item.shopName,
      item.type,
      item.shopUsername,
      item.addressLine1,
      item.state,
      item.country,
      item.phone,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search),
    );
  });

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loading || !minLoadingDone) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ClientLoader />
      </div>
    );
  }

  // --------------------------------------------------
  // ACCESS / PLAN
  // --------------------------------------------------

  if (!canAccessStore) {
    return (
      <div className="min-w-0">
        <PlanComponent
          hasActivePlan={hasActivePlan}
          setHasActivePlan={setHasActivePlan}
        />
      </div>
    );
  }

  // --------------------------------------------------
  // FORM VIEW
  // --------------------------------------------------

  if (openForm || shopEditFormToggle) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-[1200px] min-w-0"
      >
        <div className="mb-5 flex  items-start justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.5px] text-[#a18ba6]">
              <Store size={14} />
              Store management
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-[#49334b] sm:text-2xl">
              {shopEditFormToggle ? "Edit your store" : "Create your store"}
            </h1>

            <p className="mt-1 text-sm leading-6 text-[#817487]">
              {shopEditFormToggle
                ? "Update your business information and store details."
                : "Set up your business profile and launch your online store."}
            </p>
          </div>

          <button
            type="button"
            onClick={closeShopForm}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d1d1d1] bg-white px-3 text-xs font-bold text-[#fc0992] shadow-sm transition hover:bg-[#f7ccf8] hover:text-[#d83291]"
          >
            <X size={16} />
            Close
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#eee4ef] bg-white shadow-[0_8px_35px_rgba(73,51,75,0.05)]">
          <AddShopForm
            setOpenForm={setOpenForm}
            OpenForm={openForm}
            ShopEditFormToggle={shopEditFormToggle}
            setShopEditFormToggle={setShopEditFormToggle}
            SingleShopId={singleShopId}
            setSingleShopId={setSingleShopId}
            selectedShopId={selectedShopId}
            fetchPlanAndShop={fetchPlanAndShop}
          />
        </div>
      </motion.div>
    );
  }

  // --------------------------------------------------
  // MAIN VIEW
  // --------------------------------------------------

  return (
    <div className="mx-auto w-full max-w-[1500px] min-w-0 space-y-5 pb-8">
      {/* ============================================
          PAGE HEADER
      ============================================ */}

      <div className="relative overflow-hidden rounded-md border border-[#eaddea] bg-gradient-to-br from-white via-[#fff7fb] to-[#f4edfa] p-2 shadow-[0_6px_25px_rgba(73,51,75,0.04)] sm:p-3">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#e64b98]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#833c9f]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#edd9e9] bg-white/80 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[1.3px] text-[#a34e85]">
              <Sparkles size={13} />
              Business workspace
            </div>

            <h1 className="text-2xl font-black tracking-tight text-[#49334b] sm:text-3xl">
              My Store
              <span className="text-[#d83291]">.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77697e] sm:text-[14px]">
              Manage your business profile, monitor store information and keep
              your online presence up to date.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                <CheckCircle2 size={13} />
                {hasActivePlan ? "Active subscription" : "Demo access"}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfea] bg-white/80 px-3 py-1.5 text-[10px] font-bold text-[#806d87]">
                <Store size={13} />
                {shops.length} {shops.length === 1 ? "Store" : "Stores"}
              </span>
            </div>
          </div>
          {/* 
          {shops.length === 0 && (
            <motion.button
              type="button"
              onClick={handleCreateShop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-5 py-3 text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(189,59,156,0.23)] transition hover:brightness-105"
            >
              <Plus size={18} />
              Create your store
            </motion.button>
          )} */}
        </div>
      </div>

      {/* ============================================
          STATISTICS
      ============================================ */}

      {/* {shops.length > 0 && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            icon={Store}
            label="Total stores"
            value={shops.length}
            color="pink"
          />

          <StatCard
            icon={Layers}
            label="Categories"
            value={category?.length || 0}
            color="purple"
          />

          <StatCard
            icon={Package}
            label="Products"
            value={items?.length || 0}
            color="blue"
          />

          <StatCard
            icon={CheckCircle2}
            label="Store status"
            value="Active"
            color="green"
          />
        </div>
      )} */}

      {/* ============================================
          EMPTY STATE
      ============================================ */}

      {shops.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative flex min-h-[350px] flex-wrap items-center justify-center overflow-hidden rounded-md border border-dashed border-[#e8d9e9] bg-white px-2 py-2 text-center sm:min-h-[420px]"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#e64b98]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#833c9f]/10 blur-3xl" />

          <div className="relative mb-3 w-full max-w-[280px] sm:max-w-[340px]">
            <Lottie
              animationData={shopAnime}
              loop
              autoplay
              className="h-auto w-full"
            />
          </div>

          <div className="relative max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f7] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#c13d91]">
              <Sparkles size={12} />
              Your business starts here
            </span>

            <h2 className="mt-4 text-xl font-black tracking-tight text-[#49334b] sm:text-2xl">
              Launch your first online store
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#827487]">
              Create your business profile, showcase your products and start
              building your online presence with OnlineShop4U.
            </p>

            <button
              type="button"
              onClick={handleCreateShop}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#d83291]/20 transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
              <Plus size={18} />
              Create my first store
              <ArrowUpRight size={16} />
            </button>

            <p className="mt-4 text-[11px] font-medium text-[#a397a8]">
              Simple setup · No coding required
            </p>
          </div>
        </motion.div>
      )}

      {/* ============================================
          SEARCH EMPTY STATE
      ============================================ */}

      {shops.length > 0 && filteredShops.length === 0 && (
        <div className="rounded-2xl border border-[#eee5ef] bg-white px-5 py-12 text-center">
          <Search className="mx-auto text-[#b49db8]" size={30} />
          <h3 className="mt-3 text-base font-extrabold text-[#49334b]">
            No stores found
          </h3>
          <p className="mt-1 text-sm text-[#938397]">
            Try another search term.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 text-xs font-bold text-[#c13d91] hover:underline"
          >
            Clear search
          </button>
        </div>
      )}

      {/* ============================================
          STORE CARDS
      ============================================ */}

      {filteredShops.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredShops.map((data, index) => (
            <motion.article
              key={data._id || index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.06, 0.3),
              }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#d4d4d4] bg-white shadow-[0_5px_25px_rgba(73,51,75,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e3c4dc] hover:shadow-[0_14px_35px_rgba(73,51,75,0.09)]"
            >
              {/* Card top accent */}
              {/* <div className="h-1 bg-gradient-to-r from-[#e64b98] via-[#bd3b9c] to-[#833c9f]" /> */}

              <div className="flex flex-1 flex-col p-2 sm:p-3">
                {/* Shop identity */}
                <div className="flex min-w-0 items-start gap-3 relative">
                  <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#cccccc] bg-gradient-to-br from-[#fff5fa] to-[#f5eff9] p-2">
                    {data.logo?.url ? (
                      <img
                        src={data.logo.url}
                        alt={`${data.shopName || "Store"} logo`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <Store size={28} className="text-[#b57da7]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 absolute top-1 right-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    </div>

                    <h3 className="mt-2 break-words text-base font-extrabold leading-6 text-[#49334b] sm:text-2xl">
                      {data.shopName || "Untitled store"}
                    </h3>

                    <p className="mt-0.5 text-xs sm:text-md font-semibold text-[#a34e85]">
                      {data.type || "Business"}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-5">
                  <div className="mb-1.5 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#757575]">
                    <FileText size={13} />
                    Store description
                  </div>

                  <p className="min-h-[42px] break-words text-[14px] leading-6 text-[#262129]">
                    {data.description
                      ? data.description.length > 110
                        ? `${data.description.slice(0, 110)}...`
                        : data.description
                      : "No store description has been added yet."}
                  </p>

                  {data.description?.length > 110 && (
                    <button
                      type="button"
                      onClick={() => setFullDescription(data.description)}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#c13d91] transition hover:text-[#833c9f]"
                    >
                      Read full description
                      <ChevronRight size={13} />
                    </button>
                  )}
                </div>

                {/* Location */}
                <div className="mt-2 rounded-xl bg-[#faf7fb] p-1">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#bd599b]"
                    />

                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9c8aa1]">
                        Business address
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold leading-5 text-[#2e2731]">
                        {[
                          data.addressLine1,
                          data.state,
                          data.country,
                          data.pincode,
                        ]
                          .filter(Boolean)
                          .join(", ") || "Address not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-1 flex items-start gap-2 border-t border-[#eee5ef] pt-3">
                    <Phone size={14} className="shrink-0 text-[#bd599b]" />
                    {/* <span className="break-all text-xs font-bold text-[#5f5266]">
                      {data.phone || "Phone not provided"}
                    </span> */}

                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9c8aa1]">
                        Phone
                      </p>

                      {data.phone || "Phone not provided"}
                    </div>
                  </div>
                </div>

                {/* Store statistics */}
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 rounded-sm border border-[#cccccc] bg-white p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5eafa] text-[#88459b]">
                      <Layers size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-lg font-black leading-5 text-[#49334b]">
                        {category?.length || 0}
                      </p>
                      <p className="mt-1 truncate text-[9px] font-bold uppercase tracking-wide text-[#a092a4]">
                        Categories
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2  rounded-sm border border-[#cccccc] bg-white p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff0f6] text-[#c13d91]">
                      <Package size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-lg font-black leading-5 text-[#49334b]">
                        {items?.length || 0}
                      </p>
                      <p className="mt-1 truncate text-[9px] font-bold uppercase tracking-wide text-[#a092a4]">
                        Products
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shop URL */}
                {data.shopUsername && (
                  <div className="mt-4 flex min-w-0 items-center gap-2 rounded-lg border border-dashed border-[#e9dce9] px-3 py-2">
                    <Globe size={13} className="shrink-0 text-[#a58ba8]" />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-[#7f5c8a]">
                      {data.customDomain || data.shopUsername}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-1 grid grid-cols-2 gap-2 border-t border-[#f0e8f0] pt-1">
                  <button
                    type="button"
                    onClick={() => handleEditShop(data)}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#c0c0c0] bg-white px-3 text-xs font-extrabold text-[#765c7d] transition hover:border-[#d8a5c8] hover:bg-[#fff2f8] hover:text-[#c13d91] active:scale-95"
                  >
                    <Pencil size={14} />
                    Edit store
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDeleteShopId(data._id);
                      setDeletePopupToggle(true);
                    }}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-rose-300 bg-rose-50/60 px-3 text-xs font-extrabold text-rose-500 transition hover:border-rose-400 hover:bg-rose-100 active:scale-95"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* ============================================
          FULL DESCRIPTION MODAL
      ============================================ */}

      <AnimatePresence>
        {fullDescription && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullDescription(null)}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#241629]/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#eee3ef] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#f0e8f0] bg-gradient-to-r from-[#fff3f8] to-[#f6eff9] px-5 py-4">
                <div>
                  <h3 className="text-base font-extrabold text-[#49334b]">
                    Store description
                  </h3>
                  <p className="mt-1 text-[10px] text-[#9b8a9f]">
                    Complete business information
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setFullDescription(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#8e7b94] shadow-sm transition hover:text-rose-500"
                  aria-label="Close description"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-5">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#65566b]">
                  {fullDescription}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================
          DELETE CONFIRMATION
      ============================================ */}

      <AnimatePresence>
        {deletePopupToggle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeletePopupToggle(false)}
            className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#241629]/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-2xl"
            >
              <div className="p-6 text-center sm:p-7">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                  <AlertTriangle size={28} />
                </div>

                <h3 className="mt-4 text-xl font-black text-[#49334b]">
                  Delete this store?
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#7d7081]">
                  Are you sure you want to permanently delete this store?
                  Related categories, products, orders, customers and business
                  information may also be affected.
                </p>

                <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[11px] font-bold leading-5 text-rose-600">
                  This action cannot be undone. Make sure you have backed up any
                  important business information.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletePopupToggle(false)}
                    className="min-h-11 rounded-xl border border-[#e9e0eb] bg-white px-4 text-xs font-extrabold text-[#76677a] transition hover:bg-[#faf7fb]"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleShopDelete}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-4 text-xs font-extrabold text-white shadow-md shadow-rose-200 transition hover:-translate-y-0.5 active:scale-95"
                  >
                    <Trash2 size={15} />
                    Delete store
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --------------------------------------------------
// REUSABLE STAT CARD
// --------------------------------------------------

const StatCard = ({ icon: Icon, label, value, color }) => {
  const styles = {
    pink: "bg-[#fff0f7] text-[#c13d91]",
    purple: "bg-[#f3eafb] text-[#88459b]",
    blue: "bg-[#edf4ff] text-[#4678c8]",
    green: "bg-[#eaf8ef] text-[#328b56]",
  };

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-md border border-gray-300 bg-white p-3 shadow-[0_4px_18px_rgba(73,51,75,0.035)] sm:p-4">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-[10px] font-bold uppercase tracking-wide text-[#a092a4] sm:text-[11px]">
          {label}
        </p>
        <p className="mt-1 truncate text-lg font-black leading-5 text-[#49334b] sm:text-xl">
          {value}
        </p>
      </div>
    </div>
  );
};

export default Shop_Content;
