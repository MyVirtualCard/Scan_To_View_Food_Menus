import React, { useContext, useEffect, useState } from "react";
import {
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { motion } from "framer-motion";
import { BiRightArrowAlt } from "react-icons/bi";
import { FiShoppingBag } from "react-icons/fi";
import Lottie from "lottie-react";
import emptyProfile from "../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import { FiUserPlus, FiLogIn } from "react-icons/fi";
import { Delete, Menu, Save } from "lucide-react";

const MyProfile = () => {
  const { Shop, client, fetchClient, setSidebarOpen,lastSegment } = useOutletContext();
  let { backendUrl, signUpToggle, setSignUpToggle } = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "male",
  });

  const [loading, setLoading] = useState(false);

  /* ------------ SYNC WHEN CLIENT LOADS ------------ */
  useEffect(() => {
    if (client) {
      setFormData({
        fullName: client.fullName || "",
        email: client.email || "",
        phone: client.phone || "",
        gender: client.gender || "male",
      });
    }
  }, [client]);

  /* ------------ INPUT CHANGE ------------ */
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /* ------------ SAVE PROFILE ------------ */
  const handleSave = async () => {
    try {
      if (!formData.fullName || formData.fullName.length < 3) {
        return toast.error("Name must be at least 3 characters");
      }

      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(formData.phone)) {
        return toast.error("Enter valid 10-digit mobile number");
      }

      setLoading(true);
      const toastId = toast.loading("Updating profile...");

      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const pathParts = window.location.pathname.split("/").filter(Boolean);

      const shopUsername = pathParts[0] || "";

      const res = await axios.put(
        `${backendUrl}/api/clientAuth/client/update-profile`,
        {
          fullName: formData.fullName.trim(),
          phone: formData.phone,
          gender: formData.gender,
        },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );

      toast.dismiss(toastId);

      if (!res.data.success) {
        return toast.error(res.data.message);
      }

      toast.success("Profile updated successfully");
      await fetchClient();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const EmptyProfile = ({ Shop }) => {
    const navigate = useNavigate();

    const buildPath = (path) => {
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

      return isMain ? `/${Shop?.shopUsername}${path}` : path;
    };

    return (
      <div className="w-full min-h-[75vh] flex items-center justify-center sm:px-4 bg-gray-50 relative">
        <button
          onClick={() => setSidebarOpen(true)}
          className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
 p-2 rounded-sm
    hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
        >
          <Menu size={20} /> <span>My {lastSegment}</span> 
        </button>
        <div className="sm:max-w-xl w-full bg-white border border-gray-100  p-2 sm:p-10 text-center flex flex-col items-center rounded-md">
          {/* Animation */}
          <div className="w-56 sm:w-72 mb-6">
            <Lottie animationData={emptyProfile} loop autoplay />
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            You’re Not Signed In
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
            Create an account to manage orders, save addresses, track
            deliveries, and enjoy a faster checkout experience.
          </p>

          {/* CTA Section */}
          <div className="flex flex-row sm:flex-row gap-4 w-full justify-center">
            {/* Primary Signup */}
            <button
              onClick={() => setSignUpToggle(true)}
              className="group flex items-center justify-center gap-2
              bg-gradient-to-r from-[#80AB5E] to-[#63854a]
              hover:from-[#6f964f] hover:to-[#55753e]
              text-white px-8 py-3 rounded-sm text-sm font-semibold
              shadow-md transition-all duration-300 active:scale-[0.98]"
            >
              <FiUserPlus size={16} />
              Create Account
            </button>

            {/* Secondary Login */}
            <button
              onClick={() => setSignUpToggle(true)}
              className="flex items-center justify-center gap-2
              px-8 py-3 rounded-sm text-sm font-medium
              border border-gray-300 text-gray-700
              hover:bg-gray-100 transition"
            >
              <FiLogIn size={16} />
              Login
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (client == null) {
    return <EmptyProfile Shop={Shop} />;
  }

  return (
    <div className="max-w-6xl mx-auto bg-white p-2 md:p-2">
      <div className="flex items-center gap-3 mb-6 md:hidden">
        <button
          onClick={() => setSidebarOpen(true)}
          className="bg-white border border-gray-200
    shadow-sm p-2 rounded-lg
    hover:bg-gray-100 active:scale-95 transition"
        >
          <Menu size={20} />
        </button>

        <div>
          <h2 className="text-lg font-semibold">My Profile</h2>
          <p className="text-xs text-gray-500">
            Manage your personal information
          </p>
        </div>
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="text-sm font-medium text-gray-600">Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="mt-2 w-full border border-gray-300 rounded-md px-4 py-2
              focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            value={formData.email}
            disabled
            className="mt-2 w-full border border-gray-300  rounded-md px-4 py-2 cursor-none bg-gray-100"
          />
        </div>

        {/* Mobile */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Mobile No *
          </label>
          <div className="flex mt-2">
            <span className="px-4 py-2 bg-gray-100 border border-gray-300  border-r-0 rounded-l-md text-sm">
              +91
            </span>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-r-md px-4 py-2
                focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="text-sm font-medium text-gray-600">
            Gender (optional)
          </label>

          <div className="flex gap-6 mt-3">
            {["male", "female", "other"].map((g) => (
              <label key={g} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={formData.gender === g}
                  onChange={handleChange}
                  className="accent-blue-600 w-4 h-4"
                />
                <span className="capitalize text-sm text-gray-700">{g}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="mt-10 flex flex-row md:flex-row justify-between gap-4">
        <button
          className="px-3 py-2 sm:px-6 sm:py-2 border border-red-500 text-red-600 rounded-sm
          hover:bg-red-50 transition flex place-items-center justify-center gap-2 text-sm"
        >
        <Delete size={16}/>  Delete Account
        </button>

        <button
          onClick={handleSave}
          disabled={loading}
          className={`px-3 flex place-items-center justify-center gap-2 py-2 sm:px-8 sm:py-2 bg-blue-600 text-white rounded-sm shadow-md text-sm
            transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
            }`}
        >
          <Save size={16}/>{loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default MyProfile;
