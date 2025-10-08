
import React, {
  useContext,
  useState,
  useEffect,
  useRef,
  Suspense,
  lazy,
  memo,
} from "react";
import "./Design1.scss";
import { AppContext } from "../../../../../Context/Global_Context";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useReactToPrint } from "react-to-print";

import StoreFooter from "./Footer/StoreFooter";
import OrderSuccessPopup from "./Cart/OrderSuccessPopup";
import CartSideBar from "./Cart/CartSideBar";
import { Helmet } from "react-helmet-async";
import { BiSolidCart } from "react-icons/bi";
import TemplateLoader from "../Loader/TemplateLoader";

// Lazy load heavy sections
const BannerSection = lazy(() => import("./Banner/Banner"));
const AllProducts = lazy(() => import("./AllProducts/AllProducts"));
const Navbar = lazy(() => import("./Navbar/Navbar"));

// Memoized skeleton component
const SkeletonBox = memo(({ className }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
));

// Animated skeletons for navbar links
const NavbarSkeleton = () => (
  <div className="flex items-center justify-between h-full px-4 bg-gray-100">
    <div className="flex items-center gap-4">
      <SkeletonBox className="w-24 h-8" /> {/* Logo */}
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonBox key={i} className="w-16 h-6 rounded-full" />
      ))}
    </div>
    <SkeletonBox className="w-10 h-10 rounded-full" /> {/* Cart icon */}
  </div>
);

// Footer skeleton
const FooterSkeleton = () => (
  <div className="bg-gray-100 p-4 grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
    {Array.from({ length: 4 }).map((_, col) => (
      <div key={col} className="flex flex-col gap-2">
        <SkeletonBox className="w-20 h-5" /> {/* Column title */}
        {Array.from({ length: 4 }).map((_, row) => (
          <SkeletonBox key={row} className="w-16 h-4" />
        ))}
      </div>
    ))}
  </div>
);

// Category skeleton
const CategorySkeleton = ({ count = 5 }) => (
  <div className="flex gap-2 mb-4">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonBox key={i} className="w-24 h-8 rounded-full" />
    ))}
  </div>
);

// Product skeleton
const ProductSkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonBox key={i} className="w-full h-40" />
    ))}
  </div>
);

const Design1 = () => {
  const { backendUrl, setClient, cart } = useContext(AppContext);

  const [Shop, setShop] = useState(null);
  const [Items, setItems] = useState([]);
  const [Categories, setCategories] = useState([]);
  const [templateLoading, setTemplateLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showWishList, setShowWishList] = useState(false);

  const [showBillModal, setshowBillModal] = useState(false);
  const [OpenCart, setOpenCart] = useState(false);
  const [showModal, setshowModal] = useState(false);
  const [showAddressInput, setShowAddressInput] = useState(false);
  const [RecentOrder, setRecentOrder] = useState([]);
  const [OrderHistory, setOrderHistory] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
  const billRef = useRef();

  // Detect domain & shop identifier
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const isCustomDomain =
    hostname !== "localhost" && hostname !== "onlineshop4u.in";
  const shopIdentifier = isCustomDomain ? hostname : pathParts[0];
  const isShopHome =
    (isCustomDomain && pathParts.length === 0) ||
    (!isCustomDomain && pathParts.length === 1);

    console.log(isCustomDomain)
  const hideBanner = [
    "/product/",
    "/signup",
    "/login",
    "/profile",
    "/orders",
    "/wishlist"
  ].some((p) => window.location.pathname.includes(p));

  // Fetch Shop Data
  const fetchStoreData = async () => {
    try {
      const apiUrl = isCustomDomain
        ? `${backendUrl}/api/alldata/customShop/${hostname}`
        : `${backendUrl}/api/alldata/${shopIdentifier}`;
      const res = await axios.get(apiUrl);
      setItems(res.data.allItems || []);
      setShop(res.data.shop || null);
      setCategories(res.data.categories || []);

      console.log(res)
    } catch (err) {
      console.error("❌ Fetch error:", err);
    } finally {
      setTemplateLoading(false);
    }
  };

  // Auth check
  // useEffect(() => {
  //   const checkClientLogin = async () => {
  //     try {
  //       const res = await axios.get(`${backendUrl}/api/clientAuth/me`, {
  //         withCredentials: true,
  //       });
  //       setClient(res.data.success ? res.data.client : null);
  //     } catch {
  //       setClient(null);
  //     }
  //   };
  //   checkClientLogin();
  // }, [backendUrl, setClient]);
// Auth check
useEffect(() => {
  const checkClientLogin = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/clientAuth/me`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setClient(res.data.client);
      } else {
        setClient(null);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        // Unauthorized → treat as not logged in
        setClient(null);
      } else {
        console.error("Auth check failed:", err);
        setClient(null);
      }
    }
  };
  checkClientLogin();
}, [backendUrl, setClient]);

  // Fetch shop data & orders
  useEffect(() => {
    fetchStoreData();
    setRecentOrder(JSON.parse(localStorage.getItem("recentOrder") || "[]"));
    setOrderHistory(JSON.parse(localStorage.getItem("orderHistory") || "[]"));
  }, [shopIdentifier]);

  const getCategoryAndSubIds = (categoryId) => {
    const category = Categories.find((cat) => cat._id === categoryId);
    return category
      ? [categoryId, ...(category.subCategories?.map((sub) => sub._id) || [])]
      : [];
  };

  const filteredItems = activeCategory
    ? Items.filter((item) =>
        getCategoryAndSubIds(activeCategory).includes(item.categoryId)
      )
    : Items;

  const handlePrint = () => billRef.current && billRef.current.print();
  const path = window.location.pathname;
  const showFooter = isCustomDomain ? path === "/" : /^\/[^/]+$/.test(path);

  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [minLoadDone, setMinLoadDone] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
    // --- Minimum loader (1.2s) ---
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadDone(true), 1200);
    return () => clearTimeout(timer);
  }, []);
  // --- Hide loader when both done ---
  useEffect(() => {
    if (minLoadDone && !templateLoading) {
      const t = setTimeout(() => setShowLoader(false), 200);
      return () => clearTimeout(t);
    }
  }, [minLoadDone, templateLoading]);
  return (
    <div className="relative design1_container">
           <Helmet>
  {/* Basic Meta */}
  <title>
    {Shop?.shopName
      ? `${Shop?.shopName} — Powered by OnlineShop4U`
      : "OnlineShop4U — Create Your Store in Minutes"}
  </title>

  <meta
    name="description"
    content={
      Shop?.description ||
      "Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
    }
  />
  <meta
    name="keywords"
    content="ecommerce, online shop builder, custom domain, shop, online store, business website"
  />
  <meta name="author" content={Shop?.shopName || "OnlineShop4U"} />

  {/* Open Graph */}
  <meta
    property="og:title"
    content={
     Shop?.shopName
        ? `${Shop?.shopName} | OnlineShop4U`
        : "Create Your Online Store in Minutes | OnlineShop4U"
    }
  />
  <meta
    property="og:description"
    content={
      Shop?.description ||
      "Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
    }
  />
  <meta
    property="og:image"
    content={
      Shop?.logo?.url
        ? Shop?.logo.url
        : "https://onlineshop4u.in/og-image.png"
    }
  />
  <meta
    property="og:url"
    content={`https://onlineshop4u.in/${Shop?.shopUsername || ""}`}
  />
  <meta property="og:type" content="website" />

  {/* Twitter Meta */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content={
      Shop?.shopName
        ? `${Shop?.shopName} — OnlineShop4U`
        : "OnlineShop4U — Launch Your Store Fast"
    }
  />
  <meta
    name="twitter:description"
    content={
      Shop?.description ||
      "Create and manage your online store easily. Start selling today!"
    }
  />
  <meta
    name="twitter:image"
    content={
      Shop?.logo?.url
        ? Shop?.logo.url
        : "https://onlineshop4u.in/og-image.png"
    }
  />

  {/* ✅ Favicon — use shop logo if available */}
  <link
    rel="icon"
    type="image/png"
    href={Shop?.logo?.url || "/shop4ufav.png"}
    sizes="32x32"
  />
  <link
    rel="apple-touch-icon"
    href={Shop?.logo?.url || "/shop4ufav.png"}
  />
</Helmet>

      <AnimatePresence mode="wait">
        {showLoader ? (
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
          <>
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              {/* Navbar */}
              <div className="fixed top-0 navbar h-[10vh] w-full z-50">
                <Suspense fallback={<NavbarSkeleton />}>
                  <Navbar
                    Shop={Shop}
                    Items={Items}
                    Categories={Categories}
                    setshowBillModal={setshowBillModal}
                    showWishList={showWishList}
                    setShowWishList={setShowWishList}
                    setOpenCart={setOpenCart}
                    showBillModal={showBillModal}
                    searchTerm={searchTerm} setSearchTerm={setSearchTerm}
                  />
                </Suspense>
              </div>

              {/* Banner */}
              {!hideBanner && (
                <div className="banner_session pt-[10vh]">
                  <Suspense
                    fallback={
                      <SkeletonBox className="w-full  h-auto sm:h-48 sm:mb-4" />
                    }
                  >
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

              {/* Categories */}
              <div className="category_tabs my-0 flex gap-2">
                {Categories.length > 0 ? (
                  Categories.map((cat) => (
                    <button
                      key={cat._id}
                      className="px-4 py-1 bg-gray-100 rounded"
                      onClick={() => setActiveCategory(cat._id)}
                    >
                      {cat.name}
                    </button>
                  ))
                ) : (
                  <CategorySkeleton />
                )}
              </div>

              {/* Products */}
              {isShopHome && (
                <div className="all_product_session p-1">
                  <Suspense fallback={<ProductSkeletonGrid />}>
                    {Items.length > 0 ? (
                      <AllProducts
                        Items={Items}
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                        filteredItems={filteredItems}
                        Categories={Categories}
                        setshowBillModal={setshowBillModal}
                      />
                    ) : (
                      <ProductSkeletonGrid />
                    )}
                  </Suspense>
                </div>
              )}

          
              {/* Order Success */}
              <OrderSuccessPopup
                Shop={Shop}
                showSuccess={showSuccess}
                setShowSuccess={setShowSuccess}
              />

              {/* Floating Cart Button */}
              {showTopBtn && (
                <motion.div
                  className={`fixed ${
                    cart?.length > 0
                      ? "right-1 text-white bottom-30 sm:bottom-15"
                      : "bottom-15 right-1"
                  } z-50 w-12 h-12 rounded-full bg-[#86AA6B] flex items-center justify-center cursor-pointer`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setshowBillModal(true)}
                >
                  <BiSolidCart className="w-6 h-6 text-white" />
                  {cart?.length > 0 && (
                    <span className="absolute top-0 -right-1 bg-white text-[#86AA6B] w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                      {cart.length}
                    </span>
                  )}
                </motion.div>
              )}

              {/* Footer */}
              {showFooter && (
                <Suspense fallback={<FooterSkeleton />}>
                  <StoreFooter Shop={Shop} />
                </Suspense>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <div className={`${showBillModal ? "cartOpen" : "cartClose"}`}>
        <CartSideBar
          setshowBillModal={setshowBillModal}
          Shop={Shop}
          showModal={showModal}
          setshowModal={setshowModal}
          RecentOrder={RecentOrder}
          OrderHistory={OrderHistory}
          setRecentOrder={setRecentOrder}
          handlePlaceOrder={handlePrint}
          setOpenCart={setOpenCart}
          billRef={billRef}
          showAddressInput={showAddressInput}
          setShowAddressInput={setShowAddressInput}
          Items={Items}
          showSuccess={showSuccess}
          setShowSuccess={setShowSuccess}
        />
      </div>
    </div>
  );
};

export default Design1;
