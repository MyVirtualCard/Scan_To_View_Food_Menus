import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import "./New_Template.scss";
import Navbar from "../New_Template1/HomePage/NavBar/Navbar";
import CategoryList from "./HomePage/NavBar/CategoryList";
import Banner from "./HomePage/Banner/Banner";
import CategoriesRow from "./HomePage/Category/CategoryList";
import Static_LatestProducts from "./HomePage/LatestProduct/Static_LatestProducts";

import NewsletterSection from "./HomePage/NewsletterSection/NewsletterSection";
import Static_Footer from "./HomePage/Footer/Static_Footer";
import { AppContext } from "../../../../../Context/Global_Context";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import TemplateLoader from "./Loader/TemplateLoader";
import { Helmet } from "react-helmet-async";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import signinImage from "../../../../assets/undraw/signin.svg";
import {
  Search,
  UserRound,
  ShoppingBag,
  Heart,
  MapPin,
  Phone,
  LogIn,
  LogOut,
  User,
  Mail,
  Lock,
  Hand,
  HandHeart,
  Handshake,
} from "lucide-react";
import { IoCloseOutline } from "react-icons/io5";
import { Eye, EyeOff } from "lucide-react";
import ClientSignup from "./HomePage/ClientAuth/SignUp";
import toast from "react-hot-toast";
import { MdClose } from "react-icons/md";
import Dynamic_LatestProducts from "./HomePage/LatestProduct/Dynamic_LatestProducts";
import CategoryBanner from "./HomePage/CategoryBanners/CategoryBanner";
import Static_Offers_Products from "./HomePage/Offers/Static_Offers_Products";
import Dynamic_Offers_Products from "./HomePage/Offers/Dynamic_Offers_Products";
import FeatureSection from "./HomePage/FeatureSection/FeatureSection";
import Dynamic_Footer from "./HomePage/Footer/Dynamic_Footer";
import ScrollToTopButton from "./ScrollToTopButton";
import { FaArrowDown } from "react-icons/fa";
import CartSideBar from "./CartSideBarComponents/CartSideBar";
import OrderSuccessPopup from "./CartSideBarComponents/OrderSuccessPopup";
import { BiSolidCart } from "react-icons/bi";

const New_Template1 = ({
  Shop,
  Items,
  Categories,
  children,
  templateLoading,
  showLoader,
  isShopBasePage,
}) => {
  const { backendUrl, setClient, cart, client } = useContext(AppContext);
  let navigate = useNavigate();
  let [signUpToggle, setSignUpToggle] = useState(false);
  let[cartOpen,setCartOpen]=useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [latestOrder, setLatestOrder] = useState(null);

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

const handleLogout = async () => {
  if (!client) return;

  const toastId = toast.loading("Logging out...");

  try {
    await axios.get(
      `${backendUrl}/api/clientAuth/logout`,
      { withCredentials: true }
    );

    setClient(null);
    toast.success("Logged out successfully", { id: toastId });

    // Always go to shop root if available
    if (Shop?.shopUsername) {
      navigate(`/${Shop.shopUsername}`);
    } else {
      navigate("/");
    }

  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Logout failed",
      { id: toastId }
    );
  }
};


  //Navbar States
  const [open, setOpen] = useState(false);
  const DropdownItem = ({ icon, text }) => (
    <div
      className="flex items-center gap-3 px-2 py-2 text-sm text-gray-700
             hover:bg-orange-50 cursor-pointer hover:border-l border-blue-500"
      onClick={text === "Logout" ? handleLogout : undefined}
    >
      {icon}

      <p className={text === "Logout" ? "text-red-600 font-medium" : ""}>
        {text}
      </p>
    </div>
  );
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 2000); // 2 seconds
  };
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Side Menu State
  let [sideMenuToggle, setSideMenuToggle] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <div className="new_template1_container flex flex-col w-full min-h-screen  h-auto max-w-9xl mx-auto relative">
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
          <meta property="og:url" content={window.location.href} />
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

        {/* Account box */}
        {open && (
          <div
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="fixed w-[250px] top-16 right-1 mt-3 bg-white
               border border-gray-200 shadow-xl z-[999]"
          >
            {!client ? (
              <>
                <div className="title p-2 font-semibold">
                  <h4>Welcome</h4>
                  <small>To access account and Manage Orders</small>
                </div>
                <div className="actions w-full flex place-items-center justify-center">
                  <Link
                    onClick={() => {
                      (setSignUpToggle(true), setOpen(false));
                    }}
                    className="p-2 bg-violet-600 w-[90%] flex place-items-center justify-center text-white rounded-sm hover:bg-violet-700"
                  >
                    Login In / SignUp
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="title px-2 pt-1 font-semibold">
                  <h4 className="flex place-items-center gap-1">
                    Hi ,{client?.fullName}👋{" "}
                  </h4>
                </div>
                <div className="actions w-full flex place-items-center justify-start px-2">
                  <small className="text-gray-600 text-sm">
                    {client?.email}
                  </small>
                </div>
              </>
            )}

            <DropdownItem icon={<UserRound />} text="My Profile" />
            <DropdownItem icon={<ShoppingBag />} text="My Orders" />
            <DropdownItem icon={<MapPin />} text="Addresses" />
            <DropdownItem icon={<Heart />} text="Wishlist" />

            <div className="border-t border-gray-300">
              <DropdownItem icon={<Phone />} text="Support" />
              {client && (
                <DropdownItem
                  icon={<LogOut />}
                  text="Logout"
                  danger
                  className="text-red-600"
                />
              )}
            </div>
          </div>
        )}

        {/* Signup  popup */}
        {signUpToggle && (
          <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/50">
            <div className="relative bg-white w-[100%] sm:max-w-6xl h-full sm:h-[550px] rounded-none shadow-md flex overflow-hidden">
              {/* CLOSE */}
              <button
                onClick={() => setSignUpToggle(false)}
                className="absolute top-0 right-0 text-white  px-2 py-1 hover:text-white hover:bg-red-600 text-2xl z-10 bg-red-500"
              >
                <IoCloseOutline />
              </button>

              {/* RIGHT : VISUAL / TRUST */}
              <div className="hidden md:flex w-1/2 bg-gradient-to-br from-violet-400 to-orange-400 text-white p-2 sm:p-10 flex-col justify-start place-items-start">
                <h3 className="text-3xl font-semibold mb-4">
                  Why Join Us {Shop?.shopName || ""} ?
                </h3>

                <ul className="space-y-3 text-sm">
                  <li>✔ Faster Checkout</li>
                  <li>✔ Order Tracking</li>
                  <li>✔ Exclusive Deals</li>
                  <li>✔ Wishlist & Saved Address</li>
                </ul>

                <img
                  src={signinImage}
                  alt="Signup"
                  className="mt-2 w-[75%] mx-auto"
                />
              </div>

              {/* LEFT : SIGNUP FORM */}
              <div className="w-full md:w-1/2 px-3 sm:px-10 py-2 flex flex-col justify-start sm:justify-center">
                <ClientSignup
                  signUpToggle={signUpToggle}
                  setSignUpToggle={setSignUpToggle}
                />
              </div>
            </div>
          </div>
        )}

        {/* SIDE MENU */}
        {sideMenuToggle && Categories.length > 0 && (
          <>
            {/* Overlay */}
            <div
              onClick={() => setSideMenuToggle(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            {/* Drawer */}
            <div
              className="fixed top-0 left-0 w-[85%] max-w-sm h-full
                 bg-white shadow-2xl z-999 flex flex-col p-2"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-gray-300">
                <h3 className="text-lg font-semibold">Categories</h3>
                <button onClick={() => setSideMenuToggle(false)}>
                  <MdClose className="text-2xl" />
                </button>
              </div>

              {/* Category List */}
              <div className="flex-1 overflow-y-auto">
                {Categories.slice()
                  .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
                  .map((cat) => {
                    const isOpen = expandedCategory === cat._id;
                    const hasSubs = cat.subCategories?.length > 0;

                    return (
                      <div key={cat._id} className="">
                        {/* Parent */}
                        <button
                          onClick={() =>
                            hasSubs
                              ? setExpandedCategory(isOpen ? null : cat._id)
                              : navigate(`category/${cat?.slug}`)
                          }
                          className="w-full flex items-center gap-3 px-4 py-3
                             text-left text-sm font-medium
                             hover:bg-violet-200 bg-violet-100 group transition-all"
                        >
                          <img
                            src={
                              cat.ImageType === "Upload_Image"
                                ? cat?.image?.url
                                : cat.ImageType === "Paste_Image_Address"
                                  ? cat?.ImageAddress
                                  : cat?.IconLink || ""
                            }
                            alt={cat.categoryName}
                            className="w-10 h-10 rounded object-cover border border-gray-300 group-hover:scale-110"
                          />

                          <span className="flex-1">{cat.categoryName}</span>

                          {hasSubs && (
                            <span
                              className={`transition-transform ${
                                isOpen ? "rotate-90" : ""
                              }`}
                            >
                              ▸
                            </span>
                          )}
                        </button>

                        {/* Subcategories */}
                        {hasSubs && isOpen && (
                          <div className="bg-gray-50">
                            {cat.subCategories
                              .slice()
                              .sort(
                                (a, b) =>
                                  (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
                              )
                              .map((sub) => (
                                <button
                                  key={sub._id}
                                  onClick={() => {
                                    navigate(
                                      `category/${cat.slug}/${sub.slug}`,
                                    );

                                    setSideMenuToggle(false);
                                  }}
                                  className="w-full flex items-center gap-3 px-4 py-3 ml-4
                             text-left text-sm font-medium
                             hover:bg-violet-200 bg-violet-100 group transition-all"
                                >
                                  <img
                                    src={
                                      sub.ImageType === "Upload_Image"
                                        ? sub?.image?.url
                                        : sub.ImageType ===
                                            "Paste_Image_Address"
                                          ? sub?.ImageAddress
                                          : sub?.IconLink || ""
                                    }
                                    alt={sub.categoryName}
                                    className="w-10 h-10 rounded object-cover border border-gray-300 group-hover:scale-105"
                                  />
                                  {sub.categoryName}
                                </button>
                              ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          </>
        )}
        {/* Scroll To Top */}
        <ScrollToTopButton />

              {/* Floating Cart Button */}
              {showTopBtn && (
                <motion.div
                  className={`fixed ${
                    cart?.length > 0
                      ? "right-2 text-white bottom-15 sm:bottom-15"
                      : "bottom-15 right-1"
                  } z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff9869] flex items-center justify-center cursor-pointer`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCartOpen(true)}
                >
                  <BiSolidCart size={window.innerWidth > 776 ? 24 :18} className=" text-white" />
                  {cart?.length > 0 && (
                    <span className="absolute top-0 -right-1 bg-white text-[#ff9869] w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-xs font-bold">
                      {cart.length}
                    </span>
                  )}
                </motion.div>
              )}
        <Navbar
          Shop={Shop}
          open={open}
          setOpen={setOpen}
          sideMenuToggle={sideMenuToggle}
          setSideMenuToggle={setSideMenuToggle}
          Categories={Categories}
          isShopBasePage={isShopBasePage}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
        />

        {isShopBasePage && (
          <>
              {/* MOBILE CATEGORY STRIP */}
{Categories.length > 0 && (
  <div className="sm:hidden block bg-white pt-2 pb-2 border-b border-gray-300">

    {/* HEADER */}
    {/* <div className="flex items-center justify-between px-4 mb-3">
      <h4 className="text-base font-semibold text-gray-900">
        Shop Categories
      </h4>
      <FaArrowDown className="text-gray-400 text-sm" />
    </div> */}

    {/* SCROLL CONTAINER */}
    <div className="overflow-x-auto no-scrollbar px-0">
      <div className="flex gap-4 px-0 snap-x snap-mandatory">

        {Categories.map((cat, i) => {
          const image =
            cat?.ImageType === "Upload_Image"
              ? cat?.image?.url
              : cat?.ImageType === "Paste_Image_Address"
              ? cat?.ImageAddress
              : cat?.IconLink || "";

          return (
            <Link
              key={i}
              to={`/${Shop?.shopUsername}/category/${cat.slug}?view=collection`}
              className="flex-shrink-0 w-[80px] snap-start"
            >
              <div className="flex flex-col items-center group">

                {/* IMAGE CIRCLE */}
                <div className="w-auto h-[50px] rounded-sm bg-gray-100 overflow-hidden shadow-sm group-active:scale-95 transition duration-200">
                  <img
                    src={image}
                    alt={cat.categoryName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* TITLE */}
                <p className="text-[0.6rem] text-center mt-2 text-gray-700 font-medium leading-tight line-clamp-2">
                  {cat.categoryName.split(' ')[0]}
                </p>

              </div>
            </Link>
          );
        })}

      </div>
    </div>
  </div>
)}

            <CategoryList Categories={Categories} Shop={Shop} />
            <Banner Shop={Shop} />
            <CategoriesRow Categories={Categories} Shop={Shop} />

            {Items.length === 0 ? (
              <Static_LatestProducts />
            ) : (
              <Dynamic_LatestProducts Items={Items} Categories={Categories} />
            )}

            {Categories?.some((cat) => cat.banner?.length > 0) && (
              <CategoryBanner Categories={Categories} Shop={Shop} />
            )}

            {Items.length === 0 ? (
              <Static_Offers_Products />
            ) : (
              <Dynamic_Offers_Products
                Items={Items}
                Categories={Categories}
                Shop={Shop}
              />
            )}

            <FeatureSection />
            <NewsletterSection />
          </>
        )}
        {/* 🔥 THIS IS WHAT YOU ARE MISSING */}
        <main className="flex-1 sm:p-2">{children}</main>
        <Dynamic_Footer Shop={Shop} isShopBasePage={isShopBasePage} />

        
          
              {/* Order Success */}
            
<OrderSuccessPopup
  Shop={Shop}
  showSuccess={showSuccess}
  setShowSuccess={setShowSuccess}
  orderId={latestOrder?.id}
  amountPaid={latestOrder?.total}
/>

              {/* Cart Sidebar */}
      <div className={`${cartOpen ? "cartOpen z-999 fixed top-0 right-0" : "cartClose fixed top-0 -right-500 z-0"}`}>
        <CartSideBar
          setCartOpen={setCartOpen}
          Shop={Shop}
          Categories={Categories}
          // showModal={showModal}
          // setshowModal={setshowModal}
          // RecentOrder={RecentOrder}
          // OrderHistory={OrderHistory}
          // setRecentOrder={setRecentOrder}
          // handlePlaceOrder={handlePrint}
          // setOpenCart={setOpenCart}
          // billRef={billRef}
          // showAddressInput={showAddressInput}
          // setShowAddressInput={setShowAddressInput}
          Items={Items}
          showSuccess={showSuccess}
          setShowSuccess={setShowSuccess}
          latestOrder={latestOrder} setLatestOrder={setLatestOrder}
        />
      </div>
      </div>
    </>
  );
};

export default New_Template1;
