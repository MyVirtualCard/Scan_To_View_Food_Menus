import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaUserAlt,
  FaLock,
  FaEnvelope,
  FaPhoneAlt,
  FaRedoAlt,
} from "react-icons/fa";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import { MdOutlineLogin, MdVerifiedUser } from "react-icons/md";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { ShieldAlert } from "lucide-react";
import { GoVerified } from "react-icons/go";
import { RiLockPasswordLine } from "react-icons/ri";
import { HiArrowRight } from "react-icons/hi2";
const ClientLogin = ({
  signUpToggle,
  setSignUpToggle,
  setIsLogin,
  verifyAccountToggle,
  setVerifyAccountToggle,
  loading,
  setLoading,
}) => {
  const { backendUrl, setClient, client } = useContext(AppContext);
  // let{shopUsername}=useParams();
  const { shopUsername: paramShop } = useParams();
  const inputRef = useRef(null);
  const [Shop, setShop] = useState();
  const [formData, setFormData] = useState({ identifier: "" });
  const [otpModal, setOtpModal] = useState(false);
  const [clientId, setClientId] = useState(null);

  let [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const otpRefs = useRef([]);
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [resendTimer, setResendTimer] = useState(120);
  // ✅ Fetch shop data
  useEffect(() => {
    inputRef?.current?.focus();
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
          apiUrl = `${backendUrl}/api/allData/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/allData/customShop/${hostname}`;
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

  // ✅ Handle login
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     setLoading(true);
  //     const res = await axios.post(
  //       `${backendUrl}/api/clientAuth/login`,
  //       {...formData },
  //       { withCredentials: true }
  //     );

  //     if (res.data.success) {
  //       toast.success("✅ Logged in!");
  //       setSignUpToggle(false)
  //       setIsLogin(false)
  //       setClient(res.data.client);
  //       const hostname = window.location.hostname
  //         .replace(/^www\./, "")
  //         .toLowerCase();

  //       if (hostname === "localhost" || hostname === "onlineshop4u.in") {
  //         // 👉 Subpath model: /shopUsername/signup
  //         navigate(`/${Shop?.shopUsername}`);
  //       } else {
  //         // 👉 Custom domain model: /login
  //         navigate(`/`);
  //       }
  //     }
  //   } catch (err) {
  //     if (err.response?.status === 403 && err.response.data.clientId) {
  //       setClientId(err.response.data.clientId);
  //       setOtpModal(true);
  //     } else {
  //       toast.error(err.response?.data?.message || "Login failed");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    try {
      setLoading(true);

      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const pathParts = window.location.pathname.split("/").filter(Boolean);

      const shopUsername = pathParts[0] || "";

      const res = await axios.post(
        `${backendUrl}/api/clientAuth/login`,
        { ...formData },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );

      if (!res.data.success) {
        toast.error(res.data.message || "Login failed");
        return;
      }

      toast.success("Logged in successfully");

      setSignUpToggle(false);
      setIsLogin(false);
      setClient(res.data.client);

      if (hostname === "onlineshop4u.in" || hostname === "localhost") {
        navigate(`/${shopUsername}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      if (err.response?.status === 403 && err.response.data.clientId) {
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
  // const handleVerifyOtp = async () => {
  //   if (!otp) return toast.error("Enter OTP");
  //   try {
  //     setLoading(true);
  //     // 🔹 Tenant logic
  //     const hostname = window.location.hostname
  //       .replace(/^www\./, "")
  //       .toLowerCase();

  //     const pathParts = window.location.pathname.split("/").filter(Boolean);
  //     const shopUsername = pathParts[0] || "";
  //     const res = await axios.post(
  //       `${backendUrl}/api/clientAuth/verify-otp`,
  //       { clientId, otp },
  //       {
  //         withCredentials: true,
  //         headers: {
  //           "x-tenant-host": hostname,
  //           "x-tenant-path": shopUsername,
  //         },
  //       },
  //     );

  //     if (res.data.success) {
  //       toast.success("✅ Verified & Logged in!");
  //       console.log(res.data);
  //       setClient(res.data.client);
  //       setOtpModal(false);
  //       setIsLogin(false);
  //       setSignUpToggle(false);
  //       navigate(`/${Shop?.shopUsername}`);
  //     } else {
  //       toast.error(res.data.message);
  //     }
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "OTP verification failed");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleVerifyOtp = async (incomingOtp) => {
    const finalOtp = incomingOtp || otp.join("");

    if (finalOtp.length !== 6) {
      return toast.error("Enter complete OTP");
    }

    try {
      setLoading(true);

      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const shopUsername =
        window.location.pathname.split("/").filter(Boolean)[0] || "";

      const res = await axios.post(
        `${backendUrl}/api/clientAuth/verify-otp`,
        { clientId, otp: finalOtp },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );

      if (res.data.success) {
        toast.success("✅ Verified & Logged in!");
        setClient(res.data.client);
        setOtpModal(false);
        setIsLogin(false);
        setSignUpToggle(false);
        navigate(`/${Shop?.shopUsername}`);
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };
  // ✅ Resend OTP
  const handleResendOtp = async () => {
    // 🔹 Tenant logic
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const pathParts = window.location.pathname.split("/").filter(Boolean);
    const shopUsername = pathParts[0] || "";
    try {
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/resend-otp`,
        {
          clientId,
        },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );
      toast.success(res.data.message);
    } catch (err) {
      toast.error("Error resending OTP");
    }
  };
  const OTP_LENGTH = 6;
  const handlePaste = (e) => {
    e.preventDefault();

    const paste = e.clipboardData.getData("text").replace(/\D/g, "");

    if (paste.length !== OTP_LENGTH) return;

    const newOtp = paste.split("").slice(0, OTP_LENGTH);
    setOtp(newOtp);

    // Focus last box (feels premium)
    otpRefs.current[OTP_LENGTH - 1]?.focus();

    // Auto submit
    if (!loading) {
      handleVerifyOtp(paste);
    }
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "");
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value[0];

    setOtp(newOtp);

    // move focus
    if (index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    // 🔥 use fresh value
    if (newOtp.join("").length === 6) {
      handleVerifyOtp(newOtp.join(""));
    }
  };

  const handleOtpBackspace = (e, index) => {
    if (e.key !== "Backspace") return;

    const newOtp = [...otp];

    if (newOtp[index]) {
      // Clear current box
      newOtp[index] = "";
      setOtp(newOtp);
    } else if (index > 0) {
      // Move back and clear previous
      otpRefs.current[index - 1]?.focus();

      newOtp[index - 1] = "";
      setOtp(newOtp);
    }
  };
  // State
  const [forgotMode, setForgotMode] = useState(false);
  const [resetOtpModal, setResetOtpModal] = useState(false);
  const [resetClientId, setResetClientId] = useState(null);
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Handle Forgot Password
  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!formData.identifier) {
      return toast.error("Enter your email to reset password");
    }

    if (!formData.identifier.includes("@")) {
      return toast.error("Please enter a valid email address");
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/clientAuth/${paramShop}/forgot-password`,
        {
          email: formData.identifier.trim().toLowerCase(),
        },
      );

      if (res.data.success) {
        toast.success("OTP sent to your email");
        setResetClientId(res.data.clientId);
        setOtp("");
        setOtpModal(true); // ✅ THIS opens popup
        setForgotMode("verifyOtp"); // optional but clean
      } else {
        toast.error(res.data.message || "Failed to send reset OTP");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  // Create New Password
  const handleCreateNewPassword = async (e) => {
    e.preventDefault();
    if (!newPassword) return toast.error("Enter new password");
    if (!resetOtp) return toast.error("Enter OTP");

    try {
      setLoading(true);
      // 🔹 Tenant logic
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const pathParts = window.location.pathname.split("/").filter(Boolean);
      const shopUsername = pathParts[0] || "";
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/create-new-password`,
        {
          clientId: resetClientId,
          otp: resetOtp.trim(), // send as string
          newPassword,
        },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );

      if (res.data.success) {
        toast.success("Password updated! Please login");
        setForgotMode(false);
        setNewPassword("");
        setResetClientId(null);
        setResetOtp("");
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          // 👉 Subpath model: /shopUsername/signup
          navigate(`/${paramShop}/login`);
        } else {
          // 👉 Custom domain model: /login
          navigate(`/${paramShop}/login`);
        }
      } else {
        toast.error(res.data.message || "Failed to update password");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAccountRequest = async () => {
    let toastId;

    try {
      const email = formData.identifier?.trim().toLowerCase();

      /* ------------ VALIDATION ------------ */
      if (!email) {
        return toast.error("Enter your email to verify your account");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return toast.error("Enter a valid email address");
      }

      /* ------------ START LOADING ------------ */
      setLoading(true);
      toastId = toast.loading("Sending verification OTP...");

      /* ------------ TENANT LOGIC ------------ */
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const shopUsername =
        window.location.pathname.split("/").filter(Boolean)[0] || "";

      /* ------------ API CALL ------------ */
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/client/resend-otp`,
        { email },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );

      /* ------------ SUCCESS ------------ */
      toast.dismiss(toastId);

      if (!res.data.success) {
        return toast.error(res.data.message || "Failed to send OTP");
      }

      toast.success("OTP sent to your email");

      setClientId(res.data.clientId);

      // 🔥 IMPORTANT: always keep OTP as array
      setOtp(Array(6).fill(""));
      setResendTimer(120);

      setOtpModal(true);

      // focus first input
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    } catch (err) {
      toast.dismiss(toastId);

      toast.error(err?.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-start place-items-start justify-center h-full z-999">
        <div className="w-full sm:max-w-md mx-auto bg-white  py-3 px-1 sm:px-2 sm:py-6">
          {/* HEADER */}
          {verifyAccountToggle ? (
            <h2 className="text-2xl font-bold text-gray-900">
              Verify Your Account
            </h2>
          ) : (
            <h2 className="text-2xl font-bold text-gray-900">
              {forgotMode === true
                ? "Reset your password"
                : forgotMode === "setPassword"
                  ? "Create new password"
                  : "Login to your account"}
            </h2>
          )}

          <p className="text-sm text-gray-500 mt-1 mb-6">
            {forgotMode === true || verifyAccountToggle
              ? "Enter your email to receive a verification OTP"
              : forgotMode === "setPassword"
                ? "Choose a strong new password for your account"
                : "Welcome back. Please enter your login details"}
          </p>

          <form
            onSubmit={
              forgotMode === true
                ? handleForgotPassword
                : forgotMode === "setPassword"
                  ? handleCreateNewPassword
                  : handleSubmit
            }
            className="space-y-4"
          >
            {/* IDENTIFIER */}
            {forgotMode !== "setPassword" && (
              <div>
                <label className="text-xs font-semibold text-gray-600">
                  {verifyAccountToggle ? (
                    "Email Address"
                  ) : (
                    <>{forgotMode ? "Email Address" : "Phone or Email"}</>
                  )}
                </label>

                <div className="relative mt-1">
                  <FaUserAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    ref={inputRef}
                    type="text"
                    name="identifier"
                    placeholder={
                     verifyAccountToggle ? 'Email' : forgotMode ? "you@example.com" : "Phone or email"
                    }
                    value={formData.identifier}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-gray-300
                       focus:ring-1 focus:ring-[#80AB5E] focus:border-transparent
                       transition text-sm outline-none"
                    required
                  />
                </div>
              </div>
            )}

            {/* NEW PASSWORD */}
            {forgotMode === "setPassword" && (
              <div>
                <label className="text-xs font-semibold text-gray-600">
                  New Password
                </label>

                <div className="relative mt-1">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200
                       focus:ring-2 focus:ring-[#80AB5E] focus:border-transparent
                       transition text-sm"
                    required
                  />
                  <span
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                  >
                    {showPass ? <FaEye /> : <FaEyeSlash />}
                  </span>
                </div>
              </div>
            )}

            {/* CTA */}
            {verifyAccountToggle ? (
              <button
                type="button"
                onClick={handleVerifyAccountRequest}
                disabled={loading}
                className={`w-full mt-3 flex items-center justify-center gap-2
    bg-gradient-to-r from-[#80AB5E] to-[#63854a]
    text-white py-3 rounded-sm font-semibold text-sm
    transition-all shadow-md
    ${
      loading
        ? "opacity-70 cursor-not-allowed"
        : "hover:scale-[1.02] active:scale-[0.98]"
    }`}
              >
                {loading ? (
                  <>
                    {/* Spinner */}
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />

                    {/* Animated Text */}
                    <span className="animate-pulse tracking-wide">
                      Sending OTP...
                    </span>
                  </>
                ) : (
                  <>
                    Request Account Verification
                    <MdOutlineLogin className="text-lg transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 flex items-center justify-center gap-2
                 bg-gradient-to-r from-[#80AB5E] to-[#63854a]
                 text-white py-3 rounded-sm font-semibold text-sm
                 hover:scale-[1.02] active:scale-[0.98]
                 transition-all shadow-md disabled:opacity-50"
              >
                <>
                  {" "}
                  {loading
                    ? "Processing..."
                    : forgotMode === true
                      ? "Send OTP"
                      : forgotMode === "setPassword"
                        ? "Update Password"
                        : "Login"}
                </>

                <MdOutlineLogin className="text-lg" />
              </button>
            )}
          </form>
          {verifyAccountToggle ? (
            ""
          ) : (
            <>
              {!forgotMode && (
                <div className="flex items-center justify-start mt-2 text-xs">
                  {/* VERIFY ACCOUNT */}
                  <button
                    type="button"
                    onClick={() => setVerifyAccountToggle(true)}
                    className="flex items-center gap-1.5 text-blue-600 font-medium 
               hover:text-blue-700 transition group hover:underline underline-offset-4"
                  >
                    <MdVerifiedUser className="text-sm group-hover:scale-110 transition" />
                    Verify account
                  </button>

                  {/* FORGOT PASSWORD */}
                  {/* <button
                    type="button"
                    onClick={() => setForgotMode(true)}
                    className="flex items-center gap-1.5 text-[#80AB5E] font-medium 
               hover:text-[#63854a] transition group hover:underline underline-offset-4"
                  >
                    <RiLockPasswordLine className="text-sm group-hover:scale-110 transition" />
                    Forgot password?
                  </button> */}
                </div>
              )}
            </>
          )}

          {/* FOOTER */}
          {verifyAccountToggle ? (
            <p className="text-center text-sm mt-3 text-gray-600">
              Already verified your account?{" "}
              <button
                onClick={() => {
                  (setIsLogin(true),
                    setVerifyAccountToggle(false),
                    setSignUpToggle(true));
                }}
                className="text-[#80AB5E] font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          ) : (
            <p className="text-center text-sm mt-6 text-gray-600">
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(false);
                  setSignUpToggle(true);
                }}
                className="inline-flex items-center gap-1.5 text-[#80AB5E] font-semibold 
               hover:text-[#63854a] transition group"
              >
                Create account
                {/* <HiArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" /> */}
              </button>
            </p>
          )}
        </div>
      </div>

      {/* OTP Modal */}
      {otpModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[9999] backdrop-blur-[2px]">
          <div className="bg-white h-full sm:h-auto p-6 rounded-lg shadow-xl w-full max-w-sm relative">
            {/* HEADER */}
            <h3 className="text-xl font-bold text-gray-900 text-center">
              Verify your email
            </h3>

            <p className="text-gray-600 text-sm text-center mt-1 mb-5">
              Enter the 6-digit code sent to
              <span className="font-semibold text-gray-700 block">
                {client?.email || "your email"}
              </span>
            </p>

            {/* OTP INPUT BOXES */}
            <div className="flex justify-between gap-2 mb-5">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (otpRefs.current[i] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(e, i)}
                  onKeyDown={(e) => handleOtpBackspace(e, i)}
                  onPaste={handlePaste}
                  className={`w-11 h-11 text-center text-lg font-bold rounded-md
              border transition-all duration-200
              ${digit ? "border-[#80AB5E] bg-green-50" : "border-gray-300"}
              focus:ring-2 focus:ring-[#80AB5E] focus:scale-105 outline-none`}
                />
              ))}
            </div>

            {/* VERIFY BUTTON */}
            <button
              onClick={handleVerifyOtp}
              disabled={loading || otp.join("").length !== 6}
              className={`w-full py-2.5 rounded-sm font-medium text-white
          bg-gradient-to-r from-[#80AB5E] to-[#63854a]
          transition-all shadow-md
          ${
            loading
              ? "opacity-70 cursor-not-allowed"
              : "hover:scale-[1.02] active:scale-[0.98]"
          }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Verifying...
                </div>
              ) : (
                <div className="flex place-items-center justify-center gap-2">
                  <GoVerified /> Verify OTP
                </div>
              )}
            </button>

            {/* RESEND */}
            <button
              onClick={handleResendOtp}
              disabled={resendTimer > 0 || loading}
              className={`w-full mt-3 text-sm font-medium flex items-center justify-center gap-2
          ${
            resendTimer > 0
              ? "text-gray-400 cursor-not-allowed"
              : "text-[#80AB5E] hover:underline"
          }`}
            >
              <FaRedoAlt />
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
            </button>

            {/* CANCEL */}
            <button
              onClick={() => {
                if (!loading) setOtpModal(false);
              }}
              className="w-full mt-3 text-xs text-gray-500 hover:text-red-500"
            >
              Cancel & go back
            </button>

            {/* LOADING OVERLAY */}
            {loading && (
              <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-gray-300 border-t-[#80AB5E] rounded-full animate-spin" />
                  <span className="text-sm font-medium">Verifying...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ClientLogin;

{
  /* OTP Modal */
}
// {otpModal && (
//   <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-40">
//     <div className="bg-white p-6 rounded-sm shadow-lg w-full max-w-sm">
//       <h3 className="text-xl font-bold text-center text-gray-900">
//         Verify your email
//       </h3>

//       <p className="text-gray-600 text-sm text-center mt-1 mb-5">
//         We’ve sent a 6-digit OTP to your email address
//       </p>

//       <input
//         type="text"
//         value={otp}
//         onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
//         maxLength={6}
//         placeholder="••••••"
//         className="w-full border border-gray-300 outline-none rounded-sm
//              px-3 py-2 text-center tracking-widest text-lg mb-4
//              focus:ring-1 focus:ring-[#80AB5E]"
//       />

//       <button
//         onClick={handleVerifyOtp}
//         disabled={loading || otp.length !== 6}
//         className="w-full bg-[#80AB5E] text-white py-2.5 rounded-sm
//              font-medium hover:bg-[#6d9251]
//              transition disabled:opacity-50"
//       >
//         {loading ? "Verifying..." : "Verify OTP"}
//       </button>

//       {/* Resend */}
//       <button
//         onClick={handleResendOtp}
//         disabled={resendTimer > 0}
//         className={`w-full mt-3 text-sm font-medium flex items-center
//               justify-center gap-2
//     ${
//       resendTimer > 0
//         ? "text-gray-400 cursor-not-allowed"
//         : "text-blue-600 hover:underline"
//     }`}
//       >
//         <FaRedoAlt />
//         {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
//       </button>

//       {/* Back */}
//       <button
//         onClick={() => {
//           setOtpModal(false);
//         }}
//         className="w-full mt-3 text-xs text-gray-500 hover:text-red-500"
//       >
//         Cancel & go back
//       </button>
//     </div>
//   </div>
// )}
