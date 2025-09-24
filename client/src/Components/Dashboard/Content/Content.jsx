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
import { RiFullscreenExitLine, RiMenu2Line } from "react-icons/ri";
import { IoMdNotificationsOutline } from "react-icons/io";
import { RiFullscreenLine } from "react-icons/ri";
import { FaExternalLinkAlt } from "react-icons/fa";
import { GiEarthAmerica } from "react-icons/gi";
import { motion } from "framer-motion";
import { Crown, Calendar, Clock } from "lucide-react";
import dayjs from "dayjs"; // make sure you install dayjs: npm i dayjs
import { LuSettings } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
const Content = ({ user, sideMenuclose, setsideMenuclose }) => {
  let navigate = useNavigate();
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
  // Calculate remaining days
  const remainingDays = plan?.subscription?.endDate
    ? dayjs(plan.subscription.endDate).diff(dayjs(), "day")
    : null;

  return (
    <>
      <div className="content_container relative">
        <div className={`top_nav ${sideMenuclose ? "expand" : ""}`}>
          <div className="left_side flex gap-2 justify-start place-content-center my-auto">
            {/* <div
              className="menu_icon"
              onClick={() => setsideMenuclose(!sideMenuclose)}
            >
              {sideMenuclose ? <RiMenu2Line /> : <RiMenu2Line />}
            </div> */}
            <h3>
              <Link to={"/"}>Home</Link>{" "}
              <MdKeyboardDoubleArrowRight className="icon" />{" "}
              <span>
                {location.pathname.split("/")[2].charAt(0).toUpperCase() +
                  location.pathname.split("/")[2].slice(1, 30)}
              </span>
            </h3>
          </div>
          <div className="right_side">
            {shop?.length > 0 && (
              <>
                {shop[0]?.customDomain ? (
                  <a
                    className="store_link"
                    href={
                      shop[0]?.customDomain?.startsWith("http")
                        ? shop[0]?.customDomain
                        : `https://${shop[0]?.customDomain}`
                    }
                    target="_blank"
                  >
                    <GiEarthAmerica />
                    <small>Visit Store</small>
                  </a>
                ) : (
                  <a
                    className="store_link"
                    href={`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${
                      shop[0]?.shopUsername
                    }`}
                    target="_blank"
                  >
                    <GiEarthAmerica />
                    <small>Visit Store</small>
                  </a>
                )}
              </>
            )}

            {/* <div className="support flex justify-center gap-3 place-items-center">
              <small>Support</small>
            </div> */}
            <div className="updation flex justify-between place-items-center">
              <div className="screenfull" onClick={toggleFullscreen}>
                {isFullscreen ? <RiFullscreenExitLine /> : <RiFullscreenLine />}
              </div>
              <div className="notify">
                <IoMdNotificationsOutline />
              </div>

              {plan?.subscription?.planName === "Business Plan" ||
                (plan?.subscription?.planName === "Premium Plan" && (
                  <div className="setting" onClick={() => navigate("setting")}>
                    <LuSettings />
                  </div>
                ))}
            </div>

            <div
              className={`logo ${
                shop.length <= 0 &&
                "from-purple-500 to-indigo-500  bg-gradient-to-r"
              }  text-white shadow-md`}
              onClick={() => setShowLogout(!showLogout)}
            >
              {shop.length > 0 ? (
                <img
                  src={
                    shop[0].logo?.url ||
                    "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                  }
                  alt="logo"
                  className="w-12 h-12  rounded-full bg-white object-cover border border-gray-300 shadow-sm"
                />
              ) : (
                <>{user?.firstname?.charAt(0)?.toUpperCase()}</>
              )}
            </div>
            <div
              className="user_details"
              onClick={() => setShowLogout(!showLogout)}
            >
              <h5>
                {user?.firstname?.charAt(0)?.toUpperCase() +
                  user?.firstname?.slice(1, 30)?.toLowerCase()}{" "}
              </h5>
              <small>{user?.email.toLowerCase()}</small>
            </div>
            <div
              className="icon  shadow-md"
              onClick={() => setShowLogout(!showLogout)}
            >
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
        <div
          className="page_container relative"
          onClick={() => setShowLogout(false)}
        >
          {/* <div className="absolute top-4 left-45 plan_tooltip z-100">
            {plan?.subscription?.planName ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex items-center gap-3 px-5 py-2 rounded-sm bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
        
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="p-2 bg-white/20 rounded-full shadow-md"
                >
                  <Crown size={15} className="text-yellow-300" />
                </motion.div>

        
                <div className="flex flex-col leading-tight">
                  <span className="text-xs font-bold tracking-wide uppercase">
                    {plan?.subscription?.planName}
                  </span>

             

                  {plan?.subscription?.planName === "Free Plan" ? (
                    <div className="flex items-center gap-1 text-xs text-green-100">
                      <Calendar size={14} className="animate-pulse" />
                      <span>
                       Life Time Access
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-green-100">
                      <Calendar size={14} className="animate-pulse" />
                      <span>
                        {plan?.subscription?.duration?.split("")[0]}{" "}
                        {plan?.subscription?.duration?.split("")[1] === "M"
                          ? "Month"
                          : "Year"}
                      </span>
                    </div>
                  )}

     
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2 px-6 py-2 rounded-sm bg-gray-200 text-gray-700 shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-sm font-medium">No Active Plan</span>
              </motion.div>
            )}
          </div> */}
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Content;
