import React, { useState, useEffect, useContext } from "react";
import "./SuperAdmin_SideNav.scss";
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
  TicketPercent,
  Users,
  User,
  UserPlus,
  UserCog,
} from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { FaHandPointDown } from "react-icons/fa6";

const SuperAdmin_SideNav = ({ sideMenuclose, setsideMenuclose }) => {
  const location = useLocation();
  let { backendUrl } = useContext(AppContext);

  const [hasActivePlan, setHasActivePlan] = useState(false);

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

  const menuItems = [
    { to: "/super-admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    {
      to: "/super-admin/users",
      label: "All Users",
      icon: Users,
    },
    {
      to: "/super-admin/subscriptions",
      label: "Subscriptions",
      icon: Package,
    },
    {
      to: "/super-admin/coupons",
      label: "Coupons",
      icon: TicketPercent,
    },
    {
      to: "/super-admin/affiliates",
      label: "Affiliates",
      icon: User,
    },
    {
      to: "/super-admin/live-chat",
      label: "Live Chat & Queries",
      icon: ClipboardList, // you can also use "MessageCircle" or "MessageSquare" from lucide-react
    },
    {
      to: "/super-admin/template-design",
      label: "Template-Design",
      icon: ClipboardList, // you can also use "MessageCircle" or "MessageSquare" from lucide-react
    },
  ];

  return (
    <div
      className={`sidenav_container ${
        sideMenuclose ? "collapsed" : "expanded"
      } bg-white shadow-lg h-screen flex flex-col transition-all duration-500 
    
      `}
    >
      {/* Logo */}
      <Link to={"/"} className="flex items-center justify-center p-4">
        {sideMenuclose ? (
          <img src={small_logo} alt="logo" className="h-10" />
        ) : (
          <img src={logo} alt="logo" className="h-12" />
        )}
      </Link>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-3   border-r border-r-gray-300">
        {!sideMenuclose ? (
          <p className="text-xs uppercase text-gray-400 mb-3 px-2">
            Site Management
          </p>
        ) : (
          <FaHandPointDown className="text-gray-400 text-center w-full justify-center flex mb-2" />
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

export default SuperAdmin_SideNav;
