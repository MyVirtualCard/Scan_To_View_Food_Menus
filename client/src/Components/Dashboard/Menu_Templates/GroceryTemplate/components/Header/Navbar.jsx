// import React from "react";
// import { Search, Heart, ShoppingCart, User } from "lucide-react";

// const Navbar = () => {
//   return (
//     <div className="w-full bg-white sticky top-0 z-50 py-0 shadow-sm h-[9vh]">
//       <div className="max-w-7xl mx-auto h-full place-items-center px-4 flex justify-between items-center">
//         {/* Logo */}
//         <div className="text-3xl font-bold text-green-700 tracking-tight flex items-center">
//           Fresh<span className="text-gray-900">Kart</span>
//         </div>

//         {/* Links */}
//         <nav className="hidden md:flex space-x-8 font-medium text-gray-700">
//           <a
//             href="#"
//             className="text-green-700 border-b-2 border-green-700 pb-1"
//           >
//             Home
//           </a>
//           <a href="#" className="hover:text-green-700">
//             Shop
//           </a>
//           <a href="#" className="hover:text-green-700">
//             Categories
//           </a>
//           <a href="#" className="hover:text-green-700">
//             Products
//           </a>
//           <a href="#" className="hover:text-green-700">
//             Offers
//           </a>
//           {/* <a href="#" className="hover:text-green-700">
//             About
//           </a> */}
//         </nav>

//         {/* Actions */}
//         <div className="flex items-center space-x-6">
//           <div className="relative hidden lg:block">
//             <input
//               type="text"
//               placeholder="Search for products..."
//               className="bg-gray-100 text-sm rounded-full py-2.5 pl-5 pr-10 w-64 focus:outline-none focus:ring-1 focus:ring-green-500"
//             />
//             <Search
//               size={18}
//               className="absolute right-4 top-2.5 text-gray-500 cursor-pointer"
//             />
//           </div>
//           <Heart
//             size={24}
//             className="text-gray-700 cursor-pointer hover:text-green-600"
//           />
//           <div className="relative cursor-pointer">
//             <ShoppingCart
//               size={24}
//               className="text-gray-700 hover:text-green-600"
//             />
//             <span className="absolute -top-1 -right-2 bg-green-700 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
//               0
//             </span>
//           </div>
//           <User
//             size={24}
//             className="text-gray-700 cursor-pointer hover:text-green-600"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useContext, useMemo, useState } from "react";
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
  LogIn,
} from "lucide-react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";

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

  // ------------------------------------------------
  // Dynamic Shop Details
  // ------------------------------------------------

  const username = Shop?.shopUsername || Shop?.username || shopUsername || "";

  const shopName = Shop?.shopName || "FreshKart";

  const shopLogo = Shop?.logo?.url || Shop?.logo || Shop?.shopLogo?.url || "";

  const shopType = Shop?.type || Shop?.businessType || "Online Shopping";

  // ------------------------------------------------
  // Theme Configuration
  // ------------------------------------------------

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    themeColors?.primary ||
    "#087443";

  const navBg =
    mobileNavbarStyle?.backgroundColor || themeColors?.navbarBg || "#ffffff";

  const navText = themeColors?.text || "#1f2937";

  const navIcon = themeColors?.iconColor || "#374151";

  const navBorder = themeColors?.borderColor || "#e5e7eb";

  const navHover = themeColors?.hoverText || primaryColor;

  // ------------------------------------------------
  // Domain Configuration
  // ------------------------------------------------

  const hostname =
    typeof window !== "undefined"
      ? window.location.hostname.replace(/^www\./, "").toLowerCase()
      : "";

  const isMainDomain =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "onlineshop4u.in";

  const buildPath = (path = "") => {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;

    if (isMainDomain && username) {
      return `/${username}${cleanPath === "/" ? "" : cleanPath}`;
    }

    return cleanPath;
  };

  // ------------------------------------------------
  // Customer Details
  // ------------------------------------------------

  const isLoggedIn = Boolean(client?._id || client?.id);

  const defaultAddress = useMemo(() => {
    return (
      client?.addresses?.find(
        (address) => address.isDefault && !address.isDeleted,
      ) || client?.addresses?.find((address) => !address.isDeleted)
    );
  }, [client?.addresses]);

  const addressTitle = defaultAddress?.label
    ? `Deliver to ${defaultAddress.label}`
    : "Select Location";

  const addressSubtitle = defaultAddress
    ? [defaultAddress.line2, defaultAddress.city].filter(Boolean).join(", ")
    : "Choose your delivery location";

  // ------------------------------------------------
  // Navigation
  // ------------------------------------------------

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === `/${username}` ||
    location.pathname === `/${username}/`;

  const navLinks = [
    {
      label: "Home",
      path: "",
    },
    {
      label: "Shop",
      path: "/products",
    },
    {
      label: "Categories",
      path: "/categories",
    },
    {
      label: "Offers",
      path: "/top-picks",
    },
  ];

  const isActive = (path) => {
    const target = buildPath(path);

    if (!path) {
      return isHomePage;
    }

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
      if (setOpen) {
        setOpen(!open);
      } else {
        navigate(buildPath("/my-account/profile"));
      }
    } else {
      setSignUpToggle(true);
    }

    setMobileMenu(false);
  };

  const handleSearch = () => {
    navigate(buildPath("/search"));
    setMobileMenu(false);
  };

  const handleWishlist = () => {
    navigate(buildPath(isLoggedIn ? "/view-wishlist" : setSignUpToggle(true)));
  };

  const handleCart = () => {
    navigate(buildPath("/view-cart"));
  };

  // ------------------------------------------------
  // Reusable Components
  // ------------------------------------------------

  const iconButtonClass =
    "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 hover:bg-slate-100";

  const navLinkClass = (path) =>
    `relative whitespace-nowrap text-[13px] font-semibold transition-colors duration-200 ${
      isActive(path) ? "font-bold" : "hover:opacity-100"
    }`;

  return (
    <>
      {/* ================= DESKTOP NAVBAR ================= */}

      <header
        className="fixed top-0 sm:top-[4vh] z-[100] w-full border-b shadow-sm backdrop-blur-xl"
        style={{
          backgroundColor: `${navBg}F5`,
          borderColor: navBorder,
        }}
      >
        <div className="mx-auto flex h-[10vh] max-w-[1440px] items-center justify-between gap-4 px-1 sm:px-5 lg:h-[76px] lg:px-7">
          {/* LOGO / SHOP NAME */}

          <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => goTo("")}
              className="flex min-w-0 items-center gap-1.5 sm:gap-2.5 text-left"
            >
              {shopLogo ? (
                <img
                  src={shopLogo}
                  alt={`${shopName} logo`}
                  className="h-10 w-10 shrink-0 rounded-xl object-contain sm:h-11 sm:w-11"
                />
              ) : (
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white sm:h-11 sm:w-11"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Store size={22} />
                </div>
              )}

              <div className="min-w-0">
                <h1
                  className="max-w-[160px] truncate text-base font-extrabold tracking-tight sm:max-w-[200px] sm:text-lg"
                  style={{ color: navText }}
                >
                  {shopName}
                </h1>

                <p
                  className="truncate text-[9px] font-medium sm:text-[10px]"
                  style={{ color: navIcon, opacity: 0.75 }}
                >
                  {shopType}
                </p>
              </div>
            </button>
          </div>

          {/* DESKTOP NAV LINKS */}

          <nav className="hidden items-center gap-6 xl:flex">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => goTo(link.path)}
                className={navLinkClass(link.path)}
                style={{
                  color: isActive(link.path) ? primaryColor : navText,
                }}
              >
                {link.label}

                {isActive(link.path) && (
                  <span
                    className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full"
                    style={{
                      backgroundColor: primaryColor,
                    }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* RIGHT ACTIONS */}

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* DELIVERY ADDRESS */}

            {isHomePage && isLoggedIn && (
              <button
                type="button"
                onClick={() => navigate(buildPath("/my-account/address"))}
                className="hidden max-w-[185px] items-center gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-slate-100 lg:flex"
              >
                <MapPin
                  size={18}
                  style={{ color: primaryColor }}
                  className="shrink-0"
                />

                <div className="min-w-0">
                  <p
                    className="truncate text-[11px] font-bold"
                    style={{ color: navText }}
                  >
                    {addressTitle}
                  </p>

                  <p className="max-w-[145px] truncate text-[9px] text-slate-500">
                    {addressSubtitle}
                  </p>
                </div>

                <ChevronDown size={13} />
              </button>
            )}

            {/* SEARCH */}

            {/* <button
              type="button"
              onClick={handleSearch}
              aria-label="Search products"
              className={iconButtonClass}
              style={{ color: navIcon }}
            >
              <Search size={20} />
            </button> */}

            {/* WISHLIST */}

            <button
              type="button"
              onClick={handleWishlist}
              aria-label="Wishlist"
              className={iconButtonClass}
              style={{ color: navIcon }}
            >
              <Heart size={20} />

              <span
                className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                style={{ backgroundColor: "#ef4444" }}
              >
                {count || 0}
              </span>
            </button>

            {/* CART */}

            <button
              type="button"
              onClick={handleCart}
              aria-label="Shopping cart"
              className={iconButtonClass}
              style={{ color: navIcon }}
            >
              <ShoppingCart size={20} />

              <span
                className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white"
                style={{
                  backgroundColor: primaryColor,
                }}
              >
                {totalItems || 0}
              </span>
            </button>

            {/* ACCOUNT */}

            <button
              type="button"
              onClick={handleAccount}
              className="sm:ml-1 flex items-center gap-2 rounded-full border p-1 transition hover:bg-slate-50 sm:pl-1.5 sm:pr-3"
              style={{ borderColor: navBorder }}
            >
              {client?.profileImage ? (
                <img
                  src={client.profileImage}
                  alt="Profile"
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  {isLoggedIn ? (
                    <span className="text-xs font-bold">
                      {client?.fullName?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                  ) : (
                    <UserRound size={17} />
                  )}
                </div>
              )}

              <div className="hidden text-left sm:block">
                <p
                  className="max-w-[95px] truncate text-[11px] font-bold"
                  style={{ color: navText }}
                >
                  {isLoggedIn ? client?.fullName || "My Account" : "Login"}
                </p>

                <p className="text-[9px] text-slate-500">
                  {isLoggedIn ? "My Account" : "Sign in"}
                </p>
              </div>
            </button>

            {/* MOBILE MENU */}

            {/* <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 xl:hidden"
              style={{ color: navIcon }}
            >
              {mobileMenu ? <X size={21} /> : <Menu size={21} />}
            </button> */}
          </div>
        </div>

        {/* MOBILE SEARCH BAR */}

        <div className="border-t border-slate-100 px-3 py-2 hidden">
          <button
            type="button"
            onClick={handleSearch}
            className="flex h-10 w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 text-left text-xs text-slate-400"
          >
            <Search size={16} />
            <span>Search {ItemsCountPlaceholder(Shop)} products...</span>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        {mobileMenu && (
          <div className="border-t border-slate-100 bg-white px-4 py-3 shadow-lg xl:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goTo(link.path)}
                  className="rounded-xl px-3 py-3 text-left text-xs font-semibold transition"
                  style={{
                    color: isActive(link.path) ? primaryColor : navText,
                    backgroundColor: isActive(link.path)
                      ? `${primaryColor}12`
                      : "#f8fafc",
                  }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {isLoggedIn && (
              <button
                type="button"
                onClick={() => navigate(buildPath("/my-account/address"))}
                className="mt-3 flex w-full items-center gap-2 rounded-xl bg-slate-50 p-3 text-left"
              >
                <MapPin size={17} style={{ color: primaryColor }} />

                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800">
                    {addressTitle}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">
                    {addressSubtitle}
                  </p>
                </div>
              </button>
            )}
          </div>
        )}
      </header>

      {/* HEADER END */}
    </>
  );
};

// Helper for search placeholder
const ItemsCountPlaceholder = (Shop) => {
  return Shop?.productCount || "our";
};

export default Navbar;
