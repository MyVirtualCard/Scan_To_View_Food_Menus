import { useContext, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChevronDown,
  FaBoxOpen,
  FaUser,
  FaSignOutAlt,
  FaHeart,
} from "react-icons/fa";
import toast from "react-hot-toast";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";

export default function UserDetail({ client, Shop }) {
  let { setClient, backendUrl,wishlist } = useContext(AppContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
    const [orders, setOrders] = useState([]);
     const [products, setProducts] = useState([]);
  const timeoutRef = useRef(null);
  // Fetch orders
  useEffect(() => {
    if (!client?._id) return;

    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/clients/${client._id}/orders`
        );
        if (res.data.success) setOrders(res.data.orders);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
    };
    fetchOrders();
  }, [client?._id, backendUrl]);
    // Fetch wishlist products
  useEffect(() => {
    const fetchProducts = async () => {
      if (!wishlist || wishlist.length === 0) {
        setProducts([]);
        return;
      }
      try {
        const res = await axios.post(`${backendUrl}/api/products/getMultiple`, {
          ids: wishlist,
        });
        setProducts(res.data.products || []);
      } catch (err) {
        console.error("Failed to fetch wishlist products:", err);
      }
    };
    fetchProducts();
  }, [wishlist, backendUrl]);
  
  const logout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(backendUrl + "/api/clientAuth/logout", {
        withCredentials: true,
      });
      setClient(null);
      toast.dismiss(toastId);
      toast.success("Logout Successfully!");

      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();
      if (hostname === "localhost" || hostname === "onlineshop4u.in") {
        navigate(`/${Shop?.shopUsername}`);
      } else {
        navigate(`/`);
      }
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };
  // Define all menu items
  const menuItems = [
    {
      label: `My Orders - ${orders.length}`,
      icon: <FaBoxOpen className="text-blue-500" />,
      path: `/${Shop?.shopUsername}/orders`,
      action: () => navigate(`/${Shop?.shopUsername}/orders`),
      hover:
        "hover:bg-gradient-to-r hover:from-blue-100 hover:to-indigo-100 hover:text-indigo-700",
    },
    {
      label: "Profile",
      icon: <FaUser className="text-green-500" />,
      path: `/${Shop?.shopUsername}/profile`,
      action: () => navigate(`/${Shop?.shopUsername}/profile`),
      hover:
        "hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 hover:text-green-700",
    },
    {
      label: `WishList - ${wishlist?.length}`,
      icon: <FaHeart className="text-pink-500" />,
      path: `/${Shop?.shopUsername}/wishlist`,
      action: () => navigate(`/${Shop?.shopUsername}/wishlist`),
      hover:
        "hover:bg-gradient-to-r hover:from-pink-100 hover:to-emerald-100 hover:text-pink-700",
    },
    {
      label: "Logout",
      icon: <FaSignOutAlt className="text-red-500" />,
      path: null, // no path since it's just logout
      action: logout,
      hover:
        "hover:bg-gradient-to-r hover:from-red-100 hover:to-pink-100 hover:text-red-700",
    },
  ];

  // Filter out menu item if its path matches current page
  const visibleMenu = menuItems.filter(
    (item) => !item.path || location.pathname !== item.path
  );


  const handleMouseEnter = () => {
    if (window.innerWidth < 768) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth < 768) return;
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 400);
  };

  const toggleDropdown = () => {
    if (window.innerWidth >= 768) return;
    setDropdownOpen((prev) => !prev);
  };

  return (
    <div
      className="relative flex items-center space-x-0 select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* User Avatar + Info */}
      <div
        className="flex items-center gap-2 bg-gradient-to-r sm:from-indigo-500 from-[#ffffff] to-[#ffffff] sm:to-purple-500 text-white rounded-sm sm:rounded-full sm:px-3 py-1 sm:shadow-md sm:hover:shadow-lg transition-all duration-300 cursor-pointer"
        onClick={toggleDropdown} // Mobile toggle
      >
        <img
          src={
            client?.avatar ||
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhVSHxKxeD9Tdg65juWHA_tU_Hyt89DgJ3qQ&s"
          }
          alt="User Avatar"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-1 border-white"
        />
        <span className="hidden sm:inline font-semibold text-sm">
          {client?.fullName || "User"}
        </span>
        <FaChevronDown
          className={`sm:text-white text-[#5dbe8e] text-xs transition-transform duration-300 ${
            dropdownOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <div className="absolute top-full right-0 mt-3 w-48 bg-white rounded-xl shadow-xl border border-gray-200 z-50 transform scale-95 opacity-0 animate-dropdown">
          {visibleMenu.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                item.action();
                setDropdownOpen(false);
              }}
              className={`flex items-center gap-2 w-full px-4 py-2 text-gray-700 transition-all duration-200 ${item.hover}`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Dropdown Animation */}
      <style>
        {`
          @keyframes dropdown {
            0% { opacity: 0; transform: scale(0.95) translateY(-5px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-dropdown {
            animation: dropdown 0.25s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
}
