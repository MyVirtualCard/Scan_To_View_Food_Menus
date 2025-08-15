import React, { useContext, useState } from "react";
import "./Content.scss";
import { FaCaretDown } from "react-icons/fa6";
import { Link, Outlet, useLocation } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import Dashboard from "../Pages/Dashboard";
import Shop from "../Pages/Shop";
import toast from "react-hot-toast";
import axios from "axios";
import { FiLogOut } from "react-icons/fi";
import { AppContext } from "../../../../Context/Global_Context";
import { RiMenu2Line } from "react-icons/ri";
const Content = ({ user, sideMenuclose, setsideMenuclose }) => {
  let location = useLocation();
  let [showLogout, setShowLogout] = useState(false);
  let { backendUrl, setUser } = useContext(AppContext);
  const logout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(backendUrl + "/api/auth/logout", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        withCredentials: true, // ✅ so it sends cookie to backend
      });
      // Optional: clear global auth state and navigate
      setUser(null);
      toast.dismiss(toastId); // ✅ remove loading
      toast.success("Logout Successfully!");
      // Optionally redirect or clear state
      // setTimeout(() => {
      //   // window.location.href = "/login"; // or use navigate("/login")
      // }, 1000);
    } catch (error) {
      toast.dismiss(toastId); // ✅ remove loading
      toast.error(error.response.data.message);
    }
  };
  return (
    <>
      <div className="content_container">
        <div className={`top_nav ${sideMenuclose ? 'expand' : ''}`}>
          <div className="left_side flex gap-2 justify-start place-content-center my-auto">
            <div className="menu_icon" onClick={()=>setsideMenuclose(!sideMenuclose)}>
              {sideMenuclose ? <RiMenu2Line /> : <RiMenu2Line />}
            </div>
            <h3>
              <Link to={"/"}>Home</Link>{" "}
              <MdKeyboardDoubleArrowRight className="icon" />{" "}
              <span>
                {location.pathname.split("/")[2].charAt(0).toUpperCase() +
                  location.pathname.split("/")[2].slice(1, 30)}
              </span>
            </h3>
          </div>
          <div
            className="right_side"
            onClick={() => setShowLogout(!showLogout)}
          >
            <div className="logo">
              {user?.firstname.charAt(0).toUpperCase()}
            </div>
            <div className="user_details">
              <h5>
                {user?.firstname.charAt(0).toUpperCase() +
                  user?.firstname.slice(1, 30).toLowerCase()}{" "}
                {user?.lastname.toUpperCase()}
              </h5>
              <small>{user?.email.toLowerCase()}</small>
            </div>
            <div className="icon">
              <FaCaretDown />
            </div>

            {showLogout && (
              <div className="logout_container" onClick={() => logout()}>
                <FiLogOut className="icon" />
                LogOut
              </div>
            )}
          </div>
        </div>
        <div className="page_container" onClick={() => setShowLogout(false)}>
          {/* Dashboard page */}
          {/* {window.location.pathname === '/admin/dashboard' ? <Dashboard/> : ''} */}

          {/* Shop Page */}
          {/* {window.location.pathname === '/admin/My-Shop' ? <Shop/> : ''} */}
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Content;
