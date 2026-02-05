import React, { useContext, useEffect, useRef, useState } from "react";
import "./New_Template.scss";
import Navbar from "./NavBar/Navbar";
import CategoryList from "./NavBar/CategoryList";
import Banner from "./Banner/Banner";
import CategoriesRow from "./Category/CategoryList";
import Static_LatestProducts from "./LatestProduct/Static_LatestProducts";

import NewsletterSection from "./NewsletterSection/NewsletterSection";
import Static_Footer from "./Footer/Static_Footer";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import TemplateLoader from "../../Loader/TemplateLoader";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import signinImage from "../../../../../assets/undraw/signin.svg";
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
import ClientSignup from "./ClientAuth/SignUp";
import toast from "react-hot-toast";
import { MdClose } from "react-icons/md";
import Dynamic_LatestProducts from "./LatestProduct/Dynamic_LatestProducts";
import CategoryBanner from "./CategoryBanners/CategoryBanner";
import Static_Offers_Products from "./Offers/Static_Offers_Products";
import Dynamic_Offers_Products from "./Offers/Dynamic_Offers_Products";
import FeatureSection from "./FeatureSection/FeatureSection";
import Dynamic_Footer from "./Footer/Dynamic_Footer";
import ScrollToTopButton from "./ScrollToTopButton";

const New_Template1 = () => {
  const { backendUrl, setClient, cart, client } = useContext(AppContext);
  let navigate = useNavigate();
  // Detect domain & shop identifier
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const isCustomDomain =
    hostname !== "localhost" && hostname !== "onlineshop4u.in";
  const shopIdentifier = isCustomDomain ? hostname : pathParts[0];
  const isShopHome =
    (isCustomDomain && pathParts.length === 0) ||
    (!isCustomDomain && pathParts.length === 1);

  const [Shop, setShop] = useState([]);
  const [Items, setItems] = useState([]);
  const [Categories, setCategories] = useState([]);
  const [templateLoading, setTemplateLoading] = useState(true);
  let [signUpToggle, setSignUpToggle] = useState(false);

  // Fetch Shop Data
  const fetchStoreData = async () => {
    try {
      const apiUrl = isCustomDomain
        ? `${backendUrl}/api/alldata/customShop/${hostname}`
        : `${backendUrl}/api/alldata/${shopIdentifier}`;
      const res = await axios.get(apiUrl);
      setItems(res.data?.allItems);
      setShop(res.data.shop || null);
      setCategories(res.data.categories || []);
    } catch (err) {
      console.error("❌ Fetch error:", err);
    } finally {
      setTemplateLoading(false);
    }
  };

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
    // setRecentOrder(JSON.parse(localStorage.getItem("recentOrder") || "[]"));
    // setOrderHistory(JSON.parse(localStorage.getItem("orderHistory") || "[]"));
  }, [shopIdentifier]);

  const [minLoadDone, setMinLoadDone] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  // --- Minimum loader (1.2s) ---
  useEffect(() => {
    const timer = setTimeout(() => setMinLoadDone(true), 1000);
    return () => clearTimeout(timer);
  }, []);
  // --- Hide loader when both done ---
  useEffect(() => {
    if (minLoadDone && !templateLoading) {
      const t = setTimeout(() => setShowLoader(false), 200);
      return () => clearTimeout(t);
    }
  }, [minLoadDone, templateLoading]);

  const handleLogout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(backendUrl + "/api/clientAuth/logout", {
        withCredentials: true,
      });
      setClient(null);
      toast.dismiss(toastId);
      toast.success("Logout Successfully!");

      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();
      if (hostname === "localhost" || hostname === "onlineshop4u.in") {
        navigate(`/${Shop?.shopUsername}`);
      } else {
        navigate(`/`);
      }
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.response?.data?.message || "Logout failed");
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

  return (
    <>
      <div className="new_template1_container w-full h-full max-w-9xl mx-auto relative">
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
                              : navigate(
                                  `/${Shop.shopUsername}/category/${cat.slug}`,
                                )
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
                                      `/${Shop.shopUsername}/category/${cat.slug}/${sub.slug}`,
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
              {/* TopNav */}
              <Navbar
                Shop={Shop}
                open={open}
                setOpen={setOpen}
                sideMenuToggle={sideMenuToggle}
                setSideMenuToggle={setSideMenuToggle}
                Categories={Categories}
              />
              {/* CategoryList */}
              <CategoryList Categories={Categories} Shop={Shop} />
              {/* Banner */}
              <Banner Shop={Shop} />
              {/* Categories */}
              <CategoriesRow Categories={Categories} />
              {/* LatestProduct */}
              {Items.length === 0 ? (
                <Static_LatestProducts />
              ) : (
                <Dynamic_LatestProducts Items={Items} />
              )}

              {/* CategoryBanner */}
              {/* {Categories.length > 0 && <CategoryBanner Categories={Categories}/>} */}
              {Categories?.some((cat) => cat.banner?.length > 0) && (
                <CategoryBanner Categories={Categories} />
              )}

              {/* Offers */}
              {Items.length === 0 ? (
                <Static_Offers_Products />
              ) : (
                <Dynamic_Offers_Products Items={Items} />
              )}
              {/* Features */}
              <FeatureSection />
              {/* Newsletter */}
              <NewsletterSection />
              {/* Footer */}
              {Shop.length === 0 ? (
                <Static_Footer />
              ) : (
                <Dynamic_Footer Shop={Shop} />
              )}
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default New_Template1;
