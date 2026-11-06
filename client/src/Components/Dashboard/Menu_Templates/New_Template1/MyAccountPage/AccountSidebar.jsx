import {
  UserRound,
  Package,
  Coins,
  MapPin,
  Heart,
  Gift,
  Headphones,
  LogOut,
} from "lucide-react";
import { useContext } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";

const AccountSidebar = ({ Shop, sidebarOpen, setSidebarOpen, menuItems }) => {
  let navigate = useNavigate();
  let { backendUrl, client, setClient } = useContext(AppContext);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const handleLogout = async () => {
    if (!client) return;

    const toastId = toast.loading("Logging out...");

    try {
      await axios.get(`${backendUrl}/api/clientAuth/logout`, {
        withCredentials: true,
      });

      setClient(null);
      toast.success("Logged out successfully", { id: toastId });

      // Always go to shop root if available

      if (hostname === "onlineshop4u.in" || hostname === "localhost") {
        navigate(`/${Shop?.shopUsername}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed", {
        id: toastId,
      });
    }
  };

  return (
    <>
      {/* Overlay (Mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-900 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`
      fixed md:static top-0 left-0 z-900
      h-full md:h-auto
      w-72 md:w-64
      bg-white border-r border-gray-200 shadow-lg md:shadow-sm
      transform transition-transform duration-300 ease-in-out
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0
      
    `}
      >
        <div className="px-5 py-4 border-b border-gray-300 mb-3">
          <h2 className="font-semibold text-lg text-gray-800">My Account</h2>
        </div>

        <div className="flex flex-col gap-4">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-5 py-3 text-sm
              transition-all duration-200
              ${
                isActive
                  ? "border-l-4 border-blue-600 bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }`
              }
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.name}</span>
              </div>

              {item.badge && (
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-md">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}

          {client != null && (
            <div className="border-t border-gray-300 mt-2">
              <button
                onClick={() => handleLogout()}
                className="flex items-center gap-3 px-5 py-3 w-full text-sm
            text-gray-700 hover:bg-red-50 hover:text-red-600 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AccountSidebar;
