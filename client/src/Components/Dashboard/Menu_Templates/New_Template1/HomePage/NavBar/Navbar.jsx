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

const hostname = window.location.hostname
  .replace(/^www\./, "")
  .toLowerCase();

const isMainDomain =
  hostname === "localhost" ||
  hostname === "onlineshop4u.in";

const homePath = isMainDomain
  ? `/${Shop?.shopUsername || ""}`
  : "";

const buildPath = (path = "") => {
  const hostname = window.location.hostname
    .replace(/^www\./, "")
    .toLowerCase();

  const isMain =
    hostname === "localhost" ||
    hostname === "onlineshop4u.in";

  if (isMain) {
    return `/${Shop?.shopUsername}${path}`;
  }

  return path || "/";
};

  return (
    <>
      {Shop != null ? (
        <header className="sticky top-0 z-999 bg-white border-b border-gray-300 sm:shadow-sm overflow-hidden h-[10vh]">
          <div
            className={`max-w-9xl mx-auto ${isShopBasePage ? "pl-2" : ""} pr-2 px-1 sm:px-6 h-[10vh]`}
          >
            <div className="flex items-center justify-between place-items-center h-[10vh] gap-1 sm:gap-3 overflow-hidden">
              {/* LOGO */}
              <div
                className={`flex items-center gap-1   ${isShopBasePage ? "justify-start -translate-x-10  flex-7 sm:flex-4" : "justify-start -translate-x-10  flex-7 sm:flex-4"}  sm:justify-start`}
              >
                {/* {Categories.length > 0 && isShopBasePage && (
                  <div className="menu flex sm:hidden">
                    <Menu
                      onClick={() => setSideMenuToggle(!sideMenuToggle)}
                      className="cursor-pointer"
                    />
                  </div>
                )} */}

                {/* <img
                  src={Shop?.logo?.url}
                  alt="logo"
                  className="w-40 h-full sm:w-40 object-contain cursor-pointer"
                  onClick={() => navigate(homePath)}
                /> */}
                <img
                  src={Shop?.logo?.url || ""}
                  alt={Shop?.shopName || "Store Logo"}
                  className="w-40 sm:w-50 h-auto object-contain cursor-pointer"
                 onClick={() => navigate(buildPath())}
                  onError={(e) => {
                    e.currentTarget.src = "";
                  }}
                />
              </div>

              {/* SEARCH */}
              <div className="hidden md:flex md:flex-6 relative justify-center  flex-1 max-w-xl">
                <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for products, brands & more"
                  className="w-full pl-10 pr-3 py-2 rounded-sm border border-gray-300 focus:border-orange-400 text-sm outline-none"
                />
              </div>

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

                      onClick={() =>

 navigate(buildPath("/view-wishlist"))

                      }
                      
                      className="relative flex items-center text-gray-700 hover:text-orange-600"
                    >
                      <Heart className="text-lg" />
                      <span className="absolute -top-1 -right-2 text-[10px] bg-red-500 text-white rounded-full px-1  w-4 h-4 flex place-items-center justify-center">
                        {count || 0}
                      </span>
                    </button>

                    {/* CART */}
                    <button
                      onClick={() =>
                    

navigate(buildPath("/view-cart"))
                      }
                      className="relative flex items-center gap-1 text-gray-800 hover:text-orange-600 font-medium"
                    >
                      <ShoppingBagIcon className="text-lg" />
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
        text-gray-700 hover:text-orange-600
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
          <div className="w-10 h-10 rounded-full bg-gradient-to-r 
            from-violet-500 to-orange-400 
            flex items-center justify-center 
            text-white font-semibold text-sm">
            {client.fullName?.charAt(0)?.toUpperCase()}
          </div>
        )}

        {/* Online indicator */}
        <span className="absolute bottom-0 right-0 w-3 h-3 
          bg-green-500 border-2 border-white rounded-full" />
      </div>

      {/* Name */}
      <div className="hidden sm:flex flex-col text-left">
        <span className="text-sm font-semibold text-gray-800 truncate max-w-[120px]">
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
                {!isLoggedIn && (
                  <button className="flex items-center gap-1 text-sm font-medium text-orange-600 hover:text-orange-700">
                    <LogIn className="w-4 h-4" />
                    Login / Signup
                  </button>
                )}

                {isLoggedIn && (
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
