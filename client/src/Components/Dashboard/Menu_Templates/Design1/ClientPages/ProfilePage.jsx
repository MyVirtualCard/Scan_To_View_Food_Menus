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
    name: client?.name || "",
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
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white shadow-md rounded-2xl p-6 flex-shrink-0 w-full lg:w-72"
        >
          {/* Profile */}
          <div className="flex relative flex-col items-center text-center mb-6">
            <img
              src={
                formData.photo ||
                "https://img.freepik.com/premium-photo/color-user-icon-white-background_961147-8.jpg"
              }
              alt="Profile"
              className="w-24 h-24 rounded-full border shadow object-cover"
            />
            <h2 className="mt-4 font-semibold text-lg">{formData.name}</h2>
            <p className="text-gray-500 text-sm break-words">
              {formData.email}
            </p>

            <button
              onClick={logout}
              className="sm:hidden absolute -right-10 -top-5 flex items-center gap-2 p-3 rounded-lg transition hover:bg-red-100 text-red-600"
            >
              Logout <FaSignOutAlt className="mr-3" />
            </button>
            <button
              onClick={() => {
                const hostname = window.location.hostname
                  .replace(/^www\./, "")
                  .toLowerCase();

                if (
                  hostname === "localhost" ||
                  hostname === "onlineshop4u.in"
                ) {
                  // 👉 Subpath model: /shopUsername/signup
                  navigate(`/${shop?.shopUsername}`);
                } else {
                  // 👉 Custom domain model: /login
                  navigate(`/`);
                }
              }}
              className="sm:hidden absolute -left-10 -top-5 flex items-center gap-2 p-3 rounded-lg transition hover:bg-red-50 text-blue-600"
            >
              <FaHandPointLeft className="mr-0" /> Back
            </button>
          </div>

          {/* Desktop Vertical Menu */}
          <div className="hidden lg:flex flex-col space-y-3">
            <button
              className="flex items-center w-full p-3 rounded-lg transition hover:bg-blue-50 bg-blue-100 text-blue-600"
              onClick={() => navigate(`/${shop?.shopUsername}/profile`)}
            >
              <FaUser className="mr-3" /> My Profile
            </button>
            <button
              className="flex items-center w-full p-3 rounded-lg font-medium shadow-sm"
              onClick={() => navigate(`/${shop?.shopUsername}/orders`)}
            >
              <FaBox className="mr-3 text-green-600" /> My Orders
            </button>
            <button className="flex items-center w-full p-3 rounded-lg transition hover:bg-pink-50">
              <FaHeart className="mr-3 text-pink-500" /> Wishlists
            </button>
            <button
              onClick={logout}
              className="flex items-center w-full p-3 rounded-lg transition hover:bg-red-50 text-red-600"
            >
              <FaSignOutAlt className="mr-3" /> Logout
            </button>
          </div>

          {/* Mobile Horizontal Menu */}
          <div className="lg:hidden flex overflow-x-auto gap-3 py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <button
              className="flex-shrink-0 flex items-center p-3 rounded-lg bg-white shadow hover:bg-blue-50"
              onClick={() => navigate(`/${shop?.shopUsername}/profile`)}
            >
              <FaUser className="mr-2 text-blue-600" /> Profile
            </button>
            <button
              className="flex-shrink-0 flex items-center p-3 rounded-lg bg-blue-100 text-blue-600 font-medium shadow-sm"
              onClick={() => navigate(`/${shop?.shopUsername}/orders`)}
            >
              <FaBox className="mr-2" /> Orders
            </button>
            <button className="flex-shrink-0 flex items-center p-3 rounded-lg bg-white shadow hover:bg-pink-50">
              <FaHeart className="mr-2 text-pink-500" /> Wishlist
            </button>
            <button className="flex-shrink-0 flex items-center p-3 rounded-lg bg-white shadow hover:bg-red-50 text-red-600">
              <FaSignOutAlt className="mr-2" /> Logout
            </button>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Edit Profile
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

            <div>
              <label className="block text-sm font-medium">Profile Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="w-full mt-1"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center space-x-4">
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Save Changes
            </button>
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
