// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";

// import {
//   ChevronDown,
//   ChevronRight,
//   Home,
//   Menu,
//   Maximize,
//   Minimize,
//   LogOut,
//   ShieldCheck,
//   UserRound,
//   X,
// } from "lucide-react";

// import axios from "axios";
// import toast from "react-hot-toast";

// import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

// import { AppContext } from "../../../../Context/Global_Context";

// const routeLabels = {
//   dashboard: "Dashboard",
//   users: "All Users",
//   subscriptions: "Subscriptions",
//   coupons: "Coupons",
//   affiliates: "Affiliates",
//   "live-chat": "Live Chat",
//   chat: "Live Chat",
//   "template-design": "Template Design",
//   manage: "Manage",
// };

// const SuperAdmin_Content = ({
//   user,
//   sideMenuclose,
//   setsideMenuclose,
//   mobileSidebarOpen = false,
//   setMobileSidebarOpen,
//   hideSidebar = false,
// }) => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const { backendUrl, setUser } = useContext(AppContext);

//   const [showProfile, setShowProfile] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [isLoggingOut, setIsLoggingOut] = useState(false);

//   const profileRef = useRef(null);

//   // ----------------------------------------
//   // User details
//   // ----------------------------------------

//   const userName =
//     user?.name ||
//     [user?.firstname, user?.lastname].filter(Boolean).join(" ") ||
//     "Super Admin";

//   const userEmail = user?.email || "Administrator";

//   const userInitial = userName.charAt(0).toUpperCase();

//   // ----------------------------------------
//   // Breadcrumbs
//   // ----------------------------------------

//   const breadcrumbs = useMemo(() => {
//     const segments = location.pathname
//       .split("/")
//       .filter(Boolean)
//       .filter((segment) => segment !== "super-admin");

//     return segments.map((segment) => ({
//       path: segment,
//       label:
//         routeLabels[segment] ||
//         segment
//           .replace(/-/g, " ")
//           .replace(/\b\w/g, (char) => char.toUpperCase()),
//     }));
//   }, [location.pathname]);

//   const currentPage = breadcrumbs[breadcrumbs.length - 1]?.label || "Dashboard";

//   // ----------------------------------------
//   // Close profile on route change
//   // ----------------------------------------

//   useEffect(() => {
//     setShowProfile(false);
//   }, [location.pathname]);

//   // ----------------------------------------
//   // Outside click and Escape
//   // ----------------------------------------

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (profileRef.current && !profileRef.current.contains(event.target)) {
//         setShowProfile(false);
//       }
//     };

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setShowProfile(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);
//     document.addEventListener("keydown", handleEscape);

//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//       document.removeEventListener("keydown", handleEscape);
//     };
//   }, []);

//   // ----------------------------------------
//   // Fullscreen synchronization
//   // ----------------------------------------

//   useEffect(() => {
//     const handleFullscreenChange = () => {
//       setIsFullscreen(Boolean(document.fullscreenElement));
//     };

//     document.addEventListener("fullscreenchange", handleFullscreenChange);

//     return () => {
//       document.removeEventListener("fullscreenchange", handleFullscreenChange);
//     };
//   }, []);

//   const toggleFullscreen = async () => {
//     try {
//       if (!document.fullscreenElement) {
//         await document.documentElement.requestFullscreen();
//       } else {
//         await document.exitFullscreen();
//       }
//     } catch (error) {
//       console.error("Fullscreen error:", error);
//       toast.error("Unable to change fullscreen mode");
//     }
//   };

//   // ----------------------------------------
//   // Sidebar toggle
//   // ----------------------------------------

//   const toggleSidebar = () => {
//     if (window.matchMedia("(max-width: 767px)").matches) {
//       setMobileSidebarOpen?.((previous) => !previous);
//     } else {
//       setsideMenuclose?.((previous) => !previous);
//     }
//   };

//   // ----------------------------------------
//   // Logout
//   // ----------------------------------------

//   const logout = async () => {
//     if (isLoggingOut) return;

//     setIsLoggingOut(true);

//     const toastId = toast.loading("Logging out...");

//     try {
//       await axios.get(`${backendUrl}/api/auth/logout`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
//           "Content-Type": "application/json",
//         },
//         withCredentials: true,
//       });

//       localStorage.removeItem("token");

//       setUser?.(null);
//       setShowProfile(false);

//       toast.dismiss(toastId);
//       toast.success("Logged out successfully");

//       navigate("/login", { replace: true });
//     } catch (error) {
//       toast.dismiss(toastId);

//       toast.error(
//         error.response?.data?.message || "Unable to logout. Please try again.",
//       );
//     } finally {
//       setIsLoggingOut(false);
//     }
//   };

//   return (
//     <div className="flex min-h-dvh min-w-0 flex-1 flex-col bg-[#f7f8f6] text-slate-800">
//       {/* =====================================
//           TOP HEADER
//       ===================================== */}

//       <header className="sticky top-0 z-40 flex h-[68px] w-full shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-3 shadow-sm backdrop-blur-xl sm:px-5 lg:px-7">
//         {/* Left section */}
//         <div className="flex min-w-0 flex-1 items-center gap-3">
//           {!hideSidebar && (
//             <button
//               type="button"
//               onClick={toggleSidebar}
//               aria-label="Toggle navigation"
//               aria-expanded={mobileSidebarOpen}
//               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-200 hover:border-[#dce8d2] hover:bg-[#f3f7ef] hover:text-[#63854a] active:scale-95"
//             >
//               <Menu size={19} />
//             </button>
//           )}

//           {hideSidebar && (
//             <Link
//               to="/super-admin/users"
//               className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-[#63854a]"
//             >
//               <ChevronRight size={17} className="rotate-180" />
//               <span>Back</span>
//             </Link>
//           )}

//           {/* Breadcrumb */}
//           <nav
//             aria-label="Breadcrumb"
//             className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-sm"
//           >
//             <Link
//               to="/super-admin/dashboard"
//               title="Dashboard"
//               className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-[#f1f5ed] hover:text-[#63854a]"
//             >
//               <Home size={16} />
//             </Link>

//             <ChevronRight size={14} className="shrink-0 text-slate-300" />

//             <span className="hidden shrink-0 font-medium text-slate-500 sm:inline">
//               Super Admin
//             </span>

//             {breadcrumbs.map((item, index) => (
//               <React.Fragment key={`${item.path}-${index}`}>
//                 <ChevronRight size={14} className="shrink-0 text-slate-300" />

//                 <span
//                   className={`min-w-0 truncate ${
//                     index === breadcrumbs.length - 1
//                       ? "font-bold text-slate-900"
//                       : "hidden text-slate-500 md:inline"
//                   }`}
//                 >
//                   {item.label}
//                 </span>
//               </React.Fragment>
//             ))}
//           </nav>
//         </div>

//         {/* Right section */}
//         <div className="flex shrink-0 items-center gap-2 sm:gap-3">
//           {/* Current page indicator */}
//           <div className="hidden items-center gap-2 rounded-full bg-[#f3f7ef] px-3 py-2 lg:flex">
//             <span className="h-2 w-2 rounded-full bg-[#63854a]" />
//             <span className="text-xs font-bold text-[#63854a]">
//               {currentPage}
//             </span>
//           </div>

//           {/* Fullscreen */}
//           <button
//             type="button"
//             onClick={toggleFullscreen}
//             title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
//             aria-label="Toggle fullscreen"
//             className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-[#dce8d2] hover:bg-[#f3f7ef] hover:text-[#63854a] active:scale-95 sm:flex"
//           >
//             {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
//           </button>

//           {/* Profile dropdown */}
//           <div className="relative" ref={profileRef}>
//             <button
//               type="button"
//               onClick={() => setShowProfile((previous) => !previous)}
//               aria-expanded={showProfile}
//               aria-label="Open profile menu"
//               className={`flex items-center gap-2 rounded-xl border p-1.5 pr-2 transition-all duration-200 sm:gap-3 sm:pr-3 ${
//                 showProfile
//                   ? "border-[#dce8d2] bg-[#f3f7ef]"
//                   : "border-transparent bg-white hover:border-slate-200 hover:bg-slate-50"
//               }`}
//             >
//               {/* Avatar */}
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#63854a] to-[#80ab5e] text-sm font-extrabold text-white shadow-sm">
//                 {userInitial}
//               </div>

//               {/* User info */}
//               <div className="hidden min-w-0 text-left sm:block">
//                 <p className="max-w-[130px] truncate text-sm font-bold text-slate-800">
//                   {userName}
//                 </p>
//                 <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
//                   Super Admin
//                 </p>
//               </div>

//               <ChevronDown
//                 size={15}
//                 className={`hidden text-slate-400 transition-transform duration-200 sm:block ${
//                   showProfile ? "rotate-180" : ""
//                 }`}
//               />
//             </button>

//             {/* Dropdown */}
//             {showProfile && (
//               <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(300px,calc(100vw-24px))] origin-top-right overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_50px_rgba(15,23,42,0.14)]">
//                 {/* Profile details */}
//                 <div className="flex items-center gap-3 bg-gradient-to-br from-[#f5f8f1] to-white p-4">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#63854a] to-[#80ab5e] text-lg font-extrabold text-white shadow-sm">
//                     {userInitial}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <p className="truncate text-sm font-bold text-slate-900">
//                       {userName}
//                     </p>
//                     <p className="truncate text-xs text-slate-500">
//                       {userEmail}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="h-px bg-slate-100" />

//                 {/* Account status */}
//                 <div className="flex items-center gap-3 px-4 py-3">
//                   <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0f5eb] text-[#63854a]">
//                     <ShieldCheck size={18} />
//                   </div>

//                   <div>
//                     <p className="text-xs font-bold text-slate-800">
//                       Super Admin Account
//                     </p>
//                     <p className="mt-0.5 text-[10px] text-slate-400">
//                       Full platform access
//                     </p>
//                   </div>
//                 </div>

//                 <div className="h-px bg-slate-100" />

//                 {/* Logout */}
//                 <div className="p-2">
//                   <button
//                     type="button"
//                     onClick={logout}
//                     disabled={isLoggingOut}
//                     className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     <LogOut size={17} />
//                     <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </header>

//       {/* =====================================
//           PAGE CONTENT
//       ===================================== */}

//       <main
//         key={location.pathname}
//         className={`min-h-0 min-w-0 flex-1  ${
//           hideSidebar ? "p-1 sm:p-1 lg:p-1" : "p-1 sm:p-1 lg:p-1 "
//         }`}
//       >
//         <div className="mx-auto min-h-full h-100vh w-full max-w-7xl overflow-y-scroll">
//           <Outlet />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default SuperAdmin_Content;

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";

import {
  ChevronDown,
  ChevronRight,
  Home,
  Menu,
  Maximize,
  Minimize,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import axios from "axios";
import toast from "react-hot-toast";

import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

import { AppContext } from "../../../../Context/Global_Context";

// const routeLabels = {
//   dashboard: "Dashboard",
//   users: "All Users",
//   subscriptions: "Subscriptions",
//   coupons: "Coupons",
//   affiliates: "Affiliates",
//   "live-chat": "Live Chat",
//   chat: "Live Chat",
//   "template-design": "Template Design",
//   manage: "Manage",
// };
const routeLabels = {
  dashboard: "Dashboard",
  users: "All Users",
  subscriptions: "Subscriptions",
  coupons: "Coupons",
  affiliates: "Affiliates",
  "live-chat": "Live Chat",
  chat: "Live Chat",
  "template-design": "Template Design",
  manage: "Manage",
  support: "Support",
  tickets: "Support Tickets",
};
const SuperAdmin_Content = ({
  user,
  sideMenuclose,
  setsideMenuclose,
  mobileSidebarOpen = false,
  setMobileSidebarOpen,
  hideSidebar = false,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { backendUrl, setUser } = useContext(AppContext);

  const [showProfile, setShowProfile] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const profileRef = useRef(null);

  // User details
  const userName =
    user?.name ||
    [user?.firstname, user?.lastname].filter(Boolean).join(" ") ||
    "Super Admin";

  const userEmail = user?.email || "Administrator";
  const userInitial = userName.charAt(0).toUpperCase();

  // Breadcrumbs
  const breadcrumbs = useMemo(() => {
    const segments = location.pathname
      .split("/")
      .filter(Boolean)
      .filter((segment) => segment !== "super-admin");

    return segments.map((segment) => ({
      path: segment,
      label:
        routeLabels[segment] ||
        segment
          .replace(/-/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase()),
    }));
  }, [location.pathname]);

  const currentPage = breadcrumbs[breadcrumbs.length - 1]?.label || "Dashboard";

  // Close profile on navigation
  useEffect(() => {
    setShowProfile(false);
  }, [location.pathname]);

  // Outside click and Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Fullscreen synchronization
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
      toast.error("Unable to change fullscreen mode");
    }
  };

  // Sidebar toggle
  const toggleSidebar = () => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      setMobileSidebarOpen?.((previous) => !previous);
    } else {
      setsideMenuclose?.((previous) => !previous);
    }
  };

  // Logout
  const logout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    const toastId = toast.loading("Logging out...");

    try {
      await axios.get(`${backendUrl}/api/auth/logout`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      localStorage.removeItem("token");
      setUser?.(null);
      setShowProfile(false);

      toast.dismiss(toastId);
      toast.success("Logged out successfully");

      navigate("/login", { replace: true });
    } catch (error) {
      toast.dismiss(toastId);

      toast.error(
        error.response?.data?.message || "Unable to logout. Please try again.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex h-dvh min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden bg-[#f7f8f6] text-slate-800">
      {/* ================= TOP NAVBAR ================= */}
      <header className="relative z-40 flex h-[68px] w-full shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 shadow-sm sm:px-5 lg:px-7">
        {/* Left */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {!hideSidebar && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Toggle navigation"
              aria-expanded={mobileSidebarOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-[#f3f7ef] hover:text-[#63854a]"
            >
              <Menu size={19} />
            </button>
          )}

          {hideSidebar && (
            <Link
              to="/super-admin/users"
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              <ChevronRight size={17} className="rotate-180" />
              Back
            </Link>
          )}

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-sm"
          >
            <Link
              to="/super-admin/dashboard"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-[#f1f5ed] hover:text-[#63854a]"
            >
              <Home size={16} />
            </Link>

            <ChevronRight size={14} className="shrink-0 text-slate-300" />

            <span className="hidden shrink-0 font-medium text-slate-500 sm:inline">
              Super Admin
            </span>

            {breadcrumbs.map((item, index) => (
              <React.Fragment key={`${item.path}-${index}`}>
                <ChevronRight size={14} className="shrink-0 text-slate-300" />

                <span
                  className={`min-w-0 truncate ${
                    index === breadcrumbs.length - 1
                      ? "font-bold text-slate-900"
                      : "hidden text-slate-500 md:inline"
                  }`}
                >
                  {item.label}
                </span>
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Right */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full bg-[#f3f7ef] px-3 py-2 lg:flex">
            <span className="h-2 w-2 rounded-full bg-[#63854a]" />
            <span className="text-xs font-bold text-[#63854a]">
              {currentPage}
            </span>
          </div>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-[#f3f7ef] hover:text-[#63854a] sm:flex"
          >
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setShowProfile((previous) => !previous)}
              aria-expanded={showProfile}
              className={`flex items-center gap-2 rounded-xl border p-1.5 pr-2 transition sm:gap-3 sm:pr-3 ${
                showProfile
                  ? "border-[#dce8d2] bg-[#f3f7ef]"
                  : "border-transparent bg-white hover:border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#63854a] to-[#80ab5e] text-sm font-extrabold text-white shadow-sm">
                {userInitial}
              </div>

              <div className="hidden min-w-0 text-left sm:block">
                <p className="max-w-[130px] truncate text-sm font-bold text-slate-800">
                  {userName}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Super Admin
                </p>
              </div>

              <ChevronDown
                size={15}
                className={`hidden text-slate-400 transition sm:block ${
                  showProfile ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Profile dropdown */}
            {showProfile && (
              <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(300px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                <div className="flex items-center gap-3 bg-gradient-to-br from-[#f5f8f1] to-white p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#63854a] to-[#80ab5e] text-lg font-extrabold text-white">
                    {userInitial}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {userName}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {userEmail}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-slate-100" />

                <div className="flex items-center gap-3 px-4 py-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f0f5eb] text-[#63854a]">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Super Admin Account
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Full platform access
                    </p>
                  </div>
                </div>

                <div className="h-px bg-slate-100" />

                <div className="p-2">
                  <button
                    type="button"
                    onClick={logout}
                    disabled={isLoggingOut}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ================= PAGE SCROLL AREA ================= */}
      <main
        key={location.pathname}
        className="super-admin-scroll min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain"
      >
        <div className="min-h-full w-full min-w-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default SuperAdmin_Content;
