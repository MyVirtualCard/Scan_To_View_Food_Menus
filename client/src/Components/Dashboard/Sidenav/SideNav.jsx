import React, { useState, useEffect, useContext } from "react";
import "./SideNav.scss";
import logo from "../../../assets/logo/Shop4u.png";
import small_logo from "../../../assets/logo/shop4ufav.png";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MdCategory, MdSpaceDashboard } from "react-icons/md";
import { FaRegCreditCard, FaRegHandPointDown, FaShop } from "react-icons/fa6";
import { CgMenuBoxed } from "react-icons/cg";
import { BsQrCodeScan } from "react-icons/bs";
import { FcPrint } from "react-icons/fc";
import { MdLocalPrintshop } from "react-icons/md";
import { GrTemplate } from "react-icons/gr";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
const SideNav = ({ sideMenuclose, setsideMenuclose }) => {
  const location = useLocation();
  let { setLoading,backendUrl } = useContext(AppContext);

  const [hasActivePlan, setHasActivePlan] = useState(false);
    // 🔹 Extract fetchSubs into a reusable function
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
  }, [hasActivePlan,location.pathname]);
  return (
    <div className={`sidenav_container ${sideMenuclose ? "centeralign" : ""}`}>
      <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL} className="logo">
        {sideMenuclose ? (
          <img src={small_logo} alt="logo" />
        ) : (
          <img src={logo} alt="logo" />
        )}
      </Link>

      <div className="menu_list">
        <div className="menu_name">
         {!sideMenuclose && <small>Build your store</small>} 
          <FaRegHandPointDown />
        </div>
        <NavLink
          to={`/admin/dashboard`}
          className={` menu ${
            location.pathname === "/admin/dashboard" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <MdSpaceDashboard /> */}
            📊
          </div>
          {!sideMenuclose && "Dashboard"}
        </NavLink>
        <NavLink
          to={`/admin/My-Shop`}
          className={` menu ${
            location.pathname === "/admin/My-Shop" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <FaShop /> */}
            {hasActivePlan ? "🏪" : '👑'}
          </div>
          {!sideMenuclose && (
            <>{hasActivePlan ? "My Store" : "Subscription Plans"}</>
          )}
        </NavLink>
        <NavLink
          to={`/admin/My-Category`}
          className={` menu ${
            location.pathname === "/admin/My-Category" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <MdCategory /> */}
            🗂️
          </div>
          {!sideMenuclose && "Product Categories"}
        </NavLink>
        <NavLink
          to={`/admin/My-Items`}
          className={` menu ${
            location.pathname === "/admin/My-Items" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <CgMenuBoxed /> */}
            📦
          </div>
          {!sideMenuclose && "Products / Items"}
        </NavLink>
        <NavLink
          to={`/admin/Menu-Template`}
          className={` menu ${
            location.pathname === "/admin/Menu-Template" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <GrTemplate /> */}
            🎨
          </div>
          {!sideMenuclose && "Store Themes"}
        </NavLink>
        <NavLink
          to={`/admin/My-Orders`}
          className={` menu ${
            location.pathname === "/admin/My-Orders" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <MdLocalPrintshop /> */}
            🧾
          </div>
          {!sideMenuclose && "Orders"}
        </NavLink>
        <NavLink
          to={`/admin/My-Enquiry`}
          className={` menu ${
            location.pathname === "/admin/My-Enquiry" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <MdLocalPrintshop /> */}
            📋
          </div>
          {!sideMenuclose && "Enquiries"}
        </NavLink>
        <NavLink
          to={`/admin/Domain`}
          className={` menu ${
            location.pathname === "/admin/Domain" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <MdLocalPrintshop /> */}
            🌐
          </div>
          {!sideMenuclose && "Domain Mapping"}
        </NavLink>
        <div className="menu">
          <div className="icon">
            {/* <BsQrCodeScan /> */}
            📲
          </div>
          {!sideMenuclose && "QR / Share Store"}
        </div>
      </div>
    </div>
  );
};

export default SideNav;
