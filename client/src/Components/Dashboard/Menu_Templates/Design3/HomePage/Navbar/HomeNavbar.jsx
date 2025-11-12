import { CiSearch } from "react-icons/ci";
import { AiOutlineHeart, AiOutlineShoppingCart, AiOutlineUser } from "react-icons/ai";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineMenu } from "react-icons/ai";
import { IoMdArrowDropdown } from "react-icons/io";
import logo from '../../../../../../assets/logo/logo.png'
export default function HomeNavbar() {
    const [open, setOpen] = useState(false);

  const categories = [
    "Car Parts",
    "Bike Accessories",
    "Helmets",
    "Oils & Lubricants",
    "Tools & Equipment",
    "Lighting",
    "Tyres",
  ];
  return (
    <div className="w-full bg-[#262626] text-white h-[20vh]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-2 py-8 h-[15vh]">
        {/* Left: Logo */}
      <div className="flex flex-col items-start gap-3 relative">
      {/* Logo */}
      <div className="flex items-center justify-start">
        <img
          src={logo}
          alt="logo"
          className="h-20 w-auto object-cover rounded-md"
        />
      </div>

  
    </div>

        {/* Middle: Search Bar */}
        <div className="flex items-center flex-1 max-w-2xl mx-6">
          <input
            type="text"
            placeholder="Search"
            className="w-full py-3 px-4 bg-[#f5f5f5] text-gray-700 rounded-l-sm outline-none"
          />
          <button className="bg-[#ff3b00] p-3 py-3.5 rounded-r-sm">
            <CiSearch className="text-white text-xl" />
          </button>
        </div>

        {/* Right: Icons + Sign In */}
        <div className="flex items-center gap-5">
          {/* Wishlist */}
          <div className="relative">
            <AiOutlineHeart className="text-2xl" />
            <span className="absolute -top-2 -right-2 bg-[#ff3b00] text-xs text-white rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </div>

          {/* Cart */}
          <div className="relative">
            <AiOutlineShoppingCart className="text-2xl" />
            <span className="absolute -top-2 -right-2 bg-[#ff3b00] text-xs text-white rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </div>

          {/* Sign In */}
          <div className="flex items-center gap-1 cursor-pointer">
            <AiOutlineUser className="text-2xl" />
            <span className="hidden sm:block text-sm">Sign In</span>
          </div>
        </div>

      </nav>
          {/* All Categories Box */}
      <div
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="relative group h-[5vh]"
      >
        <div className="flex items-center max-w-[200px] justify-between gap-2 bg-[#ff3b00] text-white px-5 py-2 rounded-sm cursor-pointer shadow-md hover:bg-[#e73300] transition-all duration-200 ml-20">
          <AiOutlineMenu className="text-lg" />
          <span className="text-sm font-medium">All Categories</span>
          <IoMdArrowDropdown
            className={`text-lg transform transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>

        {/* Dropdown List */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="absolute top-full left-20 w-52 bg-white text-gray-800 rounded-md shadow-lg mt-2 z-50 overflow-hidden"
            >
              {categories.map((cat, index) => (
                <div
                  key={index}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm font-medium border-b last:border-none"
                >
                  {cat}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
