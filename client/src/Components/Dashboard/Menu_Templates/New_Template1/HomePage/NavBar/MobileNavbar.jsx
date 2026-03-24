import React, { useContext } from "react";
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
}) => {
  let { totalItems, backendUrl, client, setClient, count } =
    useContext(AppContext);
    console.log(client)
      const isLoggedIn = true; 
  const quickLinks = [
    { label: "Fresh", icon: Salad },
    { label: "Grocery", icon: Milk },
    { label: "Electronics", icon: Headphones },
    { label: "Deals", icon: BadgePercent },
    { label: "Pharmacy", icon: Pill },
    { label: "Organic", icon: Salad },
  ];
  let navigate = useNavigate();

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
  return (
    <div className="w-full max-w-sm mx-auto ">
      {/* TOP HEADER */}
      <header className="sticky top-0 z-50 overflow-hidden rounded-b-[20px] bg-[#0b5d5b] text-white shadow-md">
        <div className="px-1 pt-2 pb-3">
          {/* BRAND + DELIVERY */}
          <div className="flex items-start justify-between gap-3">
           <div className="min-w-0">
  <h1
    onClick={() => navigate(buildPath())}
    className="cursor-pointer truncate text-xl font-semibold"
  >
    {Shop?.shopName}
  </h1>

  <button
    type="button"
    onClick={() => navigate(`/${Shop?.shopUsername}/my-account/address`)}
    className="mt-2 flex min-w-0 flex-col items-start text-left"
  >
    <div className="flex min-w-0 items-center gap-1 text-[12px] font-medium text-white/95">
      <MapPin className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate max-w-[180px]">{addressTitle}</span>
      <ChevronDown className="h-3.5 w-3.5 shrink-0" />
    </div>

    <p className="mt-1 max-w-[220px] truncate text-[10px] leading-tight text-white/75">
      {addressSubtitle}
    </p>
  </button>
</div>

            <div className="shrink-0  px-0 py-1.5 text-[#fff] ">
              {/* RIGHT ACTIONS */}
              <div className="flex items-center justify-end h-full  my-auto place-items-center flex-4 gap-6 relative ">
                {!isLoggedIn && (
                  <button className="flex items-center gap-1 text-sm font-medium text-orange-600 hover:text-orange-700">
                    <LogIn className="w-4 h-4" />
                    Login / Signup
                  </button>
                )}

                {isLoggedIn && (
                  <div className="relative flex items-center gap-5">
                    {/* WISHLIST */}
                    <button
                      onClick={() => navigate(buildPath("/view-wishlist"))}
                      className="relative flex items-center text-white hover:text-orange-600"
                    >
                      <Heart className="text-lg" />
                      <span className="absolute -top-1 -right-2 text-[10px] bg-red-500 text-white rounded-full px-1  w-4 h-4 flex place-items-center justify-center">
                        {count || 0}
                      </span>
                    </button>

                    {/* CART */}
                    <button
                      onClick={() => navigate(buildPath("/view-cart"))}
                      className="relative flex items-center gap-1 text-white hover:text-orange-600 font-medium"
                    >
                      <ShoppingBag className="text-lg" />
                      <span className="hidden sm:block text-sm"></span>

                      <span className="absolute -top-1 -right-1 text-[10px] bg-orange-500 text-white rounded-full px-1 w-4 h-4 flex place-items-center justify-center">
                        {totalItems || 0}
                      </span>
                    </button>

                    {/* PROFILE / AUTH */}
                    <div className="relative">
                      {!client ? (
                        /* NOT LOGGED IN */
                        <button
                          onClick={() => setOpen(!open)}
                          className="flex items-center gap-2 px-3 py-2 rounded-full
        text-white hover:text-orange-600
        hover:bg-gray-100 transition"
                        >
                          <UserRound className="w-6 h-6" />
                          <span className="hidden sm:block text-sm font-medium">
                            Account
                          </span>
                        </button>
                      ) : (
                        /* LOGGED IN */
                        <button
                          onClick={() => setOpen(!open)}
                          className="flex items-center gap-3 px-0 py-0 rounded-full
        hover:bg-gray-100 transition-all duration-200"
                        >
                          {/* Avatar */}
                          <div className="relative">
                            {client.profileImage ? (
                              <img
                                src={client.profileImage}
                                alt={client.fullName}
                                className="w-10 h-10 rounded-full object-cover border border-gray-200"
                              />
                            ) : (
                              <div
                                className="w-10 h-10 rounded-full bg-gradient-to-r 
            from-violet-500 to-orange-400 
            flex items-center justify-center 
            text-white font-semibold text-sm"
                              >
                                {client.fullName?.charAt(0)?.toUpperCase()}
                              </div>
                            )}

                            {/* Online indicator */}
                            <span
                              className="absolute bottom-0 right-0 w-3 h-3 
          bg-green-500 border-2 border-white rounded-full"
                            />
                          </div>

                          {/* Name */}
                          <div className="hidden sm:flex flex-col text-left">
                            <span className="text-sm font-semibold text-white truncate max-w-[120px]">
                              {client.fullName}
                            </span>
                            <span className="text-xs text-gray-500">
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

          {/* SEARCH */}
          <div className="mt-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${Items.length}+ products`}
                className="h-11 w-full rounded-full border-0 bg-white pl-10 pr-4 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* QUICK ACTIONS */}
          {/* <div className="mt-4 grid grid-cols-6 gap-2 overflow-x-auto">
            {quickLinks.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className="flex min-w-[52px] flex-col items-center justify-start"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a4d4b] shadow-inner">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="mt-1 text-center text-[10px] font-medium leading-tight text-white">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
           */}
        </div>
      </header>
    </div>
  );
};

export default MobileTopNavbar;
