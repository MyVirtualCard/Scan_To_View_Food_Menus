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
    () => localStorage.getItem("theme") === "dark",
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
    <footer className="relative mt-20 bg-gradient-to-r from-[#4B8972] to-[#315749] text-white overflow-hidden">
      {/* Top Accent Line */}
      {/* <div className="h-1 w-full bg-gradient-to-r from-[#8BD3B4] via-[#4B8972] to-[#8BD3B4]" /> */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="bg-[#ebf1ed] rounded-md p-3 inline-block shadow-lg">
              <img src={logo} alt="OnlineShop4U" className="w-32" />
            </div>

            <p className="mt-5 text-sm leading-7 text-white">
              Launch your online store in minutes. Manage products, orders,
              customers, and receive WhatsApp orders directly from your own
              branded eCommerce website.
            </p>

            <div className="flex gap-3 mt-6">
              {[
                FaFacebookF,
                FaInstagram,
                FaTwitter,
                FaLinkedinIn,
                FaYoutube,
                FaWhatsapp,
              ].map((Icon, index) => (
                <div
                  key={index}
                  className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[#FF642E] hover:text-white hover:-translate-y-1"
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>

            <div className="space-y-4">
              {[
                { name: "Home", ref: refs.home },
                { name: "Features", ref: refs.features },
                { name: "Pricing", ref: refs.pricing },
                { name: "Templates", ref: refs.templates },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleScrollTo(item.ref)}
                  className="flex items-center gap-3 text-white hover:text-[#8BD3B4] transition"
                >
                  <FaRegHandPointRight />
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>

            <div className="space-y-5 text-white">
              <div className="flex gap-3">
                <MessageSquare className="w-5 h-5 text-[#8BD3B4]" />
                <span>+91 9344482370</span>
              </div>

              <div className="flex gap-3">
                <MessageSquare className="w-5 h-5 text-[#8BD3B4]" />
                <span>support@onlineshop4u.in</span>
              </div>

              <div>
                T. Nagar,
                <br />
                Chennai - 600017
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-sm text-white">
              © 2026 OnlineShop4U. All Rights Reserved.
            </p>

            <a
              href="https://aristostechindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white hover:text-[#8BD3B4]"
            >
              Designed by Aristostech India Private Limited
            </a>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#" className="hover:text-[#8BD3B4]">
              Terms & Conditions
            </a>

            <a href="#" className="hover:text-[#8BD3B4]">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-[#8BD3B4]">
              Shipping Policy
            </a>

            <a href="#" className="hover:text-[#8BD3B4]">
              Return / Refund Policy
            </a>
          </div>
        </div>
      </div>
      {/* Scroll to Top Button */}{" "}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-22 right-2 bg-[#559e83] dark:bg-[#559e83] text-[#fff] dark:text-white shadow-lg p-3 rounded-full hover:scale-110 transition"
        >
          {" "}
          <ArrowUp className="w-5 h-5" />{" "}
        </button>
      )}
    </footer>
  );
}
