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
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useLocation, useParams } from "react-router-dom";
import { OffersProductCard } from "../../ProductCardDesigns/OffersProductCard";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

const MobileTopNavbar = ({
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
  let { totalItems, backendUrl, client, setClient, count,setPageLoading,pageLoading } =
    useContext(AppContext);
 
      const isLoggedIn = true; 

  let navigate = useNavigate();
const [searchTerm, setSearchTerm] = useState("");

const location = useLocation();
const { shopUsername } = useParams();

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
const filteredItems = Items.filter((item) => {
  const search = searchTerm.toLowerCase().trim();

  return (
    item.itemName?.toLowerCase().includes(search) ||
    item.productName?.toLowerCase().includes(search) ||
    item.categoryName?.toLowerCase().includes(search) ||
    item.description?.toLowerCase().includes(search)
  );
});


useEffect(() => {
  NProgress.done();
}, []);

const handleNavigate = () => {
  const path = buildPath();

  // Don't show loading if already on the same page
  if (location.pathname === path) return;

  NProgress.start();
  navigate(path);
};

  return (
  <div className="w-full min-w-screen  mx-auto fixed top-0 left-0 right-0 z-[900] min-h-[10vh] ">
  <header
    style={mobileNavbarStyle}
    className=" min-h-[10vh] px-2 "
  >
    <div className="px-0 min-h-[10vh] ">
      <div className="flex items-center justify-between gap-2 place-items-center min-h-[10vh]">
        <div className="min-w-0">
      <h1
  onClick={handleNavigate}
  className="truncate text-lg font-bold leading-tight cursor-pointer"
  style={{ color: themeColors.text }}
>
  {Shop?.shopName}
</h1>

          {!isShopHomePage && (
            <small style={{ color: themeColors.text, opacity: 0.8 }} className="text-[12px]">
              {Shop?.type}
            </small>
          )}

          {isShopHomePage && (
      <button
  type="button"
  onClick={() =>
    navigate(`/${Shop?.shopUsername}/my-account/address`),
    NProgress.start()
  }
  className="mt-1 flex flex-col items-start text-left w-full"
>
  <div
    className="flex items-center gap-1 text-xs font-medium"
    style={{ color: themeColors.text }}
  >
    <MapPin
      className="w-3 h-3 flex-shrink-0"
      style={{ color: themeColors.iconColor }}
    />

    <span className="truncate max-w-[140px]">
      {addressTitle}
    </span>

    <ChevronDown
      className="w-3 h-3 flex-shrink-0"
      style={{ color: themeColors.iconColor }}
    />
  </div>

  <p
    className="text-[10px] truncate max-w-[170px]"
    style={{
      color: themeColors.text,
      opacity: 0.7,
    }}
  >
    {addressSubtitle}
  </p>
</button>
          )}
        </div>

        <div className="shrink-0 px-0 py-1.5">
          <div className="flex items-center justify-end h-full my-auto place-items-center flex-4 gap-6 relative">
            {!isLoggedIn && (
              <button
                className="flex items-center gap-1 text-sm font-medium transition-colors"
                style={{ color: themeColors.hoverText }}
              >
                <LogIn className="w-4 h-4" style={{ color: themeColors.iconColor }} />
                Login / Signup
              </button>
            )}

            {isLoggedIn && (
        <div className="flex items-center gap-4">
             <button
  onClick={() => {navigate(buildPath("/view-wishlist")),NProgress.start()}}
  className="relative"
>
  <Heart size={22} />

  {count > 0 && (
    <span
      className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] flex items-center justify-center"
      style={{
        background: "#ef4444",
        color: "#fff",
      }}
    >
      {count}
    </span>
  )}
</button>

                <button
                  onClick={() => {navigate(buildPath("/view-cart")),NProgress.start()}}
                  className="relative flex items-center gap-1 font-medium transition-colors"
                  style={{ color: themeColors.iconColor }}
                >
                  <ShoppingBag className="text-lg" />
                  <span className="hidden sm:block text-sm"></span>

                  <span
                    className="absolute -top-1 -right-2 text-[10px] rounded-full px-1 w-4 h-4 flex place-items-center justify-center"
                    style={{
                      backgroundColor: themeColors.iconColor,
                   color:mobileNavbarStyle?.backgroundColor
                    }}
                  >
                    {totalItems || 0}
                  </span>
                </button>

                <div className="relative">
                  {!client ? (
                    <button
                      onClick={() => setOpen(!open)}
                      className="flex items-center gap-2 px-3 py-2 rounded-full transition"
                      style={{ color: themeColors.text }}
                    >
                      <UserRound className="w-6 h-6" style={{ color: themeColors.iconColor }} />
                      <span className="hidden sm:block text-sm font-medium">Account</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setOpen(!open)}
                      className="flex items-center gap-3 px-0 py-0 rounded-full transition-all duration-200"
                    >
                      <div className="relative">
                        {client.profileImage ? (
                          <img
                            src={client.profileImage}
                            alt={client.fullName}
                            className="w-10 h-10 rounded-full object-cover border border-gray-200"
                          />
                        ) : (
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm"
                            style={{
                              background: `linear-gradient(90deg, ${coreTheme.primary || "#8b5cf6"}, ${themeColors.hoverText})`,
                              color: themeColors.badgeText,
                            }}
                          >
                            {client.fullName?.charAt(0)?.toUpperCase()}
                          </div>
                        )}

                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      </div>

                      <div className="hidden sm:flex flex-col text-left">
                        <span
                          className="text-sm font-semibold truncate max-w-[120px]"
                          style={{ color: themeColors.text }}
                        >
                          {client.fullName}
                        </span>
                        <span className="text-xs" style={{ color: themeColors.text, opacity: 0.7 }}>
                          My Account
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {isShopHomePage && (
  <div
  className={`overflow-hidden transition-all duration-300 ease-in-out ${
    showSearch
      ? "max-h-20 opacity-100 translate-y-0 pb-3"
      : "max-h-0 opacity-0 -translate-y-2 pb-0"
  }`}
>


  {/* <div className="relative">
  <Search
    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
    style={{ color: themeColors.searchPlaceholder }}
  />

  <input
    type="text"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    placeholder={`Search ${Items.length}+ products`}
    className="h-11 w-full rounded-full border-0 pl-10 pr-4 text-sm outline-none"
    style={{
      backgroundColor: themeColors.searchBg,
      color: themeColors.searchText,
    }}
  />
</div> */}
<div className="relative">
  <Search className="absolute left-3 top-1/2 h-6 w-6 -translate-y-1/2" />

  <input
    type="text"
    readOnly
    onFocus={() => navigate(`/${shopUsername}/search`)}
    onClick={() => navigate(`/${shopUsername}/search`)}
    placeholder={`Search ${Items.length}+ products`}
    className="h-11 w-full rounded-full border border-gray-200 pl-10 pr-4 text-sm outline-none cursor-pointer"
  />
</div>
</div>
      )}
    </div>
  </header>
</div>
  );
};

export default MobileTopNavbar;
