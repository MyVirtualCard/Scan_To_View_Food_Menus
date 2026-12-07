// import React, { useContext, useState } from "react";
// import TopBar from "./Header/TopBar";
// import Navbar from "./Header/Navbar";
// import Footer from "./Footer";
// import { motion, AnimatePresence } from "framer-motion";
// import { AppContext } from "../../../../../../Context/Global_Context";
// import {
//   CheckCircle2,
//   Heart,
//   PackageCheck,
//   ShieldCheck,
//   ShoppingBag,
//   Sparkles,
//   X,
// } from "lucide-react";
// import ClientSignup from "../pages/ClientAuth/SignUp";
// // Import other layout items like CartSidebars, Footers, etc.
// import signinImage from "../../../../../assets/undraw/client_register.png";
// import BottomNavbar from "./Header/BottomNavbar";
// import CartSideBar from "../pages/CartSideBarComponents/CartSideBar";
// import StoreExpiredScreen from "../../StoreExpiredScreen";

// const FreshKartLayout = ({
//   Shop,
//   Categories,
//   Items,
//   cartOpen,
//   setCartOpen,
//   children,
// }) => {
//   const {
//     backendUrl,
//     setClient,
//     cart,
//     client,
//     signUpToggle,
//     setSignUpToggle,
//     isVariantSheetOpen,
//     setIsVariantSheetOpen,
//     plan,
//     setPageLoading,
//     pageLoading,
//   } = useContext(AppContext);
//   // Supports both raw subscription and wrapped API response
//   const subscription =
//     plan?.subscription || plan?.currentSubscription || plan || {};

//   const accessEndDate =
//     subscription?.accessEndDate || subscription?.endDate || null;

//   const parsedAccessEnd = accessEndDate ? new Date(accessEndDate).getTime() : 0;

//   // Prefer the backend's authoritative access decision.
//   // Fall back to the subscription dates only if necessary.
//   const hasStoreAccess =
//     typeof plan?.hasStoreAccess === "boolean"
//       ? plan.hasStoreAccess
//       : typeof plan?.hasActivePlan === "boolean"
//         ? plan.hasActivePlan || Boolean(plan?.hasActiveDemo)
//         : Boolean(
//             subscription?._id &&
//             String(subscription?.status).toLowerCase() === "active" &&
//             parsedAccessEnd > Date.now(),
//           );

//   const isStoreBlocked = !hasStoreAccess;
//   const [loading, setLoading] = useState(false);

//   const [showSuccess, setShowSuccess] = useState(false);
//   const [latestOrder, setLatestOrder] = useState(null);
//   const path = location.pathname;

//   // normalize
//   const shopBasePath = `/${Shop?.shopUsername}`;

//   const isHome = path === "/" || path === shopBasePath;

//   const isAllowedPage =
//     isHome ||
//     path.includes("/category") ||
//     path.includes(`${shopBasePath}/products`) ||
//     path.includes(`${shopBasePath}/search`) ||
//     path.includes(`${shopBasePath}/view-cart`) ||
//     path.includes("/categories") ||
//     path.includes("/top-picks") ||
//     path.includes("/view-wishlist");

//   // Prevent the expired storefront from rendering.
//   // Keep the loading state separate to avoid showing an
//   // expired screen while subscription data is being fetched.
//   if (pageLoading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-white">
//         <div className="text-center">
//           <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />
//           <p className="mt-4 text-sm font-medium text-slate-500">
//             Checking store availability...
//           </p>
//         </div>
//       </div>
//     );
//   }
//   console.log("isStoreBlocked:", isStoreBlocked);
//   console.log("STORE LAYOUT DEBUG:", {
//     Shop,
//     plan,
//     hasStoreAccess,
//     isStoreBlocked,
//     children,
//   });
//   if (isStoreBlocked) {
//     return (
//       <StoreExpiredScreen
//         Shop={Shop}
//         plan={plan}
//         onPayInstallment={(subscription, installment) => {
//           // This callback should normally be handled
//           // in the authenticated owner dashboard.
//         }}
//         onRenew={(subscription) => {
//           // Connect to your owner renewal flow.
//         }}
//       />
//     );
//   }
//   return (
//     <div className="w-full  min-h-screen bg-white font-sans text-gray-800 flex flex-col relative overflow-x-hidden max-w-8xl">
//       {/* Premium Signup / Sign-in Modal */}
//       <AnimatePresence>
//         {signUpToggle && (
//           <motion.div
//             className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/65 p-0 backdrop-blur-md sm:p-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             onMouseDown={(e) => {
//               if (e.target === e.currentTarget && !loading) {
//                 setSignUpToggle(false);
//               }
//             }}
//           >
//             <motion.section
//               role="dialog"
//               aria-modal="true"
//               aria-label="Customer account"
//               initial={{ opacity: 0, y: 30, scale: 0.96 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 20, scale: 0.98 }}
//               transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
//               onMouseDown={(e) => e.stopPropagation()}
//               className="relative flex h-[100dvh] w-full max-w-6xl overflow-hidden bg-white shadow-2xl sm:h-[min(720px,92dvh)] sm:rounded-md"
//             >
//               {/* Close button */}
//               <button
//                 type="button"
//                 onClick={() => !loading && setSignUpToggle(false)}
//                 disabled={loading}
//                 aria-label="Close account popup"
//                 className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-lg transition duration-300 hover:rotate-90 hover:bg-slate-100 disabled:opacity-50 md:right-5 md:top-5"
//               >
//                 <X size={19} />
//               </button>

//               {/* LEFT: IMAGE BACKGROUND HERO */}
//               <aside className="relative hidden w-[46%] shrink-0 flex-col overflow-hidden bg-[#14251a] text-white md:flex">
//                 {/* Background image */}
//                 <div className="absolute inset-0">
//                   <img
//                     src={signinImage}
//                     alt=""
//                     aria-hidden="true"
//                     className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
//                   />

//                   {/* Layered overlays */}
//                   <div className="absolute inset-0 bg-gradient-to-b from-[#102318]/95 via-[#172b1d]/75 to-[#101e16]/95" />
//                   <div className="absolute inset-0 bg-gradient-to-tr from-[#80AB5E]/20 via-transparent to-transparent" />
//                 </div>

//                 {/* Decorative effects */}
//                 <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#80AB5E]/25 blur-[90px]" />
//                 <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-[80px]" />

//                 {/* Hero content */}
//                 <div className="relative z-10 flex h-full flex-col px-8 pb-7 pt-10 lg:px-11 lg:pt-12">
//                   {/* Brand pill */}
//                   <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
//                     <Sparkles size={14} className="text-[#c3e5a4]" />
//                     <span className="text-[10px] font-bold tracking-[0.13em] text-white/90">
//                       A BETTER WAY TO SHOP
//                     </span>
//                   </div>

//                   {/* Heading */}
//                   <div className="mt-12 lg:mt-14">
//                     <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#c3e5a4]">
//                       {Shop?.shopName || "WELCOME TO OUR STORE"}
//                     </p>

//                     <h2 className="max-w-md text-4xl font-black leading-[1.08] tracking-tight lg:text-[48px]">
//                       Shopping feels
//                       <br />
//                       better <span className="text-[#b8dc91]">with you.</span>
//                     </h2>

//                     <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
//                       Discover your favourites, enjoy a smoother checkout, and
//                       keep every order close at hand.
//                     </p>
//                   </div>

//                   {/* Benefits */}
//                   <div className="mt-9 space-y-3">
//                     {[
//                       {
//                         icon: ShoppingBag,
//                         title: "Effortless shopping",
//                         description:
//                           "Your favourite products, always within reach.",
//                       },
//                       {
//                         icon: PackageCheck,
//                         title: "Stay in the loop",
//                         description: "Keep track of your orders with ease.",
//                       },
//                       {
//                         icon: Heart,
//                         title: "Made for members",
//                         description:
//                           "Save favourites and enjoy member benefits.",
//                       },
//                     ].map((item, index) => {
//                       const Icon = item.icon;

//                       return (
//                         <motion.div
//                           key={item.title}
//                           initial={{ opacity: 0, x: -15 }}
//                           animate={{ opacity: 1, x: 0 }}
//                           transition={{
//                             delay: 0.15 + index * 0.1,
//                             duration: 0.4,
//                           }}
//                           className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-md"
//                         >
//                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#80AB5E]/25 text-[#c9e8ac]">
//                             <Icon size={19} />
//                           </div>

//                           <div className="min-w-0">
//                             <p className="text-sm font-bold text-white">
//                               {item.title}
//                             </p>
//                             <p className="mt-1 text-[11px] leading-4 text-white/55">
//                               {item.description}
//                             </p>
//                           </div>

//                           <CheckCircle2
//                             size={16}
//                             className="ml-auto shrink-0 text-[#b8dc91]"
//                           />
//                         </motion.div>
//                       );
//                     })}
//                   </div>

//                   {/* Footer */}
//                   <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/15 pt-4">
//                     <p className="text-[10px] font-medium text-white/45">
//                       A simple, secure shopping experience.
//                     </p>

//                     <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#c3e5a4]">
//                       <ShieldCheck size={14} />
//                       Secure account
//                     </div>
//                   </div>
//                 </div>
//               </aside>

//               {/* RIGHT: FORM PANEL */}
//               <main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white">
//                 {/* Mobile header */}
//                 <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-1 py-1 md:hidden">
//                   <div className="flex items-center gap-2.5">
//                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#80AB5E]/10 text-[#63854a]">
//                       <ShoppingBag size={19} />
//                     </span>

//                     <div>
//                       <p className="text-sm font-extrabold text-slate-800">
//                         {Shop?.shopName || "Your Account"}
//                       </p>
//                       <p className="text-[10px] text-slate-400">
//                         Shop with confidence
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Form scroll area */}
//                 <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain custom-scrollbar">
//                   <div className="flex min-h-full w-full flex-col justify-center px-2 py-2 sm:px-8 md:px-9 lg:px-12">
//                     {/* Mobile intro */}
//                     {/* <div className="mb-6 md:hidden">
//                       <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#80AB5E]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#63854a]">
//                         <Sparkles size={12} />
//                         Welcome
//                       </div>

//                       <h2 className="text-2xl font-black tracking-tight text-slate-900">
//                         Your shopping journey starts here.
//                       </h2>

//                       <p className="mt-2 text-sm leading-6 text-slate-500">
//                         Sign in or create an account for a smoother shopping
//                         experience.
//                       </p>
//                     </div> */}

//                     <ClientSignup
//                       signUpToggle={signUpToggle}
//                       setSignUpToggle={setSignUpToggle}
//                       loading={loading}
//                       setLoading={setLoading}
//                     />

//                     {/* Security note */}
//                     <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-[10px] font-medium text-slate-400">
//                       <ShieldCheck size={14} className="text-[#80AB5E]" />
//                       Your information is protected and secure.
//                     </div>
//                   </div>
//                 </div>
//               </main>

//               {/* Loading overlay */}
//               {loading && (
//                 <div className="absolute inset-0 z-[60] flex cursor-wait items-center justify-center bg-white/40 backdrop-blur-[2px]">
//                   <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl">
//                     <span className="h-5 w-5 animate-spin rounded-full border-[2.5px] border-[#80AB5E]/20 border-t-[#63854a]" />
//                     <span className="text-sm font-bold text-slate-700">
//                       Please wait...
//                     </span>
//                   </div>
//                 </div>
//               )}
//             </motion.section>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* 1. Global Headers */}
//       <TopBar Shop={Shop} setSignUpToggle={setSignUpToggle} />
//       <Navbar
//         Shop={Shop}
//         Categories={Categories}
//         setCartOpen={setCartOpen}
//         setSignUpToggle={setSignUpToggle}
//       />

//       {/* 2. Main Dynamic Content (The Outlet) */}
//       <main className="flex-1 max-w-8xl mx-auto space-y-10  w-full pt-[10vh] sm:pt-[14vh]">
//         {children}
//       </main>

//       {/* BottomNavbar */}
//       <div className="block sm:hidden">
//         {isAllowedPage && (
//           <BottomNavbar
//             shopUsername={Shop?.shopUsername}
//             customDomain={Shop?.customDomain}
//             isCustomDomainEnabled={Shop?.isCustomDomainEnabled}
//             // mobileNavbarStyle={mobileNavbarStyle}
//             // themeColors={themeColors}
//             // coreTheme={coreTheme}
//           />
//         )}
//       </div>

//       {/* Cart Sidebar */}
//       <div
//         className={`${cartOpen ? "cartOpen z-999 fixed top-0 right-0" : "cartClose fixed top-0 -right-500 z-0"}`}
//       >
//         <CartSideBar
//           setCartOpen={setCartOpen}
//           Shop={Shop}
//           Categories={Categories}
//           Items={Items}
//           showSuccess={showSuccess}
//           setShowSuccess={setShowSuccess}
//           latestOrder={latestOrder}
//           setLatestOrder={setLatestOrder}
//         />
//       </div>

//       <Footer
//         Shop={Shop}
//         // DynamicStyling={DynamicStyling}
//         Categories={Categories}
//       />
//       {/* 4. Cart Sidebar Overlay */}
//       {/* <CartSideBar cartOpen={cartOpen} setCartOpen={setCartOpen} /> */}
//     </div>
//   );
// };

// export default FreshKartLayout;

import React, { useContext, useState } from "react";
import TopBar from "./Header/TopBar";
import Navbar from "./Header/Navbar";
import Footer from "./Footer";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../../../../../../Context/Global_Context";
import {
  CheckCircle2,
  Heart,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import ClientSignup from "../pages/ClientAuth/SignUp";
// Import other layout items like CartSidebars, Footers, etc.
import signinImage from "../../../../../assets/undraw/client_register.png";
import BottomNavbar from "./Header/BottomNavbar";
import CartSideBar from "../pages/CartSideBarComponents/CartSideBar";
const FreshKartLayout = ({
  Shop,
  Categories,
  Items,
  cartOpen,
  setCartOpen,
  children,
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
    pageLoading,
  } = useContext(AppContext);

  const [loading, setLoading] = useState(false);

  const [showSuccess, setShowSuccess] = useState(false);
  const [latestOrder, setLatestOrder] = useState(null);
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
    path.includes("/top-picks") ||
    path.includes("/view-wishlist");
  return (
    <div className="w-full  min-h-screen bg-white font-sans text-gray-800 flex flex-col relative overflow-x-hidden max-w-8xl">
      {/* Premium Signup / Sign-in Modal */}
      <AnimatePresence>
        {signUpToggle && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/65 p-0 backdrop-blur-md sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget && !loading) {
                setSignUpToggle(false);
              }
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-label="Customer account"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onMouseDown={(e) => e.stopPropagation()}
              className="relative flex h-[100dvh] w-full max-w-6xl overflow-hidden bg-white shadow-2xl sm:h-[min(720px,92dvh)] sm:rounded-md"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => !loading && setSignUpToggle(false)}
                disabled={loading}
                aria-label="Close account popup"
                className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-lg transition duration-300 hover:rotate-90 hover:bg-slate-100 disabled:opacity-50 md:right-5 md:top-5"
              >
                <X size={19} />
              </button>

              {/* LEFT: IMAGE BACKGROUND HERO */}
              <aside className="relative hidden w-[46%] shrink-0 flex-col overflow-hidden bg-[#14251a] text-white md:flex">
                {/* Background image */}
                <div className="absolute inset-0">
                  <img
                    src={signinImage}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
                  />

                  {/* Layered overlays */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#102318]/95 via-[#172b1d]/75 to-[#101e16]/95" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#80AB5E]/20 via-transparent to-transparent" />
                </div>

                {/* Decorative effects */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#80AB5E]/25 blur-[90px]" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-[80px]" />

                {/* Hero content */}
                <div className="relative z-10 flex h-full flex-col px-8 pb-7 pt-10 lg:px-11 lg:pt-12">
                  {/* Brand pill */}
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                    <Sparkles size={14} className="text-[#c3e5a4]" />
                    <span className="text-[10px] font-bold tracking-[0.13em] text-white/90">
                      A BETTER WAY TO SHOP
                    </span>
                  </div>

                  {/* Heading */}
                  <div className="mt-12 lg:mt-14">
                    <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#c3e5a4]">
                      {Shop?.shopName || "WELCOME TO OUR STORE"}
                    </p>

                    <h2 className="max-w-md text-4xl font-black leading-[1.08] tracking-tight lg:text-[48px]">
                      Shopping feels
                      <br />
                      better <span className="text-[#b8dc91]">with you.</span>
                    </h2>

                    <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
                      Discover your favourites, enjoy a smoother checkout, and
                      keep every order close at hand.
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="mt-9 space-y-3">
                    {[
                      {
                        icon: ShoppingBag,
                        title: "Effortless shopping",
                        description:
                          "Your favourite products, always within reach.",
                      },
                      {
                        icon: PackageCheck,
                        title: "Stay in the loop",
                        description: "Keep track of your orders with ease.",
                      },
                      {
                        icon: Heart,
                        title: "Made for members",
                        description:
                          "Save favourites and enjoy member benefits.",
                      },
                    ].map((item, index) => {
                      const Icon = item.icon;

                      return (
                        <motion.div
                          key={item.title}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.15 + index * 0.1,
                            duration: 0.4,
                          }}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-md"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#80AB5E]/25 text-[#c9e8ac]">
                            <Icon size={19} />
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white">
                              {item.title}
                            </p>
                            <p className="mt-1 text-[11px] leading-4 text-white/55">
                              {item.description}
                            </p>
                          </div>

                          <CheckCircle2
                            size={16}
                            className="ml-auto shrink-0 text-[#b8dc91]"
                          />
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Footer */}
                  <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/15 pt-4">
                    <p className="text-[10px] font-medium text-white/45">
                      A simple, secure shopping experience.
                    </p>

                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#c3e5a4]">
                      <ShieldCheck size={14} />
                      Secure account
                    </div>
                  </div>
                </div>
              </aside>

              {/* RIGHT: FORM PANEL */}
              <main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white">
                {/* Mobile header */}
                <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-1 py-1 md:hidden">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#80AB5E]/10 text-[#63854a]">
                      <ShoppingBag size={19} />
                    </span>

                    <div>
                      <p className="text-sm font-extrabold text-slate-800">
                        {Shop?.shopName || "Your Account"}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Shop with confidence
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form scroll area */}
                <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain custom-scrollbar">
                  <div className="flex min-h-full w-full flex-col justify-center px-2 py-2 sm:px-8 md:px-9 lg:px-12">
                    {/* Mobile intro */}
                    {/* <div className="mb-6 md:hidden">
                      <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#80AB5E]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#63854a]">
                        <Sparkles size={12} />
                        Welcome
                      </div>

                      <h2 className="text-2xl font-black tracking-tight text-slate-900">
                        Your shopping journey starts here.
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Sign in or create an account for a smoother shopping
                        experience.
                      </p>
                    </div> */}

                    <ClientSignup
                      signUpToggle={signUpToggle}
                      setSignUpToggle={setSignUpToggle}
                      loading={loading}
                      setLoading={setLoading}
                    />

                    {/* Security note */}
                    <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-[10px] font-medium text-slate-400">
                      <ShieldCheck size={14} className="text-[#80AB5E]" />
                      Your information is protected and secure.
                    </div>
                  </div>
                </div>
              </main>

              {/* Loading overlay */}
              {loading && (
                <div className="absolute inset-0 z-[60] flex cursor-wait items-center justify-center bg-white/40 backdrop-blur-[2px]">
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl">
                    <span className="h-5 w-5 animate-spin rounded-full border-[2.5px] border-[#80AB5E]/20 border-t-[#63854a]" />
                    <span className="text-sm font-bold text-slate-700">
                      Please wait...
                    </span>
                  </div>
                </div>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Global Headers */}
      <TopBar Shop={Shop} setSignUpToggle={setSignUpToggle} />
      <Navbar
        Shop={Shop}
        Categories={Categories}
        setCartOpen={setCartOpen}
        setSignUpToggle={setSignUpToggle}
      />

      {/* 2. Main Dynamic Content (The Outlet) */}
      <main className="flex-1 max-w-8xl mx-auto space-y-10  w-full pt-[10vh] sm:pt-[14vh]">
        {children}
      </main>

      {/* BottomNavbar */}
      <div className="block sm:hidden">
        {isAllowedPage && (
          <BottomNavbar
            shopUsername={Shop?.shopUsername}
            customDomain={Shop?.customDomain}
            isCustomDomainEnabled={Shop?.isCustomDomainEnabled}
            // mobileNavbarStyle={mobileNavbarStyle}
            // themeColors={themeColors}
            // coreTheme={coreTheme}
          />
        )}
      </div>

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

      <Footer
        Shop={Shop}
        // DynamicStyling={DynamicStyling}
        Categories={Categories}
      />
      {/* 4. Cart Sidebar Overlay */}
      {/* <CartSideBar cartOpen={cartOpen} setCartOpen={setCartOpen} /> */}
    </div>
  );
};

export default FreshKartLayout;
