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
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import signinImage from "../../../../assets/undraw/signin.svg";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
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
import ShopSEO from "./ShopSEO";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import BottomNavbar from "./HomePage/NavBar/BottomNavbar";
import MobileTopNavbar from "./HomePage/NavBar/MobileNavbar";
import MobileCategoryStrip from "./HomePage/Category/MobileCategoryStrip";
import DesktopNavbar from "./HomePage/NavBar/DesktopNavbar";
import CartDrawer from "./CartDrawer";
import FloatingSearch from "./FloatingSearch";
import FreeDemoBadge from "./FreeDemoBadge";
import SubscriptionExpiredModal from "./SubscriptionExpiredModal";
import PageLoader from "./PageLoader";
const New_Template1 = ({
  Shop,
  Items,
  Categories,
  children,
  templateLoading,
  showLoader,
  isShopBasePage,
  isLoading,
}) => {
  const {
    backendUrl,
    setClient,
    cart,
    client,
    signUpToggle,
    setSignUpToggle,
    isVariantSheetOpen,
    setIsVariantSheetOpen,
    plan,
    setPageLoading,
    pageLoading
  } = useContext(AppContext);
  let navigate = useNavigate();

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const pathParts = window.location.pathname.split("/").filter(Boolean);

  let [cartOpen, setCartOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [latestOrder, setLatestOrder] = useState(null);
  //Navbar States
  const [open, setOpen] = useState(false);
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
      await axios.get(`${backendUrl}/api/clientAuth/logout`, {
        withCredentials: true,
      });

      setClient(null);
      setOpen(false);
      toast.success("Logged out successfully", { id: toastId });

      // Always go to shop root if available

      if (hostname === "onlineshop4u.in" || hostname === "localhost") {
        navigate(`/${Shop?.shopUsername}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed", {
        id: toastId,
      });
    }
  };

  const DropdownItem = ({
    icon,
    text,
    to,
    onClick,
    danger = false,
    disabled = false,
  }) => {
    const location = useLocation();

    const isActive = to && location.pathname.includes(to);

    const baseClasses = `
    w-full flex items-center gap-3 px-4 py-2 text-sm
    transition-all duration-150 rounded-md
    ${danger ? "text-red-600" : "text-gray-700"}
    ${isActive ? "bg-gray-100 font-medium" : ""}
    ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-50"}
  `;

    if (to) {
      return (
        <Link to={to} className={baseClasses}>
          <span className="opacity-80">{icon}</span>
          {text}
        </Link>
      );
    }

    return (
      <button
        onClick={!disabled ? onClick : undefined}
        disabled={disabled}
        className={baseClasses}
      >
        <span className="opacity-80">{icon}</span>
        {text}
      </button>
    );
  };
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
    }, 200); // 2 seconds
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

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [loading]);

  const location = useLocation();
  const { shopUsername } = useParams();

  const pathname = location.pathname.replace(/\/+$/, "") || "/";

  const isShopHomePage =
    pathname === "/" || (shopUsername && pathname === `/${shopUsername}`);

  const navbarTheme = Shop?.theme?.navbar || {};
  const coreTheme = Shop?.theme?.core || {};

  const themeColors = {
    background: navbarTheme.background || "#0b5d5b",
    text: navbarTheme.text || "#ffffff",
    hoverText: navbarTheme.hoverText || coreTheme.primary || "#f97316",
    iconColor: navbarTheme.iconColor || "#ffffff",
    searchBg: "#ffffff",
    searchText: "#1f2937",
    searchPlaceholder: "#9ca3af",
    badgeBg: coreTheme.primary || "#ef4444",
    badgeText: coreTheme.buttonText || "#ffffff",
  };

  const mobileNavbarStyle = {
    backgroundColor: themeColors.background,
    color: themeColors.text,
    iconColor: themeColors.iconColor,
    // borderBottomLeftRadius: isShopHomePage ? "20px" : "0px",
    // borderBottomRightRadius: isShopHomePage ? "20px" : "0px",
  };

  const path = location.pathname;

  // normalize
  const shopBasePath = `/${Shop?.shopUsername}`;

  const isHome = path === "/" || path === shopBasePath;

  const isAllowedPage =
    isHome ||
    path.includes("/category") ||
    path.includes(`${shopBasePath}/products`) ||
    path.includes(`${shopBasePath}/search`) ||
    path.includes(`${shopBasePath}/view-cart`) ||
    path.includes("/categories") ||
    path.includes("/top-picks");
  useEffect(() => {
    NProgress.done();
    setPageLoading(false)
  }, []);
  // const isExpired =
  //   plan && plan.status === "active" && new Date(plan.endDate) < new Date();
const isExpired =
  plan &&
  plan.status === "active" &&
  plan.duration !== "UNLIMITED" &&
  plan.endDate &&
  new Date(plan.endDate) < new Date();
  return (
    <>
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
          content={`https://onlineshop4u.in/${Shop?.alias || ""}`}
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
      <div className="new_template1_container flex flex-col w-full   h-auto max-w-9xl mx-auto relative overflow-x-hidden">
        <div
          className={`transition-all duration-500 ${
            isExpired ? "blur-md pointer-events-none select-none" : ""
          }`}
        >
          <ShopSEO Shop={Shop} />

          {open && (
            <div
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="fixed top-[10vh] right-0  w-72 sm:w-80 
      bg-white rounded-sm shadow-2xl border border-gray-100
      overflow-hidden z-[9999]
      animate-[fadeIn_.2s_ease]"
            >
              {/* HEADER SECTION */}
              <div className="px-4 py-4 bg-gradient-to-r from-violet-500 to-orange-400 text-white">
                {!client ? (
                  <>
                    <h4 className="font-semibold text-lg">Welcome 👋</h4>
                    <p className="text-xs opacity-90">
                      Login to manage orders & profile
                    </p>

                    <button
                      onClick={() => {
                        setSignUpToggle(true);
                        setOpen(false);
                      }}
                      className="mt-3 w-full bg-white text-violet-600 
              font-semibold py-2 rounded-md
              hover:bg-gray-100 transition"
                    >
                      Login / Sign Up
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full bg-white/30 
            flex items-center justify-center text-lg font-bold"
                    >
                      {client?.fullName?.charAt(0)}
                    </div>

                    <div>
                      <p className="font-semibold text-sm">
                        {client?.fullName}
                      </p>
                      <p className="text-xs opacity-90">{client?.email}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* MAIN MENU */}
              <div className="py-2">
                {/* <DropdownItem onClick={()=>navigate('/my-account/profile')} icon={<UserRound size={18} />} text="My Profile" /> */}
                <DropdownItem
                  to={`/${Shop?.shopUsername}/my-account/profile`}
                  icon={<UserRound size={18} />}
                  text="My Profile"
                />
                <DropdownItem
                  to={`/${Shop?.shopUsername}/my-account/orders`}
                  icon={<ShoppingBag size={18} />}
                  text="My Orders"
                />
                <DropdownItem
                  to={`/${Shop?.shopUsername}/my-account/address`}
                  icon={<MapPin size={18} />}
                  text="Addresses"
                />
                <DropdownItem
                  to={`/${Shop?.shopUsername}/my-account/wishlist`}
                  icon={<Heart size={18} />}
                  text="Wishlist"
                />
              </div>

              {/* FOOTER SECTION */}
              <div className="border-t border-gray-100 py-0">
                {/* <DropdownItem icon={<Phone size={18} />} text="Support" /> */}

                {client && (
                  <DropdownItem
                    onClick={handleLogout}
                    icon={<LogOut size={18} />}
                    text="Logout"
                    danger
                  />
                )}
              </div>
            </div>
          )}
          {/* Signup popup */}
          {signUpToggle && (
            <div
              className={`fixed inset-0 z-[999] flex items-center justify-center 
bg-black/30 backdrop-blur-[1px]  sm:pt-0 
  ${loading ? "pointer-events-auto cursor-not-allowed" : ""}`}
              onClick={!loading ? () => setSignUpToggle(false) : undefined}
            >
              <div
                onClick={(e) => {
                  if (!loading) e.stopPropagation();
                }}
                className="relative bg-white w-full sm:max-w-6xl 
      h-full sm:h-[550px] rounded-none sm:rounded-lg 
      shadow-xl flex overflow-hidden 
      animate-[fadeIn_.3s_ease]"
              >
                {/* CLOSE */}
                <button
                  onClick={() => {
                    if (!loading) setSignUpToggle(false);
                  }}
                  disabled={loading}
                  className={`absolute top-3 right-3 z-20 
    w-6 h-6 sm:w-9 sm:h-9 flex items-center justify-center
    rounded-full 
    ${
      loading
        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
        : "bg-red-600 text-white sm:bg-gray-100 sm:text-gray-600 hover:bg-red-500 hover:text-white"
    }
    transition-all duration-200`}
                >
                  <IoCloseOutline />
                </button>

                {/* RIGHT : VISUAL */}
                <div
                  className="hidden md:flex w-1/2 
        bg-gradient-to-br from-violet-500 to-orange-400 
        text-white p-8 flex-col justify-between"
                >
                  <div>
                    <h3 className="text-3xl font-bold mb-4">
                      Why Join {Shop?.shopName || "Us"}?
                    </h3>

                    <ul className="space-y-3 text-sm opacity-90">
                      <li>✔ Faster Checkout</li>
                      <li>✔ Real-time Order Tracking</li>
                      <li>✔ Exclusive Member Deals</li>
                      <li>✔ Wishlist & Saved Address</li>
                    </ul>
                  </div>

                  <img
                    src={signinImage}
                    alt="Signup"
                    className="w-[75%] mx-auto mt-6"
                  />
                </div>

                {/* LEFT : FORM */}
                <div className="w-full md:w-1/2 px-2 sm:px-10 py-4 flex flex-col justify-start sm:justify-center">
                  <ClientSignup
                    signUpToggle={signUpToggle}
                    setSignUpToggle={setSignUpToggle}
                    loading={loading}
                    setLoading={setLoading}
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
          <ScrollToTopButton
            mobileNavbarStyle={mobileNavbarStyle}
            themeColors={themeColors}
            coreTheme={coreTheme}
          />
            {pageLoading && <PageLoader Shop={Shop}/>}

            {plan?.planName === "Free Demo" &&      <FreeDemoBadge subscription={plan}       mobileNavbarStyle={mobileNavbarStyle}/>}
     
          {/* Navbar */}

          <div className="hidden md:block relative">
            <DesktopNavbar
              Shop={Shop}
              open={open}
              setOpen={setOpen}
              sideMenuToggle={sideMenuToggle}
              setSideMenuToggle={setSideMenuToggle}
              Categories={Categories}
              isShopBasePage={isShopBasePage}
              cartOpen={cartOpen}
              setCartOpen={setCartOpen}
              Items={Items}
              mobileNavbarStyle={mobileNavbarStyle}
              themeColors={themeColors}
              coreTheme={coreTheme}
            />
          </div>

          <div
            className="block md:hidden relative shadow-md"
            style={mobileNavbarStyle}
          >
            <MobileTopNavbar
              Shop={Shop}
              open={open}
              setOpen={setOpen}
              sideMenuToggle={sideMenuToggle}
              setSideMenuToggle={setSideMenuToggle}
              Categories={Categories}
              isShopBasePage={isShopBasePage}
              cartOpen={cartOpen}
              setCartOpen={setCartOpen}
              Items={Items}
              mobileNavbarStyle={mobileNavbarStyle}
              themeColors={themeColors}
              coreTheme={coreTheme}
            />
          </div>
          {isShopBasePage && (
            <div className="pt-[7vh] sm:pt-0">
              <Banner Shop={Shop} />
              {/* 🔥 MOBILE CATEGORY STRIP — PRODUCTION VERSION */}
              {Categories?.length > 0 && (
                <div className="sm:hidden">
                  <MobileCategoryStrip Categories={Categories} Shop={Shop} />
                </div>
              )}
              {Categories?.length > 0 && (
                <div className="hidden sm:block">
                  <MobileCategoryStrip Categories={Categories} Shop={Shop} />
                </div>
              )}

              {/* <CategoriesRow Categories={Categories} Shop={Shop} /> */}

              {Items?.length === 0 ? (
                <Static_LatestProducts />
              ) : (
                <Dynamic_LatestProducts
                  Items={Items}
                  Categories={Categories}
                  Shop={Shop}
                />
              )}

              {Categories?.some((cat) => cat.banner?.length > 0) && (
                <CategoryBanner
                  Categories={Categories}
                  Shop={Shop}
                  mobileNavbarStyle={mobileNavbarStyle}
                  themeColors={themeColors}
                  coreTheme={coreTheme}
                />
              )}

              {Items?.length === 0 ? (
                <Static_Offers_Products />
              ) : (
                <Dynamic_Offers_Products
                  Items={Items}
                  Categories={Categories}
                  Shop={Shop}
                />
              )}

              <FeatureSection
                mobileNavbarStyle={mobileNavbarStyle}
                themeColors={themeColors}
                coreTheme={coreTheme}
              />
              <NewsletterSection
                mobileNavbarStyle={mobileNavbarStyle}
                themeColors={themeColors}
                coreTheme={coreTheme}
              />

              <div className="block sm:hidden">
                {isAllowedPage && (
                  <BottomNavbar
                    shopUsername={Shop?.shopUsername}
                    customDomain={Shop?.customDomain}
                    isCustomDomainEnabled={Shop?.isCustomDomainEnabled}
                    mobileNavbarStyle={mobileNavbarStyle}
                    themeColors={themeColors}
                    coreTheme={coreTheme}
                  />
                )}
              </div>
            </div>
          )}
          <div className="block sm:hidden">
            {isAllowedPage && (
              <BottomNavbar
                shopUsername={Shop?.shopUsername}
                customDomain={Shop?.customDomain}
                isCustomDomainEnabled={Shop?.isCustomDomainEnabled}
                mobileNavbarStyle={mobileNavbarStyle}
                themeColors={themeColors}
                coreTheme={coreTheme}
              />
            )}
          </div>
          {/* 🔥 THIS IS WHAT YOU ARE MISSING */}
          <main className="flex-1 sm:p-2">{children}</main>
          <Dynamic_Footer
            Shop={Shop}
            isShopBasePage={isShopBasePage}
            mobileNavbarStyle={mobileNavbarStyle}
            themeColors={themeColors}
            coreTheme={coreTheme}
          />

          {/* Order Success */}

          <OrderSuccessPopup
            Shop={Shop}
            showSuccess={showSuccess}
            setShowSuccess={setShowSuccess}
            orderId={latestOrder?.id}
            amountPaid={latestOrder?.total}
          />

          {/* Cart Sidebar */}
          <div
            className={`${cartOpen ? "cartOpen z-999 fixed top-0 right-0" : "cartClose fixed top-0 -right-500 z-0"}`}
          >
            <CartSideBar
              setCartOpen={setCartOpen}
              Shop={Shop}
              Categories={Categories}
              Items={Items}
              showSuccess={showSuccess}
              setShowSuccess={setShowSuccess}
              latestOrder={latestOrder}
              setLatestOrder={setLatestOrder}
            />
          </div>

          <CartDrawer
            mobileNavbarStyle={mobileNavbarStyle}
            themeColors={themeColors}
            coreTheme={coreTheme}
            Shop={Shop}
          />
        </div>

        {isExpired && <SubscriptionExpiredModal plan={plan} />}
      </div>
    </>
  );
};

export default New_Template1;
