// import React, { useEffect, useState } from "react";
// import "./SuperAdmin_Dashboard.scss";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import { useContext } from "react";
// import { AppContext } from "../../../Context/Global_Context";
// import SuperAdmin_SideNav from "./Sidenav/SuperAdmin_SideNav";
// import SuperAdmin_Content from "./Content/SuperAdmin_Content";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { Helmet } from "react-helmet-async";
// const SuperAdmin_Dashboard = () => {
//   let {
//     user,
//     shop,
//     setShop,
//     backendUrl,
//     loading,
//     setLoading,
//     reload,
//     setReload,
//     category,
//     setCategory,
//     setItems,
//     items,
//     orders,
//     setOrders,
//     setEnquiries,
//     plan,
//     setPlan,
//   } = useContext(AppContext);

//   let navigate = useNavigate();
//   let location = useLocation();

//   let [sideMenuclose, setsideMenuclose] = useState(false);
//   useEffect(() => {
//     let isMounted = true;

//     const fetchData = async () => {
//       try {
//         // Step 1: Fetch Shop
//         const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
//           withCredentials: true,
//         });
//         const shopData = shopResponse?.data?.data[0];
//         if (!shopData) throw new Error("Shop data not found");

//         if (isMounted) {
//           setShop(shopResponse?.data?.data);
//           setReload(false);
//         }

//         // Step 2: Fetch Categories
//         const categoryRes = await axios.get(
//           `${backendUrl}/api/category/${shopData.shopUsername}`,
//           { withCredentials: true },
//         );

//         if (isMounted) {
//           setCategory(categoryRes?.data?.data);
//         }

//         // Step 3: Fetch Items
//         const itemRes = await axios.get(
//           `${backendUrl}/api/item/${shopData.shopUsername}`,
//           { withCredentials: true },
//         );

//         if (isMounted) {
//           setItems(itemRes?.data?.data);
//         }

//         // Step 4: Fetch Orders
//         const orderRes = await axios.get(
//           `${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`,
//           { withCredentials: true },
//         );

//         if (isMounted) {
//           setOrders(orderRes?.data?.data);
//         }

//         // Step 4: Fetch Enquiries
//         const enquiryRes = await axios.get(
//           `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
//           { withCredentials: true },
//         );

//         if (isMounted) {
//           setEnquiries(enquiryRes?.data?.data);
//         }
//         // Step 4: Fetch Plan
//         const planRes = await axios.get(
//           `${backendUrl}/api/subscription/check`,
//           { withCredentials: true },
//         );

//         if (isMounted) {
//           setPlan(planRes?.data);
//         }
//       } catch (error) {
//         console.log(error.response?.data?.message || "Failed to fetch data");
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     // fetchData();

//     return () => {
//       isMounted = false;
//     };
//   }, [location.pathname]); // You can also add `token` or `reload` here if needed

//   // Define paths where sidebar should be hidden
//   const hideSidebarPaths = ["/super-admin/manage"];

//   // Check if current path starts with any hideSidebarPaths
//   const hideSidebar = hideSidebarPaths.some((path) =>
//     location.pathname.startsWith(path),
//   );
//   return (
//     <>
//       <Helmet>
//         {/* Basic Meta */}
//         <title>OnlineShop4U — Create Your Store in Minutes</title>
//         <meta
//           name="description"
//           content="Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
//         />
//         <meta
//           name="keywords"
//           content="ecommerce, online shop builder, custom domain, shop, online store, business website"
//         />
//         <meta name="author" content="OnlineShop4U" />

//         {/* Open Graph (for WhatsApp, Facebook, etc.) */}
//         <meta
//           property="og:title"
//           content="Create Your Online Store in Minutes | OnlineShop4U"
//         />
//         <meta
//           property="og:description"
//           content="Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
//         />
//         <meta
//           property="og:image"
//           content="https://onlineshop4u.in/og-image.png"
//         />
//         <meta property="og:url" content="https://onlineshop4u.in" />
//         <meta property="og:type" content="website" />

//         {/* Twitter Meta */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta
//           name="twitter:title"
//           content="OnlineShop4U — Launch Your Store Fast"
//         />
//         <meta
//           name="twitter:description"
//           content="Create and manage your online store easily. Start selling today!"
//         />
//         <meta
//           name="twitter:image"
//           content="https://onlineshop4u.in/og-image.png"
//         />

//         {/* ✅ Favicon from public folder */}
//         <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
//         <link rel="apple-touch-icon" href="/shop4ufav.png" />
//       </Helmet>
//       <div className="dashboard_container">
//         {!hideSidebar && (
//           <div className={`left_sidenav  ${sideMenuclose ? "close" : ""}`}>
//             <SuperAdmin_SideNav
//               user={user}
//               sideMenuclose={sideMenuclose}
//               setsideMenuclose={setsideMenuclose}
//             />
//           </div>
//         )}

//         <div
//           className={`right_content ${sideMenuclose ? "expandContent" : ""} ${hideSidebar ? "fullwidth" : ""}`}
//         >
//           <SuperAdmin_Content
//             user={user}
//             sideMenuclose={sideMenuclose}
//             setsideMenuclose={setsideMenuclose}
//             hideSidebar={hideSidebar}
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default SuperAdmin_Dashboard;

import React, { useEffect, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { X, Menu } from "lucide-react";

import { AppContext } from "../../../Context/Global_Context";
import SuperAdmin_SideNav from "./Sidenav/SuperAdmin_SideNav";
import SuperAdmin_Content from "./Content/SuperAdmin_Content";

const SuperAdmin_Dashboard = () => {
  const { user } = useContext(AppContext);
  const location = useLocation();

  // Desktop sidebar collapsed state
  const [sideMenuclose, setsideMenuclose] = useState(false);

  // Mobile drawer state
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Hide sidebar for selected routes
  const hideSidebarPaths = ["/super-admin/manage"];

  const hideSidebar = hideSidebarPaths.some(
    (path) =>
      location.pathname === path || location.pathname.startsWith(`${path}/`),
  );

  // Close mobile drawer after navigation
  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling while drawer is open
  useEffect(() => {
    if (!mobileSidebarOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileSidebarOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileSidebarOpen]);

  return (
    <>
      <Helmet>
        <title>Super Admin Dashboard | OnlineShop4U</title>

        <meta
          name="description"
          content="Manage OnlineShop4U users, subscriptions, platform activity and stores from your Super Admin dashboard."
        />

        <meta name="author" content="OnlineShop4U" />

        <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />

        <link rel="apple-touch-icon" href="/shop4ufav.png" />
      </Helmet>

      <div
        className="
        relative flex min-h-screen min-h-[100svh] w-full
        overflow-hidden bg-[#f7f9f6]
      "
      >
        {/* ==================================
            DESKTOP SIDEBAR
        ================================== */}

        {!hideSidebar && (
          <aside
            className={`
              relative z-30 hidden h-screen shrink-0
              transition-[width] duration-300 ease-in-out
              md:block
              ${sideMenuclose ? "w-[68px]" : "w-[260px]"}
            `}
          >
            <SuperAdmin_SideNav
              user={user}
              sideMenuclose={sideMenuclose}
              setsideMenuclose={setsideMenuclose}
            />
          </aside>
        )}

        {/* ==================================
            MOBILE BACKDROP
        ================================== */}

        {!hideSidebar && (
          <div
            className={`
              fixed inset-0 z-[90] bg-slate-950/45
              backdrop-blur-[2px]
              transition-opacity duration-300
              md:hidden
              ${
                mobileSidebarOpen
                  ? "visible opacity-100"
                  : "invisible pointer-events-none opacity-0"
              }
            `}
            onClick={() => setMobileSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* ==================================
            MOBILE SIDEBAR DRAWER
        ================================== */}

        {!hideSidebar && (
          <aside
            aria-label="Mobile navigation"
            aria-hidden={!mobileSidebarOpen}
            className={`
              fixed inset-y-0 left-0 z-[100]
              flex h-[100dvh] w-[min(290px,86vw)]
              flex-col overflow-hidden bg-white
              shadow-2xl
              transition-transform duration-300 ease-in-out
              md:hidden
              ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}
          >
            {/* Drawer Header */}
            <div
              className="
              flex h-[54px] shrink-0 items-center
              justify-between border-b border-slate-100
              px-4
            "
            >
              <span
                className="
                text-[11px] font-extrabold uppercase
                tracking-[1.5px] text-slate-400
              "
              >
                Navigation
              </span>

              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-xl border border-slate-200
                  text-slate-500 transition
                  hover:bg-slate-100 hover:text-slate-900
                "
                aria-label="Close navigation"
              >
                <X size={19} />
              </button>
            </div>

            {/* Drawer Navigation */}
            <div className="min-h-0 flex-1 overflow-hidden">
              <SuperAdmin_SideNav
                user={user}
                sideMenuclose={false}
                setsideMenuclose={setsideMenuclose}
                mobileOpen={mobileSidebarOpen}
                setMobileOpen={setMobileSidebarOpen}
                forceExpanded
              />
            </div>
          </aside>
        )}

        {/* ==================================
            MAIN CONTENT
        ================================== */}

        <main
          className="
            relative flex min-h-screen sm:max-h-[100dvh]
            min-w-0 flex-1 flex-col overflow-hidden
          "
        >
          <SuperAdmin_Content
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
            mobileSidebarOpen={mobileSidebarOpen}
            setMobileSidebarOpen={setMobileSidebarOpen}
            hideSidebar={hideSidebar}
          />
        </main>
      </div>
    </>
  );
};

export default SuperAdmin_Dashboard;
