// import React, { useContext, useMemo, useState } from "react";
// import {
//   Search,
//   Heart,
//   ShoppingCart,
//   UserRound,
//   MapPin,
//   ChevronDown,
//   Menu,
//   X,
//   Store,
//   LogIn,
// } from "lucide-react";
// import { useNavigate, useLocation, useParams } from "react-router-dom";
// import { AppContext } from "../../../../../../../Context/Global_Context";

// const Navbar = ({
//   Shop = {},
//   DynamicStyling,
//   themeColors,
//   mobileNavbarStyle,
//   open,
//   setOpen,
//   setSignUpToggle,
// }) => {
//   const { totalItems = 0, client, count = 0 } = useContext(AppContext);

//   const navigate = useNavigate();
//   const location = useLocation();
//   const { shopUsername } = useParams();

//   const [mobileMenu, setMobileMenu] = useState(false);

//   // ------------------------------------------------
//   // Dynamic Shop Details
//   // ------------------------------------------------

//   const username = Shop?.shopUsername || Shop?.username || shopUsername || "";

//   const shopName = Shop?.shopName || "FreshKart";

//   const shopLogo = Shop?.logo?.url || Shop?.logo || Shop?.shopLogo?.url || "";

//   const shopType = Shop?.type || Shop?.businessType || "Online Shopping";

//   // ------------------------------------------------
//   // Theme Configuration
//   // ------------------------------------------------

//   const primaryColor =
//     DynamicStyling?.topNavbar?.navbarStyle?.primary ||
//     DynamicStyling?.primary ||
//     themeColors?.primary ||
//     "#087443";

//   const navBg =
//     mobileNavbarStyle?.backgroundColor || themeColors?.navbarBg || "#ffffff";

//   const navText = themeColors?.text || "#1f2937";

//   const navIcon = themeColors?.iconColor || "#4c4c4c";

//   const navBorder = themeColors?.borderColor || "#e5e7eb";

//   const navHover = themeColors?.hoverText || primaryColor;

//   // ------------------------------------------------
//   // Domain Configuration
//   // ------------------------------------------------

//   const hostname =
//     typeof window !== "undefined"
//       ? window.location.hostname.replace(/^www\./, "").toLowerCase()
//       : "";

//   const isMainDomain =
//     hostname === "localhost" ||
//     hostname === "127.0.0.1" ||
//     hostname === "onlineshop4u.in";

//   const buildPath = (path = "") => {
//     const cleanPath = path.startsWith("/") ? path : `/${path}`;

//     if (isMainDomain && username) {
//       return `/${username}${cleanPath === "/" ? "" : cleanPath}`;
//     }

//     return cleanPath;
//   };

//   // ------------------------------------------------
//   // Customer Details
//   // ------------------------------------------------

//   const isLoggedIn = Boolean(client?._id || client?.id);

//   const defaultAddress = useMemo(() => {
//     return (
//       client?.addresses?.find(
//         (address) => address.isDefault && !address.isDeleted,
//       ) || client?.addresses?.find((address) => !address.isDeleted)
//     );
//   }, [client?.addresses]);

//   const addressTitle = defaultAddress?.label
//     ? `Deliver to ${defaultAddress.label}`
//     : "Select Location";

//   const addressSubtitle = defaultAddress
//     ? [defaultAddress.line2, defaultAddress.city].filter(Boolean).join(", ")
//     : "Choose your delivery location";

//   // ------------------------------------------------
//   // Navigation
//   // ------------------------------------------------

//   const isHomePage =
//     location.pathname === "/" ||
//     location.pathname === `/${username}` ||
//     location.pathname === `/${username}/`;

//   const navLinks = [
//     {
//       label: "Home",
//       path: "",
//     },
//     {
//       label: "Shop",
//       path: "/products",
//     },
//     {
//       label: "Categories",
//       path: "/categories",
//     },
//     {
//       label: "Offers",
//       path: "/top-picks",
//     },
//   ];

//   const isActive = (path) => {
//     const target = buildPath(path);

//     if (!path) {
//       return isHomePage;
//     }

//     return (
//       location.pathname === target || location.pathname.startsWith(`${target}/`)
//     );
//   };

//   const goTo = (path) => {
//     navigate(buildPath(path));
//     setMobileMenu(false);
//   };

//   const handleAccount = () => {
//     if (isLoggedIn) {
//       if (setOpen) {
//         setOpen(!open);
//       } else {
//         navigate(buildPath("/my-account/profile"));
//       }
//     } else {
//       setSignUpToggle(true);
//     }

//     setMobileMenu(false);
//   };

//   const handleSearch = () => {
//     navigate(buildPath("/search"));
//     setMobileMenu(false);
//   };

//   const handleWishlist = () => {
//     navigate(buildPath(isLoggedIn ? "/view-wishlist" : setSignUpToggle(true)));
//   };

//   const handleCart = () => {
//     navigate(buildPath("/view-cart"));
//   };

//   // ------------------------------------------------
//   // Reusable Components
//   // ------------------------------------------------

//   const iconButtonClass =
//     "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 hover:bg-slate-100";

//   const navLinkClass = (path) =>
//     `relative whitespace-nowrap text-[13px] font-semibold transition-colors duration-200 ${
//       isActive(path) ? "font-bold" : "hover:opacity-100"
//     }`;

//   return (
//     <>
//       {/* ================= DESKTOP NAVBAR ================= */}

//       <header
//         className="fixed top-0 sm:top-[4vh] z-[100] w-full border-b shadow-xl backdrop-blur-xl"
//         style={{
//           backgroundColor: `${navBg}F5`,
//           borderColor: navBorder,
//         }}
//       >
//         <div className="mx-auto flex h-[10vh] max-w-[1440px] items-center justify-between gap-4 px-1 sm:px-5 lg:h-[76px] lg:px-7">
//           {/* LOGO / SHOP NAME */}

//           <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5">
//             <button
//               type="button"
//               onClick={() => goTo("")}
//               className="flex min-w-0 items-center gap-1.5 sm:gap-2.5 text-left"
//             >
//               {shopLogo ? (
//                 <img
//                   src={shopLogo}
//                   alt={`${shopName} logo`}
//                   className="h-10 w-10 shrink-0 rounded-xl object-contain sm:h-11 sm:w-11"
//                 />
//               ) : (
//                 <div
//                   className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white sm:h-11 sm:w-11"
//                   style={{ backgroundColor: primaryColor }}
//                 >
//                   <Store size={22} />
//                 </div>
//               )}

//               <div className="min-w-0">
//                 <h1
//                   className="max-w-[160px] truncate text-base font-extrabold tracking-tight sm:max-w-[200px] sm:text-lg"
//                   style={{ color: navText }}
//                 >
//                   {shopName}
//                 </h1>

//                 <p
//                   className="truncate text-[9px] font-medium sm:text-[12px]"
//                   style={{ color: navIcon, opacity: 1 }}
//                 >
//                   {shopType}
//                 </p>
//               </div>
//             </button>
//           </div>

//           {/* DESKTOP NAV LINKS */}

//           <nav className="hidden items-center gap-6 xl:flex">
//             {navLinks.map((link) => (
//               <button
//                 type="button"
//                 key={link.label}
//                 onClick={() => goTo(link.path)}
//                 className={navLinkClass(link.path)}
//                 style={{
//                   color: isActive(link.path) ? primaryColor : navText,
//                 }}
//               >
//                 {link.label}

//                 {isActive(link.path) && (
//                   <span
//                     className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full"
//                     style={{
//                       backgroundColor: primaryColor,
//                     }}
//                   />
//                 )}
//               </button>
//             ))}
//           </nav>

//           {/* RIGHT ACTIONS */}

//           <div className="flex shrink-0 items-center gap-1 sm:gap-2">
//             {/* DELIVERY ADDRESS */}

//             {isHomePage && isLoggedIn && (
//               <button
//                 type="button"
//                 onClick={() => navigate(buildPath("/my-account/address"))}
//                 className="hidden max-w-[185px] items-center gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-slate-100 lg:flex"
//               >
//                 <MapPin
//                   size={18}
//                   style={{ color: primaryColor }}
//                   className="shrink-0"
//                 />

//                 <div className="min-w-0">
//                   <p
//                     className="truncate text-[11px] font-bold"
//                     style={{ color: navText }}
//                   >
//                     {addressTitle}
//                   </p>

//                   <p className="max-w-[145px] truncate text-[9px] text-slate-500">
//                     {addressSubtitle}
//                   </p>
//                 </div>

//                 <ChevronDown size={13} />
//               </button>
//             )}

//             {/* SEARCH */}

//             {/* <button
//               type="button"
//               onClick={handleSearch}
//               aria-label="Search products"
//               className={iconButtonClass}
//               style={{ color: navIcon }}
//             >
//               <Search size={20} />
//             </button> */}

//             {/* WISHLIST */}

//             <button
//               type="button"
//               onClick={handleWishlist}
//               aria-label="Wishlist"
//               className={iconButtonClass}
//               style={{ color: navIcon }}
//             >
//               <Heart size={20} />

//               <span
//                 className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
//                 style={{ backgroundColor: "#ef4444" }}
//               >
//                 {count || 0}
//               </span>
//             </button>

//             {/* CART */}

//             <button
//               type="button"
//               onClick={handleCart}
//               aria-label="Shopping cart"
//               className={iconButtonClass}
//               style={{ color: navIcon }}
//             >
//               <ShoppingCart size={20} />

//               <span
//                 className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
//                 style={{
//                   backgroundColor: primaryColor,
//                 }}
//               >
//                 {totalItems || 0}
//               </span>
//             </button>

//             {/* ACCOUNT */}

//             <button
//               type="button"
//               onClick={handleAccount}
//               className="sm:ml-1 flex items-center gap-2 rounded-full border p-1 transition hover:bg-slate-50 sm:pl-1.5 sm:pr-3"
//               style={{ borderColor: navBorder }}
//             >
//               {client?.profileImage ? (
//                 <img
//                   src={client.profileImage}
//                   alt="Profile"
//                   className="h-8 w-8 rounded-full object-cover"
//                 />
//               ) : (
//                 <div
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-white"
//                   style={{ backgroundColor: primaryColor }}
//                 >
//                   {isLoggedIn ? (
//                     <span className="text-xs font-bold">
//                       {client?.fullName?.charAt(0)?.toUpperCase() || "U"}
//                     </span>
//                   ) : (
//                     <UserRound size={17} />
//                   )}
//                 </div>
//               )}

//               <div className="hidden text-left sm:block">
//                 <p
//                   className="max-w-[95px] truncate text-[11px] font-bold"
//                   style={{ color: navText }}
//                 >
//                   {isLoggedIn ? client?.fullName || "My Account" : "Login"}
//                 </p>

//                 <p className="text-[9px] text-slate-500">
//                   {isLoggedIn ? "My Account" : "Sign in"}
//                 </p>
//               </div>
//             </button>

//             {/* MOBILE MENU */}

//             {/* <button
//               type="button"
//               onClick={() => setMobileMenu(!mobileMenu)}
//               aria-label="Toggle navigation"
//               className="ml-1 flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 xl:hidden"
//               style={{ color: navIcon }}
//             >
//               {mobileMenu ? <X size={21} /> : <Menu size={21} />}
//             </button> */}
//           </div>
//         </div>

//         {/* MOBILE SEARCH BAR */}

//         <div className="border-t border-slate-100 px-3 py-2 hidden">
//           <button
//             type="button"
//             onClick={handleSearch}
//             className="flex h-10 w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 text-left text-xs text-slate-400"
//           >
//             <Search size={16} />
//             <span>Search {ItemsCountPlaceholder(Shop)} products...</span>
//           </button>
//         </div>

//         {/* MOBILE NAVIGATION */}

//         {mobileMenu && (
//           <div className="border-t border-slate-100 bg-white px-4 py-3 shadow-lg xl:hidden">
//             <nav className="grid grid-cols-2 gap-2">
//               {navLinks.map((link) => (
//                 <button
//                   key={link.label}
//                   type="button"
//                   onClick={() => goTo(link.path)}
//                   className="rounded-xl px-3 py-3 text-left text-xs font-semibold transition"
//                   style={{
//                     color: isActive(link.path) ? primaryColor : navText,
//                     backgroundColor: isActive(link.path)
//                       ? `${primaryColor}12`
//                       : "#f8fafc",
//                   }}
//                 >
//                   {link.label}
//                 </button>
//               ))}
//             </nav>

//             {isLoggedIn && (
//               <button
//                 type="button"
//                 onClick={() => navigate(buildPath("/my-account/address"))}
//                 className="mt-3 flex w-full items-center gap-2 rounded-xl bg-slate-50 p-3 text-left"
//               >
//                 <MapPin size={17} style={{ color: primaryColor }} />

//                 <div className="min-w-0">
//                   <p className="text-xs font-bold text-slate-800">
//                     {addressTitle}
//                   </p>
//                   <p className="truncate text-[10px] text-slate-500">
//                     {addressSubtitle}
//                   </p>
//                 </div>
//               </button>
//             )}
//           </div>
//         )}
//       </header>

//       {/* HEADER END */}
//     </>
//   );
// };

// // Helper for search placeholder
// const ItemsCountPlaceholder = (Shop) => {
//   return Shop?.productCount || "our";
// };

// export default Navbar;

import React, { useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Store,
  Sparkles,
  Shirt,
  ArrowRight,
} from "lucide-react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";

/**
 * Fashion storefront navbar.
 * Keeps the original AppContext, shop routing, account drawer, sign-up,
 * wishlist, cart and delivery-address integrations.
 * The existing TopBar is assumed to be fixed above this navbar.
 */
const Navbar = ({
  Shop = {},
  DynamicStyling,
  themeColors,
  mobileNavbarStyle,
  open,
  setOpen,
  setSignUpToggle,
}) => {
  const { totalItems = 0, client, count = 0 } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { shopUsername } = useParams();
  const [mobileMenu, setMobileMenu] = useState(false);

  // Shop details
  const username = Shop?.shopUsername || Shop?.username || shopUsername || "";
  const shopName = Shop?.shopName || "STUDIO";
  const rawLogo = Shop?.logo;
  const shopLogo =
    (typeof rawLogo === "string" ? rawLogo : rawLogo?.url) ||
    Shop?.shopLogo?.url ||
    "";

  // Fashion palette: blush, rose, warm white and charcoal.
  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    "#B84C68";
  const navBg =
    mobileNavbarStyle?.backgroundColor || themeColors?.navbarBg || "#FFF9FA";
  const navText = themeColors?.text || "#272126";
  const navIcon = themeColors?.iconColor || "#55434A";
  const navBorder = themeColors?.borderColor || "#F2DCE3";
  const softPink = "#FCE7EC";
  const mutedText = "#8A6D78";

  // Username routing on the platform domain.
  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";
  const isMainDomain = ["localhost", "127.0.0.1", "onlineshop4u.in"].includes(
    hostname,
  );

  const buildPath = (path = "") => {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    if (isMainDomain && username) {
      return `/${username}${cleanPath === "/" ? "" : cleanPath}`;
    }
    return cleanPath;
  };

  const isLoggedIn = Boolean(client?._id || client?.id);
  const defaultAddress = useMemo(
    () =>
      client?.addresses?.find(
        (address) => address.isDefault && !address.isDeleted,
      ) || client?.addresses?.find((address) => !address.isDeleted),
    [client?.addresses],
  );

  const addressTitle = defaultAddress?.label
    ? `Deliver to ${defaultAddress.label}`
    : "Select Location";
  const addressSubtitle = defaultAddress
    ? [defaultAddress.line2, defaultAddress.city].filter(Boolean).join(", ")
    : "Choose delivery location";

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === `/${username}` ||
    location.pathname === `/${username}/`;

  const navLinks = [
    { label: "Home", path: "", icon: Store },
    { label: "Shop", path: "/products", icon: Shirt },
    { label: "Collections", path: "/categories", icon: Sparkles },
    { label: "Offers", path: "/top-picks", icon: ArrowRight },
  ];

  const isActive = (path) => {
    const target = buildPath(path);
    if (!path) return isHomePage;
    return (
      location.pathname === target || location.pathname.startsWith(`${target}/`)
    );
  };

  const goTo = (path) => {
    navigate(buildPath(path));
    setMobileMenu(false);
  };

  const handleAccount = () => {
    if (isLoggedIn) {
      if (typeof setOpen === "function") {
        setOpen(!open);
      } else {
        navigate(buildPath("/my-account/profile"));
      }
    } else if (typeof setSignUpToggle === "function") {
      setSignUpToggle(true);
    }
    setMobileMenu(false);
  };

  const handleSearch = () => goTo("/search");

  const handleWishlist = () => {
    if (isLoggedIn) {
      goTo("/view-wishlist");
    } else if (typeof setSignUpToggle === "function") {
      setSignUpToggle(true);
      setMobileMenu(false);
    }
  };

  const handleCart = () => goTo("/view-cart");

  const iconButtonClass =
    "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 hover:bg-[#FCE7EC] active:scale-95 sm:h-10 sm:w-10";
  const badgeClass =
    "absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-extrabold leading-none text-white";

  return (
    <header
      className="fixed inset-x-0 top-[4vh] z-[100] w-full border-b shadow-[0_4px_22px_rgba(80,30,48,0.06)] backdrop-blur-xl sm:top-[4vh]"
      style={{ backgroundColor: navBg, borderColor: navBorder }}
    >
      {/* Main row */}
      <div className="mx-auto flex h-[10vh] max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-[10vh] sm:px-5 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => goTo("")}
          className="flex min-w-0 shrink-0 items-center gap-2 text-left sm:gap-2.5"
          aria-label={`Go to ${shopName} home`}
        >
          {shopLogo ? (
            <img
              src={shopLogo}
              alt={`${shopName} logo`}
              className="h-9 w-9 shrink-0 rounded-lg object-contain sm:h-10 sm:w-10"
            />
          ) : (
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white sm:h-10 sm:w-10"
              style={{ backgroundColor: primaryColor }}
            >
              <Store size={19} />
            </span>
          )}
          <span className="min-w-0">
            <span
              className="block max-w-[115px] truncate text-[15px] font-black uppercase tracking-[0.16em] sm:max-w-[190px] sm:text-lg"
              style={{ color: navText }}
            >
              {shopName}
            </span>
            <span
              className="hidden truncate text-[9px] font-medium tracking-[0.08em] sm:block sm:text-[10px]"
              style={{ color: mutedText }}
            >
              WOMEN&apos;S FASHION
            </span>
          </span>
        </button>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => goTo(link.path)}
              className="relative whitespace-nowrap py-2 text-[12px] font-semibold transition-colors xl:text-[13px]"
              style={{ color: isActive(link.path) ? primaryColor : navText }}
            >
              {link.label}
              {isActive(link.path) && (
                <span
                  className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full"
                  style={{ backgroundColor: primaryColor }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Search, wishlist, cart and account */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          {isHomePage && isLoggedIn && (
            <button
              type="button"
              onClick={() => navigate(buildPath("/my-account/address"))}
              className="hidden max-w-[170px] items-center gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-[#FCE7EC] xl:flex"
            >
              <MapPin size={17} style={{ color: primaryColor }} />
              <span className="min-w-0">
                <span
                  className="block truncate text-[10px] font-bold"
                  style={{ color: navText }}
                >
                  {addressTitle}
                </span>
                <span
                  className="block max-w-[130px] truncate text-[9px]"
                  style={{ color: mutedText }}
                >
                  {addressSubtitle}
                </span>
              </span>
              <ChevronDown size={12} style={{ color: mutedText }} />
            </button>
          )}

          <button
            type="button"
            onClick={handleSearch}
            aria-label="Search products"
            className={iconButtonClass}
            style={{ color: navIcon }}
          >
            <Search size={18} strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={handleWishlist}
            aria-label="Wishlist"
            className={iconButtonClass}
            style={{ color: navIcon }}
          >
            <Heart size={18} strokeWidth={1.8} />
            <span
              className={badgeClass}
              style={{ backgroundColor: primaryColor }}
            >
              {count || 0}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCart}
            aria-label="Shopping cart"
            className={iconButtonClass}
            style={{ color: navIcon }}
          >
            <ShoppingCart size={18} strokeWidth={1.8} />
            <span className={badgeClass} style={{ backgroundColor: "#272126" }}>
              {totalItems || 0}
            </span>
          </button>

          <button
            type="button"
            onClick={handleAccount}
            aria-label={isLoggedIn ? "My account" : "Sign in"}
            className="ml-0.5 flex h-9 items-center gap-1.5 rounded-full border p-1 transition hover:bg-[#FCE7EC] sm:ml-1 sm:h-10 sm:gap-2 sm:pl-1.5 sm:pr-2.5"
            style={{ borderColor: navBorder }}
          >
            {client?.profileImage ? (
              <img
                src={client.profileImage}
                alt="Profile"
                className="h-7 w-7 rounded-full object-cover sm:h-8 sm:w-8"
              />
            ) : (
              <span
                className="grid h-7 w-7 place-items-center rounded-full text-white sm:h-8 sm:w-8"
                style={{ backgroundColor: primaryColor }}
              >
                {isLoggedIn ? (
                  <span className="text-[11px] font-bold">
                    {client?.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                ) : (
                  <UserRound size={15} />
                )}
              </span>
            )}
            <span className="hidden text-left sm:block">
              <span
                className="block max-w-[85px] truncate text-[10px] font-bold"
                style={{ color: navText }}
              >
                {isLoggedIn ? client?.fullName || "My Account" : "Login"}
              </span>
              <span className="block text-[9px]" style={{ color: mutedText }}>
                {isLoggedIn ? "Account" : "Sign in"}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenu((value) => !value)}
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenu}
            className="ml-0.5 grid h-9 w-9 place-items-center rounded-full transition hover:bg-[#FCE7EC] lg:hidden sm:ml-1 sm:h-10 sm:w-10"
            style={{ color: navIcon }}
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      {/* <div
        className="border-t px-3 py-2 lg:hidden"
        style={{ borderColor: navBorder }}
      >
        <button
          type="button"
          onClick={handleSearch}
          className="flex h-9 w-full items-center gap-2 rounded-full border px-3.5 text-left text-[11px]"
          style={{
            borderColor: navBorder,
            backgroundColor: "#FFFFFF",
            color: mutedText,
          }}
        >
          <Search size={15} />
          <span>Search dresses, tops, collections...</span>
        </button>
      </div> */}

      {/* Horizontal fashion categories on mobile */}
      {/* <div
        className="flex gap-5 overflow-x-auto border-t px-4 py-2 hide-scrollbar lg:hidden"
        style={{ borderColor: navBorder }}
      >
        {[
          { label: "New In", path: "/products" },
          { label: "Dresses", path: "/categories" },
          { label: "Western Wear", path: "/categories" },
          { label: "Ethnic Wear", path: "/categories" },
          { label: "Sale", path: "/top-picks" },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => goTo(item.path)}
            className="shrink-0 whitespace-nowrap text-[10px] font-semibold"
            style={{ color: item.label === "Sale" ? "#C93652" : navText }}
          >
            {item.label}
          </button>
        ))}
      </div> */}

      {/* Mobile menu panel */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -5 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t lg:hidden"
            style={{ borderColor: navBorder, backgroundColor: navBg }}
          >
            <div className="grid grid-cols-2 gap-2 px-4 py-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => goTo(link.path)}
                    className="flex items-center gap-2 rounded-xl px-3 py-3 text-left text-xs font-semibold transition"
                    style={{
                      color: isActive(link.path) ? primaryColor : navText,
                      backgroundColor: isActive(link.path)
                        ? softPink
                        : "#FFFFFF",
                    }}
                  >
                    <Icon size={15} />
                    {link.label}
                  </button>
                );
              })}
            </div>

            {isLoggedIn && (
              <button
                type="button"
                onClick={() => goTo("/my-account/address")}
                className="mx-4 mb-3 flex w-[calc(100%-2rem)] items-center gap-2 rounded-xl p-3 text-left"
                style={{ backgroundColor: softPink }}
              >
                <MapPin size={16} style={{ color: primaryColor }} />
                <span className="min-w-0">
                  <span
                    className="block text-xs font-bold"
                    style={{ color: navText }}
                  >
                    {addressTitle}
                  </span>
                  <span
                    className="block truncate text-[10px]"
                    style={{ color: mutedText }}
                  >
                    {addressSubtitle}
                  </span>
                </span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
