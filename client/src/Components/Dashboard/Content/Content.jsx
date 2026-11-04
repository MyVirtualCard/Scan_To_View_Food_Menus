import React, { useContext, useEffect, useState } from "react";
import "./Content.scss";
import { FaCaretDown } from "react-icons/fa6";
import { Link, Outlet, useLocation } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import Dashboard from "../Pages/Dashboard";
import Shop from "../Pages/Shop";
import toast from "react-hot-toast";
import axios from "axios";
import { FiLogOut } from "react-icons/fi";
import { AppContext } from "../../../../Context/Global_Context";
import { RiFullscreenExitLine, RiMenu2Line } from "react-icons/ri";
import { IoMdNotificationsOutline } from "react-icons/io";
import { RiFullscreenLine } from "react-icons/ri";
import { FaExternalLinkAlt } from "react-icons/fa";
import { GiEarthAmerica } from "react-icons/gi";
import { motion } from "framer-motion";
import { Crown, Calendar, Clock, MenuIcon } from "lucide-react";
import dayjs from "dayjs"; // make sure you install dayjs: npm i dayjs
import { LuSettings } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { FcOnlineSupport } from "react-icons/fc";
import { FiUser, FiSettings, FiMail } from "react-icons/fi";
import MobileQuickNav from "../MobileQuickNav";
import { BiSupport } from "react-icons/bi";
import { Sparkles } from "lucide-react";
const Content = ({ user, sideMenuclose, setsideMenuclose, setOpen, open }) => {
  let navigate = useNavigate();
  let location = useLocation();
  let [showLogout, setShowLogout] = useState(false);
  let {
    backendUrl,
    setUser,
    shop,
    plan,
    SelectedTemplate,
    setSelectedTemplate,
  } = useContext(AppContext);

  let { fullScreen, setFullScreen } = useState(false);
  const logout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(`${backendUrl}/api/auth/logout`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        withCredentials: true, // ✅ Sends cookie if your backend sets one
      });

      // ✅ Clear global auth state
      setUser(null);
      localStorage.clear(); // removes all stored keys
      // ✅ Dismiss loading toast
      toast.dismiss(toastId);
      toast.success("Logout Successfully!");

      // ✅ Optional: redirect to login/home
      // navigate("/login"); // if using react-router
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(
        error?.response?.data?.message || "Logout failed. Try again!",
      );
    }
  };

  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      // Enter fullscreen
      document.documentElement
        .requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch((err) => {
          console.error(`Error attempting fullscreen: ${err.message}`);
        });
    } else {
      // Exit fullscreen
      document
        .exitFullscreen()
        .then(() => {
          setIsFullscreen(false);
        })
        .catch((err) => {
          console.error(`Error exiting fullscreen: ${err.message}`);
        });
    }
  };
  async function fetchCurrentTemplate() {
    try {
      const res = await axios.get(
        `${backendUrl}/api/menu_template/${shop[0]?.shopUsername}`,
        { withCredentials: true },
      );

      const template = res.data?.data;

      if (!template) {
        setSelectedTemplate(null);
      } else {
        setSelectedTemplate(template?.SelectedTemplate);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch template");
      console.error(error);
    }
  }

  useEffect(() => {
    fetchCurrentTemplate();
  }, []);

  const [visible, setVisible] = useState(true);
  const menuItems = [
    "Dashboard",
    "Shop Info",
    "Categories",
    "Products",
    "Theme",
    "Clients",
    "Orders",
    "Domain Mapping",
    "Theme Settings",
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  // 🧭 Optional: Navigate to routes (match your actual sidebar route structure)
  const paths = [
    "dashboard",
    "My-Shop",
    "My-Category",
    "My-Items",
    "Menu-Template",
    "users",
    "My-Orders",
    "Domain",
    "dynamic_theme/navbar",
  ];
  // Handle menu navigation
  const handleMenuChange = (direction) => {
    setActiveIndex((prev) => {
      if (direction === "next" && prev < menuItems.length - 1) return prev + 1;
      if (direction === "prev" && prev > 0) return prev - 1;
      if ("vibrate" in navigator) navigator.vibrate(15);
      return prev;
    });

    // 🧭 Optional: Navigate to routes (match your actual sidebar route structure)
    const paths = [
      "dashboard",
      "My-Shop",
      "My-Category",
      "My-Items",
      "Menu-Template",
      "users",
      "My-Orders",
      "Domain",
      "dynamic_theme/navbar",
    ];
    navigate(`/client/${paths[activeIndex + (direction === "next" ? 1 : -1)]}`);
  };

  const path = location.pathname;

  // normalize
  const shopBasePath = `/${Shop?.shopUsername}`;

  const isHome = path === "/" || path === shopBasePath;

  const isAllowedPage =
    path.includes("/client/pricing") || path.includes("/client/checkout");
  return (
    <>
      <div className="content_container relative">
        <div className={`top_nav z-10  ${sideMenuclose ? "expand" : ""}`}>
          <div className="left_side hidden sm:flex  gap-2 justify-start place-content-center my-auto ">
            <h3>
              <Link to={"dashboard"}>Home</Link>{" "}
              <MdKeyboardDoubleArrowRight className="icon" />{" "}
              <span className="text-[#44995b]">
                {location.pathname.split("/")[2].charAt(0).toUpperCase() +
                  location.pathname.split("/")[2].slice(1, 30)}
              </span>
            </h3>
          </div>

          {/* Mobile Top Bar */}
          <div className="md:hidden sticky top-3 z-10 flex items-center justify-between px-3 py-2 rounded-xl bg-white/90 backdrop-blur-md shadow-sm border border-gray-100">
            {/* Menu */}
            <button
              onClick={() => setsideMenuclose(!sideMenuclose)}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100 transition"
            >
              <MenuIcon />
            </button>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Support */}
              <button
                onClick={() => setOpen(!open)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 hover:bg-green-100 transition"
              >
                <BiSupport className="text-2xl text-[#35A853]" />
              </button>

              {/* Visit Store */}
              {shop?.length > 0 && SelectedTemplate != null && (
                <a
                  href={
                    shop[0]?.customDomain
                      ? shop[0].customDomain.startsWith("http")
                        ? shop[0].customDomain
                        : `https://${shop[0].customDomain}`
                      : `${import.meta.env.VITE_APP_FRONTEND_API_URL}/${shop[0]?.shopUsername}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-900 shadow transition"
                >
                  <GiEarthAmerica size={25} className="text-lg" />
                </a>
              )}
            </div>
          </div>
          <div className="right_side">
            {shop?.length > 0 && SelectedTemplate != null && (
              <>
                {shop[0]?.customDomain ? (
                  <a
                    className="store_link"
                    href={
                      shop[0]?.customDomain?.startsWith("http")
                        ? shop[0]?.customDomain
                        : `https://${shop[0]?.customDomain}`
                    }
                    target="_blank"
                  >
                    <GiEarthAmerica />
                    <small>Visit Store</small>
                  </a>
                ) : (
                  <a
                    className="store_link"
                    href={`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${
                      shop[0]?.shopUsername
                    }`}
                    target="_blank"
                  >
                    <GiEarthAmerica />
                    <small>Visit Store</small>
                  </a>
                )}
              </>
            )}

            <div className="updation flex justify-between place-items-center">
              {/* ✅ Mobile Support Button */}
              <div
                className="support flex sm:hidden justify-center gap-1 items-center text-gray-600  px-2 py-1 rounded-full  cursor-pointer"
                onClick={() => setOpen(!open)}
              >
                <BiSupport className="text-xl text-[#35A853]" />
                <small className="text-sm font-semibold">Support</small>
              </div>

              {/* ✅ Fullscreen Toggle */}
              <div
                className="screenfull hidden sm:block cursor-pointer"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <RiFullscreenExitLine /> : <RiFullscreenLine />}
              </div>

              {/* ✅ Notification Icon */}
              <div className="notify cursor-pointer">
                <IoMdNotificationsOutline />
              </div>

              {/* ✅ Show Settings for Business or Premium plans */}
              {(plan?.subscription?.planName === "Business Plan" ||
                plan?.subscription?.planName === "Premium Plan" ||
                plan?.subscription?.planName === "Free Plan" ||
                plan?.subscription?.planName === "Free Demo") && (
                <div
                  className="setting cursor-pointer"
                  onClick={() => navigate("setting")}
                >
                  <LuSettings />
                </div>
              )}
            </div>

            <div
              className={`logo ${
                shop.length <= 0 &&
                "from-[#469e5e] to-[#64ce80]  bg-gradient-to-r"
              }  from-[#469e5e] to-[#64ce80]  bg-gradient-to-r`}
              onClick={() => setShowLogout(!showLogout)}
            >
              {shop.length > 0 ? (
                <>{shop[0]?.shopName?.charAt(0)?.toUpperCase()}</>
              ) : (
                <>{user?.firstname?.charAt(0)?.toUpperCase()}</>
              )}
            </div>
            <div
              className="user_details"
              onClick={() => setShowLogout(!showLogout)}
            >
              <h5 className="text-sm font-medium sm:text-lg">
                {user?.firstname?.charAt(0)?.toUpperCase() +
                  user?.firstname?.slice(1, 30)?.toLowerCase()}{" "}
              </h5>
              <small className="hidden sm:block">
                {user?.email.toLowerCase()}
              </small>
              <small className="block sm:hidden text-xs">Admin Pannel</small>
            </div>
            <div
              className="icon  shadow-md"
              onClick={() => setShowLogout(!showLogout)}
            >
              <FaCaretDown className="text-gray-600" />
            </div>

            {/* Dropdown Menu */}
            {showLogout && (
              <div
                className="absolute -right-3 top-13 mt-3 w-56 bg-white rounded-md shadow-lg border border-gray-300 z-[100]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* User Info */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <FiUser className="text-gray-500 text-xl" />
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        {user?.firstname || "John Doe"}
                      </p>
                      <p className="text-gray-500 text-xs flex items-center gap-1">
                        <FiMail className="text-gray-400" />{" "}
                        {user?.email || "user@example.com"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Menu Options */}
                <ul className="text-sm text-gray-700">
                  <li>
                    <Link
                      to="/client/profile-settings"
                      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition"
                    >
                      <FiSettings className="text-gray-500" /> Profile Settings
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        logout();
                        setShowLogout(false);
                      }}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100 transition"
                    >
                      <FiLogOut /> Log Out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
        <div
          className="page_container relative z-[900]"
          onClick={() => {
            (setShowLogout(false), setOpen(false));
          }}
        >
          <Outlet />
          {/* ✅ Move MobileQuickNav OUTSIDE stacking context */}
          <div className="fixed bottom-0 left-0 w-full h-[5vh] z-[10]">
            <MobileQuickNav
              menuItems={menuItems}
              activeIndex={activeIndex}
              handleMenuChange={handleMenuChange}
              paths={paths}
              setVisible={setVisible}
              visible={visible}
            />
          </div>
        </div>
        {/* mobile device left and right arrow for change menus */}
        <div></div>

        {!isAllowedPage && (
          <>
            {plan?.subscription?.planName === "Free Demo" && (
              <div className="fixed bottom-15 sm:bottom-10 left-1 z-1000">
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  onClick={() => navigate("/client/pricing")}
                  className="
        group
        relative
        overflow-hidden
        flex
        items-center
        justify-center
        gap-3
        rounded-full
        sm:rounded-md
        bg-gradient-to-r
        from-emerald-500
        via-green-500
        to-teal-500
        w-14
        h-14
        sm:w-auto
        sm:h-auto
        sm:px-6
        sm:py-4
        text-white
        shadow-2xl
        hover:scale-105
        transition-all
        duration-300
      "
                >
                  {/* Glow */}
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition" />

                  {/* Crown */}
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                    className="relative z-10"
                  >
                    <Crown className="w-7 h-7 text-yellow-300" />
                  </motion.div>

                  {/* Desktop Text */}
                  <div className="relative z-10 text-left hidden sm:block">
                    <p className="text-sm font-semibold">Free Demo Active</p>
                    <p className="text-xs text-green-100">
                      Upgrade to Premium →
                    </p>
                  </div>

                  {/* Sparkles - Desktop only */}
                  <Sparkles className="hidden sm:block w-5 h-5 text-yellow-200 relative z-10 animate-pulse" />

                  {/* Shimmer */}
                  <motion.div
                    animate={{ x: ["-120%", "250%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                    className="absolute inset-y-0 w-16 bg-white/30 skew-x-12"
                  />
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Content;
