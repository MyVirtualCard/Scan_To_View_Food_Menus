import React, { useContext, useState } from "react";
import "./SuperAdmin_Content.scss";
import { FaCaretDown } from "react-icons/fa6";
import { Link, Outlet, useLocation } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import Dashboard from "../Pages/SDashboard";
import Shop from "../Pages/UsersPage";
import toast from "react-hot-toast";
import axios from "axios";
import { FiLogOut } from "react-icons/fi";
import { AppContext } from "../../../../Context/Global_Context";
import { RiFullscreenExitLine, RiMenu2Line } from "react-icons/ri";
import { IoMdNotificationsOutline } from "react-icons/io";
import { RiFullscreenLine } from "react-icons/ri";
import { FaExternalLinkAlt } from "react-icons/fa";
import { GiEarthAmerica } from "react-icons/gi";
import { Crown, Calendar } from "lucide-react";
import logo from '../../../assets/logo/shop4ufav.png'
import { FaRegArrowAltCircleLeft } from "react-icons/fa";

const SuperAdmin_Content = ({ user, sideMenuclose, setsideMenuclose,hideSidebar }) => {
  let location = useLocation();
  let [showLogout, setShowLogout] = useState(false);
  let { backendUrl, setUser, shop, plan } = useContext(AppContext);
  let { fullScreen, setFullScreen } = useState(false);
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
  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      // Enter fullscreen
      document.documentElement
        .requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch((err) => {
          console.error(`Error attempting fullscreen: ${err.message}`);
        });
    } else {
      // Exit fullscreen
      document
        .exitFullscreen()
        .then(() => {
          setIsFullscreen(false);
        })
        .catch((err) => {
          console.error(`Error exiting fullscreen: ${err.message}`);
        });
    }
  };
  return (
    <>
      <div className="content_container relative">
        <div className={`top_nav ${sideMenuclose ? "expand" : ""} ${hideSidebar ? 'fullwidth':''}`}>
          <div className="left_side flex gap-2 justify-start place-content-center my-auto">
    {hideSidebar && <Link to={'/super-admin/users'} className="back text-2xl text-[#44995b] cursor-pointer">
      <FaRegArrowAltCircleLeft/>
      </Link>}
            <h3>
              <Link to={"/"}>Home</Link>{" "}
              <MdKeyboardDoubleArrowRight className="icon" />{" "}
              <small className="text-gray-400">Super-Admin</small>
                <MdKeyboardDoubleArrowRight className="icon" />{" "}
              <span className="text-[#44995b]">
                {location.pathname.split("/")[2].charAt(0).toUpperCase() +
                  location.pathname.split("/")[2].slice(1, 30)}
              </span>
            </h3>
          </div>
          <div className="right_side">
        

            <div className="screenfull" onClick={toggleFullscreen}>
              {isFullscreen ? <RiFullscreenExitLine /> : <RiFullscreenLine />}
            </div>
            <div className="notify">
              <IoMdNotificationsOutline />
            </div>
            <div className="logo" onClick={() => setShowLogout(!showLogout)}>
              <img src={logo} alt="logo" />
      
            </div>
            <div
              className="user_details"
              onClick={() => setShowLogout(!showLogout)}
            >
              <h5>
               OnlineShop4U
              </h5>
              <small>aristostechteam@gmail.com</small>
            </div>
            <div className="icon" onClick={() => setShowLogout(!showLogout)}>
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
         
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default SuperAdmin_Content;
