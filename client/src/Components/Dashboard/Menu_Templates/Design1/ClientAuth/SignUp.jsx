import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";
import StoreFooter from "../Footer/StoreFooter";

const Signup = ({ shopUsername }) => {
  const { backendUrl, setClient } = useContext(AppContext);
  const [Shop, setShop] = useState();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const [otpModal, setOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [clientId, setClientId] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Fetch shop data
  useEffect(() => {
    inputRef.current.focus();
    const fetchShopData = async () => {
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        let apiUrl = "";

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname
            .split("/")
            .filter(Boolean)[0];
          if (!pathSegment) throw new Error("Shop path not provided");
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }

        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
      } catch (err) {
        console.error("❌ Fetch error:", err);
      }
    };

    fetchShopData();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Signup -> Send OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${backendUrl}/api/clientAuth/register`, {
        ...formData,
        shopUsername: Shop?.shopUsername,
      });

      if (res.data.success) {
        setClientId(res.data.clientId);
        setOtpModal(true);
      } else {
        alert(res.data.message || "Signup failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while signup!");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) return alert("Enter OTP");
    try {
      setLoading(true);
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/verify-otp`,
        {
          clientId,
          otp,
        },
        { withCredentials: true }
      ); // important for cookie

      if (res.data.success) {
        setClient(res.data.client);
        toast.success("✅ Email verified & logged in!");
        setOtpModal(false);
        navigate(`/${Shop?.shopUsername}`);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error while verifying OTP!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
       <div className="flex items-center justify-center min-h-screen bg-gray-50 z-15">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          CREATE YOUR ACCOUNT
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              ref={inputRef}
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-400 outline-none rounded px-3 py-2"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm mb-1">Phone Number</label>
            <div className="flex">
              <span className="flex items-center px-3 border border-gray-400 rounded-l bg-gray-100 font-medium text-gray-600">
                🇮🇳 +91
              </span>
              <input
                type="text"
                name="phone"
                placeholder="Enter your phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-400 rounded-r px-3 py-2 outline-none"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-400 outline-none rounded px-3 py-2"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter a password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-400 outline-none rounded px-3 py-2"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "SEND OTP"}
          </button>
        </form>

        <p className="text-center text-sm mt-5">
          Already have an account?{" "}
          <Link
            to={`/${Shop?.shopUsername}/login`}
            className="text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>

      {/* OTP Modal */}
      {otpModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-100  bg-opacity-50 z-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
            <h3 className="text-xl font-semibold text-center mb-4">
              Enter OTP
            </h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              An OTP has been sent to <b>{formData.email}</b>
            </p>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full border border-gray-400 outline-none rounded px-3 py-2 text-center tracking-widest text-lg mb-4"
            />
            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              onClick={() => setOtpModal(false)}
              className="w-full mt-3 text-sm text-gray-500 hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
  
    </div>
    <div className="footer z-20">
          <StoreFooter Shop={Shop}/>
    </div>
    </>
 
  );
};

export default Signup;
