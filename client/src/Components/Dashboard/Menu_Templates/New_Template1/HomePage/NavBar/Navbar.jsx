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

  // Compute paths safely
  const homePath =
    hostname === "localhost" || hostname === "onlineshop4u.in"
      ? Shop?.shopUsername
        ? `/${Shop.shopUsername}`
        : "/"
      : "/";

      const getHomePath = (Shop) => {
  const hostname = window.location.hostname.replace(/^www\./, "");

  const isMain =
    hostname === "localhost" || hostname === "onlineshop4u.in";

  return isMain
    ? Shop?.shopUsername
      ? `/${Shop.shopUsername}`
      : "/"
    : "/";
};

  return (
    <>
      {Shop != null ? (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-300 shadow-sm overflow-hidden h-[10vh]">
          <div
            className={`max-w-9xl mx-auto ${isShopBasePage ? "pl-2" : ""} pr-2 sm:px-6 h-[10vh]`}
          >
            <div className="flex items-center justify-between place-items-center h-[10vh] gap-1 sm:gap-3 overflow-hidden">
              {/* LOGO */}
              <div
                className={`flex items-center gap-1   ${isShopBasePage ? "justify-between flex-7 sm:flex-4" : "justify-start"}  sm:justify-start`}
              >
                {Categories.length > 0 && isShopBasePage && (
                  <div className="menu flex sm:hidden">
                    <Menu
                      onClick={() => setSideMenuToggle(!sideMenuToggle)}
                      className="cursor-pointer"
                    />
                  </div>
                )}

                {/* <img
                  src={Shop?.logo?.url}
                  alt="logo"
                  className="w-40 h-full sm:w-40 object-contain cursor-pointer"
                  onClick={() => navigate(homePath)}
                /> */}
                <img
                  src={Shop?.logo?.url || ""}
                  alt={Shop?.shopName || "Store Logo"}
                  className="w-32 sm:w-40 h-auto object-contain cursor-pointer"
                  onClick={() => navigate(homePath)}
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
                        navigate({
  pathname: `${homePath}/view-wishlist`,
  search: `?marketplace=${encodeURIComponent(Shop?.shopName || "")}`,
})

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
                    
                                                navigate({
  pathname: `${homePath}/view-cart`,
  search: `?marketplace=${encodeURIComponent(Shop?.shopName || "")}`,
})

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
                        // ❌ NOT LOGGED IN
                        <button
                          onClick={() => setOpen(!open)}
                          className="flex items-center gap-1 text-gray-700 hover:text-orange-600"
                        >
                          <UserRound className="w-6 h-6 " />
                          <span className="hidden sm:block text-sm">
                            Account
                          </span>
                        </button>
                      ) : (
                        // ✅ LOGGED IN
                        <button
                          onClick={() => setOpen(!open)}
                          className="flex items-center gap-1 text-gray-700 hover:text-violet-600"
                        >
                          <img
                            src={
                              "data:image/jpeg;base64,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"
                            }
                            alt="Profile"
                            className="w-11 h-11 rounded-full object-cover border border-gray-300"
                          />
                          <span className=" hidden sm:flex text-md font-medium justify-center place-items-center">
                            <p className="text-violet-500 text-lg">
                              {client.fullName?.charAt(0)?.toUpperCase()}
                            </p>
                            <p>{client.fullName?.slice(1, 50)}</p>
                          </span>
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
