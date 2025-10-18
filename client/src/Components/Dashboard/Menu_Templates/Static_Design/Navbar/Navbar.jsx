import React, { useState, useEffect } from "react";
import {
  Heart,
  User,
  ShoppingBag,
  Search,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [cartCount, setCartCount] = useState(2);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Home", "Category", "Best Seller", "Testimonials", "Page"];

  return (
    <header
      className={`fixed h-[10vh] top-0 left-0 w-full z-50 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } ${scrolling ? "shadow-lg backdrop-blur-md" : "shadow-sm"}`}
    >
      {/* --- Top Section --- */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-3 sm:border-b sm:border-gray-200 dark:border-gray-800">
        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`font-extrabold text-2xl tracking-wider ${darkMode ? 'text-white' : 'text-violet-600'}`}
        >
          ARISTO
        </motion.h1>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 w-1/2 max-w-lg focus-within:ring-2 focus-within:ring-orange-400 transition">
          <input
            type="text"
            placeholder="Search for products, brands, and more..."
            className="bg-transparent outline-none flex-1 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400"
          />
          <Search className="w-5 h-5 text-gray-500" />
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          {/* Mobile Search Button */}
          <button
            onClick={() => {
              setShowMobileSearch(!showMobileSearch);
              setMenuOpen(false);
            }}
            className="md:hidden"
          >
            <Search className="w-5 h-5 text-gray-700 dark:text-gray-300 hover:scale-110 transition" />
          </button>

          <Heart className="w-5 h-5 cursor-pointer hover:scale-110 hover:text-orange-500 transition" />
          <User className="w-5 h-5 cursor-pointer hover:scale-110 hover:text-orange-500 transition" />

          {/* Cart */}
          <div className="relative cursor-pointer hover:scale-110 transition">
            <ShoppingBag className="w-5 h-5 hover:text-orange-500" />
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full shadow-md">
              {cartCount}
            </span>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:scale-105 transition"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-yellow-400" />
            ) : (
              <Moon className="w-4 h-4 text-gray-700" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              setMenuOpen(!menuOpen);
              setShowMobileSearch(false);
            }}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* --- Mobile Search Section --- */}
      <AnimatePresence>
        {showMobileSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-100 dark:bg-gray-800 px-4 py-2"
          >
            <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-full shadow-sm px-4 py-2">
              <Search className="w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                className="flex-1 bg-transparent outline-none text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Bottom Navigation Section --- */}
      <div
        className={`transition-all ${
          darkMode ? "bg-gray-950 text-white" : "bg-gray-900 text-white"
        } text-sm`}
      >
        <div className="flex items-center justify-between px-4 sm:px-8 md:py-3">
          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="hover:text-orange-400 transition uppercase text-[13px] font-semibold tracking-wide relative group"
              >
                {link}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-orange-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Contact Info */}
          <div className="hidden md:flex items-center gap-1 text-gray-300">
            <span className="text-xs font-semibold">CALL 24/7:</span>
            <span className="text-white font-bold">+91 - 1234568970</span>
          </div>
        </div>

        {/* --- Mobile Menu (Animated) --- */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="md:hidden bg-gray-900 text-center text-white border-t border-gray-800 overflow-hidden"
            >
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href="#"
                  className="block py-3 border-b border-gray-800 hover:text-orange-400 transition uppercase text-sm font-medium"
                >
                  {link}
                </a>
              ))}
              <div className="py-3 text-gray-300 text-xs">
                CALL 24/7:{" "}
                <span className="text-white font-bold">+91 - 1234568970</span>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
