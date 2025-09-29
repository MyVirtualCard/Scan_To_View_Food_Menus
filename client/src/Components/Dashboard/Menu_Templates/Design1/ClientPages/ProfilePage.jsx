import React, { useContext, useState, useEffect } from "react";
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

  const [formData, setFormData] = useState({
    fullName: client?.fullName || "",
    phone: client?.phone || "",
    email: client?.email || "",
    line1: client?.line1 || "",
    city: client?.city || "",
    pincode: client?.pincode || "",
  });

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  // Fetch client data
  const fetchUserData = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/clientAuth/client/${client?._id}`,
        { withCredentials: true }
      );
      setClient(res.data.client);
      setFormData({
        fullName: res.data.client?.fullName || "",
        phone: res.data.client?.phone || "",
        email: res.data.client?.email || "",
        line1: res.data.client?.line1 || "",
        city: res.data.client?.city || "",
        pincode: res.data.client?.pincode || "",
      });
    } catch (err) {
      console.log(err);
      setClient(null);
    }
  };

  // Fetch shop data
  const fetchShopData = async () => {
    try {
      const apiUrl =
        hostname === "localhost" || hostname === "onlineshop4u.in"
          ? `${backendUrl}/api/alldata/${
              window.location.pathname.split("/").filter(Boolean)[0]
            }`
          : `${backendUrl}/api/alldata/customShop/${hostname}`;

      const res = await axios.get(apiUrl);
      setShop(res.data.shop || null);
    } catch (err) {
      console.error("❌ Fetch shop error:", err);
      setShop(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
    fetchShopData();
  }, [backendUrl]);

  // Input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Save/Update profile
  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `${backendUrl}/api/clientAuth/guest/edit`,
        { ...formData, clientId: client?._id },
        { withCredentials: true }
      );
      if (res.data.success) {
        setClient(res.data.client);
        toast.success("Profile updated successfully ✅");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to update profile ❌");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-[10vh]">
      <div className="max-w-[1300px] mx-auto px-4 flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <Sidebar client={client} shop={shop} loading={loading} />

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

          {client ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium">Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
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
                    className="w-full border border-gray-400 rounded p-2 mt-1 bg-gray-100"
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
                    type="text"
                    name="line1"
                    value={formData.line1}
                    onChange={handleChange}
                    className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">PinCode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1"
                  />
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleUpdate}
                  className="px-6 py-2 bg-[#80AB5E] text-white rounded-lg shadow hover:bg-[#6f954f] transition"
                >
                  Save Changes
                </button>
              </div>
            </>
          ) : (
            <p className="text-gray-500">Please log in to edit your profile.</p>
          )}
        </motion.div>
      </div>

      <div className="mt-10 max-w-[1300px] mx-auto">
        <StoreFooter Shop={shop} />
      </div>
    </div>
  );
};

export default ProfilePage;
