import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { AiOutlineHeart, AiOutlineShoppingCart, AiOutlineUser, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import logo from "../../../../../../assets/logo/logo.png";

export default function HomeNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white h-[10vh] shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 h-[100%] flex items-center justify-between">

        {/* LEFT — MENU */}
        <div className="hidden lg:flex items-center gap-6 text-[15px] font-se">
          <span className="text-[#8aa27a] cursor-pointer">Home</span>
          <span className="text-gray-900">|</span>

          <span className="hover:text-[#8aa27a] cursor-pointer">Shop</span>
          <span className="text-gray-900">|</span>

          <span className="hover:text-[#8aa27a] cursor-pointer">Products</span>
          <span className="text-gray-900">|</span>

          <span className="hover:text-[#8aa27a] cursor-pointer">Blog</span>
          <span className="text-gray-900">|</span>

          <span className="hover:text-[#8aa27a] cursor-pointer">Pages</span>
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-3xl"
        >
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        {/* CENTER — LOGO */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <img src={logo} alt="logo" className="h-10 object-contain" />
        </div>

        {/* RIGHT — ACTIONS */}
        <div className="flex items-center gap-6 text-[15px]">

          {/* Search */}
          <CiSearch className="text-xl cursor-pointer" />

          {/* Wishlist */}
          <div className="flex items-center gap-1 cursor-pointer">
            <AiOutlineHeart className="text-xl" />
            <span>Wishlist</span>
          </div>

          {/* My Account */}
          <div className="flex items-center gap-1 cursor-pointer">
            <AiOutlineUser className="text-xl" />
            <span className="hidden sm:block">My Account</span>
          </div>

          {/* Cart */}
          <div className="flex items-center gap-1 cursor-pointer">
            <AiOutlineShoppingCart className="text-xl" />
            <span>0</span>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {open && (
        <div className="lg:hidden bg-white px-6 pb-4 space-y-4 text-[16px] font-medium border-t">
          <span className="block py-1">Home</span>
          <span className="block py-1">Shop</span>
          <span className="block py-1">Products</span>
          <span className="block py-1">Blog</span>
          <span className="block py-1">Pages</span>
        </div>
      )}
    </header>
  );
}
