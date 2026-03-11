import React, { useContext, useState } from "react";
import logo from "../../../../../../assets/New_Template1/TopNav/logo.png";
import {
  Search,
  UserRound,
  ShoppingBag,
  Heart,
  MapPin,
  Phone,
  LogIn,
  LogOut,
  Menu,
  ShoppingBagIcon,
} from "lucide-react";
import { BsCart } from "react-icons/bs";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";

const Navbar = ({
  Shop,
  open,
  setOpen,
  sideMenuToggle,
  setSideMenuToggle,
  Categories,
  isShopBasePage,
  cartOpen,
  setCartOpen,
}) => {
  let { totalItems, backendUrl, client, setClient, count } =
    useContext(AppContext);
  let navigate = useNavigate();
  const isLoggedIn = true; // 🔥 replace with real auth state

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

  return (
    <>
      {Shop != null ? (
  <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm overflow-hidden">
  <div className="max-w-7xl mx-auto px-4">

    {/* TOP ROW */}
    <div className="flex items-center justify-between h-16 gap-4">

      {/* LEFT - LOGO */}
      <div className="flex items-center shrink-0">
        <img
          src={Shop?.logo?.url || ""}
          alt={Shop?.shopName || "Store Logo"}
          className="w-32 sm:w-40 object-contain cursor-pointer"
          onClick={() => navigate(buildPath())}
        />
      </div>

      {/* CENTER - SEARCH (Desktop Only) */}
      <div className="hidden md:flex flex-1 max-w-2xl relative">
        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search for products, brands & more"
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm"
        />
      </div>

      {/* RIGHT - ACTIONS */}
      <div className="flex items-center gap-5 shrink-0">

        {!client ? (
          <button className="text-sm font-medium text-orange-600 hover:text-orange-700">
            Login / Signup
          </button>
        ) : (
          <>
            {/* Wishlist */}
            <button
              onClick={() => navigate(buildPath("/view-wishlist"))}
              className="relative text-gray-700 hover:text-orange-600"
            >
              <Heart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 text-[10px] bg-red-500 text-white 
                               w-4 h-4 rounded-full flex items-center justify-center">
                {count || 0}
              </span>
            </button>

            {/* Cart */}
            <button
              onClick={() => navigate(buildPath("/view-cart"))}
              className="relative text-gray-700 hover:text-orange-600"
            >
              <ShoppingBagIcon className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 text-[10px] bg-orange-500 text-white 
                               w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems || 0}
              </span>
            </button>

            {/* Profile */}
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2"
            >
              {client?.profileImage ? (
                <img
                  src={client.profileImage}
                  alt={client.fullName}
                  className="w-9 h-9 rounded-full object-cover border"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-gradient-to-r 
                                from-violet-500 to-orange-400 
                                flex items-center justify-center 
                                text-white text-sm font-semibold">
                  {client?.fullName?.charAt(0)?.toUpperCase()}
                </div>
              )}
            </button>
          </>
        )}
      </div>
    </div>

    {/* MOBILE SEARCH */}
    <div className="md:hidden pb-3">
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search products..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md text-sm"
        />
      </div>
    </div>

  </div>
</header>
      ) : (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-300 shadow-sm">
          <div className="max-w-9xl mx-auto px-3 sm:px-6">
            <div className="flex items-center justify-between h-[10vh] gap-3">
              {/* LOGO */}
              <div className="flex items-center">
                <img
                  src={logo}
                  alt="logo"
                  className="w-36 sm:w-44 object-contain"
                />
              </div>

              {/* SEARCH */}
              <div className="hidden md:flex relative flex-1 max-w-xl">
                <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for products, brands & more"
                  className="w-full pl-10 pr-3 py-2 rounded-sm border border-gray-300 focus:border-orange-400 text-sm outline-none"
                />
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex items-center gap-6 relative">
                {!client && (
                  <button className="flex items-center gap-1 text-sm font-medium text-orange-600 hover:text-orange-700">
                    <LogIn className="w-4 h-4" />
                    Login / Signup
                  </button>
                )}

                {client && (
                  <div className="relative flex justify-end gap-4 place-items-center">
                    <button
                      onClick={() => setOpen(!open)}
                      //   onMouseLeave={()=>setOpen(false)}
                      className="flex items-center gap-1 text-gray-700 hover:text-orange-600"
                    >
                      <UserRound className="w-5 h-5" />
                      <span className="hidden sm:block text-sm">Profile</span>
                    </button>

                    {/* DROPDOWN */}
                    {open && (
                      <div
                        onMouseEnter={() => setOpen(true)}
                        className="absolute top-7 right-0 mt-3 w-56 bg-white border border-gray-300 rounded-sm shadow-lg overflow-hidden animate-fadeIn"
                      >
                        <DropdownItem icon={<UserRound />} text="My Profile" />
                        <DropdownItem icon={<ShoppingBag />} text="My Orders" />
                        <DropdownItem icon={<MapPin />} text="My Address" />
                        <DropdownItem icon={<Heart />} text="My Wishlist" />
                        <div className="border-t border-gray-300">
                          <DropdownItem icon={<Phone />} text="Contact Us" />
                        </div>
                      </div>
                    )}

                    <div className="cart relative flex place-items-center justify-center gap-2">
                      <div
                        onClick={() => setCartOpen(!cartOpen)}
                        className="icon relative"
                      >
                        <BsCart className="text-lg" />
                        <div className="count absolute -top-1 -right-1 text-[0.6rem] text-white bg-blue-400 w-3 h-3 rounded-full flex place-items-center justify-center ">
                          0
                        </div>
                      </div>

                      <div className="hidden sm:block text-sm">Cart</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* MOBILE SEARCH */}
            <div className="md:hidden py-2">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-3 py-2 rounded-md border border-gray-300 text-sm"
                />
              </div>
            </div>
          </div>
        </header>
      )}
    </>
  );
};

const DropdownItem = ({ icon, text }) => (
  <div className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 cursor-pointer">
    {icon}
    {text}
  </div>
);

export default Navbar;
