// import React, { useState, useEffect, useContext } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   LayoutDashboard,
//   Store,
//   Layers,
//   Package,
//   Palette,
//   FileText,
//   ClipboardList,
//   Globe,
//   Users,
//   Crown,
//   Gift,
//   ChevronLeft,
//   ChevronRight,
//   X,
//   Sparkles,
//   Mail,
//   Settings,
//   CreditCard,
//   CircleHelp,
//   Zap,
// } from "lucide-react";

// import "./SideNav.scss";
// import small_logo from "../../../assets/logo/shop4ufav.png";
// import { AppContext } from "../../../../Context/Global_Context";

// const SideNav = ({ sideMenuclose, setsideMenuclose }) => {
//   const location = useLocation();

//   const { backendUrl, hasActiveDemo, hasActivePlan, setHasActivePlan } =
//     useContext(AppContext);

//   const [subscriptionLoading, setSubscriptionLoading] = useState(false);

//   const isCollapsed = sideMenuclose;
//   const isMobileOpen = !sideMenuclose;

//   const fetchSubs = async () => {
//     try {
//       setSubscriptionLoading(true);

//       const { data } = await axios.get(`${backendUrl}/api/subscription/check`, {
//         withCredentials: true,
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       setHasActivePlan(Boolean(data?.hasActivePlan));
//     } catch (err) {
//       console.error("Failed to fetch subscription:", err);
//     } finally {
//       setSubscriptionLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchSubs();
//   }, [location.pathname]);

//   const canAccessStore = hasActivePlan || hasActiveDemo;
//   const isFreeDemoPage = location.pathname === "/client/free-demo";

//   const menuGroups = [
//     {
//       title: "Workspace",
//       items: [
//         {
//           to: "/client/dashboard",
//           label: "Dashboard",
//           icon: LayoutDashboard,
//         },
//         {
//           to: canAccessStore
//             ? "/client/My-Shop"
//             : isFreeDemoPage
//               ? "/client/free-demo"
//               : "/client/My-Shop",
//           label: canAccessStore
//             ? "My Store"
//             : isFreeDemoPage
//               ? "Free Demo"
//               : "Subscription Plans",
//           icon: canAccessStore ? Store : isFreeDemoPage ? Gift : Crown,
//           special: !canAccessStore,
//         },
//       ],
//     },
//     {
//       title: "Store Management",
//       items: [
//         {
//           to: "/client/My-Category",
//           label: "Product Categories",
//           icon: Layers,
//         },
//         {
//           to: "/client/My-Items",
//           label: "Products / Items",
//           icon: Package,
//         },
//         {
//           to: "/client/My-Orders",
//           label: "Orders",
//           icon: FileText,
//         },
//         {
//           to: "/client/users",
//           label: "Customers & Users",
//           icon: Users,
//         },
//       ],
//     },
//     {
//       title: "Customization",
//       items: [
//         {
//           to: "/client/Menu-Template",
//           label: "Store Themes",
//           icon: Palette,
//         },

//         {
//           to: "/client/Domain",
//           label: "Domain Mapping",
//           icon: Globe,
//         },
//         {
//           to: "/client/dynamic_theme/navbar",
//           label: "Theme Assets",
//           icon: ClipboardList,
//         },
//       ],
//     },
//   ];

//   const closeMobileMenu = () => {
//     if (window.innerWidth < 768) {
//       setsideMenuclose(true);
//     }
//   };

//   const handleCollapse = () => {
//     setsideMenuclose(!sideMenuclose);
//   };

//   return (
//     <>
//       {/* Mobile backdrop */}
//       <AnimatePresence>
//         {isMobileOpen && (
//           <motion.button
//             type="button"
//             aria-label="Close navigation"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setsideMenuclose(true)}
//             className="fixed inset-0 z-[1090] bg-[#241629]/45 backdrop-blur-[3px] md:hidden"
//           />
//         )}
//       </AnimatePresence>

//       {/* Sidebar */}
//       <motion.aside
//         initial={false}
//         animate={{
//           width: isCollapsed ? 84 : "100%",
//         }}
//         transition={{
//           duration: 0.28,
//           ease: [0.22, 1, 0.36, 1],
//         }}
//         className={`
//           fixed inset-y-0 left-0 z-[1100]
//           flex h-[100dvh] min-h-0 flex-col
//           overflow-hidden border-r border-[#eee3ef]
//           bg-white shadow-[8px_0_35px_rgba(73,51,75,0.06)]
//           transition-transform duration-300
//           md:relative md:inset-auto md:z-30 md:h-full md:translate-x-0
//           ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
//         `}
//         style={{
//           width: window.innerWidth < 768 ? 280 : undefined,
//         }}
//       >
//         {/* Decorative background */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#e64b98]/[0.055] blur-3xl" />
//           <div className="absolute -left-24 bottom-20 h-64 w-64 rounded-full bg-[#833c9f]/[0.045] blur-3xl" />
//         </div>

//         {/* Brand Header */}
//         <div
//           className={`relative flex h-[76px] shrink-0 items-center border-b border-[#f0e8f0] ${
//             isCollapsed ? "justify-center px-3" : "justify-between px-4"
//           }`}
//         >
//           {/* Brand */}
//           <Link
//             to="/client/dashboard"
//             onClick={closeMobileMenu}
//             aria-label="OnlineShop4U dashboard"
//             className={`group flex min-w-0 items-center ${
//               isCollapsed ? "justify-center" : "gap-3"
//             }`}
//           >
//             <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff0f7] to-[#f0e7fa] p-2 shadow-sm ring-1 ring-[#e9d8eb] transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">
//               <img
//                 src={small_logo}
//                 alt="OnlineShop4U"
//                 className="h-full w-full object-contain"
//               />
//             </div>

//             <AnimatePresence initial={false}>
//               {!isCollapsed && (
//                 <motion.div
//                   initial={{ opacity: 0, width: 0, x: -8 }}
//                   animate={{ opacity: 1, width: "auto", x: 0 }}
//                   exit={{ opacity: 0, width: 0, x: -8 }}
//                   transition={{ duration: 0.22, ease: "easeInOut" }}
//                   className="min-w-0 overflow-hidden"
//                 >
//                   <h2 className="whitespace-nowrap text-[18px] font-black tracking-[-0.8px] text-[#49334b]">
//                     OnlineShop<span className="text-[#d83291]">4U</span>
//                   </h2>
//                   <p className="mt-0.5 whitespace-nowrap text-[9px] font-bold uppercase tracking-[1.8px] text-[#a092a4]">
//                     Client workspace
//                   </p>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </Link>

//           {/* Desktop collapse toggle */}
//           <button
//             type="button"
//             onClick={handleCollapse}
//             aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
//             title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
//             className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#eee3ef] bg-white text-[#927d96] shadow-sm transition-all duration-200 hover:border-[#e7b8d3] hover:bg-[#fff2f8] hover:text-[#d83291] active:scale-90 md:flex"
//           >
//             <motion.span
//               animate={{ rotate: isCollapsed ? 180 : 0 }}
//               transition={{ duration: 0.25 }}
//               className="flex items-center justify-center"
//             >
//               <ChevronLeft size={17} strokeWidth={2.4} />
//             </motion.span>
//           </button>

//           {/* Mobile close */}
//           <button
//             type="button"
//             onClick={() => setsideMenuclose(true)}
//             aria-label="Close sidebar"
//             className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1f7] text-[#b83b83] transition-all hover:bg-[#fbe2ef] active:scale-90 md:hidden"
//           >
//             <X size={19} />
//           </button>
//         </div>

//         {/* Workspace label */}
//         {!isCollapsed && (
//           <div className="relative px-5 pb-2 pt-5">
//             <div className="flex items-center gap-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-[#d83291]" />
//               <p className="text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#aa9aac]">
//                 Main navigation
//               </p>
//             </div>
//           </div>
//         )}

//         {/* Navigation */}
//         <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto hide-scrollbar px-3 pb-4 pt-3">
//           <nav className="flex flex-col gap-5">
//             {menuGroups.map((group) => (
//               <div key={group.title}>
//                 {!isCollapsed && (
//                   <p className="mb-2 px-3 text-[9px] font-extrabold uppercase tracking-[1.5px] text-[#b1a3b3]">
//                     {group.title}
//                   </p>
//                 )}

//                 <div className="flex flex-col gap-1.5">
//                   {group.items.map((item) => {
//                     const Icon = item.icon;

//                     return (
//                       <NavLink
//                         key={item.to}
//                         to={item.to}
//                         end={item.to === "/client/dashboard"}
//                         onClick={closeMobileMenu}
//                         title={isCollapsed ? item.label : undefined}
//                         className={({ isActive }) =>
//                           `group relative flex min-h-[46px] items-center gap-3 overflow-hidden rounded-xl px-3 transition-all duration-200
//                           ${
//                             isActive
//                               ? "bg-gradient-to-r from-[#fbeaf3] to-[#f3eafb] text-[#49334b] shadow-sm"
//                               : "text-[#817487] hover:bg-[#faf5fa] hover:text-[#49334b]"
//                           }`
//                         }
//                       >
//                         {({ isActive }) => (
//                           <>
//                             {isActive && (
//                               <motion.span
//                                 layoutId="client-sidebar-active"
//                                 className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-gradient-to-b from-[#e64b98] to-[#833c9f]"
//                               />
//                             )}

//                             <span
//                               className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
//                                 isActive
//                                   ? "bg-white text-[#d83291] shadow-sm"
//                                   : "text-[#a092a4] group-hover:bg-white group-hover:text-[#d83291]"
//                               }`}
//                             >
//                               <Icon
//                                 size={19}
//                                 strokeWidth={isActive ? 2.4 : 1.9}
//                               />
//                             </span>

//                             {!isCollapsed && (
//                               <span className="min-w-0 flex-1 truncate text-[12px] font-bold">
//                                 {item.label}
//                               </span>
//                             )}

//                             {!isCollapsed && item.special && (
//                               <span className="rounded-md bg-[#fce8f3] px-1.5 py-1 text-[8px] font-extrabold uppercase tracking-wide text-[#c12e80]">
//                                 Plan
//                               </span>
//                             )}

//                             {!isCollapsed && isActive && (
//                               <ChevronRight
//                                 size={14}
//                                 className="shrink-0 text-[#d83291]"
//                               />
//                             )}
//                           </>
//                         )}
//                       </NavLink>
//                     );
//                   })}
//                 </div>
//               </div>
//             ))}
//           </nav>
//         </div>

//         {/* Bottom section */}
//         <div className="relative shrink-0 border-t border-[#f0e8f0] bg-gradient-to-b from-white/70 to-[#fcf8fc] p-3">
//           {/* Subscription card */}
//           {/* {!isCollapsed && (
//             <div className="mb-3 overflow-hidden rounded-2xl border border-[#ead8ec] bg-gradient-to-br from-[#fff3f8] via-[#faf1fb] to-[#f3ebfa] p-3">
//               <div className="flex items-center justify-between">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#c13d91] shadow-sm">
//                   {canAccessStore ? <Zap size={16} /> : <Crown size={16} />}
//                 </div>

//                 <span
//                   className={`rounded-full px-2 py-1 text-[8px] font-extrabold uppercase tracking-wide ${
//                     canAccessStore
//                       ? "bg-emerald-100 text-emerald-700"
//                       : "bg-[#fce3f0] text-[#bd347f]"
//                   }`}
//                 >
//                   {subscriptionLoading
//                     ? "Checking"
//                     : hasActivePlan
//                       ? "Active plan"
//                       : hasActiveDemo
//                         ? "Free demo"
//                         : "Upgrade"}
//                 </span>
//               </div>

//               <p className="mt-2 text-[11px] font-extrabold text-[#49334b]">
//                 {canAccessStore
//                   ? "Your store is ready"
//                   : "Unlock your online store"}
//               </p>

//               <p className="mt-1 text-[9px] leading-4 text-[#927f97]">
//                 {canAccessStore
//                   ? "Manage your store and grow your business."
//                   : "Choose a plan to access all store features."}
//               </p>

//               {!hasActivePlan && (
//                 <Link
//                   to={isFreeDemoPage ? "/client/free-demo" : "/client/My-Shop"}
//                   onClick={closeMobileMenu}
//                   className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-3 py-2 text-[10px] font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-[0.98]"
//                 >
//                   {hasActiveDemo ? "View free demo" : "Explore plans"}
//                   <ChevronRight size={13} />
//                 </Link>
//               )}
//             </div>
//           )} */}

//           {/* Help */}
//           <a
//             href="mailto:support@onlineshop4u.in"
//             title={isCollapsed ? "Contact support" : undefined}
//             className="flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-[#8b7c91] transition hover:bg-[#fbedf5] hover:text-[#c13d91]"
//           >
//             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f7eff8]">
//               <CircleHelp size={17} />
//             </span>

//             {!isCollapsed && (
//               <span className="text-[11px] font-bold">Help & Support</span>
//             )}
//           </a>

//           {/* Footer brand */}
//           {!isCollapsed && (
//             <div className="mt-3 flex items-center justify-between px-2 pt-2">
//               <span className="text-[9px] font-semibold text-[#b1a4b4]">
//                 OnlineShop4U Workspace
//               </span>
//               <Sparkles size={13} className="text-[#d68bb8]" />
//             </div>
//           )}
//         </div>
//       </motion.aside>
//     </>
//   );
// };

// export default SideNav;

import React, { useState, useEffect, useContext } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Store,
  Layers,
  Package,
  Palette,
  FileText,
  ClipboardList,
  Globe,
  Users,
  Crown,
  Gift,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Mail,
  Settings,
  CreditCard,
  Zap,
  LifeBuoy,
  Headset,
  Ticket,
} from "lucide-react";

import "./SideNav.scss";
import small_logo from "../../../assets/logo/shop4ufav.png";
import { AppContext } from "../../../../Context/Global_Context";

const SideNav = ({ sideMenuclose, setsideMenuclose }) => {
  const location = useLocation();

  const { backendUrl, hasActiveDemo, hasActivePlan, setHasActivePlan } =
    useContext(AppContext);

  const [subscriptionLoading, setSubscriptionLoading] = useState(false);

  const isCollapsed = sideMenuclose;
  const isMobileOpen = !sideMenuclose;

  const fetchSubs = async () => {
    try {
      setSubscriptionLoading(true);

      const { data } = await axios.get(`${backendUrl}/api/subscription/check`, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setHasActivePlan(Boolean(data?.hasActivePlan));
    } catch (err) {
      console.error("Failed to fetch subscription:", err);
    } finally {
      setSubscriptionLoading(false);
    }
  };

  useEffect(() => {
    fetchSubs();
  }, [location.pathname]);

  const canAccessStore = hasActivePlan || hasActiveDemo;
  const isFreeDemoPage = location.pathname === "/client/free-demo";

  const menuGroups = [
    {
      title: "Workspace",
      items: [
        {
          to: "/client/dashboard",
          label: "Dashboard",
          icon: LayoutDashboard,
        },
        {
          to: canAccessStore
            ? "/client/My-Shop"
            : isFreeDemoPage
              ? "/client/free-demo"
              : "/client/My-Shop",
          label: canAccessStore
            ? "My Store"
            : isFreeDemoPage
              ? "Free Demo"
              : "Subscription Plans",
          icon: canAccessStore ? Store : isFreeDemoPage ? Gift : Crown,
          special: !canAccessStore,
        },
      ],
    },
    {
      title: "Store Management",
      items: [
        {
          to: "/client/My-Category",
          label: "Product Categories",
          icon: Layers,
        },
        {
          to: "/client/My-Items",
          label: "Products / Items",
          icon: Package,
        },
        {
          to: "/client/My-Orders",
          label: "Orders",
          icon: FileText,
        },
        {
          to: "/client/users",
          label: "Customers & Users",
          icon: Users,
        },
      ],
    },
    {
      title: "Customization",
      items: [
        {
          to: "/client/Menu-Template",
          label: "Store Themes",
          icon: Palette,
        },

        {
          to: "/client/Domain",
          label: "Domain Mapping",
          icon: Globe,
        },
        {
          to: "/client/dynamic_theme/navbar",
          label: "Theme Assets",
          icon: ClipboardList,
        },
      ],
    },
    {
      title: "Help & Support",
      items: [
        {
          to: "/client/support",
          label: "Help Centre",
          icon: LifeBuoy,
        },
        {
          to: "/client/support/raise-ticket",
          label: "Raise a Ticket",
          icon: Headset,
        },
        {
          to: "/client/support/tickets",
          label: "My Support Tickets",
          icon: Ticket,
        },
      ],
    },
  ];

  const closeMobileMenu = () => {
    if (window.innerWidth < 768) {
      setsideMenuclose(true);
    }
  };

  const handleCollapse = () => {
    setsideMenuclose(!sideMenuclose);
  };

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setsideMenuclose(true)}
            className="fixed inset-0 z-[1090] bg-[#241629]/45 backdrop-blur-[3px] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? 84 : "100%",
        }}
        transition={{
          duration: 0.28,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`
          fixed inset-y-0 left-0 z-[1100] 
          flex h-[100dvh] min-h-0 flex-col
          overflow-hidden border-r border-[#eee3ef]
          bg-white shadow-[8px_0_35px_rgba(73,51,75,0.06)]
          transition-transform duration-300
          md:relative md:inset-auto md:z-30 md:h-full md:translate-x-0
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          width: window.innerWidth < 768 ? 280 : undefined,
        }}
      >
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#e64b98]/[0.055] blur-3xl" />
          <div className="absolute -left-24 bottom-20 h-64 w-64 rounded-full bg-[#833c9f]/[0.045] blur-3xl" />
        </div>

        {/* Brand Header */}
        <div
          className={`relative flex h-[76px] shrink-0 items-center border-b border-[#f0e8f0] ${
            isCollapsed ? "justify-center px-3" : "justify-between px-4"
          }`}
        >
          {/* Brand */}
          <Link
            to="/client/dashboard"
            onClick={closeMobileMenu}
            aria-label="OnlineShop4U dashboard"
            className={`group flex min-w-0 items-center ${
              isCollapsed ? "justify-center" : "gap-3"
            }`}
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff0f7] to-[#f0e7fa] p-2 shadow-sm ring-1 ring-[#e9d8eb] transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">
              <img
                src={small_logo}
                alt="OnlineShop4U"
                className="h-full w-full object-contain"
              />
            </div>

            <AnimatePresence initial={false}>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, width: 0, x: -8 }}
                  animate={{ opacity: 1, width: "auto", x: 0 }}
                  exit={{ opacity: 0, width: 0, x: -8 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                  className="min-w-0 overflow-hidden"
                >
                  <h2 className="whitespace-nowrap text-[18px] font-black tracking-[-0.8px] text-[#49334b]">
                    OnlineShop<span className="text-[#d83291]">4U</span>
                  </h2>
                  <p className="mt-0.5 whitespace-nowrap text-[9px] font-bold uppercase tracking-[1.8px] text-[#a092a4]">
                    Client workspace
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>

          {/* Desktop collapse toggle */}
          <button
            type="button"
            onClick={handleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#eee3ef] bg-white text-[#927d96] shadow-sm transition-all duration-200 hover:border-[#e7b8d3] hover:bg-[#fff2f8] hover:text-[#d83291] active:scale-90 md:flex"
          >
            <motion.span
              animate={{ rotate: isCollapsed ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-center"
            >
              <ChevronLeft size={17} strokeWidth={2.4} />
            </motion.span>
          </button>

          {/* Mobile close */}
          <button
            type="button"
            onClick={() => setsideMenuclose(true)}
            aria-label="Close sidebar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff1f7] text-[#b83b83] transition-all hover:bg-[#fbe2ef] active:scale-90 md:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Workspace label */}
        {!isCollapsed && (
          <div className="relative px-5 pb-2 pt-5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d83291]" />
              <p className="text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#aa9aac]">
                Main navigation
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto hide-scrollbar px-3 pb-4 pt-3">
          <nav className="flex flex-col gap-5">
            {menuGroups.map((group) => (
              <div key={group.title}>
                {!isCollapsed && (
                  <p className="mb-2 px-3 text-[9px] font-extrabold uppercase tracking-[1.5px] text-[#b1a3b3]">
                    {group.title}
                  </p>
                )}

                <div className="flex flex-col gap-1.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === "/client/dashboard"}
                        onClick={closeMobileMenu}
                        title={isCollapsed ? item.label : undefined}
                        className={({ isActive }) =>
                          `group relative flex min-h-[46px] items-center gap-3 overflow-hidden rounded-xl px-3 transition-all duration-200
                          ${
                            isActive
                              ? "bg-gradient-to-r from-[#fbeaf3] to-[#f3eafb] text-[#49334b] shadow-sm"
                              : "text-[#817487] hover:bg-[#faf5fa] hover:text-[#49334b]"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {isActive && (
                              <motion.span
                                layoutId="client-sidebar-active"
                                className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-gradient-to-b from-[#e64b98] to-[#833c9f]"
                              />
                            )}

                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                                isActive
                                  ? "bg-white text-[#d83291] shadow-sm"
                                  : "text-[#a092a4] group-hover:bg-white group-hover:text-[#d83291]"
                              }`}
                            >
                              <Icon
                                size={19}
                                strokeWidth={isActive ? 2.4 : 1.9}
                              />
                            </span>

                            {!isCollapsed && (
                              <span className="min-w-0 flex-1 truncate text-[12px] font-bold">
                                {item.label}
                              </span>
                            )}

                            {!isCollapsed && item.special && (
                              <span className="rounded-md bg-[#fce8f3] px-1.5 py-1 text-[8px] font-extrabold uppercase tracking-wide text-[#c12e80]">
                                Plan
                              </span>
                            )}

                            {!isCollapsed && isActive && (
                              <ChevronRight
                                size={14}
                                className="shrink-0 text-[#d83291]"
                              />
                            )}
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom section */}
        <div className="relative shrink-0 border-t border-[#f0e8f0] bg-gradient-to-b from-white/70 to-[#fcf8fc] p-3">
          {/* Subscription card */}
          {/* {!isCollapsed && (
            <div className="mb-3 overflow-hidden rounded-2xl border border-[#ead8ec] bg-gradient-to-br from-[#fff3f8] via-[#faf1fb] to-[#f3ebfa] p-3">
              <div className="flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#c13d91] shadow-sm">
                  {canAccessStore ? <Zap size={16} /> : <Crown size={16} />}
                </div>

                <span
                  className={`rounded-full px-2 py-1 text-[8px] font-extrabold uppercase tracking-wide ${
                    canAccessStore
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-[#fce3f0] text-[#bd347f]"
                  }`}
                >
                  {subscriptionLoading
                    ? "Checking"
                    : hasActivePlan
                      ? "Active plan"
                      : hasActiveDemo
                        ? "Free demo"
                        : "Upgrade"}
                </span>
              </div>

              <p className="mt-2 text-[11px] font-extrabold text-[#49334b]">
                {canAccessStore
                  ? "Your store is ready"
                  : "Unlock your online store"}
              </p>

              <p className="mt-1 text-[9px] leading-4 text-[#927f97]">
                {canAccessStore
                  ? "Manage your store and grow your business."
                  : "Choose a plan to access all store features."}
              </p>

              {!hasActivePlan && (
                <Link
                  to={isFreeDemoPage ? "/client/free-demo" : "/client/My-Shop"}
                  onClick={closeMobileMenu}
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-3 py-2 text-[10px] font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-[0.98]"
                >
                  {hasActiveDemo ? "View free demo" : "Explore plans"}
                  <ChevronRight size={13} />
                </Link>
              )}
            </div>
          )} */}

          {/* Help Centre quick access */}
          <NavLink
            to="/client/support"
            onClick={closeMobileMenu}
            title={isCollapsed ? "Help Centre" : undefined}
            className={({ isActive }) =>
              `flex min-h-[42px] items-center gap-3 rounded-xl px-3 transition ${
                isActive
                  ? "bg-gradient-to-r from-[#fbeaf3] to-[#f3eafb] text-[#c13d91]"
                  : "text-[#8b7c91] hover:bg-[#fbedf5] hover:text-[#c13d91]"
              }`
            }
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f7eff8]">
              <LifeBuoy size={17} />
            </span>

            {!isCollapsed && (
              <span className="text-[11px] font-bold">Help Centre</span>
            )}
          </NavLink>

          {/* Footer brand */}
          {!isCollapsed && (
            <div className="mt-3 flex items-center justify-between px-2 pt-2">
              <span className="text-[9px] font-semibold text-[#b1a4b4]">
                OnlineShop4U Workspace
              </span>
              <Sparkles size={13} className="text-[#d68bb8]" />
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
};

export default SideNav;
