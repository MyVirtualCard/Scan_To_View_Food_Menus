import {
  FaRegHandPointRight,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

import { MessageSquare, ArrowUp, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../../assets/logo/Shop4u.png"; // adjust path

export default function Footer({ refs, handleScrollTo }) {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  // ✅ Apply theme class to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // ✅ Detect scroll for scroll-to-top
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="relative mt-10 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-gray-100 dark:from-gray-900 dark:to-gray-800 dark:text-gray-300">
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-10">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 bg-white  rounded-lg p-2 max-w-fit shadow-md">
            <img src={logo} alt="logo" className="w-28" />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Ecom-Store is a user-friendly, feature-rich eCommerce platform that
            lets you launch your online store in 10 minutes, manage sales, and
            receive direct WhatsApp orders easily.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-5 text-xl">
            <a href="#" className="hover:text-white dark:hover:text-violet-400">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white dark:hover:text-pink-400">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white dark:hover:text-sky-400">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white dark:hover:text-blue-400">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-white dark:hover:text-red-500">
              <FaYoutube />
            </a>
            <a
              href="https://wa.me/919344482370"
              className="hover:text-white dark:hover:text-green-400"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-white dark:text-gray-100 text-lg">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex gap-2 items-center">
              <FaRegHandPointRight />
              <Link
                onClick={() => handleScrollTo(refs.home)}
                className="hover:text-white dark:hover:text-violet-400"
              >
                Home
              </Link>
            </li>
            <li className="flex gap-2 items-center">
              <FaRegHandPointRight />
              <Link
                onClick={() => handleScrollTo(refs.features)}
                className="hover:text-white dark:hover:text-violet-400"
              >
                Features
              </Link>
            </li>
            <li className="flex gap-2 items-center">
              <FaRegHandPointRight />
              <Link
                onClick={() => handleScrollTo(refs.pricing)}
                className="hover:text-white dark:hover:text-violet-400"
              >
                Pricing
              </Link>
            </li>
            <li className="flex gap-2 items-center">
              <FaRegHandPointRight />
              <Link
                onClick={() => handleScrollTo(refs.templates)}
                className="hover:text-white dark:hover:text-violet-400"
              >
                Templates
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white dark:text-gray-100 text-lg">
            Contact Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> +91 9344482370
            </li>
            <li className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Support@onlineshop4u.in
            </li>
            <li>T. Nagar, Chennai - 600017</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6 text-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-2 place-items-start justify-start">

            <p>
   © 2025 OnlineShop4U. All rights reserved.
            </p>
            <a href="
            https://carrotadworks.com/" target="_blank" className="cursor-pointer hover:underline">
              Designed by Carrot Ad Works
            </a>
         
            </div>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-white dark:hover:text-violet-400">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-white dark:hover:text-violet-400">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white dark:hover:text-violet-400">
              Shipping Policy
            </a>
            <a href="#" className="hover:text-white dark:hover:text-violet-400">
              Return/Refund Policy
            </a>
                 {/* 🌞/🌙 Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="ml-4 flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-700 text-violet-600 dark:text-gray-100 rounded-md shadow hover:scale-105 transition"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="text-xs">{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-white dark:bg-violet-600 text-violet-600 dark:text-white shadow-lg p-3 rounded-full hover:scale-110 transition"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
