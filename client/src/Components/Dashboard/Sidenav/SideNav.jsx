import React, { useState, useEffect, useContext } from "react";
import "./SideNav.scss";
import logo from "../../../assets/logo/Shop4u.png";
import small_logo from "../../../assets/logo/shop4ufav.png";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Layers,
  Package,
  Palette,
  FileText,
  ClipboardList,
  Globe,
  QrCode,
  Crown,
  Users,
  Gift,
} from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { FaHandPointDown } from "react-icons/fa6";
import { CloseButton } from "@headlessui/react";
import { MdMenuOpen } from "react-icons/md";
import { GiCrossMark } from "react-icons/gi";
import { TbColorSwatch } from "react-icons/tb";

const SideNav = ({ sideMenuclose, setsideMenuclose }) => {
  const location = useLocation();
  let { backendUrl, hasActiveDemo, hasActivePlan, setHasActivePlan } =
    useContext(AppContext);

  const fetchSubs = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/subscription/check`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setHasActivePlan(data?.hasActivePlan);
    } catch (err) {
      console.error("❌ Failed to fetch subscription:", err);
    }
  };

  useEffect(() => {
    fetchSubs();
  }, [location.pathname]);
  const canAccessStore = hasActivePlan || hasActiveDemo;
  const isFreeDemoPage = location.pathname === "/client/free-demo";

  const menuItems = [
    { to: "/client/dashboard", label: "Dashboard", icon: LayoutDashboard },
    // {
    //   to: canAccessStore
    //     ? "/client/My-Shop"
    //     : "/client/My-Shop",

    //   label: canAccessStore
    //     ? "My Store"
    //     : "Subscription Plans",

    //   icon: canAccessStore
    //     ? Store
    //     : Crown,
    // },

    {
      to: canAccessStore
        ? "/client/My-Shop"
        : isFreeDemoPage
          ? "/client/free-demo"
          : "/client/My-Shop",

      label: canAccessStore
        ? "My Store"
        : isFreeDemoPage
          ? "Free Demo"
          : "Subscription Plans",

      icon: canAccessStore ? Store : isFreeDemoPage ? Gift : Crown,
    },
    { to: "/client/My-Category", label: "Product Categories", icon: Layers },
    { to: "/client/My-Items", label: "Products / Items", icon: Package },
    { to: "/client/Menu-Template", label: "Store Themes", icon: Palette },
    { to: "/client/users", label: "Users", icon: Users },
    { to: "/client/My-Orders", label: "Orders", icon: FileText },
    // { to: "/client/My-Enquiry", label: "Enquiries", icon: ClipboardList },
    { to: "/client/Domain", label: "Domain Mapping", icon: Globe },
    {
      to: "/client/dynamic_theme/navbar",
      label: "Theme Assets",
      icon: ClipboardList,
    },
  ];

  return (
    <div
      className={`sidenav_container bg-white relative sm:shadow-sm h-screen flex flex-col transition-all duration-500 z-[1000]
    ${sideMenuclose ? "collapsed" : "expanded z-[1000]"}
    md:!expanded
  `}
    >
      {/* 🔹 Mobile Top Bar (Hamburger) */}
      <div className="md:hidden w-full flex items-center justify-end px-3 py-2 sticky right-0  top-1 z-[1000] ">
        <button
          onClick={() => setsideMenuclose(!sideMenuclose)}
          className="text-gray-700 hover:text-black"
        >
          <GiCrossMark className="text-3xl text-red-600" />
        </button>
      </div>
      {/* Logo */}
      <Link to={"dashboard"} className="flex items-center justify-center p-4">
        {sideMenuclose ? (
          <img src={small_logo} alt="logo" className="h-10" />
        ) : (
          <img src={logo} alt="logo" className="h-12" />
        )}
      </Link>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-3   border border-r-gray-300">
        {!sideMenuclose ? (
          <p className="text-xs uppercase text-gray-400 mb-3 px-2">
            Build your store
          </p>
        ) : (
          // <FaHandPointDown className="text-gray-400 text-center w-full justify-center flex mb-2" />
          ""
        )}

        <nav className="flex flex-col gap-2">
          {menuItems.map(({ to, label, icon: Icon }) => (
   <NavLink
  key={to}
  to={to}
  onClick={() => {
    if (window.innerWidth < 768) {
      setsideMenuclose(true);
    }
  }}
  className={({ isActive }) =>
    `flex items-center gap-3 px-3 py-3 rounded-sm 
     font-medium text-sm transition-all duration-300 
     group relative
     ${
       isActive
         ? "bg-gradient-to-r from-[#a2f5b8]/60 to-[#a3eeb7]/60 text-gray-700"
         : "text-gray-500 hover:text-[#408552]"
     }`
  }
  title={sideMenuclose ? label : ""}
>
  {({ isActive }) => (
    <>
      <Icon
        size={22}
        className={`
          flex-shrink-0 
          transition-transform 
          duration-300 
          group-hover:scale-110
          group-hover:text-[#408552]
          ${
            isActive
              ? "text-[#408552]"
              : "text-gray-500"
          }
        `}
      />

      {!sideMenuclose && (
        <span>
          {label}
        </span>
      )}
    </>
  )}
</NavLink>
          ))}
        </nav>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setsideMenuclose(!sideMenuclose)}
        className="p-3 border-t border-gray-100 text-gray-500 hover:text-purple-600 transition-all"
      >
        {sideMenuclose ? "➡️ Expand" : "⬅️ Collapse"}
      </button>
    </div>
  );
};

export default SideNav;
