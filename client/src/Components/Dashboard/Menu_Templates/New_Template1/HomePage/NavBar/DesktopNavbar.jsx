import React, { useContext, useEffect, useState } from "react";
import {
  MapPin,
  ChevronDown,
  Search,
  Clock3,
  Milk,
  Headphones,
  BadgePercent,
  Pill,
  Salad,
  LogIn,
  Heart,
  ShoppingBag,
  UserRound,
  User2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useLocation, useParams } from "react-router-dom";
const DesktopNavbar = ({
  Shop,
  open,
  setOpen,
  sideMenuToggle,
  setSideMenuToggle,
  Categories,
  isShopBasePage,
  cartOpen,
  setCartOpen,
  Items,
  mobileNavbarStyle,
  themeColors,
  coreTheme
}) => {
  let { totalItems, backendUrl, client, setClient, count } =
    useContext(AppContext);
 
      const isLoggedIn = true; 

  let navigate = useNavigate();


const location = useLocation();
const { shopUsername } = useParams();

const isHomePage =
  location.pathname === "/" ||
  location.pathname === `/${shopUsername}`;
const pathname = location.pathname.replace(/\/+$/, "") || "/";

const isShopHomePage =
  pathname === "/" || (shopUsername && pathname === `/${shopUsername}`);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "localhost" || hostname === "onlineshop4u.in";

  const homePath = isMainDomain ? `/${Shop?.shopUsername || ""}` : "";

  const buildPath = (path = "") => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    if (isMain) {
      return `/${Shop?.shopUsername}${path}`;
    }

    return path || "/";
  };
  const defaultAddress =
  client?.addresses?.find((addr) => addr.isDefault && !addr.isDeleted) ||
  client?.addresses?.[0];

const addressTitle = defaultAddress?.label
  ? `Deliver to ${defaultAddress.label}`
  : "Select Location";

const addressSubtitle = defaultAddress
  ? [defaultAddress.line2, defaultAddress.city].filter(Boolean).join(", ")
  : "Location helps us show availability";

  const [showSearch, setShowSearch] = useState(true);
const [lastScrollY, setLastScrollY] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 50) {
      // scrolling DOWN → hide
      setShowSearch(false);
    } else {
      // scrolling UP → show
      setShowSearch(true);
    }

    setLastScrollY(currentScrollY);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, [lastScrollY]);
const navBg = mobileNavbarStyle?.backgroundColor || "#ffffff";
const navText = themeColors?.text || "#111827";
const navIcon = themeColors?.iconColor || "#374151";
const navHover = themeColors?.hoverText || "#16a34a";
const navBorder = themeColors?.borderColor || "#e5e7eb";
  return (
<>
{/* DESKTOP HEADER */}
<div
  className="hidden lg:block w-full  z-999 border-b backdrop-blur-md fixed top-0 left-0 h-[10vh]"
  style={{
    backgroundColor: navBg + "f2", // glass effect
    borderColor: navBorder,
  }}
>
  <div className="max-w-8xl mx-auto px-6 py-3 flex items-center justify-between">

    {/* LEFT */}
    <div className="flex items-center gap-6 min-w-[250px]">
        <div className="flex flex-col place-items-start justify-center">
  <h1
        onClick={() => navigate(buildPath())}
        className="text-xl font-bold cursor-pointer tracking-tight transition"
        style={{ color: navText }}
      >
        {Shop?.shopName}
      </h1>
      <small    style={{ color: navIcon }}>
        {Shop?.type}
      </small>
        </div>
    

      {isShopHomePage && (
        <div
          onClick={() => navigate(`/${Shop?.shopUsername}/my-account/address`)}
          className="flex flex-col cursor-pointer group"
        >
          <div
            className="flex items-center gap-1 text-sm font-medium transition"
            style={{ color: navText }}
          >
            <MapPin className="w-4 h-4" style={{ color: navIcon }} />
            <span className="truncate max-w-[180px] group-hover:underline">
              {addressTitle}
            </span>
            <ChevronDown className="w-4 h-4" style={{ color: navIcon }} />
          </div>

          <span
            className="text-xs truncate max-w-[200px]"
            style={{ color: navText, opacity: 0.7 }}
          >
            {addressSubtitle}
          </span>
        </div>
      )}
    </div>

    {/* CENTER SEARCH */}
{isHomePage && (
  <div className="flex-1 max-w-xl mx-6 relative">
    <div className="relative">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
        style={{ color: navIcon }}
      />

      <input
        type="text"
        placeholder={`Search ${Items.length}+ products`}
        onFocus={() => navigate(`/${shopUsername}/search`)}
        onClick={() => navigate(`/${shopUsername}/search`)}
        className="w-full h-11 rounded-full pl-10 pr-4 text-sm outline-none transition-all duration-300 relative"
        style={{
          backgroundColor: themeColors?.searchBg || "#f9fafb",
          color: themeColors?.searchText || "#111",
          border: `1px solid ${navBorder}`,
        }}
        onBlur={(e) => (e.target.style.boxShadow = "none")}
      />
    </div>
  </div>
)}

    {/* RIGHT */}
    <div className="flex items-center gap-6">

      {!isLoggedIn ? (
        <button
          className="flex items-center gap-2 text-sm font-medium transition"
          style={{ color: navText }}
          onMouseEnter={(e) => (e.currentTarget.style.color = navHover)}
          onMouseLeave={(e) => (e.currentTarget.style.color = navText)}
        >
          <LogIn className="w-4 h-4" style={{ color: navIcon }} />
          Login
        </button>
      ) : (
        <>
          {/* WISHLIST */}
          <button
            onClick={() => navigate(buildPath("/view-wishlist"))}
            className="relative transition"
            style={{ color: navIcon }}
            onMouseEnter={(e) => (e.currentTarget.style.color = navHover)}
            onMouseLeave={(e) => (e.currentTarget.style.color = navIcon)}
          >
            <Heart className="text-xl" />
            <span className="absolute -top-2 -right-2 text-[10px] bg-red-500 text-white w-4 h-4 flex items-center justify-center rounded-full">
              {count || 0}
            </span>
          </button>

          {/* CART */}
          <button
            onClick={() => navigate(buildPath("/view-cart"))}
            className="relative transition"
            style={{ color: navIcon }}
            onMouseEnter={(e) => (e.currentTarget.style.color = navHover)}
            onMouseLeave={(e) => (e.currentTarget.style.color = navIcon)}
          >
            <ShoppingBag className="text-xl" />
            <span
              className="absolute -top-2 -right-2 text-[10px] w-4 h-4 flex items-center justify-center rounded-full"
              style={{
                backgroundColor: navHover,
                color: themeColors?.badgeText || "#fff",
              }}
            >
              {totalItems || 0}
            </span>
          </button>

          {/* USER */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3"
          >
            {client?.profileImage ? (
              <img
                src={client.profileImage}
                className="w-9 h-9 rounded-full object-cover border"
                style={{ borderColor: navBorder }}
              />
            ) : (
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-semibold"
                style={{
                  background: `linear-gradient(135deg, ${navHover}, ${navText})`,
                  color: 'gray',
                }}
              >
                {client?.fullName?.charAt(0) || <User2/>} 
              </div>
            )}

            <div className="text-left hidden xl:block">
              <p
                className="text-sm font-semibold"
                style={{ color: navText }}
              >
                {client?.fullName}
              </p>
              <p
                className="text-xs"
                style={{ color: navText, opacity: 0.9 }}
              >
                My Account
              </p>
            </div>
          </button>
        </>
      )}
    </div>
  </div>
</div>
</>
  );
};

export default DesktopNavbar;
