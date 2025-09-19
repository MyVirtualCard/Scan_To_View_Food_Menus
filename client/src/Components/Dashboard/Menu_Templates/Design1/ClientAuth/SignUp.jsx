import React, { useState, useContext } from "react";
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const OtpVerification = ({ clientId, email, onVerified, onClose, backendUrl }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) return toast.error("Enter OTP");
    setLoading(true);
    try {
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/verify-otp`,
        { clientId, otp },
        { withCredentials: true }
      );
      toast.success(res.data.message || "Verification successful");
      onVerified();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    try {
      await axios.post(`${backendUrl}/api/clientAuth/resend-otp`, {
        clientId,
        email,
      });
      toast.success("OTP resent successfully");
    } catch (err) {
      toast.error("Failed to resend OTP");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-gray-100 bg-opacity-50 flex justify-center items-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-lg w-full max-w-sm relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          <h2 className="text-xl font-bold text-center text-gray-800 mb-4">
            Enter OTP
          </h2>
          <p className="text-sm text-center text-gray-600 mb-4">
            Please enter the 6-digit OTP sent to your email
          </p>

          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full border rounded-lg text-center text-lg tracking-widest p-2 mb-4 focus:border-blue-500 outline-none"
            placeholder="______"
          />

          <button
            onClick={handleVerifyOtp}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <p className="text-sm text-center mt-3">
            Didn’t get OTP?{" "}
            <button
              onClick={handleResendOtp}
              className="text-blue-600 font-medium hover:underline"
            >
              Resend
            </button>
          </p>

          <button
            onClick={onClose}
            className="absolute top-2 right-3 text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const AuthPage = () => {
  const { shopUsername } = useParams();
  const navigate = useNavigate();
  const { backendUrl, setClient } = useContext(AppContext);

  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  // OTP modal state
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [clientId, setClientId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit register/login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        // LOGIN
        const res = await axios.post(
          `${backendUrl}/api/clientAuth/login`,
          { shopUsername, email: formData.email, password: formData.password },
          { withCredentials: true }
        );

        if (res.data.requiresVerification) {
          // needs verification
          setClientId(res.data.clientId);
          setShowOtpModal(true);
          toast("Please verify your account with OTP");
        } else {
          const profile = await axios.get(`${backendUrl}/api/clientAuth/me`, {
            withCredentials: true,
          });
          if (profile.data.success) {
            setClient(profile.data.client);
            toast.success(res.data.message || "Login successful");
            navigate(`/${shopUsername}`);
          }
        }
      } else {
        // REGISTER
        const res = await axios.post(
          `${backendUrl}/api/clientAuth/register`,
          { ...formData, shopUsername },
          { withCredentials: true }
        );
        setClientId(res.data.clientId);
        setShowOtpModal(true);
        toast.success(res.data.message || "Registered successfully, verify OTP");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // After OTP verified
  const handleVerified = async () => {
    try {
      const profile = await axios.get(`${backendUrl}/api/clientAuth/me`, {
        withCredentials: true,
      });
      if (profile.data.success) {
        setClient(profile.data.client);
        navigate(`/${shopUsername}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <motion.div
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          {isLogin ? "LOGIN" : "CREATE ACCOUNT"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <>
              <div className="relative">
                <FaUser className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Name"
                />
              </div>

              <div className="relative">
                <FaPhoneAlt className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:border-blue-500 outline-none"
                  placeholder="Phone"
                />
              </div>
            </>
          )}

          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 border rounded-lg focus:border-blue-500 outline-none"
              placeholder="Email"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-10 pr-10 py-2 border rounded-lg focus:border-blue-500 outline-none"
              placeholder="Password"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading
              ? isLogin
                ? "Logging in..."
                : "Registering..."
              : isLogin
              ? "Login"
              : "Register"}
          </button>
        </form>

        {/* Switch */}
        <p className="text-center mt-4 text-sm text-gray-600">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-blue-600 hover:underline"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-blue-600 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </p>
      </motion.div>

      {/* OTP Modal */}
      {showOtpModal && (
        <OtpVerification
          clientId={clientId}
          email={formData.email}
          backendUrl={backendUrl}
          onVerified={handleVerified}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </div>
  );
};

export default AuthPage;
