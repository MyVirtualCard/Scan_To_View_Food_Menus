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
import { CiLocationOn, CiPhone } from "react-icons/ci";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { BiSolidFoodMenu } from "react-icons/bi";
import Lottie from "lottie-react";
import shopAnime from "../../../assets/Lottie_Animation/shop.json";
import { useLocation, useNavigate } from "react-router-dom";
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
      hasActivePlan,
  hasActiveDemo,
  demoExpired,setHasActivePlan
  } = useContext(AppContext);
  let navigate = useNavigate();
  let [OpenForm, setOpenForm] = useState(false);
  let [FullDescription, setFullDescription] = useState(null);
  let [EditFormToggle, setEditToggle] = useState(false);
  let [DeletePopupToggle, setDeletePopupToggle] = useState(false);
  let [DeleteShopId, setDeleteShopId] = useState(null);

  //Edit States:
  const [ShopEditFormToggle, setShopEditFormToggle] = useState(false);
  const [SingleShopId, setSingleShopId] = useState(null);
  const [selectedShopId, setSelectedShopId] = useState(null);
  let [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);

  // Ensure loader shows for at least 3s
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadingDone(true), 500);
    return () => clearTimeout(timer);
  }, []);
const fetchPlanAndShop = async () => {
  setLoading(true);

  try {
    // Step 1: Check subscription/demo
    const { data: planData } = await axios.get(
      `${backendUrl}/api/subscription/check`,
      {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    setHasActivePlan(planData?.hasActivePlan || false);
    setPlan(planData);

    const canAccessStore =
      planData?.hasActivePlan || planData?.hasActiveDemo;

    // Demo expired
    if (!canAccessStore && planData?.demoExpired) {
      toast.error("Your Free Demo has expired. Subscribe to continue.");
      navigate("/subscription-plans");
      return;
    }

    // No subscription or demo
    if (!canAccessStore) {
      setShop([]);
      setCurrentShopData(null);
      return;
    }

    // Step 2: Fetch shop (Paid OR Demo)
    const shopRes = await axios.get(`${backendUrl}/api/shop`, {
      withCredentials: true,
    });

    if (shopRes.data?.success && shopRes.data?.data?.length > 0) {
      setShop(shopRes.data.data);
      setCurrentShopData(shopRes.data.data[0]);
      setOpenForm(false);
      setShopEditFormToggle(false);
    } else {
      setShop([]);
      setCurrentShopData(null);
      console.warn("⚠️ No shop data found!");
    }
  } catch (error) {
    console.error(
      "❌ Fetch failed:",
      error.response?.data?.message || error.message
    );
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchPlanAndShop();
}, [location.pathname]);

  const HandleShopDelete = async () => {
    setDeletePopupToggle(false);
    const toastId = toast.loading("Deleting...");
    try {
      await axios.delete(`${backendUrl}/api/shop/${DeleteShopId}`, {
        withCredentials: true,
      });
      toast.success("Shop deleted successfully!");
      setOpenForm(false);
      setShop([]);
      fetchPlanAndShop(); // ✅ refresh state
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete shop!");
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
const canAccessStore = hasActivePlan || hasActiveDemo;

  return (
    <>
      <AnimatePresence>
        {/* //Desktop */}
        <motion.div
          key="shop-content-desktop"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="block md:block z-[10] "
        >
          {canAccessStore ? (
            <>
              {/* If No Shop Found Display Add Shop Note */}
              {!OpenForm && shop?.length <= 0 && (
                <div className="flex flex-col items-center justify-center text-center min-h-[70vh] px-4 py-2 md:py-2 bg-gradient-to-b from-gray-50 to-white">
                  {/* Animation */}
                  <motion.div
                    className="icon mb-1 md:mb-1"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Lottie
                      animationData={shopAnime}
                      background="transparent"
                      speed="1"
                      style={
                        window.innerWidth > 776
                          ? { width: "320px", height: "320px" }
                          : { width: "200px", height: "200px" }
                      }
                      loop
                      autoplay
                    />
                  </motion.div>

                  {/* Motivational Text */}
                  <motion.div
                    className="note mb-6 md:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  >
                    <h2 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#35A853] to-[#289144] mb-3 drop-shadow-sm">
                      Start Your Online Business Today 🚀
                    </h2>
                    <p className="text-gray-600 text-base md:text-sm max-w-xl mx-auto leading-relaxed">
                      Bring your brand to life in minutes — create your online
                      store, showcase your products, and start selling to
                      customers anywhere, anytime.
                    </p>
                  </motion.div>

                  {/* CTA Button */}
                  <motion.div
                    className="action flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    <motion.button
                      onClick={() => setOpenForm(true)}
                      className="flex items-center gap-2  bg-gradient-to-r from-[#35A853] to-[#289144] text-white px-4 py-3 rounded-sm shadow-lg hover:shadow-xl hover:from-[#289144] hover:to-[#35A853] transition-all text-md font-semibold"
                      whileHover={{ scale: 1.05, y: -4 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaPlus className="text-xl" /> Launch Your First Store
                    </motion.button>

                    <p className="text-gray-500 text-sm mt-3 max-w-md">
                      It’s completely free to start — no coding, no setup fees.
                      Let’s build your dream business together!
                    </p>
                  </motion.div>

                  {/* Decorative Floating Shapes */}
                  <motion.div
                    className="absolute bottom-10 right-10 hidden md:block"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-300 to-indigo-300 blur-xl opacity-70"></div>
                  </motion.div>

                  <motion.div
                    className="absolute top-20 left-16 hidden md:block"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-purple-400 blur-lg opacity-60"></div>
                  </motion.div>
                </div>
              )}

              {/* //Shop Create Form And Edit Form */}
              {OpenForm || ShopEditFormToggle ? (
                <>
                  <div className="addshop_container z-[10000]">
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

                  <div className="p-2 sm:p-6">
                    {shop?.length > 0 && (
                      <>
{/* Shop Basic Info */}

{!FullDescription && (
  <div className="mb-6">

    <h3
      className="
        text-2xl
        font-black
        text-gray-900
      "
    >
      🏪 Your Store Overview
    </h3>

    <p className="text-sm text-gray-500 mt-1">
      Manage your store details, products and settings
    </p>

  </div>
)}
                        {/* Full description popup */}
                        <AnimatePresence>
                          {FullDescription && (
                            <motion.div
                              className="fixed inset-0 bg-black/20 flex items-center justify-center z-50"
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

                 


<div
  className="
    bg-white
    rounded-lg
    sm:rounded-lg
    border
    border-gray-100

    shadow-[0_10px_35px_rgba(0,0,0,0.08)]

    overflow-hidden
  "
>

<div className="overflow-x-auto">


<table className="w-full">


{/* HEADER */}

<thead
className="
 bg-gradient-to-r
 from-[#c5f7d5]
 to-[#D7F8DF]

 text-gray-700

 text-sm
"
>

<tr>

{[
"Shop",
"Description",
"Location",
"Categories",
"Items",
"Status",
"Actions"

].map((head)=>(

<th
key={head}
className="
 px-5
 py-4
 sm:text-center
 text-center
 font-semibold
 w-[250px] sm:w-auto
"
>
{head}
</th>

))}


</tr>


</thead>





<tbody className="

 text-start
">

{shop.map((data,index)=>(


<motion.tr

key={index}

initial={{
opacity:0,
y:15
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:index * 0.1
}}


className="
 border-b
 border-gray-100

 hover:bg-green-50/40

 transition-all
 duration-300
"

>


{/* SHOP */}

<td className="px-5 py-5 min-w-[250px]  sm:min-w-[280px]">


<div className="flex items-center gap-2">


<img

src={
data.logo?.url ||
"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
}

className="
 w-14
 h-14

 rounded-md

 object-cover

 border
 border-green-100

 shadow-md
"

/>


<div className="flex flex-col justify-start place-items-start">

<h6
className="
font-semibold
text-sm
text-gray-900
"
>

{data.shopName}

</h6>


<p
className="
text-[10px]
text-gray-500
"
>
{data.type}
</p>


</div>


</div>



</td>




{/* Description */}

<td
className="
px-5
py-5

text-xs
text-gray-600

min-w-[150px]
 sm:min-w-auto
"

>


{data.description.length > 20

? data.description.slice(0,20)+"..."

:data.description

}


{data.description.length > 20 && (

<button

onClick={()=>
setFullDescription(data.description)
}

className="
ml-2
text-green-600
font-semibold
text-xs
"

>

Read More

</button>

)}


</td>





{/* Location */}

<td
className="
px-5 
py-5
text-xs
text-gray-600
flex
flex-col
text-start
min-w-[250px]
 sm:min-w-[200px]
"
>


<div className="flex place-items-start justify-start gap-2">
<CiLocationOn/>{data.addressLine1},
{data.state}

</div>


<div
className="
mt-2
text-xs
text-green-600
flex
items-center
gap-2
"

>

<CiPhone/>

{data.phone}


</div>


</td>





{/* Category */}

<td
className="
px-5
py-5
font-semibold
text-center
"

>

{category?.length
?.toString()
.padStart(1,"0")}

</td>





{/* Items */}

<td
className="
px-5
py-5
font-semibold
text-center
"
>

{items?.length
?.toString()
.padStart(1,"0")}


</td>





{/* Status */}

<td className="px-5 py-5">


<span
className="
inline-flex
items-center
gap-1

bg-green-100
text-green-700

px-4
py-1.5

rounded-full

text-xs
font-bold
min-w-[80px]
"

>

● Active

</span>


</td>





{/* ACTIONS */}

<td className="px-5 py-5">


<div className="flex gap-2">


<button

onClick={()=>{
setShopEditFormToggle(true);
setSingleShopId(data._id);
}}

className="
flex
items-center
gap-1

px-4
py-2

rounded-sm

bg-gray-100

text-gray-600

hover:bg-gray-100
hover:text-gray-800

transition
"

>

<CiEdit/>

Edit


</button>





<button

onClick={()=>{

setDeletePopupToggle(true);

setDeleteShopId(data._id);

}}

className="
flex
items-center
gap-1

px-4
py-2

rounded-sm

bg-red-50

text-red-500

hover:bg-red-50
hover:text-red-800

transition
"

>

<AiOutlineDelete/>

Delete

</button>



</div>


</td>


</motion.tr>


))}


</tbody>



</table>


</div>


</div>
                      </>
                    )}

                 
                   {/* Delete Confirmation */}
<AnimatePresence>

  {DeletePopupToggle && (

    <motion.div
      className="
        fixed 
        inset-0

        bg-black/20
        backdrop-blur-sm

        flex
        items-center
        justify-center

        z-[999]

        px-4
      "

      initial={{
        opacity:0
      }}

      animate={{
        opacity:1
      }}

      exit={{
        opacity:0
      }}
    >


      <motion.div

        initial={{
          scale:0.8,
          opacity:0,
          y:40
        }}

        animate={{
          scale:1,
          opacity:1,
          y:0
        }}

        exit={{
          scale:0.8,
          opacity:0,
          y:40
        }}

        transition={{
          duration:0.25,
          ease:"easeOut"
        }}


        className="
          bg-white

          rounded-md

          shadow-[0_20px_60px_rgba(0,0,0,.25)]

          max-w-md
          w-full

          p-8

          text-center

          border
          border-gray-100
        "

      >



        {/* Icon */}

        <motion.div

          initial={{
            rotate:-20,
            scale:.8
          }}

          animate={{
            rotate:0,
            scale:1
          }}

          className="
            mx-auto

            w-20
            h-20

            rounded-full

            bg-red-50

            flex
            items-center
            justify-center

            mb-5
          "

        >

          <AiOutlineDelete
            size={42}
            className="
              text-red-500
            "
          />


        </motion.div>




        {/* Title */}

   <h2
  className="
    text-2xl
    font-black
    text-gray-900
  "
>
  Delete Store Permanently?
</h2>


        {/* Description */}

   <p
  className="
    mt-3
    text-sm
    text-gray-500
    leading-6
  "
>

  Are you sure you want to permanently delete this store?

  <br />
  <br />

  Deleting this store will erase all related data including
  <span className="font-bold text-red-500">
    {" "}categories, products, items, orders, customers/users,
    store settings and all business information.
  </span>

  <br />
  <br />

  This action cannot be undone.

</p>





        {/* Buttons */}

        <div
          className="
            flex
            gap-3

            mt-8
          "
        >



          <button

            onClick={()=>setDeletePopupToggle(false)}

            className="
              flex-1

              py-3

              rounded-xl

              bg-gray-100

              text-gray-700

              font-semibold

              hover:bg-gray-200

              transition
            "

          >

            Cancel

          </button>





          <button

            onClick={HandleShopDelete}

            className="
              flex-1

              py-3

              rounded-sm


              bg-gradient-to-r
              from-red-500
              to-red-600


              text-white

              font-semibold

              shadow-lg
              shadow-red-200


              hover:-translate-y-1

              active:scale-95

              transition-all
            "

          >

            Delete Forever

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
          key="shop-content-mobile"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full px-1 sm:px-2 lg:px-2 py-2 md:hidden hidden"
        >
          {canAccessStore  ? (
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
                    <span className="text-[#35A853] font-semibold text-sm sm:text-base">
                      Ready to add your first Shop?
                    </span>
                  </motion.p>

                  <motion.button
                    onClick={() => setOpenForm(true)}
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-3 rounded-sm shadow-lg hover:shadow-xl transition-all text-base sm:text-lg font-semibold"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaPlus className="icon" /> Create Your Shop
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

              {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && (
                <>
                  {/* Title */}
                  {!FullDescription && (
                    <h3 className="text-xl font-semibold text-gray-800 mb-1 p-2">
                      Your Shop Basic Info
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
                          className="bg-white rounded-sm shadow-lg p-6 m-5 max-w-sm w-full text-center"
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
                              onClick={() => {
                                HandleShopDelete();
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}

              {/* 🏬 Shops Card List */}
              {!OpenForm && !ShopEditFormToggle && shop?.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
                  {shop.map((data, index) => (
                    <motion.div
                      key={index}
                      className="bg-white rounded-md border border-gray-300  p-2 flex flex-col gap-3"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      {/* Logo + Name */}
                      <div className="flex flex-col items-start gap-0 w-full ">
                        <img
                          src={
                            data?.logo?.url ||
                            "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                          }
                          alt="logo"
                          className="max-w-[110px] h-auto max-h-[80px] rounded-sm object-cover mb-2  "
                        />

                        <small className="text-gray-800 text-[1rem] font-medium">
                          {data.shopName}
                        </small>
                        <small className="text-blue-800 text-[0.8rem] font-medium">
                          {data.type}
                        </small>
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
                          {data.addressLine1}, <br />
                          {data.state},{data.country} - {data.pincode}
                        </p>
                        <p className="flex items-center gap-1">
                          <CiPhone className="text-md text-blue-500" />{" "}
                          {data.phone}
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="flex justify-between items-center mt-2 text-gray-700 text-sm sm:text-base">
                        <span className="font-semibold">
                          Categories: {category?.length || 0}
                        </span>
                        <span className="font-semibold">
                          Items: {items?.length || 0}
                        </span>
                      </div>

                      {/* Status */}
                      <div className="mt-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            data.shopName
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          Active
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-between gap-2 mt-3 border-t border-gray-300">
                        <button
                          onClick={() => {
                            setShopEditFormToggle(true);
                            setSingleShopId(data._id);
                          }}
                          className="flex-1 text-gray-600 flex justify-center items-center gap-1 px-3 py-2 text-sm hover:text-gray-800  transition font-semibold text-[0.9rem]"
                        >
                          <CiEdit /> Edit
                        </button>
                        <button
                          onClick={() => {
                            setDeletePopupToggle(true);
                            setDeleteShopId(data._id);
                          }}
                          className="flex-1 text-red-500 flex justify-center items-center gap-1 px-3 py-2 text-sm hover:text-red-700 transition text-[0.9rem] font-semibold"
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
              <PlanComponent
                hasActivePlan={hasActivePlan}
                setHasActivePlan={setHasActivePlan}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default Shop_Content;
