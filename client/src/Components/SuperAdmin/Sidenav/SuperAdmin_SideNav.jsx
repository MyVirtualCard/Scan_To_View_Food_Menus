// import React from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Users,
//   Package,
//   TicketPercent,
//   UserRound,
//   MessageSquare,
//   Palette,
//   ChevronLeft,
//   ChevronRight,
//   Store,
//   PanelLeftClose,
//   PanelLeftOpen,
//   Settings,
//   Sparkles,
// } from "lucide-react";

// import "./SuperAdmin_SideNav.scss";

// import logo from "../../../assets/logo/shop4ufav.png";
// import small_logo from "../../../assets/logo/shop4ufav.png";

// const menuGroups = [
//   {
//     title: "OVERVIEW",
//     items: [
//       {
//         to: "/super-admin/dashboard",
//         label: "Dashboard",
//         icon: LayoutDashboard,
//         end: true,
//       },
//     ],
//   },
//   {
//     title: "MANAGEMENT",
//     items: [
//       {
//         to: "/super-admin/users",
//         label: "All Users",
//         icon: Users,
//       },
//       {
//         to: "/super-admin/subscriptions",
//         label: "Subscriptions",
//         icon: Package,
//       },
//       {
//         to: "/super-admin/coupons",
//         label: "Coupons",
//         icon: TicketPercent,
//       },
//       {
//         to: "/super-admin/affiliates",
//         label: "Affiliates",
//         icon: UserRound,
//       },
//     ],
//   },
//   {
//     title: "PLATFORM",
//     items: [
//       {
//         to: "/super-admin/chat",
//         label: "Live Chat & Queries",
//         icon: MessageSquare,
//         badge: "Live",
//       },
//       {
//         to: "/super-admin/template-design",
//         label: "Template Design",
//         icon: Palette,
//       },
//     ],
//   },
// ];

// const SuperAdmin_SideNav = ({ sideMenuclose, setsideMenuclose }) => {
//   const location = useLocation();

//   const isCollapsed = Boolean(sideMenuclose);

//   const toggleSidebar = () => {
//     setsideMenuclose((previous) => !previous);
//   };

//   const closeMobileSidebar = () => {
//     if (window.innerWidth < 768) {
//       setsideMenuclose(true);
//     }
//   };

//   return (
//     <aside
//       className={`
//        superadmin_sidenav_container
//         ${isCollapsed ? "is-collapsed" : "is-expanded"}
//         flex h-full min-h-0 flex-col
//         bg-white
//         transition-[width] duration-300 ease-in-out
//       `}
//     >
//       {/* Brand */}
//       <div
//         className={`
//           flex h-[76px] shrink-0 items-center
//           border-b border-slate-100
//           ${isCollapsed ? "justify-center px-1" : "justify-between px-1"}
//         `}
//       >
//         {/* BRAND */}
//         <Link
//           to="/"
//           onClick={closeMobileSidebar}
//           aria-label="OnlineShop4U home"
//           className="group flex shrink-0 items-center gap-2"
//         >
//           <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-md shadow-sm ring-1 ring-[#eadfe4] transition duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-15 sm:w-15">
//             <img
//               src={logo}
//               alt=""
//               className="h-full w-full object-contain p-1"
//             />
//           </span>
//           {!isCollapsed && (
//             <span className="whitespace-nowrap text-xl font-extrabold tracking-[-0.8px] text-[#35233A] sm:text-2xl">
//               OnlineShop<span className="text-[#bd527d]">4U</span>
//             </span>
//           )}
//         </Link>
//       </div>

//       {/* Workspace label */}
//       {!isCollapsed && (
//         <div className="px-1 pb-1 pt-1">
//           <div className="flex items-center gap-2 rounded-xl bg-[#f5f8f3] px-3 py-3">
//             <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#63854a] text-white">
//               <Store size={17} />
//             </div>

//             <div className="min-w-0">
//               <p className="truncate text-xs font-bold text-slate-800">
//                 OnlineShop4U
//               </p>
//               <p className="mt-0.5 text-[10px] font-medium text-slate-400">
//                 Super Admin Panel
//               </p>
//             </div>

//             <Sparkles size={15} className="ml-auto shrink-0 text-[#80AB5E]" />
//           </div>
//         </div>
//       )}

//       {/* Navigation */}
//       <nav className="super-sidebar-scroll flex-1 overflow-y-auto px-1 pb-2 pt-1">
//         {menuGroups.map((group) => (
//           <div key={group.title} className="mb-6">
//             {!isCollapsed ? (
//               <p className="mb-2 px-3 text-[10px] font-extrabold tracking-[1.4px] text-[#6b62e9]">
//                 {group.title}
//               </p>
//             ) : (
//               <div className="mx-auto mb-3 h-px w-7 bg-slate-200" />
//             )}

//             <div className="flex flex-col gap-1.5">
//               {group.items.map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <NavLink
//                     key={item.to}
//                     to={item.to}
//                     end={item.end}
//                     onClick={closeMobileSidebar}
//                     title={isCollapsed ? item.label : undefined}
//                     className={({ isActive }) => `
//                       group relative flex min-h-[46px] items-center
//                       rounded-md transition-all duration-200
//                       ${isCollapsed ? "justify-center px-2" : "gap-3 px-3"}
//                       ${
//                         isActive
//                           ? "bg-[#d5f3be] font-bold text-[#61804b]"
//                           : "font-medium text-slate-800 hover:bg-slate-50 hover:text-[#63854a]"
//                       }
//                     `}
//                   >
//                     {({ isActive }) => (
//                       <>
//                         {/* Active indicator */}
//                         {isActive && (
//                           <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#63854a]" />
//                         )}

//                         <span
//                           className={`
//                             flex h-9 w-9 shrink-0 items-center justify-center
//                             rounded-lg transition-all duration-200
//                             ${
//                               isActive
//                                 ? "bg-white text-[#63854a] shadow-sm"
//                                 : "text-slate-800 group-hover:bg-white group-hover:text-[#63854a]"
//                             }
//                           `}
//                         >
//                           <Icon size={19} strokeWidth={isActive ? 2.3 : 1.9} />
//                         </span>

//                         {!isCollapsed && (
//                           <>
//                             <span className="min-w-0 flex-1 truncate text-[13px]">
//                               {item.label}
//                             </span>

//                             {item.badge && (
//                               <span className="rounded-md bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-700">
//                                 {item.badge}
//                               </span>
//                             )}

//                             {isActive && !item.badge && (
//                               <span className="h-1.5 w-1.5 rounded-full bg-[#63854a]" />
//                             )}
//                           </>
//                         )}
//                       </>
//                     )}
//                   </NavLink>
//                 );
//               })}
//             </div>
//           </div>
//         ))}
//       </nav>

//       {/* Bottom section */}
//       <div className="shrink-0 border-t border-slate-100 p-1">
//         {!isCollapsed && (
//           <div className="mb-1 rounded-md bg-gradient-to-br from-[#f5f8f2] to-[#edf3e7] p-3">
//             <div className="flex items-center gap-2">
//               <Settings size={15} className="text-[#63854a]" />
//               <span className="text-xs font-bold text-slate-700">
//                 Platform Control
//               </span>
//             </div>
//             <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
//               Manage your platform from one place.
//             </p>
//           </div>
//         )}

//         <button
//           type="button"
//           onClick={toggleSidebar}
//           title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
//           aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
//           className={`
//             flex h-10 w-full items-center rounded-xl
//             border border-slate-200
//             text-slate-500 transition-all duration-200
//             hover:border-[#dce8d2] hover:bg-[#f5f8f2]
//             hover:text-[#63854a]
//             ${isCollapsed ? "justify-center" : "justify-between px-3"}
//           `}
//         >
//           {!isCollapsed && (
//             <span className="text-xs font-semibold">Collapse sidebar</span>
//           )}

//           {isCollapsed ? (
//             <PanelLeftOpen size={18} />
//           ) : (
//             <PanelLeftClose size={18} />
//           )}
//         </button>

//         {!isCollapsed && (
//           <p className="mt-3 text-center text-[9px] font-medium text-slate-400">
//             OnlineShop4U © {new Date().getFullYear()}
//           </p>
//         )}
//       </div>
//     </aside>
//   );
// };

// export default SuperAdmin_SideNav;

import React from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  TicketPercent,
  UserRound,
  MessageSquare,
  Palette,
  Store,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import logo from "../../../assets/logo/shop4ufav.png";

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      {
        to: "/super-admin/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        end: true,
      },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      {
        to: "/super-admin/users",
        label: "All Users",
        icon: Users,
      },
      {
        to: "/super-admin/subscriptions",
        label: "Subscriptions",
        icon: Package,
      },
      {
        to: "/super-admin/coupons",
        label: "Coupons",
        icon: TicketPercent,
      },
      // {
      //   to: "/super-admin/affiliates",
      //   label: "Affiliates",
      //   icon: UserRound,
      // },
    ],
  },
  {
    title: "PLATFORM",
    items: [
      {
        to: "/super-admin/chat",
        label: "Live Chat & Queries",
        icon: MessageSquare,
        badge: "LIVE",
      },
      // {
      //   to: "/super-admin/template-design",
      //   label: "Template Design",
      //   icon: Palette,
      // },
    ],
  },
];

const SuperAdmin_SideNav = ({
  sideMenuclose,
  setsideMenuclose,
  mobileSidebarOpen,
  setMobileSidebarOpen,
  hideSidebar = false,
}) => {
  const isCollapsed = Boolean(sideMenuclose);

  // const toggleSidebar = () => {
  //   setsideMenuclose((previous) => !previous);
  // };
  const toggleSidebar = () => {
    if (window.innerWidth < 768) {
      setMobileSidebarOpen((prev) => !prev);
    } else {
      setsideMenuclose((prev) => !prev);
    }
  };
  const closeMobileSidebar = () => {
    if (window.innerWidth < 768) {
      setsideMenuclose(true);
    }
    ``;
  };

  return (
    <aside
      className={`
        relative flex h-dvh max-h-dvh shrink-0 flex-col
        overflow-hidden border-r border-[#e4e4e4]
        bg-white shadow-[3px_0_20px_rgba(35,55,30,0.035)]
        transition-[width,min-width] duration-300 ease-in-out z-999
        ${
          isCollapsed
            ? "w-[68px] min-w-[68px]"
            : "w-[min(260px,82vw)] min-w-[min(260px,82vw)] md:w-[260px] md:min-w-[260px]"
        }
      `}
    >
      {/* BRAND HEADER */}
      <div
        className={`
          flex h-[76px] shrink-0 items-center
          border-b border-slate-100
          ${isCollapsed ? "justify-center px-2" : "justify-between px-4"}
        `}
      >
        <Link
          to="/"
          onClick={closeMobileSidebar}
          aria-label="OnlineShop4U dashboard"
          className="group flex min-w-0 items-center gap-2.5"
        >
          <div
            className="
              flex h-11 w-11 shrink-0 items-center justify-center
              overflow-hidden rounded-xl border border-[#e8eee2]
              bg-[#f7faf4] shadow-sm
              transition-transform duration-300
              group-hover:scale-105
            "
          >
            <img
              src={logo}
              alt="OnlineShop4U"
              className="h-full w-full object-contain p-1"
            />
          </div>

          {!isCollapsed && (
            <div className="min-w-0">
              <h2 className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.8px] text-[#263629]">
                OnlineShop<span className="text-[#63854a]">4U</span>
              </h2>
              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[1.8px] text-slate-400">
                Admin Workspace
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* WORKSPACE CARD */}
      <div className={`${isCollapsed ? "px-2 pt-4" : "px-3 pt-4"}`}>
        {isCollapsed ? (
          <div
            title="Super Admin Panel"
            className="
              mx-auto flex h-10 w-10 items-center justify-center
              rounded-xl bg-[#eef4e9] text-[#63854a]
            "
          >
            <Store size={19} />
          </div>
        ) : (
          <div
            className="
            relative flex items-center gap-3 overflow-hidden
            rounded-xl border border-[#eaf0e5]
            bg-gradient-to-r from-[#f5f8f1] to-[#f9fbf7]
            px-3 py-3
          "
          >
            <div
              className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl bg-[#63854a] text-white
              shadow-[0_4px_10px_rgba(99,133,74,0.2)]
            "
            >
              <Store size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-extrabold text-[#344333]">
                OnlineShop4U
              </p>
              <p className="mt-1 text-[10px] font-medium text-slate-400">
                Super Admin Panel
              </p>
            </div>

            <Sparkles size={16} className="shrink-0 text-[#8bab6b]" />
          </div>
        )}
      </div>

      {/* NAVIGATION */}
      <nav
        className="
          sidebar-navigation flex-1 min-h-0
          overflow-x-hidden overflow-y-auto
          px-2 pb-3 pt-5
        "
      >
        {menuGroups.map((group) => (
          <section key={group.title} className="mb-6">
            {/* Group heading */}
            {!isCollapsed ? (
              <div className="mb-2 flex items-center gap-2 px-3">
                <span
                  className="
                  text-[9px] font-extrabold tracking-[1.5px]
                  text-slate-400
                "
                >
                  {group.title}
                </span>
                <span className="h-px flex-1 bg-slate-100" />
              </div>
            ) : (
              <div className="mx-auto mb-3 h-px w-7 bg-slate-200" />
            )}

            {/* Navigation items */}
            <div className="flex flex-col gap-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={closeMobileSidebar}
                    title={isCollapsed ? item.label : undefined}
                    aria-label={item.label}
                    className={({ isActive }) => `
                      group relative flex min-h-[46px] items-center
                      overflow-hidden rounded-xl
                      transition-all duration-200
                      ${isCollapsed ? "justify-center px-1.5" : "gap-3 px-2.5"}
                      ${
                        isActive
                          ? "bg-[#edf4e8] text-[#52743d]"
                          : "text-slate-500 hover:bg-[#f7f9f5] hover:text-[#63854a]"
                      }
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        {/* Active vertical indicator */}
                        {isActive && (
                          <span
                            className="
                            absolute bottom-2 left-0 top-2
                            w-[3px] rounded-r-full bg-[#63854a]
                          "
                          />
                        )}

                        {/* Icon container */}
                        <span
                          className={`
                            relative flex h-9 w-9 shrink-0
                            items-center justify-center rounded-lg
                            transition-all duration-200
                            ${
                              isActive
                                ? "bg-white text-[#63854a] shadow-sm"
                                : "text-slate-400 group-hover:bg-white group-hover:text-[#63854a]"
                            }
                          `}
                        >
                          <Icon size={19} strokeWidth={isActive ? 2.3 : 1.9} />

                          {item.badge && isCollapsed && (
                            <span
                              className="
                              absolute right-0 top-0
                              h-2 w-2 rounded-full
                              border-2 border-white bg-emerald-500
                            "
                            />
                          )}
                        </span>

                        {/* Label */}
                        {!isCollapsed && (
                          <>
                            <span
                              className={`
                              min-w-0 flex-1 truncate text-[12px]
                              ${isActive ? "font-bold" : "font-medium"}
                            `}
                            >
                              {item.label}
                            </span>

                            {item.badge && (
                              <span
                                className="
                                rounded-md border border-emerald-100
                                bg-emerald-50 px-1.5 py-1
                                text-[8px] font-extrabold tracking-wide
                                text-emerald-700
                              "
                              >
                                {item.badge}
                              </span>
                            )}

                            {isActive && !item.badge && (
                              <ChevronRight
                                size={14}
                                className="shrink-0 text-[#63854a]"
                              />
                            )}
                          </>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </section>
        ))}
      </nav>

      {/* BOTTOM AREA */}
      <div className="shrink-0 border-t border-slate-100 bg-white p-2">
        {!isCollapsed && (
          <div
            className="
            mb-2 rounded-xl border border-[#edf1e9]
            bg-[#f8faf6] p-3
          "
          >
            <div className="flex items-center gap-2">
              <div
                className="
                flex h-7 w-7 items-center justify-center
                rounded-lg bg-[#e9f1e2] text-[#63854a]
              "
              >
                <Settings size={14} />
              </div>

              <span className="text-[11px] font-bold text-slate-700">
                Platform Control
              </span>
            </div>

            <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
              Manage users, stores and platform activities.
            </p>
          </div>
        )}

        {/* Collapse button */}
        <button
          type="button"
          onClick={toggleSidebar}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`
            flex h-10 w-full items-center rounded-xl
            border border-slate-200
            text-slate-500 transition-all duration-200
            hover:border-[#dce8d2] hover:bg-[#f4f8f0]
            hover:text-[#63854a]
            ${isCollapsed ? "justify-center" : "justify-between px-3"}
          `}
        >
          {!isCollapsed && (
            <span className="text-[11px] font-semibold">Collapse sidebar</span>
          )}

          {isCollapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>

        {!isCollapsed && (
          <p className="mt-3 text-center text-[9px] font-medium text-slate-400">
            © {new Date().getFullYear()} OnlineShop4U
          </p>
        )}
      </div>

      {/* Tailwind-only scrollbar styling */}
      <style>{`
        .sidebar-navigation {
          scrollbar-width: thin;
          scrollbar-color: #dce6d5 transparent;
        }

        .sidebar-navigation::-webkit-scrollbar {
          width: 4px;
        }

        .sidebar-navigation::-webkit-scrollbar-track {
          background: transparent;
        }

        .sidebar-navigation::-webkit-scrollbar-thumb {
          background: #dce6d5;
          border-radius: 20px;
        }
      `}</style>
    </aside>
  );
};

export default SuperAdmin_SideNav;
