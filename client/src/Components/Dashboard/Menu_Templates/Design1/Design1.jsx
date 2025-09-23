// import React, { useContext, useState, useEffect, useRef } from "react";
// import "./Design1.scss";
// import { AppContext } from "../../../../../Context/Global_Context";
// import axios from "axios";
// import TemplateLoader from "../Loader/TemplateLoader";
// import { motion, AnimatePresence } from "framer-motion";
// import Navbar from "./Navbar/Navbar";
// import BannerSection from "./Banner/Banner";
// import AllProducts from "./AllProducts/AllProducts";
// import CartSideBar from "./Cart/CartSideBar";
// import { useReactToPrint } from "react-to-print";
// import Wishlist from "./WishList/WishList";
// import { Helmet } from "react-helmet-async";
// import StoreFooter from "./Footer/StoreFooter";
// import CheckoutBar from "./Cart/PurchaseProductSession/CheckoutBar";
// import OrderSuccessPopup from "./Cart/OrderSuccessPopup";

// // 🟢 Simple skeleton component
// const SkeletonBox = ({ className }) => (
//   <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
// );

// const Design1 = () => {
//   let { backendUrl,setClient,cart } = useContext(AppContext);

//   // State
//   const [showWishList, setShowWishList] = useState(false);

//   // Store Data
//   const [Categories, setCategories] = useState([]);
//   const [Items, setItems] = useState([]);
//   const [Shop, setShop] = useState(null);
// const [showSuccess, setShowSuccess] = useState(false);
//   const [hideTitle, setHideTitle] = useState(false);
//   const [activeCategory, setActiveCategory] = useState(null);

//   const pathParts = window.location.pathname.split("/").filter(Boolean);
//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
//   const path = location.pathname;

//   // ✅ Check if shop home
//   const isShopHome =
//     (pathParts.length === 0 &&
//       hostname !== "localhost" &&
//       hostname !== "onlineshop4u.in") ||
//     (hostname === "localhost" && pathParts.length === 1) ||
//     (hostname === "onlineshop4u.in" && pathParts.length === 1);

//   // Hide banner if path includes `/product/`
//   const hideBanner = location.pathname.includes("/product/") || location.pathname.includes("/signup") || location.pathname.includes("/login") ||  location.pathname.includes("/profile")||  location.pathname.includes("/orders");

//   // States
//   const [templateLoading, setTemplateLoading] = useState(true); // API
//   const [minLoadDone, setMinLoadDone] = useState(false); // Timer
//   const [showLoader, setShowLoader] = useState(true);

//   // --- Fetch Shop Data ---
//   const fetchStoreData = async () => {
//     try {
//       const pathnameSegments = window.location.pathname
//         .split("/")
//         .filter(Boolean);
//       let apiUrl = "";

//       if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//         if (pathnameSegments.length > 0) {
//           apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//         } else return;
//       } else {
//         apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
//       }

//       const res = await axios.get(apiUrl);
//       setItems(res.data.allItems || []);
//       setShop(res.data.shop || null);
//       setCategories(res.data.categories || []);
//     } catch (err) {
//       console.error("❌ Fetch error:", err);
//     } finally {
//       setTemplateLoading(false); // mark fetch done
//     }
//   };

//   // --- Minimum loader (1.5s) ---
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setMinLoadDone(true);
//     }, 1500);
//     return () => clearTimeout(timer);
//   }, []);

//   // --- Hide loader only when both done ---
//   useEffect(() => {
//     if (minLoadDone && !templateLoading) {
//       const t = setTimeout(() => setShowLoader(false), 300); // overlap
//       return () => clearTimeout(t);
//     }
//   }, [minLoadDone, templateLoading]);

//   // --- Start fetch on mount ---
//     useEffect(() => {
//     const checkClientLogin = async () => {
//       try {
//         const res = await axios.get(`${backendUrl}/api/clientAuth/me`, {
//           withCredentials: true, // 🔥 important to send cookies
//         });

//         console.log(res)
//         if (res.data.success) {
//           setClient(res.data.client);
//         } else {
//           setClient(null);
//         }
//       } catch (err) {
//         setClient(null);
//       } 
//     };

//     checkClientLogin();
//   }, [backendUrl]);

//   useEffect(() => {
//     fetchStoreData();
//   }, []);

//   // --- Category Filtering ---
//   const getCategoryAndSubIds = (categoryId) => {
//     const category = Categories.find((cat) => cat._id === categoryId);
//     if (!category) return [];
//     const subIds = category.subCategories?.map((sub) => sub._id) || [];
//     return [categoryId, ...subIds];
//   };

//   const filteredItems = activeCategory
//     ? Items.filter((item) => {
//         const allIds = getCategoryAndSubIds(activeCategory);
//         return allIds.includes(item.categoryId);
//       })
//     : Items;

//   // Cart
//   const billRef = useRef();
//   const [showBillModal, setshowBillModal] = useState(false);
//   const [OpenCart, setOpenCart] = useState(false);
//   const [showModal, setshowModal] = useState(false);
//   const [showAddressInput, setShowAddressInput] = useState(false);

//   let [RecentOrder, setRecentOrder] = useState([]);
//   let [OrderHistory, setOrderHistory] = useState([]);

//   useEffect(() => {
//     let recentOrder = JSON.parse(localStorage.getItem("recentOrder"));
//     setRecentOrder(recentOrder);
//     let OrderHistry = JSON.parse(localStorage.getItem("orderHistory"));
//     setOrderHistory(OrderHistry);
//   }, [localStorage.getItem("recentOrder")]);

//   const handlePrint = useReactToPrint({
//     content: () => billRef.current,
//   });
//   const handlePlaceOrder = () => handlePrint();

//   // Footer logic
//   let showFooter = false;
//   if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//     showFooter = /^\/[^/]+$/.test(path);
//   } else {
//     showFooter = path === "/";
//   }
//   const [showTopBtn, setShowTopBtn] = useState(false);

//   // Show button when user scrolls down
//   useEffect(() => {
//     const handleScroll = () => setShowTopBtn(window.scrollY > 300);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);


//   return (
//     <div className="relative design1_container">
//       <Helmet>
//         <title>{Shop?.shopName || "My Online Shop"}</title>
//         <meta
//           name="description"
//           content={Shop?.description || "Discover amazing products!"}
//         />
//       </Helmet>

//       <AnimatePresence mode="wait">
//         {showLoader ? (
//           // Full-screen Loader for minimum 1.5s
//           <motion.div
//             key="loader"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <TemplateLoader templateLoading={templateLoading} />
//           </motion.div>
//         ) : (
//           // Content container
//           <motion.div
//             key="content"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.5 }}
//             className="relative"
//           >
//             {/* Navbar */}
//             <div className="fixed top-0 navbar h-[10vh]">
//               <Navbar
//                 Shop={Shop}
//                 hideTitle={hideTitle}
//                 setHideTitle={setHideTitle}
//                 Items={Items}
//                 Categories={Categories}
//                 setshowBillModal={setshowBillModal}
//                 showWishList={showWishList}
//                 setShowWishList={setShowWishList}
//                 setOpenCart={setOpenCart}
//                 showBillModal={showBillModal}
//               />
//             </div>

//             {/* Banner */}
//             {!hideBanner && (
//               <div
//                 className="banner_session pt-[10vh]"
//                 onClick={() => setshowBillModal(false)}
//               >
//                 {templateLoading ? (
//                   <SkeletonBox className="w-full h-40 mb-4" />
//                 ) : (
//                   <BannerSection
//                     Shop={Shop}
//                     Categories={Categories}
//                     Items={Items}
//                     activeCategory={activeCategory}
//                     setActiveCategory={setActiveCategory}
//                   />
//                 )}
//               </div>
//             )}

//             {/* All Products */}
//             {isShopHome && (
//               <div className="all_product_session p-1">
//                 {templateLoading ? (
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {Array.from({ length: 8 }).map((_, i) => (
//                       <SkeletonBox key={i} className="w-full h-40" />
//                     ))}
//                   </div>
//                 ) : (
//                   <AllProducts
//                     Items={Items}
//                     activeCategory={activeCategory}
//                     setActiveCategory={setActiveCategory}
//                     filteredItems={filteredItems}
//                     Categories={Categories}
//                     setshowBillModal={setshowBillModal}
//                   />
//                 )}
//               </div>
//             )}

//             {/* Cart */}
//             <div
//               className={`design1_cart_container z-500 ${
//                 showBillModal ? "cartOpen" : "cartClose"
//               }`}
//             >
//               <CartSideBar
//                 setshowBillModal={setshowBillModal}
//                 Shop={Shop}
//                 showModal={showModal}
//                 setshowModal={setshowModal}
//                 RecentOrder={RecentOrder}
//                 OrderHistory={OrderHistory}
//                 setRecentOrder={setRecentOrder}
//                 handlePlaceOrder={handlePlaceOrder}
//                 setOpenCart={setOpenCart}
//                 billRef={billRef}
//                 showAddressInput={showAddressInput}
//                 setShowAddressInput={setShowAddressInput}
//                 Items={Items}
//                  showSuccess={showSuccess} setShowSuccess={setShowSuccess}
//               />
//             </div>

//             {/* Wishlist */}
//             {showWishList && (
//               <div className="wishlist absolute top-0 left-0 mx-auto">
//                 <Wishlist />
//               </div>
//             )}
            
         
//                {/* Order success popup */}
//             <div className="order_success_popup  z-50">
//                   <OrderSuccessPopup Shop={Shop} showSuccess={showSuccess} setShowSuccess={setShowSuccess}/>
//             </div>
           
//           {/* Floating Cart Button */}
//           {showTopBtn && <>
//           <motion.div
//   className={`fixed ${cart?.length > 0 ? 'right-1 bottom-30 sm:bottom-15' : 'bottom-15 right-1'}  z-50 w-12 h-12 sm:w-12 sm:h-12 rounded-full bg-[#86AA6B] text-white flex items-center justify-center shadow-lg cursor-pointer`}
//   initial={{ scale: 0, opacity: 0 }}
//   animate={{ scale: 1, opacity: 1 }}
//   whileHover={{ scale: 1.1 }}
//   whileTap={{ scale: 0.95 }}
//   onClick={() => setshowBillModal(true)}
// >
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-7 w-7"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//     strokeWidth={2}
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       d="M3 3h2l.4 2M7 13h14l1-5H8.4M7 13L5.6 6H3M7 13l-2 9h14l-2-9M16 21a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z"
//     />
//   </svg>

//   {/* Optional: Badge with number of items */}
//   {Items.length > 0 && (
//     <span className="absolute top-0 -right-1 bg-white text-[#86AA6B] w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
//       {cart.length}
//     </span>
//   )}
// </motion.div>
//           </>}


         

//             {/* Footer */}
//             {showFooter && (
//               <div className="footer">
//                 <StoreFooter Shop={Shop} />
//               </div>
//             )}

          
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Design1;

//...........................................................

import React, { useContext, useState, useEffect, useRef, Suspense, lazy } from "react";
import "./Design1.scss";
import { AppContext } from "../../../../../Context/Global_Context";
import axios from "axios";
import TemplateLoader from "../Loader/TemplateLoader";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar/Navbar";
import CartSideBar from "./Cart/CartSideBar";
import { useReactToPrint } from "react-to-print";
import Wishlist from "./WishList/WishList";
import { Helmet } from "react-helmet-async";
import StoreFooter from "./Footer/StoreFooter";
import OrderSuccessPopup from "./Cart/OrderSuccessPopup";

// ✅ Lazy load heavy sections
const BannerSection = lazy(() => import("./Banner/Banner"));
const AllProducts = lazy(() => import("./AllProducts/AllProducts"));

// 🟢 Simple skeleton
const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

const Design1 = () => {
  let { backendUrl, setClient, cart } = useContext(AppContext);

  // States
  const [showWishList, setShowWishList] = useState(false);
  const [Categories, setCategories] = useState([]);
  const [Items, setItems] = useState([]);
  const [Shop, setShop] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [hideTitle, setHideTitle] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [templateLoading, setTemplateLoading] = useState(true);
  const [minLoadDone, setMinLoadDone] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const path = location.pathname;

  // ✅ Check if shop home
  const isShopHome =
    (pathParts.length === 0 &&
      hostname !== "localhost" &&
      hostname !== "onlineshop4u.in") ||
    (hostname === "localhost" && pathParts.length === 1) ||
    (hostname === "onlineshop4u.in" && pathParts.length === 1);

  // Hide banner if path includes `/product/`
  const hideBanner = ["/product/", "/signup", "/login", "/profile", "/orders"].some((p) =>
    location.pathname.includes(p)
  );

  // --- Fetch Shop Data ---
  const fetchStoreData = async () => {
    try {
      const pathnameSegments = window.location.pathname.split("/").filter(Boolean);
      let apiUrl = "";

      if (hostname === "localhost" || hostname === "onlineshop4u.in") {
        if (pathnameSegments.length > 0) {
          apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
        } else return;
      } else {
        apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
      }

      const res = await axios.get(apiUrl);
      setItems(res.data.allItems || []);
      setShop(res.data.shop || null);
      setCategories(res.data.categories || []);
    } catch (err) {
      console.error("❌ Fetch error:", err);
    } finally {
      setTemplateLoading(false);
    }
  };

  // --- Minimum loader (1.2s) ---
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadDone(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // --- Hide loader only when both done ---
  useEffect(() => {
    if (minLoadDone && !templateLoading) {
      const t = setTimeout(() => setShowLoader(false), 200);
      return () => clearTimeout(t);
    }
  }, [minLoadDone, templateLoading]);

  // --- Auth check on mount ---
  useEffect(() => {
    const checkClientLogin = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/clientAuth/me`, {
          withCredentials: true,
        });
        setClient(res.data.success ? res.data.client : null);
      } catch {
        setClient(null);
      }
    };
    checkClientLogin();
  }, [backendUrl, setClient]);

  // --- Fetch shop data on mount ---
  useEffect(() => {
    fetchStoreData();
  }, []);

  // --- Category filtering ---
  const getCategoryAndSubIds = (categoryId) => {
    const category = Categories.find((cat) => cat._id === categoryId);
    if (!category) return [];
    const subIds = category.subCategories?.map((sub) => sub._id) || [];
    return [categoryId, ...subIds];
  };

  const filteredItems = activeCategory
    ? Items.filter((item) => getCategoryAndSubIds(activeCategory).includes(item.categoryId))
    : Items;

  // Cart / Orders
  const billRef = useRef();
  const [showBillModal, setshowBillModal] = useState(false);
  const [OpenCart, setOpenCart] = useState(false);
  const [showModal, setshowModal] = useState(false);
  const [showAddressInput, setShowAddressInput] = useState(false);
  let [RecentOrder, setRecentOrder] = useState([]);
  let [OrderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    setRecentOrder(JSON.parse(localStorage.getItem("recentOrder")));
    setOrderHistory(JSON.parse(localStorage.getItem("orderHistory")));
  }, []);

  const handlePrint = useReactToPrint({ content: () => billRef.current });
  const handlePlaceOrder = () => handlePrint();

  // Footer logic
  let showFooter = false;
  if (hostname === "localhost" || hostname === "onlineshop4u.in") {
    showFooter = /^\/[^/]+$/.test(path);
  } else {
    showFooter = path === "/";
  }

  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative design1_container">
      <Helmet>
        <title>{Shop?.shopName || "My Online Shop"}</title>
        <meta
          name="description"
          content={Shop?.description || "Discover amazing products!"}
        />
      </Helmet>

      <AnimatePresence mode="wait">
        {showLoader ? (
          // ✅ Fullscreen loader (fast fade)
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TemplateLoader templateLoading={templateLoading} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }} // ✅ fade-only for faster paint
            className="relative"
          >
            {/* Navbar */}
            <div className="fixed top-0 navbar h-[10vh]">
              <Navbar
                Shop={Shop}
                hideTitle={hideTitle}
                setHideTitle={setHideTitle}
                Items={Items}
                Categories={Categories}
                setshowBillModal={setshowBillModal}
                showWishList={showWishList}
                setShowWishList={setShowWishList}
                setOpenCart={setOpenCart}
                showBillModal={showBillModal}
              />
            </div>

            {/* Banner */}
            {!hideBanner && (
              <div
                className="banner_session pt-[10vh]"
                onClick={() => setshowBillModal(false)}
              >
                <Suspense fallback={<SkeletonBox className="w-full h-40 mb-4" />}>
                  <BannerSection
                    Shop={Shop}
                    Categories={Categories}
                    Items={Items}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                  />
                </Suspense>
              </div>
            )}

            {/* All Products */}
            {isShopHome && (
              <div className="all_product_session p-1">
                <Suspense
                  fallback={
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <SkeletonBox key={i} className="w-full h-40" />
                      ))}
                    </div>
                  }
                >
                  <AllProducts
                    Items={Items}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    filteredItems={filteredItems}
                    Categories={Categories}
                    setshowBillModal={setshowBillModal}
                  />
                </Suspense>
              </div>
            )}

            {/* Cart */}
            <div
              className={`design1_cart_container z-500 ${
                showBillModal ? "cartOpen" : "cartClose"
              }`}
            >
              <CartSideBar
                setshowBillModal={setshowBillModal}
                Shop={Shop}
                showModal={showModal}
                setshowModal={setshowModal}
                RecentOrder={RecentOrder}
                OrderHistory={OrderHistory}
                setRecentOrder={setRecentOrder}
                handlePlaceOrder={handlePlaceOrder}
                setOpenCart={setOpenCart}
                billRef={billRef}
                showAddressInput={showAddressInput}
                setShowAddressInput={setShowAddressInput}
                Items={Items}
                showSuccess={showSuccess}
                setShowSuccess={setShowSuccess}
              />
            </div>

            {/* Wishlist */}
            {showWishList && (
              <div className="wishlist absolute top-0 left-0 mx-auto">
                <Wishlist />
              </div>
            )}

            {/* Order success popup */}
            <div className="order_success_popup z-50">
              <OrderSuccessPopup
                Shop={Shop}
                showSuccess={showSuccess}
                setShowSuccess={setShowSuccess}
              />
            </div>

            {/* Floating Cart Button */}
            {showTopBtn && (
              <motion.div
                className={`fixed ${
                  cart?.length > 0 ? "right-1 bottom-30 sm:bottom-15" : "bottom-15 right-1"
                } z-50 w-12 h-12 rounded-full bg-[#86AA6B] text-white flex items-center justify-center shadow-lg cursor-pointer`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setshowBillModal(true)}
              >
                {/* Cart icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h14l1-5H8.4M7 13L5.6 6H3M7 13l-2 9h14l-2-9M16 21a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
                {/* Badge */}
                {cart?.length > 0 && (
                  <span className="absolute top-0 -right-1 bg-white text-[#86AA6B] w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                    {cart.length}
                  </span>
                )}
              </motion.div>
            )}

            {/* Footer */}
            {showFooter && (
              <div className="footer">
                <StoreFooter Shop={Shop} />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Design1;
