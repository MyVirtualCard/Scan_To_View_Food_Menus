
import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate,useParams } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";
import StoreFooter from "../Footer/StoreFooter";
import { RiMailSendFill } from "react-icons/ri";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaLock,
  FaRegTimesCircle,
} from "react-icons/fa";

const Signup = () => {
  const { backendUrl, setClient } = useContext(AppContext);
  let{shopUsername}=useParams();
  const [Shop, setShop] = useState();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });

  const [otpModal, setOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [clientId, setClientId] = useState(null);
  const [loading, setLoading] = useState(false);
  let[showPass,setShowPass]=useState(false)
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const handleNavigateLogin = () => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    if (hostname === "localhost" || hostname === "onlineshop4u.in") {
      // 👉 Subpath model: /shopUsername/signup
      navigate(`/${shopUsername}/login`);
    } else {
      // 👉 Custom domain model: /signup
      navigate(`/${shopUsername}/login`);
    }
  };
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
      const res = await axios.post(`${backendUrl}/api/clientAuth/${shopUsername}/register`, {
        ...formData
      });

      if (res.data.success) {
        setClientId(res.data.clientId);
        setOtpModal(true);
      } else {
        toast.error(res.data.message || "Signup failed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error while signup!");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) return toast.error("Enter OTP");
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
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 w-full">
        <div className="w-full max-w-md bg-white rounded-2xl p-4 sm:p-8 mx-auto">
          <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">
            Create Your Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm mb-1 font-medium text-gray-600">
                Full Name
              </label>
              <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                <span className="px-3 bg-gray-100 text-gray-500">
                  <FaUser />
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  name="fullName"
                  placeholder="Enter your fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 outline-none"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm mb-1 font-medium text-gray-600">
                Phone Number
              </label>
              <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                <span className="px-3 bg-gray-100 text-gray-500">
                  <FaPhoneAlt />
                </span>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter your phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 outline-none"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm mb-1 font-medium text-gray-600">
                Email Address
              </label>
              <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                <span className="px-3 bg-gray-100 text-gray-500">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 outline-none"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-1 font-medium text-gray-600">
                Password
              </label>
              <div className="flex  relative items-center border border-gray-300 rounded-sm overflow-hidden">
                <span className="px-3 bg-gray-100 text-gray-500">
                  <FaLock />
                </span>
                <input
                  type={showPass ? 'text' :"password"}
                  name="password"
                  placeholder="Enter a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 outline-none"
                  required
                />
                <div className="pass absolute right-4 top-3">
                  {showPass ?   <FaEye className="text-green-900 cursor-pointer" onClick={()=>setShowPass(false)}/> : <FaEyeSlash className="text-gray-500 cursor-pointer" onClick={()=>setShowPass(true)}/> }
                
                  
                </div>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="sm:w-full mx-auto w-[100%] bg-[#80AB5E] text-white py-2.5 rounded-xs font-medium hover:bg-[#63854a] transition disabled:opacity-50 flex justify-center place-items-center gap-2"
            >
              {loading ? "Sending..." : "Send OTP"} <RiMailSendFill className="text-xl"/>
            </button>
          </form>

          <p className="text-center text-sm mt-5 text-gray-600">
            Already have an account?{" "}
            <button
              onClick={handleNavigateLogin}
              className="text-blue-600 font-medium hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      </div>

      {/* OTP Modal */}
      {otpModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40 z-40">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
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
              className="w-full border border-gray-300 outline-none rounded-lg px-3 py-2 text-center tracking-widest text-lg mb-4"
            />
            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full bg-[#80AB5E] text-white py-2 rounded-sm font-medium hover:bg-[#65854e] transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              onClick={() => setOtpModal(false)}
              className="w-full mt-3 flex items-center justify-center text-sm text-gray-500 hover:text-red-500 transition"
            >
              <FaRegTimesCircle className="mr-1" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="footer z-20">
        <StoreFooter Shop={Shop} />
      </div>
    </>
  );
};

export default Signup;
