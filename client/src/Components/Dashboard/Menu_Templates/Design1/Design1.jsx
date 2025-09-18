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
// const Design1 = () => {
//   let { backendUrl } = useContext(AppContext);
//   let [showWishList, setShowWishList] = useState(false);
//   const [templateLoading, setTemplateLoading] = useState(true); // API templateLoading
//   const [minLoadDone, setMinLoadDone] = useState(false); // 3s timer
//   const [showLoader, setShowLoader] = useState(true); // final control

//   // Store Data
//   let [Categories, setCategories] = useState([]);
//   let [Items, setItems] = useState([]);
//   let [Shop, setShop] = useState(null);

//   const [hideTitle, setHideTitle] = useState(false);
//   const [activeCategory, setActiveCategory] = useState(null);
//   const pathParts = window.location.pathname.split("/").filter(Boolean);
//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

//   // ✅ Check if shop home
//   const isShopHome =
//     // Custom domain or subdomain → no extra path
//     (pathParts.length === 0 &&
//       hostname !== "localhost" &&
//       hostname !== "onlineshop4u.in") ||
//     // Path based shop → only 1 path segment (shopUsername)
//     (hostname === "localhost" && pathParts.length === 1) ||
//     (hostname === "onlineshop4u.in" && pathParts.length === 1);

//   // Hide banner if path includes `/product/`
//   const hideBanner = location.pathname.includes("/product/");
//   // --- Fetch Shop Data ---
//   const fetchStoreData = async () => {
//     try {
//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();
//       const pathnameSegments = window.location.pathname
//         .split("/")
//         .filter(Boolean);

//       let apiUrl = "";

//       if (hostname === "localhost") {
//         if (pathnameSegments.length > 0) {
//           apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//         } else {
//           console.error("❌ Localhost requires shop path");
//           return;
//         }
//       } else if (hostname === "onlineshop4u.in") {
//         if (pathnameSegments.length > 0) {
//           apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
//         } else {
//           console.error("❌ Shop path not provided on main domain");
//           return;
//         }
//       } else if (hostname.endsWith(".onlineshop4u.in")) {
//         apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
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
//       setTemplateLoading(false);
//     }
//   };
//   // Get current path
//   const path = location.pathname; // e.g. "/shopUsername" or "/shopUsername/category/abc"

//   let showFooter = false;

//   // 🟢 Case 1: Localhost or main multi-store domain
//   if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//     // Footer only if path is "/shopUsername" (single segment)
//     showFooter = /^\/[^/]+$/.test(path);
//   }

//   // 🟢 Case 2: Subdomain (shopUsername.onlineshop4u.in)
//   else if (hostname.endsWith(".onlineshop4u.in")) {
//     // Footer only on homepage
//     showFooter = path === "/";
//   }

//   // 🟢 Case 3: Custom root domain (like bazzaroffers.com, supermarket.in)
//   else {
//     // Footer only on homepage
//     showFooter = path === "/";
//   }
//   // ✅ Regex: path starting with / and only 1 segment (shopUsername)
//   useEffect(() => {
//     fetchStoreData();

//     // Minimum loader 3s
//     const timer = setTimeout(() => {
//       setMinLoadDone(true);
//     }, 100);

//     return () => clearTimeout(timer);
//   }, []);

//   // Combine conditions → Hide loader only after data + 3s
//   useEffect(() => {
//     if (!templateLoading && minLoadDone) {
//       setShowLoader(false);
//     }
//   }, [templateLoading, minLoadDone]);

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
//   let [OpenCart, setOpenCart] = useState(false);
//   let [showModal, setshowModal] = useState(false);
//   let [showAddressInput, setShowAddressInput] = useState(false);
//   ///Get Local Storage Value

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
//   const handlePlaceOrder = () => {
//     // You can also call your backend here to record the order
//     handlePrint();
//   };

//   return (
//     <div className="relative design1_container">
//       <Helmet>
//         {/* Dynamic Page Title */}
//         <title>{Shop?.shopName || "My Online Shop"}</title>

//         {/* Meta Description */}
//         <meta
//           name="description"
//           content={
//             Shop?.description || "Discover amazing products at our online shop!"
//           }
//         />

//         {/* Keywords (optional for SEO, but can help) */}
//         <meta
//           name="keywords"
//           content={
//             Shop?.categories?.map((c) => c.name).join(", ") ||
//             "online shop, ecommerce, products"
//           }
//         />

//         {/* Open Graph / Social Media Preview */}
//         <meta
//           property="og:title"
//           content={Shop?.shopName || "My Online Shop"}
//         />
//         <meta
//           property="og:description"
//           content={Shop?.description || "Shop the latest products now!"}
//         />
//         <meta
//           property="og:image"
//           content={Shop?.logo?.url || "/default-shop-logo.png"}
//         />
//         <meta property="og:type" content="website" />

//         {/* Favicon (Shop logo as favicon if available) */}
//         {Shop?.logo?.url && (
//           <link rel="icon" href={Shop.logo.url} type="image/png" />
//         )}
//       </Helmet>
//       <AnimatePresence mode="wait">
//         {showLoader ? (
//           <motion.div
//             key="loader"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <TemplateLoader />
//           </motion.div>
//         ) : (
//           <motion.div
//             key="content"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.2 }}
//           >
//             {/* header */}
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

//             {/* Banner session */}
//             {!hideBanner && (
//               <div
//                 className="banner_session pt-[10vh] md:pt-[10vh]"
//                 onClick={() => setshowBillModal(false)}
//               >
//                 <BannerSection
//                   Shop={Shop}
//                   Categories={Categories}
//                   Items={Items}
//                   activeCategory={activeCategory}
//                   setActiveCategory={setActiveCategory}
//                 />
//               </div>
//             )}

//             {isShopHome && (
//               <>
//                 {/* All Products */}
//                 <div
//                   className="all_product_session p-1"
//                   onClick={() => setshowBillModal(false)}
//                 >
//                   <AllProducts
//                     Items={Items}
//                     activeCategory={activeCategory}
//                     setActiveCategory={setActiveCategory}
//                     filteredItems={filteredItems}
//                     Categories={Categories}
//                   />
//                 </div>
//               </>
//             )}

//             {/* //Cart Sidebar */}
//             <div
//               className={`cart_container ${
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
//               />
//             </div>
//             {/* wishlist
//              */}
//             {showWishList && (
//               <div className="wishlist absolute top-0 left-0 mx-auto">
//                 <Wishlist />
//               </div>
//             )}
//             {Items.length > 0 && Categories.length > 0 ? (
//               <>
//               {showFooter && <div className="footer">
//                   <StoreFooter Shop={Shop} />
//                 </div>}

//               </>
//             ) : (
//               ""
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//       {/* Footer */}
//     </div>
//   );
// };

// export default Design1;

//................................................................................................

import React, { useContext, useState, useEffect, useRef } from "react";
import "./Design1.scss";
import { AppContext } from "../../../../../Context/Global_Context";
import axios from "axios";
import TemplateLoader from "../Loader/TemplateLoader";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar/Navbar";
import BannerSection from "./Banner/Banner";
import AllProducts from "./AllProducts/AllProducts";
import CartSideBar from "./Cart/CartSideBar";
import { useReactToPrint } from "react-to-print";
import Wishlist from "./WishList/WishList";
import { Helmet } from "react-helmet-async";
import StoreFooter from "./Footer/StoreFooter";
import CheckoutBar from "./CheckOutBar/CheckoutBar";

// 🟢 Simple skeleton component
const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

const Design1 = () => {
  let { backendUrl } = useContext(AppContext);

  // State
  const [showWishList, setShowWishList] = useState(false);

  // Store Data
  const [Categories, setCategories] = useState([]);
  const [Items, setItems] = useState([]);
  const [Shop, setShop] = useState(null);

  const [hideTitle, setHideTitle] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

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
  const hideBanner = location.pathname.includes("/product/");

  // States
  const [templateLoading, setTemplateLoading] = useState(true); // API
  const [minLoadDone, setMinLoadDone] = useState(false); // Timer
  const [showLoader, setShowLoader] = useState(true);

  // --- Fetch Shop Data ---
  const fetchStoreData = async () => {
    try {
      const pathnameSegments = window.location.pathname
        .split("/")
        .filter(Boolean);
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
      setTemplateLoading(false); // mark fetch done
    }
  };

  // --- Minimum loader (1.5s) ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadDone(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // --- Hide loader only when both done ---
  useEffect(() => {
    if (minLoadDone && !templateLoading) {
      const timeout = setTimeout(() => {
        setShowLoader(false);
      }, 500); // smooth exit
      return () => clearTimeout(timeout);
    }
  }, [minLoadDone, templateLoading]);

  // --- Start fetch on mount ---
  useEffect(() => {
    fetchStoreData();
  }, []);

  // --- Category Filtering ---
  const getCategoryAndSubIds = (categoryId) => {
    const category = Categories.find((cat) => cat._id === categoryId);
    if (!category) return [];
    const subIds = category.subCategories?.map((sub) => sub._id) || [];
    return [categoryId, ...subIds];
  };

  const filteredItems = activeCategory
    ? Items.filter((item) => {
        const allIds = getCategoryAndSubIds(activeCategory);
        return allIds.includes(item.categoryId);
      })
    : Items;

  // Cart
  const billRef = useRef();
  const [showBillModal, setshowBillModal] = useState(false);
  const [OpenCart, setOpenCart] = useState(false);
  const [showModal, setshowModal] = useState(false);
  const [showAddressInput, setShowAddressInput] = useState(false);

  let [RecentOrder, setRecentOrder] = useState([]);
  let [OrderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    let recentOrder = JSON.parse(localStorage.getItem("recentOrder"));
    setRecentOrder(recentOrder);
    let OrderHistry = JSON.parse(localStorage.getItem("orderHistory"));
    setOrderHistory(OrderHistry);
  }, [localStorage.getItem("recentOrder")]);

  const handlePrint = useReactToPrint({
    content: () => billRef.current,
  });
  const handlePlaceOrder = () => handlePrint();

  // Footer logic
  let showFooter = false;
  if (hostname === "localhost" || hostname === "onlineshop4u.in") {
    showFooter = /^\/[^/]+$/.test(path);
  } else {
    showFooter = path === "/";
  }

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
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TemplateLoader templateLoading={templateLoading} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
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
                {templateLoading ? (
                  <SkeletonBox className="w-full h-40 mb-4" />
                ) : (
                  <BannerSection
                    Shop={Shop}
                    Categories={Categories}
                    Items={Items}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                  />
                )}
              </div>
            )}

            {/* All Products */}
            {isShopHome && (
              <div className="all_product_session p-1">
                {templateLoading ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <SkeletonBox key={i} className="w-full h-40" />
                    ))}
                  </div>
                ) : (
                  <AllProducts
                    Items={Items}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    filteredItems={filteredItems}
                    Categories={Categories}
                  />
                )}
              </div>
            )}

            {/* Cart */}
            <div
              className={`cart_container z-500 ${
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
              />
            </div>

            {/* Wishlist */}
            {showWishList && (
              <div className="wishlist absolute top-0 left-0 mx-auto">
                <Wishlist />
              </div>
            )}

            {/* Footer */}
            {showFooter && (
              <div className="footer">
                <StoreFooter Shop={Shop} />
              </div>
            )}
            {/* CheckOutBar */}
            <div className="checkout">
              <CheckoutBar setshowBillModal={setshowBillModal} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Design1;
