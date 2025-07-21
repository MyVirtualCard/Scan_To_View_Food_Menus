import React from "react";
import "./SideNav.scss";
import logo from "../../../assets/logo/brand_logo.png";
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
      <Link to={"/"} className="logo">
        <img src={logo} alt="logo" />
        <div className="name_one">
          <p>
            <span>Z</span>AP
          </p>
        </div>
        <div className="name_second">
          <p>
            <span>D</span>INE
          </p>
        </div>
      </Link>

      <div className="menu_list">
        <div className="menu_name">
          <small>Menu</small>
        </div>
        <NavLink
          to={`/uadmin/dashboard`}
          className={` menu ${
            location.pathname === "/uadmin/dashboard" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <MdSpaceDashboard />
          </div>
          Dashboard
        </NavLink>
        <NavLink
          to={`/uadmin/My-Shop`}
          className={` menu ${
            location.pathname === "/uadmin/My-Shop" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <FaShop />
          </div>
          My Shop
        </NavLink>
        <NavLink
          to={`/uadmin/My-Category`}
          className={` menu ${
            location.pathname === "/uadmin/My-Category" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <MdCategory />
          </div>
          Menu Categories
        </NavLink>
        <NavLink
          to={`/uadmin/My-Items`}
          className={` menu ${
            location.pathname === "/uadmin/My-Items" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <CgMenuBoxed />
          </div>
          Menu Items
        </NavLink>
           <NavLink
          to={`/uadmin/Menu-Template`}
          className={` menu ${
            location.pathname === "/uadmin/Menu-Template" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            <GrTemplate />
          </div>
          Menu Template
        </NavLink>
              <NavLink
          to={`/uadmin/My-Orders`}
          className={` menu ${
            location.pathname === "/uadmin/My-Orders" ? "activeMenu" : ""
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
