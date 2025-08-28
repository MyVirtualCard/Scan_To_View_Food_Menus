// import React, { useState, useEffect, useContext } from "react";
// import "./SideNav.scss";
// import logo from "../../../assets/logo/Shop4u.png";
// import small_logo from "../../../assets/logo/shop4ufav.png";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { MdCategory, MdSpaceDashboard } from "react-icons/md";
// import { FaRegCreditCard, FaRegHandPointDown, FaShop } from "react-icons/fa6";
// import { CgMenuBoxed } from "react-icons/cg";
// import { BsQrCodeScan } from "react-icons/bs";
// import { FcPrint } from "react-icons/fc";
// import { MdLocalPrintshop } from "react-icons/md";
// import { GrTemplate } from "react-icons/gr";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// const SideNav = ({ sideMenuclose, setsideMenuclose }) => {
//   const location = useLocation();
//   let { setLoading,backendUrl } = useContext(AppContext);

//   const [hasActivePlan, setHasActivePlan] = useState(false);
//     // 🔹 Extract fetchSubs into a reusable function
//   const fetchSubs = async () => {
//     try {
//       const { data } = await axios.get(`${backendUrl}/api/subscription/check`, {
//         withCredentials: true,
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//       });
//       setHasActivePlan(data?.hasActivePlan);
//     } catch (err) {
//       console.error("❌ Failed to fetch subscription:", err);
//     }
//   };

//   useEffect(() => {
//     fetchSubs();
//   }, [hasActivePlan,location.pathname]);
//   return (
//     <div className={`sidenav_container ${sideMenuclose ? "centeralign" : ""}`}>
//       <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL} className="logo">
//         {sideMenuclose ? (
//           <img src={small_logo} alt="logo" />
//         ) : (
//           <img src={logo} alt="logo" />
//         )}
//       </Link>

//       <div className="menu_list">
//         <div className="menu_name">
//          {!sideMenuclose && <small>Build your store</small>}
//           <FaRegHandPointDown />
//         </div>
//         <NavLink
//           to={`/admin/dashboard`}
//           className={` menu ${
//             location.pathname === "/admin/dashboard" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <MdSpaceDashboard /> */}
//             📊
//           </div>
//           {!sideMenuclose && "Dashboard"}
//         </NavLink>
//         <NavLink
//           to={`/admin/My-Shop`}
//           className={` menu ${
//             location.pathname === "/admin/My-Shop" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <FaShop /> */}
//             {hasActivePlan ? "🏪" : '👑'}
//           </div>
//           {!sideMenuclose && (
//             <>{hasActivePlan ? "My Store" : "Subscription Plans"}</>
//           )}
//         </NavLink>
//         <NavLink
//           to={`/admin/My-Category`}
//           className={` menu ${
//             location.pathname === "/admin/My-Category" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <MdCategory /> */}
//             🗂️
//           </div>
//           {!sideMenuclose && "Product Categories"}
//         </NavLink>
//         <NavLink
//           to={`/admin/My-Items`}
//           className={` menu ${
//             location.pathname === "/admin/My-Items" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <CgMenuBoxed /> */}
//             📦
//           </div>
//           {!sideMenuclose && "Products / Items"}
//         </NavLink>
//         <NavLink
//           to={`/admin/Menu-Template`}
//           className={` menu ${
//             location.pathname === "/admin/Menu-Template" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <GrTemplate /> */}
//             🎨
//           </div>
//           {!sideMenuclose && "Store Themes"}
//         </NavLink>
//         <NavLink
//           to={`/admin/My-Orders`}
//           className={` menu ${
//             location.pathname === "/admin/My-Orders" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <MdLocalPrintshop /> */}
//             🧾
//           </div>
//           {!sideMenuclose && "Orders"}
//         </NavLink>
//         <NavLink
//           to={`/admin/My-Enquiry`}
//           className={` menu ${
//             location.pathname === "/admin/My-Enquiry" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <MdLocalPrintshop /> */}
//             📋
//           </div>
//           {!sideMenuclose && "Enquiries"}
//         </NavLink>
//         <NavLink
//           to={`/admin/Domain`}
//           className={` menu ${
//             location.pathname === "/admin/Domain" ? "activeMenu" : ""
//           }`}
//         >
//           <div className="icon">
//             {/* <MdLocalPrintshop /> */}
//             🌐
//           </div>
//           {!sideMenuclose && "Domain Mapping"}
//         </NavLink>
//         <div className="menu">
//           <div className="icon">
//             {/* <BsQrCodeScan /> */}
//             📲
//           </div>
//           {!sideMenuclose && "QR / Share Store"}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SideNav;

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
} from "lucide-react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { FaHandPointDown } from "react-icons/fa6";

const SideNav = ({ sideMenuclose, setsideMenuclose }) => {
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
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    {
      to: "/admin/My-Shop" ,
      label: hasActivePlan ? "My Store" : "Subscription Plans",
      icon: hasActivePlan ? Store : Crown,
    },
    { to: "/admin/My-Category", label: "Product Categories", icon: Layers },
    { to: "/admin/My-Items", label: "Products / Items", icon: Package },
    { to: "/admin/Menu-Template", label: "Store Themes", icon: Palette },
    { to: "/admin/My-Orders", label: "Orders", icon: FileText },
    { to: "/admin/My-Enquiry", label: "Enquiries", icon: ClipboardList },
    { to: "/admin/Domain", label: "Domain Mapping", icon: Globe },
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
            Build your store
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

export default SideNav;
