// import React, { useContext, useMemo, useState } from "react";
// import {
//   Outlet,
//   useLocation,
//   useOutletContext,
//   useNavigate,
// } from "react-router-dom";
// import {
//   UserRound,
//   Package,
//   MapPin,
//   Heart,
//   Headphones,
//   ChevronLeft,
//   ChevronRight,
//   Menu,
//   LayoutDashboard,
// } from "lucide-react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import AccountSidebar from "./AccountSidebar";

// const MyAccountPage = () => {
//   const { client, fetchClient } = useContext(AppContext);
//   const { Shop } = useOutletContext();

//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // Wait until shop data is available
//   if (!Shop?.shopUsername) {
//     return (
//       <div className="mx-auto w-full max-w-[1500px] px-4 py-8">
//         <div className="animate-pulse space-y-5">
//           <div className="h-8 w-48 rounded-lg bg-gray-100" />
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-[260px_minmax(0,1fr)]">
//             <div className="h-[500px] rounded-2xl bg-gray-100" />
//             <div className="h-[500px] rounded-2xl bg-gray-100" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const shopUsername = Shop.shopUsername;

//   const menuItems = useMemo(() => {
//     const base = `/${shopUsername}/my-account`;

//     return [
//       {
//         name: "My Profile",
//         icon: <UserRound size={18} />,
//         path: `${base}/profile`,
//       },
//       {
//         name: "My Orders",
//         icon: <Package size={18} />,
//         path: `${base}/orders`,
//       },
//       {
//         name: "My Address",
//         icon: <MapPin size={18} />,
//         path: `${base}/address`,
//       },
//       {
//         name: "My Wishlist",
//         icon: <Heart size={18} />,
//         path: `${base}/wishlist`,
//       },
//       {
//         name: "Contact Us",
//         icon: <Headphones size={18} />,
//         path: `/${shopUsername}/support`,
//       },
//     ];
//   }, [shopUsername]);

//   const currentIndex = menuItems.findIndex(
//     (item) =>
//       location.pathname === item.path ||
//       location.pathname.startsWith(`${item.path}/`),
//   );

//   const activeItem = currentIndex >= 0 ? menuItems[currentIndex] : null;

//   const lastSegment = location.pathname.split("/").filter(Boolean).pop() || "";

//   const mobileMenuItems = menuItems.slice(0, 4);
//   const mobileIndex = currentIndex >= 0 && currentIndex < 4 ? currentIndex : 0;

//   const goPrev = () => {
//     if (mobileIndex > 0) {
//       navigate(mobileMenuItems[mobileIndex - 1].path);
//     }
//   };

//   const goNext = () => {
//     if (mobileIndex < mobileMenuItems.length - 1) {
//       navigate(mobileMenuItems[mobileIndex + 1].path);
//     }
//   };

//   return (
//     <div className="min-h-[calc(100vh-80px)] w-full bg-[#f7f8f5]">
//       <div className="mx-auto w-full max-w-[1500px] px-3 py-4 sm:px-5 sm:py-6 lg:px-7">
//         {/* Account Header */}
//         {/* <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
//           <div className="flex min-w-0 items-center gap-3">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf1e5] text-[#63854a]">
//               <LayoutDashboard size={21} />
//             </div>

//             <div className="min-w-0">
//               <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#789267]">
//                 Your account
//               </p>
//               <h1 className="truncate text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
//                 My Account
//               </h1>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => setSidebarOpen(true)}
//             className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-[#80ab5e] hover:text-[#63854a] md:hidden"
//           >
//             <Menu size={17} />
//             Account Menu
//           </button>
//         </div> */}

//         {/* Main Layout */}
//         <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[245px_minmax(0,1fr)] lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-6">
//           {/* Sidebar */}
//           {/* Desktop sidebar */}
//           <aside className="hidden min-w-0 md:block">
//             <div className="sticky top-24">
//               <AccountSidebar
//                 Shop={Shop}
//                 menuItems={menuItems}
//                 mode="desktop"
//               />
//             </div>
//           </aside>

//           {/* Mobile drawer - render even when closed */}
//           <AccountSidebar
//             Shop={Shop}
//             menuItems={menuItems}
//             mode="mobile"
//             sidebarOpen={sidebarOpen}
//             setSidebarOpen={setSidebarOpen}
//           />

//           {/* Page Content */}
//           <main className="min-h-[65vh] min-w-0 p-1">
//             {/* Current section heading */}
//             {activeItem && (
//               <div className="mb-4 flex items-center gap-2 rounded-sm border border-gray-100 bg-white px-2 py-2 shadow-sm sm:px-2">
//                 <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#edf3e8] text-[#63854a]">
//                   {activeItem.icon}
//                 </span>

//                 <div className="min-w-0">
//                   <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
//                     Account section
//                   </p>
//                   <h2 className="truncate text-sm font-bold text-gray-900 sm:text-base">
//                     {activeItem.name}
//                   </h2>
//                 </div>
//               </div>
//             )}

//             <div className="min-w-0 overflow-y-scroll">
//               {/* Mobile account menu */}
//               <div className="flex items-center gap-3 md:hidden">
//                 <button
//                   type="button"
//                   onClick={() => setSidebarOpen?.(true)}
//                   className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-[#80ab5e]"
//                 >
//                   <Menu size={17} />
//                   Account Menu
//                 </button>

//                 <span className="text-xs text-gray-400">
//                   Manage your account details
//                 </span>
//               </div>
//               <Outlet
//                 context={{
//                   client,
//                   fetchClient,
//                   Shop,
//                   setSidebarOpen,
//                   lastSegment,
//                 }}
//               />
//             </div>
//           </main>
//         </div>
//       </div>

//       {/* Mobile bottom navigation */}
//       <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200/80 bg-white/95 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-lg md:hidden">
//         <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-2.5">
//           <button
//             type="button"
//             onClick={goPrev}
//             disabled={mobileIndex === 0}
//             aria-label="Previous account section"
//             className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
//           >
//             <ChevronLeft size={20} />
//           </button>

//           <div className="flex min-w-0 flex-1 flex-col items-center px-3">
//             <span className="truncate text-sm font-bold text-gray-900">
//               {mobileMenuItems[mobileIndex]?.name || "My Account"}
//             </span>
//             <div className="mt-1.5 flex items-center gap-1.5">
//               {mobileMenuItems.map((item, index) => (
//                 <button
//                   key={item.path}
//                   type="button"
//                   onClick={() => navigate(item.path)}
//                   aria-label={`Go to ${item.name}`}
//                   aria-current={mobileIndex === index ? "page" : undefined}
//                   className={`h-1.5 rounded-full transition-all duration-300 ${
//                     mobileIndex === index
//                       ? "w-5 bg-[#63854a]"
//                       : "w-1.5 bg-gray-300"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={goNext}
//             disabled={mobileIndex === mobileMenuItems.length - 1}
//             aria-label="Next account section"
//             className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Mobile sidebar drawer */}
//       {sidebarOpen && (
//         <div className="fixed inset-0 z-[60] md:hidden">
//           <button
//             type="button"
//             aria-label="Close account menu"
//             onClick={() => setSidebarOpen(false)}
//             className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
//           />

//           <div className="absolute inset-y-0 left-0 w-[min(85vw,320px)] overflow-y-auto bg-white p-3 shadow-2xl">
//             <AccountSidebar
//               Shop={Shop}
//               sidebarOpen={sidebarOpen}
//               setSidebarOpen={setSidebarOpen}
//               menuItems={menuItems}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyAccountPage;

import React, { useContext, useMemo, useState } from "react";
import {
  Outlet,
  useLocation,
  useOutletContext,
  useNavigate,
} from "react-router-dom";
import {
  UserRound,
  Package,
  MapPin,
  Heart,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";

import { AppContext } from "../../../../../../../Context/Global_Context";
import AccountSidebar from "./AccountSidebar";

const MyAccountPage = () => {
  const { client, fetchClient } = useContext(AppContext);
  const { Shop } = useOutletContext();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Keep hooks unconditional while Shop loads
  const shopUsername = Shop?.shopUsername || "";

  const menuItems = useMemo(() => {
    if (!shopUsername) return [];

    const base = `/${shopUsername}/my-account`;

    return [
      {
        name: "My Profile",
        icon: <UserRound size={18} />,
        path: `${base}/profile`,
      },
      {
        name: "My Orders",
        icon: <Package size={18} />,
        path: `${base}/orders`,
      },
      {
        name: "My Address",
        icon: <MapPin size={18} />,
        path: `${base}/address`,
      },
      {
        name: "My Wishlist",
        icon: <Heart size={18} />,
        path: `${base}/wishlist`,
      },
      {
        name: "Contact Us",
        icon: <Headphones size={18} />,
        path: `/${shopUsername}/support`,
      },
    ];
  }, [shopUsername]);

  const currentIndex = menuItems.findIndex(
    (item) =>
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`),
  );

  const activeItem = currentIndex >= 0 ? menuItems[currentIndex] : null;

  const lastSegment = location.pathname.split("/").filter(Boolean).pop() || "";

  const mobileMenuItems = menuItems.slice(0, 4);
  const mobileIndex =
    currentIndex >= 0 && currentIndex < mobileMenuItems.length
      ? currentIndex
      : 0;

  const goPrev = () => {
    if (mobileIndex > 0) {
      navigate(mobileMenuItems[mobileIndex - 1].path);
    }
  };

  const goNext = () => {
    if (mobileIndex < mobileMenuItems.length - 1) {
      navigate(mobileMenuItems[mobileIndex + 1].path);
    }
  };

  // Shop loading state
  if (!shopUsername) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f7f8f5] p-4">
        <div className="w-full max-w-6xl animate-pulse space-y-5">
          <div className="h-8 w-48 rounded-lg bg-gray-200" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-[270px_minmax(0,1fr)]">
            <div className="h-[500px] rounded-2xl bg-gray-200" />
            <div className="h-[500px] rounded-2xl bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100dvh-80px)] min-h-0 w-full overflow-hidden bg-[#f7f8f5]">
      <div className="mx-auto flex h-full w-full max-w-[1500px] min-h-0 flex-col px-2 py-2 sm:px-4 sm:py-3 lg:px-6">
        {/* Main dashboard */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-[245px_minmax(0,1fr)] lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-5">
          {/* Desktop fixed sidebar */}
          <aside className="hidden h-full min-h-0 md:block">
            <div className="h-full overflow-hidden rounded-2xl">
              <AccountSidebar
                Shop={Shop}
                menuItems={menuItems}
                mode="desktop"
              />
            </div>
          </aside>

          {/* Content area - ONLY THIS SCROLLS */}
          <main className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl">
            {/* Content header */}

            {/* Premium Account Section Header */}
            <div className="relative mb-4 flex items-center justify-between gap-3 overflow-hidden rounded-md border border-[#e8eee3] bg-white px-2 py-2 shadow-[0_2px_10px_rgba(30,50,20,0.04)] sm:px-1 sm:py-1 ">
              {/* Subtle accent */}
              <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-[#80ab5e] to-[#63854a]" />

              <div className="flex min-w-0 items-center gap-3 pl-1">
                {/* Section icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e6eedf] bg-[#f1f6ed] text-[#63854a]">
                  {activeItem?.icon || <LayoutDashboard size={20} />}
                </div>

                {/* Title and breadcrumb */}
                <div className="min-w-0">
                  <div className="mb-1 flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#789267]">
                      My Account
                    </span>
                    <ChevronRight size={12} className="text-gray-300" />
                  </div>

                  <h2 className="truncate text-base font-extrabold leading-tight tracking-tight text-gray-900 sm:text-xl">
                    {activeItem?.name || "Account Overview"}
                  </h2>

                  <p className="mt-1 hidden text-xs text-gray-500 sm:block">
                    Manage your personal details and account preferences
                  </p>
                </div>
              </div>

              {/* Right actions */}
              <div className="flex shrink-0 items-center gap-2">
                {/* Account status - desktop */}
                <div className="hidden items-center gap-2 rounded-full border border-[#e5eddf] bg-[#f6f9f3] px-3 py-2 lg:flex">
                  <span className="h-2 w-2 rounded-full bg-[#80ab5e]" />
                  <span className="text-[11px] font-semibold text-[#63854a]">
                    My Account
                  </span>
                </div>

                {/* Mobile menu */}
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open account menu"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#e5ebdf] bg-[#f7faf4] px-3 text-xs font-bold text-[#63854a] transition hover:border-[#80ab5e] hover:bg-[#edf3e8] active:scale-95 md:hidden"
                >
                  <Menu size={17} />
                  <span>Menu</span>
                </button>
              </div>
            </div>

            {/* Independent outlet scrolling */}

            <div
              key={location.pathname}
              className="light-scrollbar min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pb-20 md:pb-3"
            >
              <Outlet
                context={{
                  client,
                  fetchClient,
                  Shop,
                  setSidebarOpen,
                  lastSegment,
                }}
              />
            </div>
          </main>
        </div>
      </div>

      {/* Mobile sidebar drawer */}
      <AccountSidebar
        Shop={Shop}
        menuItems={menuItems}
        mode="mobile"
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Mobile bottom navigation */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200/80 bg-white/95 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={mobileIndex === 0}
            aria-label="Previous account section"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center px-3">
            <span className="truncate text-sm font-bold text-gray-900">
              {mobileMenuItems[mobileIndex]?.name || "My Account"}
            </span>

            <div className="mt-1.5 flex items-center gap-1.5">
              {mobileMenuItems.map((item, index) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  aria-label={`Go to ${item.name}`}
                  aria-current={mobileIndex === index ? "page" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    mobileIndex === index
                      ? "w-5 bg-[#63854a]"
                      : "w-1.5 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={mobileIndex === mobileMenuItems.length - 1}
            aria-label="Next account section"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyAccountPage;
