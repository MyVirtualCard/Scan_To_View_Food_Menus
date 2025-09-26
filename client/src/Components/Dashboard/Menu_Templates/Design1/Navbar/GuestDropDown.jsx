import { useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaChevronDown,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";
import { AppContext } from "../../../../../../Context/Global_Context";

export default function GuestDropdown({ Shop }) {
  let { setClient, backendUrl } = useContext(AppContext);
  const navigate = useNavigate();
  const [guestDropdown, setGuestDropdown] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (window.innerWidth < 768) return; // disable hover on mobile
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setGuestDropdown(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth < 768) return; // disable hover on mobile
    timeoutRef.current = setTimeout(() => setGuestDropdown(false), 400);
  };

  const toggleDropdown = () => {
    if (window.innerWidth >= 768) return; // only toggle on mobile
    setGuestDropdown((prev) => !prev);
  };

  const handleNavigate = (type) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();
    if (hostname === "localhost" || hostname === "onlineshop4u.in") {
      navigate(`/${Shop?.shopUsername}/${type}`);
    } else {
      navigate(`/${Shop?.shopUsername}/${type}`);
    }
    setGuestDropdown(false);
  };

  return (
    <div
      className="relative flex items-center cursor-pointer select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Guest avatar */}
      <div
        className="flex items-center space-x-0 sm:bg-gradient-to-r  sm:from-blue-500 sm:to-indigo-500 sm:text-white text-gray-600 rounded-sm sm:px-3 py-2 shadow-md pr-1 hover:shadow-lg transition-all duration-300"
        onClick={toggleDropdown} // Mobile toggle
      >
        <FaUser className="w-5 h-5" />
        <span className="hidden sm:inline font-semibold text-sm">Guest</span>
        <FaChevronDown
          className={`sm:text-white text-gray-600 text-xs transition-transform duration-300 ${
            guestDropdown ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      {/* Guest dropdown */}
      {guestDropdown && (
        <div
          className="absolute top-full right-0 mt-3 w-44 bg-white rounded-xl shadow-xl border border-gray-200 z-50 transform scale-95 opacity-0 animate-dropdown"
        >
          {/* Login */}
          <button
            onClick={() => handleNavigate("login")}
            className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-blue-100 hover:to-indigo-100 hover:text-indigo-700 transition-all duration-200"
          >
            <FaSignInAlt className="text-blue-500" />
            <span className="font-medium text-sm">Login</span>
          </button>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Register */}
          <button
            onClick={() => handleNavigate("signup")}
            className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-700 transition-all duration-200"
          >
            <FaUserPlus className="text-green-500" />
            <span className="font-medium text-sm">Register</span>
          </button>
        </div>
      )}

      {/* Dropdown Animation */}
      <style>
        {`
          @keyframes dropdown {
            0% { opacity: 0; transform: scale(0.95) translateY(-5px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-dropdown {
            animation: dropdown 0.25s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
}
