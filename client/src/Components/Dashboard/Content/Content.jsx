// import React, { useContext, useEffect, useState } from "react";
// import "./Content.scss";
// import { FaCaretDown } from "react-icons/fa6";
// import { Link, Outlet, useLocation } from "react-router-dom";
// import { MdKeyboardDoubleArrowRight } from "react-icons/md";
// import Dashboard from "../Pages/Dashboard";
// import Shop from "../Pages/Shop";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { FiLogOut } from "react-icons/fi";
// import { AppContext } from "../../../../Context/Global_Context";
// import { RiFullscreenExitLine, RiMenu2Line } from "react-icons/ri";
// import { IoMdNotificationsOutline } from "react-icons/io";
// import { RiFullscreenLine } from "react-icons/ri";
// import { FaExternalLinkAlt } from "react-icons/fa";
// import { GiEarthAmerica } from "react-icons/gi";
// import { motion } from "framer-motion";
// import { Crown, Calendar, Clock, MenuIcon, Menu } from "lucide-react";
// import dayjs from "dayjs"; // make sure you install dayjs: npm i dayjs
// import { LuSettings } from "react-icons/lu";
// import { useNavigate } from "react-router-dom";
// import { FcOnlineSupport } from "react-icons/fc";
// import { FiUser, FiSettings, FiMail } from "react-icons/fi";
// import MobileQuickNav from "../MobileQuickNav";
// import { BiSupport } from "react-icons/bi";
// import { Sparkles } from "lucide-react";
// const Content = ({ user, sideMenuclose, setsideMenuclose, setOpen, open }) => {
//   let navigate = useNavigate();
//   let location = useLocation();
//   let [showLogout, setShowLogout] = useState(false);
//   let {
//     backendUrl,
//     setUser,
//     shop,
//     plan,
//     SelectedTemplate,
//     setSelectedTemplate,
//   } = useContext(AppContext);

//   let { fullScreen, setFullScreen } = useState(false);
//   const logout = async () => {
//     const toastId = toast.loading("Logging Out...");
//     try {
//       await axios.get(`${backendUrl}/api/auth/logout`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//         withCredentials: true, // ✅ Sends cookie if your backend sets one
//       });

//       // ✅ Clear global auth state
//       setUser(null);
//       localStorage.clear(); // removes all stored keys
//       // ✅ Dismiss loading toast
//       toast.dismiss(toastId);
//       toast.success("Logout Successfully!");

//       // ✅ Optional: redirect to login/home
//       // navigate("/login"); // if using react-router
//     } catch (error) {
//       toast.dismiss(toastId);
//       toast.error(
//         error?.response?.data?.message || "Logout failed. Try again!",
//       );
//     }
//   };

//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const toggleFullscreen = () => {
//     if (!document.fullscreenElement) {
//       // Enter fullscreen
//       document.documentElement
//         .requestFullscreen()
//         .then(() => {
//           setIsFullscreen(true);
//         })
//         .catch((err) => {
//           console.error(`Error attempting fullscreen: ${err.message}`);
//         });
//     } else {
//       // Exit fullscreen
//       document
//         .exitFullscreen()
//         .then(() => {
//           setIsFullscreen(false);
//         })
//         .catch((err) => {
//           console.error(`Error exiting fullscreen: ${err.message}`);
//         });
//     }
//   };
//   async function fetchCurrentTemplate() {
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/menu_template/${shop[0]?.shopUsername}`,
//         { withCredentials: true },
//       );

//       const template = res.data?.data;

//       if (!template) {
//         setSelectedTemplate(null);
//       } else {
//         setSelectedTemplate(template?.SelectedTemplate);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to fetch template");
//       console.error(error);
//     }
//   }

//   useEffect(() => {
//     fetchCurrentTemplate();
//   }, []);

//   const [visible, setVisible] = useState(true);
//   const menuItems = [
//     "Dashboard",
//     "Shop Info",
//     "Categories",
//     "Products",
//     "Theme",
//     "Clients",
//     "Orders",
//     "Domain Mapping",
//     "Theme Settings",
//   ];

//   const [activeIndex, setActiveIndex] = useState(0);
//   // 🧭 Optional: Navigate to routes (match your actual sidebar route structure)
//   const paths = [
//     "dashboard",
//     "My-Shop",
//     "My-Category",
//     "My-Items",
//     "Menu-Template",
//     "users",
//     "My-Orders",
//     "Domain",
//     "dynamic_theme/navbar",
//   ];
//   // Handle menu navigation
//   const handleMenuChange = (direction) => {
//     setActiveIndex((prev) => {
//       if (direction === "next" && prev < menuItems.length - 1) return prev + 1;
//       if (direction === "prev" && prev > 0) return prev - 1;
//       if ("vibrate" in navigator) navigator.vibrate(15);
//       return prev;
//     });

//     // 🧭 Optional: Navigate to routes (match your actual sidebar route structure)
//     const paths = [
//       "dashboard",
//       "My-Shop",
//       "My-Category",
//       "My-Items",
//       "Menu-Template",
//       "users",
//       "My-Orders",
//       "Domain",
//       "dynamic_theme/navbar",
//     ];
//     navigate(`/client/${paths[activeIndex + (direction === "next" ? 1 : -1)]}`);
//   };

//   const path = location.pathname;

//   // normalize
//   const shopBasePath = `/${Shop?.shopUsername}`;

//   const isHome = path === "/" || path === shopBasePath;

//   const isAllowedPage =
//     path.includes("/client/pricing") || path.includes("/client/checkout");
//   return (
//     <>
//       <div className="content_container relative">
//         <button
//           type="button"
//           onClick={() => setsideMenuclose(false)}
//           aria-label="Open sidebar"
//           className="
//     inline-flex h-10 w-10 shrink-0
//     items-center justify-center
//     rounded-xl border border-[#eadfea]
//     bg-white text-[#49334b]
//     shadow-sm transition
//     hover:bg-[#fff0f7] hover:text-[#d83291]
//     active:scale-95
//     md:hidden
//   "
//         >
//           <Menu size={20} />
//         </button>
//         <div className={`top_nav z-10  ${sideMenuclose ? "expand" : ""}`}>
//           <div className="left_side hidden sm:flex  gap-2 justify-start place-content-center my-auto ">
//             <h3>
//               <Link to={"dashboard"}>Home</Link>{" "}
//               <MdKeyboardDoubleArrowRight className="icon" />{" "}
//               <span className="text-[#44995b]">
//                 {location.pathname.split("/")[2].charAt(0).toUpperCase() +
//                   location.pathname.split("/")[2].slice(1, 30)}
//               </span>
//             </h3>
//           </div>

//           {/* Mobile Top Bar */}
//           <div className="md:hidden sticky top-3 z-10 flex items-center justify-between px-3 py-2 rounded-xl bg-white/90 backdrop-blur-md shadow-sm border border-gray-100">
//             {/* Menu */}
//             <button
//               onClick={() => setsideMenuclose(!sideMenuclose)}
//               className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100 transition"
//             >
//               <MenuIcon />
//             </button>

//             {/* Right Actions */}
//             <div className="flex items-center gap-2">
//               {/* Support */}
//               <button
//                 onClick={() => setOpen(!open)}
//                 className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 hover:bg-green-100 transition"
//               >
//                 <BiSupport className="text-2xl text-[#35A853]" />
//               </button>

//               {/* Visit Store */}
//               {shop?.length > 0 && SelectedTemplate != null && (
//                 <a
//                   href={
//                     shop[0]?.customDomain
//                       ? shop[0].customDomain.startsWith("http")
//                         ? shop[0].customDomain
//                         : `https://${shop[0].customDomain}`
//                       : `${import.meta.env.VITE_APP_FRONTEND_API_URL}/${shop[0]?.shopUsername}`
//                   }
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-900 shadow transition"
//                 >
//                   <GiEarthAmerica size={25} className="text-lg" />
//                 </a>
//               )}
//             </div>
//           </div>
//           <div className="right_side">
//             {shop?.length > 0 && SelectedTemplate != null && (
//               <>
//                 {shop[0]?.customDomain ? (
//                   <a
//                     className="store_link"
//                     href={
//                       shop[0]?.customDomain?.startsWith("http")
//                         ? shop[0]?.customDomain
//                         : `https://${shop[0]?.customDomain}`
//                     }
//                     target="_blank"
//                   >
//                     <GiEarthAmerica />
//                     <small>Visit Store</small>
//                   </a>
//                 ) : (
//                   <a
//                     className="store_link"
//                     href={`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${
//                       shop[0]?.shopUsername
//                     }`}
//                     target="_blank"
//                   >
//                     <GiEarthAmerica />
//                     <small>Visit Store</small>
//                   </a>
//                 )}
//               </>
//             )}

//             <div className="updation flex justify-between place-items-center">
//               {/* ✅ Mobile Support Button */}
//               <div
//                 className="support flex sm:hidden justify-center gap-1 items-center text-gray-600  px-2 py-1 rounded-full  cursor-pointer"
//                 onClick={() => setOpen(!open)}
//               >
//                 <BiSupport className="text-xl text-[#35A853]" />
//                 <small className="text-sm font-semibold">Support</small>
//               </div>

//               {/* ✅ Fullscreen Toggle */}
//               <div
//                 className="screenfull hidden sm:block cursor-pointer"
//                 onClick={toggleFullscreen}
//               >
//                 {isFullscreen ? <RiFullscreenExitLine /> : <RiFullscreenLine />}
//               </div>

//               {/* ✅ Notification Icon */}
//               <div className="notify cursor-pointer">
//                 <IoMdNotificationsOutline />
//               </div>

//               {/* ✅ Show Settings for Business or Premium plans */}
//               {(plan?.subscription?.planName === "Business Plan" ||
//                 plan?.subscription?.planName === "Premium Plan" ||
//                 plan?.subscription?.planName === "Free Plan" ||
//                 plan?.subscription?.planName === "Free Demo") && (
//                 <div
//                   className="setting cursor-pointer"
//                   onClick={() => navigate("setting")}
//                 >
//                   <LuSettings />
//                 </div>
//               )}
//             </div>

//             <div
//               className={`logo ${
//                 shop.length <= 0 &&
//                 "from-[#469e5e] to-[#64ce80]  bg-gradient-to-r"
//               }  from-[#469e5e] to-[#64ce80]  bg-gradient-to-r`}
//               onClick={() => setShowLogout(!showLogout)}
//             >
//               {shop.length > 0 ? (
//                 <>{shop[0]?.shopName?.charAt(0)?.toUpperCase()}</>
//               ) : (
//                 <>{user?.firstname?.charAt(0)?.toUpperCase()}</>
//               )}
//             </div>
//             <div
//               className="user_details"
//               onClick={() => setShowLogout(!showLogout)}
//             >
//               <h5 className="text-sm font-medium sm:text-lg">
//                 {user?.firstname?.charAt(0)?.toUpperCase() +
//                   user?.firstname?.slice(1, 30)?.toLowerCase()}{" "}
//               </h5>
//               <small className="hidden sm:block">
//                 {user?.email.toLowerCase()}
//               </small>
//               <small className="block sm:hidden text-xs">Admin Pannel</small>
//             </div>
//             <div
//               className="icon  shadow-md"
//               onClick={() => setShowLogout(!showLogout)}
//             >
//               <FaCaretDown className="text-gray-600" />
//             </div>

//             {/* Dropdown Menu */}
//             {showLogout && (
//               <div
//                 className="absolute -right-3 top-13 mt-3 w-56 bg-white rounded-md shadow-lg border border-gray-300 z-[100]"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 {/* User Info */}
//                 <div className="px-4 py-3 border-b border-gray-100">
//                   <div className="flex items-center gap-3">
//                     <FiUser className="text-gray-500 text-xl" />
//                     <div>
//                       <p className="font-semibold text-gray-800 text-sm">
//                         {user?.firstname || "John Doe"}
//                       </p>
//                       <p className="text-gray-500 text-xs flex items-center gap-1">
//                         <FiMail className="text-gray-400" />{" "}
//                         {user?.email || "user@example.com"}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Menu Options */}
//                 <ul className="text-sm text-gray-700">
//                   <li>
//                     <Link
//                       to="/client/profile-settings"
//                       className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition"
//                     >
//                       <FiSettings className="text-gray-500" /> Profile Settings
//                     </Link>
//                   </li>
//                   <li>
//                     <button
//                       onClick={() => {
//                         logout();
//                         setShowLogout(false);
//                       }}
//                       className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100 transition"
//                     >
//                       <FiLogOut /> Log Out
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>
//         <div
//           className="page_container relative z-[900]"
//           onClick={() => {
//             (setShowLogout(false), setOpen(false));
//           }}
//         >
//           <Outlet />
//           {/* ✅ Move MobileQuickNav OUTSIDE stacking context */}
//           <div className="fixed bottom-0 left-0 w-full h-[5vh] z-[10]">
//             <MobileQuickNav
//               menuItems={menuItems}
//               activeIndex={activeIndex}
//               handleMenuChange={handleMenuChange}
//               paths={paths}
//               setVisible={setVisible}
//               visible={visible}
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Content;

import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  Globe,
  LogOut,
  Maximize2,
  Menu,
  Minimize2,
  Settings,
  ShieldCheck,
  Store,
  UserRound,
  X,
  Mail,
  Sparkles,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";
import MobileQuickNav from "../MobileQuickNav";

const NAV_ITEMS = [
  { label: "Dashboard", path: "dashboard" },
  { label: "Shop Info", path: "My-Shop" },
  { label: "Categories", path: "My-Category" },
  { label: "Products", path: "My-Items" },
  { label: "Theme", path: "Menu-Template" },
  { label: "Clients", path: "users" },
  { label: "Orders", path: "My-Orders" },
  { label: "Domain Mapping", path: "Domain" },
  { label: "Theme Settings", path: "dynamic_theme/navbar" },
];

const Content = ({ user, sideMenuclose, setsideMenuclose, setOpen, open }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    backendUrl,
    setUser,
    shop = [],
    plan,
    SelectedTemplate,
    setSelectedTemplate,
  } = useContext(AppContext);

  const [showLogout, setShowLogout] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [visible, setVisible] = useState(true);

  const currentShop = shop?.[0];
  const shopName = currentShop?.shopName || "My Workspace";

  // --------------------------------------------------
  // ROUTE INFORMATION
  // --------------------------------------------------

  const currentPage = useMemo(() => {
    const pathname = location.pathname.replace(/\/+$/, "");

    const matched = [...NAV_ITEMS]
      .sort((a, b) => b.path.length - a.path.length)
      .find((item) => pathname.endsWith(`/${item.path}`));

    if (pathname.includes("/client/pricing")) return "Pricing";
    if (pathname.includes("/client/checkout")) return "Checkout";
    if (pathname.includes("/client/profile-settings"))
      return "Profile Settings";
    if (pathname.includes("/client/free-demo")) return "Free Demo";

    return matched?.label || "Workspace";
  }, [location.pathname]);

  const activeIndex = useMemo(() => {
    const pathname = location.pathname.replace(/\/+$/, "");

    const matchedIndex = [...NAV_ITEMS]
      .sort((a, b) => b.path.length - a.path.length)
      .find((item) => pathname.endsWith(`/${item.path}`));

    return matchedIndex
      ? NAV_ITEMS.findIndex((item) => item.path === matchedIndex.path)
      : 0;
  }, [location.pathname]);

  const menuItems = NAV_ITEMS.map((item) => item.label);
  const paths = NAV_ITEMS.map((item) => item.path);

  const handleMenuChange = (direction) => {
    const nextIndex =
      direction === "next"
        ? Math.min(activeIndex + 1, paths.length - 1)
        : Math.max(activeIndex - 1, 0);

    if (nextIndex === activeIndex) return;

    if ("vibrate" in navigator) navigator.vibrate(15);

    navigate(`/client/${paths[nextIndex]}`);
  };

  // --------------------------------------------------
  // TEMPLATE
  // --------------------------------------------------

  useEffect(() => {
    if (!backendUrl || !currentShop?.shopUsername) return;

    let active = true;

    const fetchCurrentTemplate = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/menu_template/${currentShop.shopUsername}`,
          { withCredentials: true },
        );

        if (!active) return;

        const template = response.data?.data;
        setSelectedTemplate(template?.SelectedTemplate ?? null);
      } catch (error) {
        if (!active) return;

        console.error("Template fetch failed:", error);
      }
    };

    fetchCurrentTemplate();

    return () => {
      active = false;
    };
  }, [backendUrl, currentShop?.shopUsername, setSelectedTemplate]);

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const logout = async () => {
    const toastId = toast.loading("Logging out...");

    try {
      await axios.get(`${backendUrl}/api/auth/logout`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      setUser(null);
      localStorage.clear();

      toast.dismiss(toastId);
      toast.success("Logged out successfully!");

      setShowLogout(false);
      navigate("/login");
    } catch (error) {
      toast.dismiss(toastId);

      toast.error(
        error?.response?.data?.message || "Logout failed. Please try again.",
      );
    }
  };

  // --------------------------------------------------
  // FULLSCREEN
  // --------------------------------------------------

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // --------------------------------------------------
  // STORE URL
  // --------------------------------------------------

  const storeUrl = useMemo(() => {
    if (!currentShop?.shopUsername) return "";

    if (currentShop.customDomain) {
      const domain = currentShop.customDomain;

      return domain.startsWith("http") ? domain : `https://${domain}`;
    }

    const frontendUrl = import.meta.env.VITE_APP_FRONTEND_API_URL;

    return `${frontendUrl}/${currentShop.shopUsername}`;
  }, [currentShop]);

  const canVisitStore =
    Boolean(currentShop?.shopUsername) && SelectedTemplate != null;

  const canShowSettings = [
    "Business Plan",
    "Premium Plan",
    "Free Plan",
    "Free Demo",
  ].includes(plan?.subscription?.planName);

  const displayName =
    user?.firstname?.charAt(0).toUpperCase() +
    (user?.firstname?.slice(1, 30)?.toLowerCase() || "");

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="relative flex min-h-full min-w-0 flex-col bg-[#f8f7fa]">
      {/* ==============================================
          TOP HEADER
      ============================================== */}

      <header className="sticky top-0 z-40 flex min-h-[70px] shrink-0 items-center justify-between gap-3 border-b border-gray-300 bg-white/90 px-3 py-2.5 shadow-[0_3px_18px_rgba(73,51,75,0.035)] backdrop-blur-xl sm:px-5 lg:px-7">
        {/* LEFT: Mobile menu + Breadcrumb */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={() => setsideMenuclose(false)}
            aria-label="Open sidebar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#eee5ef] bg-white text-[#49334b] shadow-sm transition hover:bg-[#fff2f8] hover:text-[#d83291] active:scale-95 md:hidden"
          >
            <Menu size={20} />
          </button>

          <div className="min-w-0">
            <div className="hidden items-center gap-2 text-[11px] font-semibold text-[#a79aab] sm:flex">
              <span>Workspace</span>
              <ChevronRight size={12} />
              <span className="text-[#b83b83]">{currentPage}</span>
            </div>

            <h1 className="truncate text-sm font-extrabold tracking-tight text-[#49334b] sm:mt-1 sm:text-lg">
              {currentPage}
            </h1>

            <p className="hidden truncate text-[10px] text-[#a194a6] sm:block">
              Manage your business with OnlineShop4U
            </p>
          </div>
        </div>

        {/* RIGHT: ACTIONS */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Visit store */}
          {canVisitStore && (
            <a
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-[#e9dce9] bg-white px-2.5 text-xs font-bold text-[#5c435f] shadow-sm transition hover:border-[#e7b4d1] hover:bg-[#fff3f8] hover:text-[#c13d91] sm:h-10 sm:px-3.5"
            >
              <Globe size={16} />
              <span className="hidden sm:inline">Visit Store</span>
              <ExternalLink
                size={12}
                className="hidden opacity-50 transition group-hover:opacity-100 sm:block"
              />
            </a>
          )}

          {/* Support */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Open support"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#eee2ed] bg-white text-[#a04b8a] shadow-sm transition hover:bg-[#fff1f8] active:scale-95 sm:h-10 sm:w-10"
          >
            <CircleHelp size={18} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </button>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#eee5ef] bg-white text-[#87768c] shadow-sm transition hover:bg-[#fff2f8] hover:text-[#d83291] sm:flex"
          >
            {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          </button>

          {/* Settings */}
          {canShowSettings && (
            <button
              type="button"
              onClick={() => navigate("/client/setting")}
              aria-label="Settings"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#eee5ef] bg-white text-[#87768c] shadow-sm transition hover:bg-[#fff2f8] hover:text-[#d83291] sm:flex"
            >
              <Settings size={17} />
            </button>
          )}

          {/* Account dropdown */}
          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setShowLogout((prev) => !prev)}
              aria-expanded={showLogout}
              className={`flex h-10 items-center gap-2 rounded-xl border px-1.5 pr-2 transition sm:gap-2.5 sm:px-2 ${
                showLogout
                  ? "border-[#e8c6dc] bg-[#fff3f8]"
                  : "border-transparent bg-[#faf6fb] hover:border-[#eee1ed] hover:bg-white"
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#e64b98] to-[#833c9f] text-sm font-black text-white shadow-sm">
                {currentShop?.shopName?.charAt(0)?.toUpperCase() ||
                  user?.firstname?.charAt(0)?.toUpperCase() ||
                  "U"}
              </span>

              <span className="hidden min-w-0 text-left sm:block">
                <span className="block max-w-[115px] truncate text-md font-extrabold text-[#49334b]">
                  {displayName || "My Account"}
                </span>
                <span className="block max-w-[175px] truncate text-xs text-[#727272]">
                  {user?.email || "Account"}
                </span>
              </span>

              <ChevronDown
                size={14}
                className={`hidden text-[#a092a4] transition-transform sm:block ${
                  showLogout ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Account dropdown */}
            <AnimatePresence>
              {showLogout && (
                <>
                  <button
                    type="button"
                    aria-label="Close account menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setShowLogout(false)}
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 top-[calc(100%+12px)] z-50 w-[260px] overflow-hidden rounded-2xl border border-[#eee2ef] bg-white shadow-[0_18px_55px_rgba(73,51,75,0.16)]"
                  >
                    {/* User info */}
                    <div className="bg-gradient-to-br from-[#fff3f8] via-[#faf2fb] to-[#f3ecfa] p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e64b98] to-[#833c9f] text-lg font-black text-white shadow-md">
                          {displayName?.charAt(0) || "U"}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-extrabold text-[#49334b]">
                            {displayName || "User"}
                          </p>
                          <p className="mt-0.5 truncate text-[10px] text-[#947f98]">
                            {user?.email || "No email available"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#a34e85]">
                        <ShieldCheck size={13} />
                        Client workspace
                      </div>
                    </div>

                    {/* Dropdown actions */}
                    <div className="p-2">
                      <Link
                        to="/client/profile-settings"
                        onClick={() => setShowLogout(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-bold text-[#6f6075] transition hover:bg-[#fff3f8] hover:text-[#c13d91]"
                      >
                        <UserRound size={16} />
                        Profile settings
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setShowLogout(false);
                          logout();
                        }}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold text-rose-500 transition hover:bg-rose-50"
                      >
                        <LogOut size={16} />
                        Sign out
                      </button>
                    </div>

                    <div className="border-t border-[#f1eaf1] px-4 py-2.5">
                      <p className="text-[9px] font-medium text-[#b2a4b5]">
                        OnlineShop4U · Client Portal
                      </p>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* ==============================================
          PAGE CONTENT
      ============================================== */}

      <div
        className="relative z-0 min-h-0 min-w-0 flex-1    sm:border-l sm:border-gray-300"
        onClick={() => {
          if (showLogout) setShowLogout(false);
        }}
      >
        <div className="min-h-full min-w-0 px-2 pb-24 pt-2 sm:px-3 sm:pb-8 sm:pt-3 lg:px-5 lg:pt-3">
          <Outlet />
        </div>
      </div>

      {/* ==============================================
          MOBILE QUICK NAVIGATION
      ============================================== */}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#eee3ef] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_25px_rgba(73,51,75,0.07)] backdrop-blur-xl md:hidden">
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
  );
};

export default Content;
