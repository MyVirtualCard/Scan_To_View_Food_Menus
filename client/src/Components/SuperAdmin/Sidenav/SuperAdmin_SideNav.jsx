import React, { useState, useEffect, useContext } from "react";
import "./SuperAdmin_SideNav.scss";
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
const SuperAdmin_SideNav = ({ sideMenuclose, setsideMenuclose }) => {
  const location = useLocation();
  let { setLoading, backendUrl } = useContext(AppContext);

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
  }, [hasActivePlan, location.pathname]);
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
        <NavLink
          to={`/super-admin/dashboard`}
          className={` menu ${
            location.pathname === "/super-admin/dashboard" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            {/* <MdSpaceDashboard /> */}
            📊
          </div>
          {!sideMenuclose && "Dashboard"}
        </NavLink>
        <NavLink
          to={`/super-admin/users`}
          className={` menu ${
            location.pathname === "/super-admin/users" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
            
            👥
          </div>
          {!sideMenuclose && <>All Users</>}
        </NavLink>
        {/* <NavLink
          to={`/super-admin/My-Category`}
          className={` menu ${
            location.pathname === "/super-admin/My-Category" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">

            🗂️
          </div>
          {!sideMenuclose && "Product Categories"}
        </NavLink> */}
        {/* <NavLink
          to={`/super-admin/My-Items`}
          className={` menu ${
            location.pathname === "/super-admin/My-Items" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
     
            📦
          </div>
          {!sideMenuclose && "Products / Items"}
        </NavLink> */}
        {/* <NavLink
          to={`/super-admin/Menu-Template`}
          className={` menu ${
            location.pathname === "/super-admin/Menu-Template" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
          
            🎨
          </div>
          {!sideMenuclose && "Store Themes"}
        </NavLink> */}
        {/* <NavLink
          to={`/super-admin/My-Orders`}
          className={` menu ${
            location.pathname === "/super-admin/My-Orders" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
           
            🧾
          </div>
          {!sideMenuclose && "Orders"}
        </NavLink> */}
        {/* <NavLink
          to={`/super-admin/My-Enquiry`}
          className={` menu ${
            location.pathname === "/super-admin/My-Enquiry" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
         
            📋
          </div>
          {!sideMenuclose && "Enquiries"}
        </NavLink> */}
        {/* <NavLink
          to={`/super-admin/Domain`}
          className={` menu ${
            location.pathname === "/super-admin/Domain" ? "activeMenu" : ""
          }`}
        >
          <div className="icon">
     
            🌐
          </div>
          {!sideMenuclose && "Domain Mapping"}
        </NavLink> */}
      </div>
    </div>
  );
};

export default SuperAdmin_SideNav;
