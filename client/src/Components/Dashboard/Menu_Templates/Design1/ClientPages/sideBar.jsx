import { useLocation, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBox,
  FaHeart,
  FaHandPointLeft,
  FaHome,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
const Sidebar = ({ client }) => {
  const location = useLocation();
  let{backendUrl}=useContext(AppContext)
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);
      const fetchShopData = async () => {
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        let apiUrl =
          hostname === "localhost" || hostname === "onlineshop4u.in"
            ? `${backendUrl}/api/alldata/${
                window.location.pathname.split("/").filter(Boolean)[0]
              }`
            : `${backendUrl}/api/alldata/customShop/${hostname}`;
        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
      } catch (err) {
        console.error("❌ Fetch shop error:", err);
      }
    };
    // Fetch shop
  useEffect(() => {

    fetchShopData();
  }, [backendUrl]);
  const isActive = (path) => location.pathname === path;
  // ✅ Dynamic Home path based on hostname
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const homePath =
    hostname === "localhost" || hostname === "onlineshop4u.in"
      ? `/${shop?.shopUsername}`
      : `/`;
  const menuItems = [
    {
      label: "Home",
      path: homePath,
      icon: <FaHome />,
      activeColor: "text-green-600",
    },
    {
      label: "Profile",
      path: `/${shop?.shopUsername}/profile`,
      icon: <FaUser />,
      activeColor: "text-blue-600",
    },
    {
      label: "Orders",
      path: `/${shop?.shopUsername}/orders`,
      icon: <FaBox />,
      activeColor: "text-indigo-600",
    },
    {
      label: "Wishlist",
      path: `/${shop?.shopUsername}/wishlist`,
      icon: <FaHeart />,
      activeColor: "text-pink-600",
    },
  ];
console.log(shop)
  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:flex flex-col bg-white rounded-2xl shadow-lg p-5 w-72 flex-shrink-0"
      >
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-8 relative">
          <img
            src={
              client?.profileImage ||
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhVSHxKxeD9Tdg65juWHA_tU_Hyt89DgJ3qQ&s"
            }
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-gray-200 shadow-md object-cover"
          />
          <h2 className="mt-4 font-bold text-lg text-gray-800">
            {client?.name}
          </h2>
          <p className="text-gray-500 text-sm break-words">{client?.email}</p>

          {/* Back button */}
          <div className="absolute flex gap-2 -top-6 -left-6 sm:-left-20">
            <button
              onClick={() => {
                const hostname = window.location.hostname
                  .replace(/^www\./, "")
                  .toLowerCase();
                if (
                  hostname === "localhost" ||
                  hostname === "onlineshop4u.in"
                ) {
                  navigate(`/${shop?.shopUsername}`);
                } else {
                  navigate(`/`);
                }
              }}
              className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg flex justify-center items-center gap-2 shadow-sm"
            >
              <FaHandPointLeft /> Back
            </button>
          </div>
        </div>

        {/* Menu (Vertical) */}
        <div className="flex flex-col gap-3">
          {menuItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`flex items-center px-4 py-3 rounded-xl font-medium text-sm transition-all
                  ${
                    active
                      ? `bg-gray-100 ${item.activeColor} shadow-sm`
                      : "text-gray-600 hover:bg-gray-50"
                  }
                `}
              >
                <span
                  className={`mr-3 text-lg ${
                    active ? item.activeColor : "text-gray-400"
                  }`}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Mobile Top Menu */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="lg:hidden fixed top-0 pt-[12vh] left-0 right-0 bg-white shadow-md flex justify-around items-center py-3 border-b border-gray-300 rounded-b-2xl z-50"
      >
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center text-xs transition ${
                active ? item.activeColor : "text-gray-500"
              }`}
            >
              <span
                className={`text-lg mb-1 ${
                  active ? item.activeColor : "text-gray-400"
                }`}
              >
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </motion.div>
    </>
  );
};

export default Sidebar;
