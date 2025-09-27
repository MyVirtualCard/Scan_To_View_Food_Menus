import React, { useContext, useState, useEffect } from "react";
import {
  FaUser,
  FaBox,
  FaHeart,
  FaSignOutAlt,
  FaHandPointLeft,
} from "react-icons/fa";
import StoreFooter from "../Footer/StoreFooter";
import { AppContext } from "../../../../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { backendUrl, client, setClient } = useContext(AppContext);
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: client?.fullName || "",
    phone: client?.phone || "",
    email: client?.email || "",
  });

  // Fetch client data
  const fetchUserData = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/clientAuth/client/${client?._id}`,
        {
          withCredentials: true,
        }
      );
      setClient(res.data.client);
    } catch (err) {
      console.log(err);
      setClient(null);
    }
  };

  // Fetch shop data
  useEffect(() => {
    fetchUserData();
    const fetchShopData = async () => {
      setLoading(true);
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        let apiUrl = "";
        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname
            .split("/")
            .filter(Boolean)[0];
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }
        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
        setCategories(res.data.categories || []);
      } catch (err) {
        console.error("❌ Fetch shop error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchShopData();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) setFormData({ ...formData, photo: URL.createObjectURL(file) });
  };
  const handleSave = () => {
    alert("Changes saved ✅");
    console.log(formData);
  };
  const logout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(backendUrl + "/api/clientAuth/logout", {
        withCredentials: true, // ✅ so it sends cookie to backend
      });
      // Optional: clear global auth state and navigate
      setClient(null);
      toast.dismiss(toastId); // ✅ remove loading
      toast.success("Logout Successfully!");
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      if (hostname === "localhost" || hostname === "onlineshop4u.in") {
        // 👉 Subpath model: /shopUsername/signup
        navigate(`/${shop?.shopUsername}`);
      } else {
        // 👉 Custom domain model: /login
        navigate(`/`);
      }
    } catch (error) {
      toast.dismiss(toastId); // ✅ remove loading
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="bg-gray-50 min-h-screen pt-[10vh]">
      <div className="max-w-[1300px] mx-auto px-4 flex flex-col lg:flex-row gap-6">
         {/* Sidebar */}
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-xl shadow-sm p-4 w-full lg:w-72 flex-shrink-0"
                    >
                      <div className="flex flex-col items-center text-center mb-6 relative">
                        <img
                          src={
                            client?.profileImage ||
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhVSHxKxeD9Tdg65juWHA_tU_Hyt89DgJ3qQ&s"
                          }
                          alt="Profile"
                          className="w-20 h-20 rounded-full border border-gray-300 shadow-sm object-cover"
                        />
                        <h2 className="mt-3 font-semibold text-lg">{client?.name}</h2>
                        <p className="text-gray-500 text-sm break-words">{client?.email}</p>
                        <div className="absolute flex gap-2 -top-5 -left-5 sm:-left-20">
                          <button
                            onClick={() => navigate(`/${shop?.shopUsername}`)}
                            className="text-blue-600 bg-blue-50 hover:bg-blue-100 p-2  flex justify-center place-items-center gap-2"
                          >
                            <FaHandPointLeft /> Back to Order
                          </button>
                        </div>
                      </div>
            
                      <div
                        className="flex flex-row lg:flex-col w-full 
                            justify-around lg:justify-start 
                            space-x-1 lg:space-x-0 lg:space-y-2 
                            bg-white rounded-xl shadow-sm p-0 lg:p-4"
                      >
                        {/* Profile */}
                        <button
                          className="flex items-center justify-center lg:justify-start 
                           w-full px-3 py-2 rounded-lg 
                           hover:bg-blue-50 transition 
                           text-gray-700 font-medium"
                          onClick={() => navigate(`/${shop?.shopUsername}/profile`)}
                        >
                          <FaUser className="mr-2 text-blue-600  sm:inline" />
                          <span className="text-sm sm:text-base">Profile</span>
                        </button>
            
                        {/* Orders (active state example) */}
                        <button
                          className="flex items-center justify-center lg:justify-start 
                           w-full px-3 py-2 rounded-lg 
                           bg-blue-100 text-blue-600 font-semibold shadow-sm"
                          onClick={() => navigate(`/${shop?.shopUsername}/orders`)}
                        >
                          <FaBox className="mr-2  sm:inline" />
                          <span className="text-sm sm:text-base">Orders</span>
                        </button>
            
                        {/* Wishlist */}
                        <button
                          className="flex items-center justify-center lg:justify-start 
                           w-full px-3 py-2 rounded-lg 
                           hover:bg-pink-50 transition 
                           text-gray-700 font-medium"
                             onClick={() => navigate(`/${shop?.shopUsername}/wishlist`)}
                        >
                          <FaHeart className="mr-2 text-pink-500  sm:inline" />
                          <span className="text-sm sm:text-base">Wishlist</span>
                        </button>
                      </div>
                    </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white sm:rounded-2xl sm:shadow-md sm:p-6 p-4"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Edit Profile
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1"
              />
            </div>

         
          </div>

      
        </motion.div>
      </div>

      <div className="mt-10 max-w-[1300px] mx-auto">
        <StoreFooter Shop={shop} />
      </div>
    </div>
  );
};

export default ProfilePage;
