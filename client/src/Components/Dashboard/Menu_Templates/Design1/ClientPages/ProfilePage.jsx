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
import Sidebar from "./sideBar";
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
    line1: client?.line1 || "",
    city: client?.city || "",
    pincode: client?.pincode || "",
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
        <Sidebar client={client} shop={shop}/>
        {/* Main Content */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white sm:rounded-2xl sm:shadow-md sm:p-6 pt-[10vh]"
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
              <label className="block text-sm font-medium">Address</label>
              <input
                type="line1"
                name="line1"
                value={formData.line1}
                readOnly
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1 bg-gray-100"
              />
            </div>
   <div>
              <label className="block text-sm font-medium">City</label>
              <input
                type="city"
                name="city"
                value={formData.city}
                readOnly
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1 bg-gray-100"
              />
            </div>
               <div>
              <label className="block text-sm font-medium">PinCode</label>
              <input
                type="pincode"
                name="pincode"
                value={formData.pincode}
                readOnly
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1 bg-gray-100"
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
