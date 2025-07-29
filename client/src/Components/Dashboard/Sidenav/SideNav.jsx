import React from "react";
import "./SideNav.scss";
import logo from "../../../assets/logo/Shop4u.png";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MdCategory, MdSpaceDashboard } from "react-icons/md";
import { FaShop } from "react-icons/fa6";
import { CgMenuBoxed } from "react-icons/cg";
import { BsQrCodeScan } from "react-icons/bs";
import { FcPrint } from "react-icons/fc";
import { MdLocalPrintshop } from "react-icons/md";
import { GrTemplate } from "react-icons/gr";
const SideNav = () => {
  const location = useLocation();
  return (
    <div className="sidenav_container">
      <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL} className="logo">
        <img src={logo} alt="logo" />
     
      </Link>

      <div className="menu_list">
        <div className="menu_name">
          <small>Menu</small>
        </div>
        <NavLink
          to={`/admin/dashboard`}
          className={` menu ${
            location.pathname === "/admin/dashboard" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <MdSpaceDashboard />
          </div>
          Dashboard
        </NavLink>
        <NavLink
          to={`/admin/My-Shop`}
          className={` menu ${
            location.pathname === "/admin/My-Shop" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <FaShop />
          </div>
          My Shop
        </NavLink>
        <NavLink
          to={`/admin/My-Category`}
          className={` menu ${
            location.pathname === "/admin/My-Category" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <MdCategory />
          </div>
          Menu Categories
        </NavLink>
        <NavLink
          to={`/admin/My-Items`}
          className={` menu ${
            location.pathname === "/admin/My-Items" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <CgMenuBoxed />
          </div>
          Menu Items
        </NavLink>
           <NavLink
          to={`/admin/Menu-Template`}
          className={` menu ${
            location.pathname === "/admin/Menu-Template" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <GrTemplate />
          </div>
          Menu Template
        </NavLink>
              <NavLink
          to={`/admin/My-Orders`}
          className={` menu ${
            location.pathname === "/admin/My-Orders" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <MdLocalPrintshop />
          </div>
          My Orders
        </NavLink>
        <div className="menu">
          <div className="icon">
            <BsQrCodeScan />
          </div>
          QR Codes
        </div>
      </div>
    </div>
  );
};

export default SideNav;
