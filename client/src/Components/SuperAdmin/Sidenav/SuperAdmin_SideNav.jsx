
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
Users, User, UserPlus, UserCog 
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
      to: "/super-admin/users" ,
      label:  "All Users",
      icon: Users,
    },
     {
      to: "/super-admin/custom-domains" ,
      label:  "Custom Domains",
      icon: Globe,
    },
    // { to: "/admin/My-Category", label: "Product Categories", icon: Layers },
    // { to: "/admin/My-Items", label: "Products / Items", icon: Package },
    // { to: "/admin/Menu-Template", label: "Store Themes", icon: Palette },
    // { to: "/admin/My-Orders", label: "Orders", icon: FileText },
    // { to: "/admin/My-Enquiry", label: "Enquiries", icon: ClipboardList },
    // { to: "/admin/Domain", label: "Domain Mapping", icon: Globe },
    // { to: "/admin/qrcode", label: "QR / Share Store", icon: QrCode },
  ];

  return (
    <div
      className={`sidenav_container ${
        sideMenuclose ? "collapsed" : "expanded"
      } bg-white shadow-lg h-screen flex flex-col transition-all duration-500 
    
      `}
    >
      {/* Logo */}
      <a
        href={import.meta.env.VITE_APP_FRONTEND_API_URL}
        className="flex items-center justify-center p-4"
      >
        {sideMenuclose ? (
          <img src={small_logo} alt="logo" className="h-10" />
        ) : (
          <img src={logo} alt="logo" className="h-12" />
        )}
      </a>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto px-3   border border-r-gray-300">
        {!sideMenuclose ? (
          <p className="text-xs uppercase text-gray-400 mb-3 px-2">
            Site Management
          </p>
        ):<FaHandPointDown className="text-gray-400 text-center w-full justify-center flex mb-2"/>}

        <nav className="flex flex-col gap-2">
          {menuItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center place-items-center gap-3 px-3 py-3 rounded-sm text-gray-500 font-medium text-sm transition-all duration-300 group relative
                ${
                  isActive 
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md"
                    : "hover:bg-gray-100"
                }`
              }
              title={sideMenuclose ? label : ""}
            >
              <Icon
                size={22}
                className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
              />
              {!sideMenuclose && <span>{label}</span>}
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