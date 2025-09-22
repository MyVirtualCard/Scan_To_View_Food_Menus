import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";
import StoreFooter from "../Footer/StoreFooter";

const ClientLogin = () => {
  const { backendUrl } = useContext(AppContext);
  const inputRef = useRef(null);
  const [Shop, setShop] = useState();
  const [formData, setFormData] = useState({ identifier: "", password: "" });
  const [otpModal, setOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [clientId, setClientId] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Fetch shop data
  useEffect(() => {
    inputRef.current.focus();
    const fetchShopData = async () => {
      try {
        const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
        let apiUrl = "";

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname.split("/").filter(Boolean)[0];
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

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${backendUrl}/api/clientAuth/login`, {
        shopUsername: Shop?.shopUsername,
        ...formData,
      }, { withCredentials: true });

      if (res.data.success) {
        toast.success("✅ Logged in!");
        navigate(`/${Shop?.shopUsername}`);
      }
    } catch (err) {
      if (err.response?.status === 403 && err.response.data.clientId) {
        // 🔥 Unverified, OTP required
        setClientId(err.response.data.clientId);
        setOtpModal(true);
      } else {
        toast.error(err.response?.data?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) return alert("Enter OTP");
    try {
      setLoading(true);
      const res = await axios.post(`${backendUrl}/api/clientAuth/verify-otp`, {
        clientId,
        otp,
      }, { withCredentials: true });

      if (res.data.success) {
        toast.success("✅ Verified & Logged in!");
        setOtpModal(false);
        navigate(`/${Shop?.shopUsername}`);
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Resend OTP
  const handleResendOtp = async () => {
    try {
      const res = await axios.post(`${backendUrl}/api/clientAuth/resend-otp`, { clientId });
      toast.success(res.data.message);
    } catch (err) {
      toast.error("Error resending OTP");
    }
  };

  return (
    <>
       <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          LOGIN TO YOUR ACCOUNT
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Phone or Email */}
          <div>
            <label className="block text-sm mb-1">Phone or Email</label>
            <input
              ref={inputRef}
              type="text"
              name="identifier"
              placeholder="Phone or Email"
              value={formData.identifier}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 outline-none"
              required
            />
            <div className="text-right mt-1">
              <a href="/forgot-password" className="text-blue-600 text-sm">
                Forgot Password?
              </a>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "LOGIN"}
          </button>
        </form>

        <p className="text-center text-sm mt-5">
          Don’t have an account?{" "}
          <Link
            to={`/${Shop?.shopUsername}/signup`}
            className="text-blue-600 hover:underline"
          >
            Create
          </Link>
        </p>
      </div>

      {/* OTP Modal */}
      {otpModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
            <h3 className="text-xl font-semibold text-center mb-4">Verify OTP</h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              Enter the OTP sent to your email
            </p>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full border border-gray-400 rounded outline-none px-3 py-2 text-center tracking-widest text-lg mb-4"
            />
            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              onClick={handleResendOtp}
              className="w-full mt-3 text-blue-600 text-sm hover:underline"
            >
              Resend OTP
            </button>
          </div>
        </div>
      )}
    </div>
       <div className="footer">
          <StoreFooter Shop={Shop}/>
    </div>
    </>
 
  );
};

export default ClientLogin;
