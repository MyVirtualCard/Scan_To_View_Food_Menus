import React, { useState } from "react";
import logo from "../../../../../../assets/New_Template1/TopNav/logo.png";
import {
  Search,
  UserRound,
  ShoppingBag,
  Heart,
  MapPin,
  Phone,
  LogIn,
} from "lucide-react";
import { BsCart } from "react-icons/bs";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const isLoggedIn = true; // 🔥 replace with real auth state

  return (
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
                  <div onMouseEnter={()=>setOpen(true)} className="absolute top-7 right-0 mt-3 w-56 bg-white border border-gray-300 rounded-sm shadow-lg overflow-hidden animate-fadeIn">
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
                    <div className="icon relative">
                    <BsCart className="text-lg"/>
                    <div className="count absolute -top-1 -right-1 text-[0.6rem] text-white bg-blue-400 w-3 h-3 rounded-full flex place-items-center justify-center ">
                        0
                    </div>
                    </div>

<div className="hidden sm:block text-sm">
 Cart
</div>
                   
                    
                 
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
  );
};

const DropdownItem = ({ icon, text }) => (
  <div className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 cursor-pointer">
    {icon}
    {text}
  </div>
);

export default Navbar;
