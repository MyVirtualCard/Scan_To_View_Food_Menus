// import React, { useContext, useState, useEffect, useRef } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import {
//   FaUserAlt,
//   FaLock,
//   FaEnvelope,
//   FaPhoneAlt,
//   FaRedoAlt,
// } from "react-icons/fa";

// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import { MdOutlineLogin, MdVerifiedUser } from "react-icons/md";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { ShieldAlert } from "lucide-react";
// import { GoVerified } from "react-icons/go";
// import { RiLockPasswordLine } from "react-icons/ri";
// import { HiArrowRight } from "react-icons/hi2";
// const ClientLogin = ({
//   signUpToggle,
//   setSignUpToggle,
//   setIsLogin,
//   verifyAccountToggle,
//   setVerifyAccountToggle,
//   loading,
//   setLoading,
// }) => {
//   const { backendUrl, setClient, client } = useContext(AppContext);
//   // let{shopUsername}=useParams();
//   const { shopUsername: paramShop } = useParams();
//   const inputRef = useRef(null);
//   const [Shop, setShop] = useState();
//   const [formData, setFormData] = useState({ identifier: "" });
//   const [otpModal, setOtpModal] = useState(false);
//   const [clientId, setClientId] = useState(null);

//   let [showPass, setShowPass] = useState(false);
//   const navigate = useNavigate();
//   const otpRefs = useRef([]);
//   const [otp, setOtp] = useState(Array(6).fill(""));
//   const [resendTimer, setResendTimer] = useState(90);
//   // ✅ Fetch shop data
//   useEffect(() => {
//     inputRef?.current?.focus();
//     const fetchShopData = async () => {
//       try {
//         const hostname = window.location.hostname
//           .replace(/^www\./, "")
//           .toLowerCase();
//         let apiUrl = "";

//         if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//           const pathSegment = window.location.pathname
//             .split("/")
//             .filter(Boolean)[0];
//           if (!pathSegment) throw new Error("Shop path not provided");
//           apiUrl = `${backendUrl}/api/allData/${pathSegment}`;
//         } else {
//           apiUrl = `${backendUrl}/api/allData/customShop/${hostname}`;
//         }

//         const res = await axios.get(apiUrl);
//         setShop(res.data.shop || null);
//       } catch (err) {
//         console.error("❌ Fetch error:", err);
//       }
//     };
//     fetchShopData();
//   }, []);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (loading) return;

//     try {
//       setLoading(true);

//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const pathParts = window.location.pathname.split("/").filter(Boolean);

//       const shopUsername = pathParts[0] || "";

//       const res = await axios.post(
//         `${backendUrl}/api/clientAuth/login`,
//         { ...formData },
//         {
//           withCredentials: true,
//           headers: {
//             "x-tenant-host": hostname,
//             "x-tenant-path": shopUsername,
//           },
//         },
//       );

//       if (!res.data.success) {
//         toast.error(res.data.message || "Login failed");
//         return;
//       }

//       toast.success("Logged in successfully");

//       setSignUpToggle(false);
//       setIsLogin(false);
//       setClient(res.data.client);

//       if (hostname === "onlineshop4u.in" || hostname === "localhost") {
//         navigate(`/${shopUsername}`, { replace: true });
//       } else {
//         navigate("/", { replace: true });
//       }
//     } catch (err) {
//       if (err.response?.status === 403 && err.response.data.clientId) {
//         setClientId(err.response.data.clientId);
//         setOtpModal(true);
//       } else {
//         toast.error(err.response?.data?.message || "Login failed");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOtp = async (incomingOtp) => {
//     const finalOtp = incomingOtp || otp.join("");

//     if (finalOtp.length !== 6) {
//       return toast.error("Enter complete OTP");
//     }

//     try {
//       setLoading(true);

//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const shopUsername =
//         window.location.pathname.split("/").filter(Boolean)[0] || "";

//       const res = await axios.post(
//         `${backendUrl}/api/clientAuth/verify-otp`,
//         { clientId, otp: finalOtp },
//         {
//           withCredentials: true,
//           headers: {
//             "x-tenant-host": hostname,
//             "x-tenant-path": shopUsername,
//           },
//         },
//       );

//       if (res.data.success) {
//         toast.success("✅ Verified & Logged in!");
//         setClient(res.data.client);
//         setOtpModal(false);
//         setIsLogin(false);
//         setSignUpToggle(false);
//         navigate(`/${Shop?.shopUsername}`);
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "OTP verification failed");
//     } finally {
//       setLoading(false);
//     }
//   };
//   // ✅ Resend OTP
//   const handleResendOtp = async () => {
//     // 🔹 Tenant logic
//     const hostname = window.location.hostname
//       .replace(/^www\./, "")
//       .toLowerCase();

//     const pathParts = window.location.pathname.split("/").filter(Boolean);
//     const shopUsername = pathParts[0] || "";
//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/clientAuth/resend-otp`,
//         {
//           clientId,
//         },
//         {
//           withCredentials: true,
//           headers: {
//             "x-tenant-host": hostname,
//             "x-tenant-path": shopUsername,
//           },
//         },
//       );
//       toast.success(res.data.message);
//     } catch (err) {
//       toast.error("Error resending OTP");
//     }
//   };
//   const OTP_LENGTH = 6;
//   const handlePaste = (e) => {
//     e.preventDefault();

//     const paste = e.clipboardData.getData("text").replace(/\D/g, "");

//     if (paste.length !== OTP_LENGTH) return;

//     const newOtp = paste.split("").slice(0, OTP_LENGTH);
//     setOtp(newOtp);

//     // Focus last box (feels premium)
//     otpRefs.current[OTP_LENGTH - 1]?.focus();

//     // Auto submit
//     if (!loading) {
//       handleVerifyOtp(paste);
//     }
//   };

//   const handleOtpChange = (e, index) => {
//     const value = e.target.value.replace(/\D/g, "");
//     if (!value) return;

//     const newOtp = [...otp];
//     newOtp[index] = value[0];

//     setOtp(newOtp);

//     // move focus
//     if (index < 5) {
//       otpRefs.current[index + 1]?.focus();
//     }

//     // 🔥 use fresh value
//     if (newOtp.join("").length === 6) {
//       handleVerifyOtp(newOtp.join(""));
//     }
//   };

//   const handleOtpBackspace = (e, index) => {
//     if (e.key !== "Backspace") return;

//     const newOtp = [...otp];

//     if (newOtp[index]) {
//       // Clear current box
//       newOtp[index] = "";
//       setOtp(newOtp);
//     } else if (index > 0) {
//       // Move back and clear previous
//       otpRefs.current[index - 1]?.focus();

//       newOtp[index - 1] = "";
//       setOtp(newOtp);
//     }
//   };
//   // State
//   const [forgotMode, setForgotMode] = useState(false);
//   const [resetOtpModal, setResetOtpModal] = useState(false);
//   const [resetClientId, setResetClientId] = useState(null);
//   const [resetOtp, setResetOtp] = useState("");
//   const [newPassword, setNewPassword] = useState("");

//   // Handle Forgot Password
//   const handleForgotPassword = async (e) => {
//     e.preventDefault();

//     if (!formData.identifier) {
//       return toast.error("Enter your email to reset password");
//     }

//     if (!formData.identifier.includes("@")) {
//       return toast.error("Please enter a valid email address");
//     }

//     try {
//       setLoading(true);

//       const res = await axios.post(
//         `${backendUrl}/api/clientAuth/${paramShop}/forgot-password`,
//         {
//           email: formData.identifier.trim().toLowerCase(),
//         },
//       );

//       if (res.data.success) {
//         toast.success("OTP sent to your email");
//         setResetClientId(res.data.clientId);
//         setOtp("");
//         setOtpModal(true); // ✅ THIS opens popup
//         setForgotMode("verifyOtp"); // optional but clean
//       } else {
//         toast.error(res.data.message || "Failed to send reset OTP");
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create New Password
//   const handleCreateNewPassword = async (e) => {
//     e.preventDefault();
//     if (!newPassword) return toast.error("Enter new password");
//     if (!resetOtp) return toast.error("Enter OTP");

//     try {
//       setLoading(true);
//       // 🔹 Tenant logic
//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const pathParts = window.location.pathname.split("/").filter(Boolean);
//       const shopUsername = pathParts[0] || "";
//       const res = await axios.post(
//         `${backendUrl}/api/clientAuth/create-new-password`,
//         {
//           clientId: resetClientId,
//           otp: resetOtp.trim(), // send as string
//           newPassword,
//         },
//         {
//           withCredentials: true,
//           headers: {
//             "x-tenant-host": hostname,
//             "x-tenant-path": shopUsername,
//           },
//         },
//       );

//       if (res.data.success) {
//         toast.success("Password updated! Please login");
//         setForgotMode(false);
//         setNewPassword("");
//         setResetClientId(null);
//         setResetOtp("");
//         const hostname = window.location.hostname
//           .replace(/^www\./, "")
//           .toLowerCase();

//         if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//           // 👉 Subpath model: /shopUsername/signup
//           navigate(`/${paramShop}/login`);
//         } else {
//           // 👉 Custom domain model: /login
//           navigate(`/${paramShop}/login`);
//         }
//       } else {
//         toast.error(res.data.message || "Failed to update password");
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyAccountRequest = async () => {
//     let toastId;

//     try {
//       const email = formData.identifier?.trim().toLowerCase();

//       /* ------------ VALIDATION ------------ */
//       if (!email) {
//         return toast.error("Enter your email to verify your account");
//       }

//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(email)) {
//         return toast.error("Enter a valid email address");
//       }

//       /* ------------ START LOADING ------------ */
//       setLoading(true);
//       toastId = toast.loading("Sending verification OTP...");

//       /* ------------ TENANT LOGIC ------------ */
//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       const shopUsername =
//         window.location.pathname.split("/").filter(Boolean)[0] || "";

//       /* ------------ API CALL ------------ */
//       const res = await axios.post(
//         `${backendUrl}/api/clientAuth/client/resend-otp`,
//         { email },
//         {
//           withCredentials: true,
//           headers: {
//             "x-tenant-host": hostname,
//             "x-tenant-path": shopUsername,
//           },
//         },
//       );

//       /* ------------ SUCCESS ------------ */
//       toast.dismiss(toastId);

//       if (!res.data.success) {
//         return toast.error(res.data.message || "Failed to send OTP");
//       }

//       toast.success("OTP sent to your email");

//       setClientId(res.data.clientId);

//       // 🔥 IMPORTANT: always keep OTP as array
//       setOtp(Array(6).fill(""));
//       setResendTimer(90);

//       setOtpModal(true);

//       // focus first input
//       setTimeout(() => {
//         otpRefs.current[0]?.focus();
//       }, 100);
//     } catch (err) {
//       toast.dismiss(toastId);

//       toast.error(err?.response?.data?.message || "Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <div className="flex items-start place-items-start justify-center h-full z-999">
//         <div className="w-full sm:max-w-md mx-auto bg-white  py-3 px-1 sm:px-2 sm:py-6">
//           {/* HEADER */}
//           {verifyAccountToggle ? (
//             <h2 className="text-2xl font-bold text-gray-900">
//               Verify Your Account
//             </h2>
//           ) : (
//             <h2 className="text-2xl font-bold text-gray-900">
//               {forgotMode === true
//                 ? "Reset your password"
//                 : forgotMode === "setPassword"
//                   ? "Create new password"
//                   : "Login to your account"}
//             </h2>
//           )}

//           <p className="text-sm text-gray-500 mt-1 mb-6">
//             {forgotMode === true || verifyAccountToggle
//               ? "Enter your email to receive a verification OTP"
//               : forgotMode === "setPassword"
//                 ? "Choose a strong new password for your account"
//                 : "Welcome back. Please enter your login details"}
//           </p>

//           <form
//             onSubmit={
//               forgotMode === true
//                 ? handleForgotPassword
//                 : forgotMode === "setPassword"
//                   ? handleCreateNewPassword
//                   : handleSubmit
//             }
//             className="space-y-4"
//           >
//             {/* IDENTIFIER */}
//             {forgotMode !== "setPassword" && (
//               <div>
//                 <label className="text-xs font-semibold text-gray-600">
//                   {verifyAccountToggle ? (
//                     "Email Address"
//                   ) : (
//                     <>{forgotMode ? "Email Address" : "Phone or Email"}</>
//                   )}
//                 </label>

//                 <div className="relative mt-1">
//                   <FaUserAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
//                   <input
//                     ref={inputRef}
//                     type="text"
//                     name="identifier"
//                     placeholder={
//                       verifyAccountToggle
//                         ? "Email"
//                         : forgotMode
//                           ? "you@example.com"
//                           : "Phone or email"
//                     }
//                     value={formData.identifier}
//                     onChange={handleChange}
//                     className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-gray-300
//                        focus:ring-1 focus:ring-[#80AB5E] focus:border-transparent
//                        transition text-sm outline-none"
//                     required
//                   />
//                 </div>
//               </div>
//             )}

//             {/* NEW PASSWORD */}
//             {forgotMode === "setPassword" && (
//               <div>
//                 <label className="text-xs font-semibold text-gray-600">
//                   New Password
//                 </label>

//                 <div className="relative mt-1">
//                   <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
//                   <input
//                     type={showPass ? "text" : "password"}
//                     placeholder="••••••••"
//                     value={newPassword}
//                     onChange={(e) => setNewPassword(e.target.value)}
//                     className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200
//                        focus:ring-2 focus:ring-[#80AB5E] focus:border-transparent
//                        transition text-sm"
//                     required
//                   />
//                   <span
//                     onClick={() => setShowPass(!showPass)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
//                   >
//                     {showPass ? <FaEye /> : <FaEyeSlash />}
//                   </span>
//                 </div>
//               </div>
//             )}

//             {/* CTA */}
//             {verifyAccountToggle ? (
//               <button
//                 type="button"
//                 onClick={handleVerifyAccountRequest}
//                 disabled={loading}
//                 className={`w-full mt-3 flex items-center justify-center gap-2
//     bg-gradient-to-r from-[#80AB5E] to-[#63854a]
//     text-white py-3 rounded-sm font-semibold text-sm
//     transition-all shadow-md
//     ${
//       loading
//         ? "opacity-70 cursor-not-allowed"
//         : "hover:scale-[1.02] active:scale-[0.98]"
//     }`}
//               >
//                 {loading ? (
//                   <>
//                     {/* Spinner */}
//                     <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />

//                     {/* Animated Text */}
//                     <span className="animate-pulse tracking-wide">
//                       Sending OTP...
//                     </span>
//                   </>
//                 ) : (
//                   <>
//                     Request Account Verification
//                     <MdOutlineLogin className="text-lg transition-transform group-hover:translate-x-1" />
//                   </>
//                 )}
//               </button>
//             ) : (
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full mt-3 flex items-center justify-center gap-2
//                  bg-gradient-to-r from-[#80AB5E] to-[#63854a]
//                  text-white py-3 rounded-sm font-semibold text-sm
//                  hover:scale-[1.02] active:scale-[0.98]
//                  transition-all shadow-md disabled:opacity-50"
//               >
//                 <>
//                   {" "}
//                   {loading
//                     ? "Processing..."
//                     : forgotMode === true
//                       ? "Send OTP"
//                       : forgotMode === "setPassword"
//                         ? "Update Password"
//                         : "Login"}
//                 </>

//                 <MdOutlineLogin className="text-lg" />
//               </button>
//             )}
//           </form>
//           {verifyAccountToggle ? (
//             ""
//           ) : (
//             <>
//               {!forgotMode && (
//                 <div className="flex items-center justify-start mt-2 text-xs">
//                   {/* VERIFY ACCOUNT */}
//                   <button
//                     type="button"
//                     onClick={() => setVerifyAccountToggle(true)}
//                     className="flex items-center gap-1.5 text-blue-600 font-medium
//                hover:text-blue-700 transition group hover:underline underline-offset-4"
//                   >
//                     <MdVerifiedUser className="text-sm group-hover:scale-110 transition" />
//                     Verify account
//                   </button>

//                   {/* FORGOT PASSWORD */}
//                   {/* <button
//                     type="button"
//                     onClick={() => setForgotMode(true)}
//                     className="flex items-center gap-1.5 text-[#80AB5E] font-medium
//                hover:text-[#63854a] transition group hover:underline underline-offset-4"
//                   >
//                     <RiLockPasswordLine className="text-sm group-hover:scale-110 transition" />
//                     Forgot password?
//                   </button> */}
//                 </div>
//               )}
//             </>
//           )}

//           {/* FOOTER */}
//           {verifyAccountToggle ? (
//             <p className="text-center text-sm mt-3 text-gray-600">
//               Already verified your account?{" "}
//               <button
//                 onClick={() => {
//                   (setIsLogin(true),
//                     setVerifyAccountToggle(false),
//                     setSignUpToggle(true));
//                 }}
//                 className="text-[#80AB5E] font-semibold hover:underline"
//               >
//                 Login
//               </button>
//             </p>
//           ) : (
//             <p className="text-center text-sm mt-6 text-gray-600">
//               Don’t have an account?{" "}
//               <button
//                 type="button"
//                 onClick={() => {
//                   setIsLogin(false);
//                   setSignUpToggle(true);
//                 }}
//                 className="inline-flex items-center gap-1.5 text-[#80AB5E] font-semibold
//                hover:text-[#63854a] transition group"
//               >
//                 Create account
//                 {/* <HiArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" /> */}
//               </button>
//             </p>
//           )}
//         </div>
//       </div>

//       {/* OTP Modal */}
//       {otpModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[9999] backdrop-blur-[2px]">
//           <div className="bg-white h-full sm:h-auto p-6 rounded-lg shadow-xl w-full max-w-sm relative">
//             {/* HEADER */}
//             <h3 className="text-xl font-bold text-gray-900 text-center">
//               Verify your email
//             </h3>

//             <p className="text-gray-600 text-sm text-center mt-1 mb-5">
//               Enter the 6-digit code sent to
//               <span className="font-semibold text-gray-700 block">
//                 {client?.email || "your email"}
//               </span>
//             </p>

//             {/* OTP INPUT BOXES */}
//             <div className="flex justify-between gap-2 mb-5">
//               {otp.map((digit, i) => (
//                 <input
//                   key={i}
//                   ref={(el) => (otpRefs.current[i] = el)}
//                   type="text"
//                   maxLength={1}
//                   value={digit}
//                   onChange={(e) => handleOtpChange(e, i)}
//                   onKeyDown={(e) => handleOtpBackspace(e, i)}
//                   onPaste={handlePaste}
//                   className={`w-11 h-11 text-center text-lg font-bold rounded-md
//               border transition-all duration-200
//               ${digit ? "border-[#80AB5E] bg-green-50" : "border-gray-300"}
//               focus:ring-2 focus:ring-[#80AB5E] focus:scale-105 outline-none`}
//                 />
//               ))}
//             </div>

//             {/* VERIFY BUTTON */}
//             <button
//               onClick={handleVerifyOtp}
//               disabled={loading || otp.join("").length !== 6}
//               className={`w-full py-2.5 rounded-sm font-medium text-white
//           bg-gradient-to-r from-[#80AB5E] to-[#63854a]
//           transition-all shadow-md
//           ${
//             loading
//               ? "opacity-70 cursor-not-allowed"
//               : "hover:scale-[1.02] active:scale-[0.98]"
//           }`}
//             >
//               {loading ? (
//                 <div className="flex items-center justify-center gap-2">
//                   <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
//                   Verifying...
//                 </div>
//               ) : (
//                 <div className="flex place-items-center justify-center gap-2">
//                   <GoVerified /> Verify OTP
//                 </div>
//               )}
//             </button>

//             {/* RESEND */}
//             <button
//               onClick={handleResendOtp}
//               disabled={resendTimer > 0 || loading}
//               className={`w-full mt-3 text-sm font-medium flex items-center justify-center gap-2
//           ${
//             resendTimer > 0
//               ? "text-gray-400 cursor-not-allowed"
//               : "text-[#80AB5E] hover:underline"
//           }`}
//             >
//               <FaRedoAlt />
//               {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
//             </button>

//             {/* CANCEL */}
//             <button
//               onClick={() => {
//                 if (!loading) setOtpModal(false);
//               }}
//               className="w-full mt-3 text-xs text-gray-500 hover:text-red-500"
//             >
//               Cancel & go back
//             </button>

//             {/* LOADING OVERLAY */}
//             {loading && (
//               <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-lg">
//                 <div className="flex items-center gap-2">
//                   <div className="w-5 h-5 border-2 border-gray-300 border-t-[#80AB5E] rounded-full animate-spin" />
//                   <span className="text-sm font-medium">Verifying...</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ClientLogin;

import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { AppContext } from "../../../../../../../Context/Global_Context";

const GREEN = "#63854a";
const OTP_LENGTH = 6;

const inputBase =
  "h-11 w-full rounded-sm border border-slate-300 bg-slate-50/80 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#80AB5E] focus:bg-white focus:ring-4 focus:ring-[#80AB5E]/10";

const panelMotion = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.16 } },
};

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
  const { shopUsername: paramShop } = useParams();
  const navigate = useNavigate();

  const [shop, setShop] = useState(null);
  const [screen, setScreen] = useState(
    verifyAccountToggle ? "verify-account" : "login",
  );
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [otpPurpose, setOtpPurpose] = useState("login");
  const [clientId, setClientId] = useState(null);
  const [resendTimer, setResendTimer] = useState(90);
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetClientId, setResetClientId] = useState(null);
  const otpRefs = useRef([]);
  const identifierRef = useRef(null);

  const hostname = () =>
    window.location.hostname.replace(/^www\./, "").toLowerCase();

  const tenantHeaders = () => ({
    "x-tenant-host": hostname(),
    "x-tenant-path":
      window.location.pathname.split("/").filter(Boolean)[0] || "",
  });

  useEffect(() => {
    let active = true;
    const fetchShop = async () => {
      try {
        const host = hostname();
        let url;
        if (host === "localhost" || host === "onlineshop4u.in") {
          const slug = window.location.pathname.split("/").filter(Boolean)[0];
          if (!slug) return;
          url = `${backendUrl}/api/allData/${slug}`;
        } else {
          url = `${backendUrl}/api/allData/customShop/${host}`;
        }
        const response = await axios.get(url);
        if (active) setShop(response.data.shop || null);
      } catch (error) {
        console.error("Unable to load shop details:", error);
      }
    };
    fetchShop();
    return () => {
      active = false;
    };
  }, [backendUrl]);

  useEffect(() => {
    if (verifyAccountToggle) setScreen("verify-account");
  }, [verifyAccountToggle]);

  useEffect(() => {
    if (
      screen === "login" ||
      screen === "verify-account" ||
      screen === "forgot"
    ) {
      identifierRef.current?.focus();
    }
    if (screen === "otp") otpRefs.current[0]?.focus();
  }, [screen]);

  useEffect(() => {
    if (screen !== "otp" || resendTimer <= 0) return undefined;
    const timer = window.setInterval(() => {
      setResendTimer((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen, resendTimer > 0]);

  const beginOtp = (purpose, id, seconds = 90) => {
    setOtpPurpose(purpose);
    setClientId(id);
    setOtp(Array(OTP_LENGTH).fill(""));
    setResendTimer(seconds);
    setScreen("otp");
  };

  const finishLogin = (data) => {
    setClient(data.client);
    setSignUpToggle(false);
    setIsLogin(false);
    const host = hostname();
    const slug =
      window.location.pathname.split("/").filter(Boolean)[0] ||
      shop?.shopUsername ||
      paramShop;
    if (host === "localhost" || host === "onlineshop4u.in") {
      navigate(`/${slug || ""}`, { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!identifier.trim() || !password) {
      toast.error("Enter your email or phone and password");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUrl}/api/clientAuth/login`,
        { identifier: identifier.trim(), password },
        { withCredentials: true, headers: tenantHeaders() },
      );
      if (!response.data.success) {
        toast.error(response.data.message || "Login failed");
        return;
      }
      toast.success("Welcome back!");
      finishLogin(response.data);
    } catch (error) {
      const data = error.response?.data;
      if (error.response?.status === 403 && data?.clientId) {
        toast("Please verify your account to continue");
        beginOtp("login", data.clientId, 90);
      } else {
        toast.error(data?.message || "Unable to sign in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRequestVerification = async () => {
    const email = identifier.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }
    let toastId;
    try {
      setLoading(true);
      toastId = toast.loading("Sending verification code...");
      const response = await axios.post(
        `${backendUrl}/api/clientAuth/client/resend-otp`,
        { email },
        { withCredentials: true, headers: tenantHeaders() },
      );
      if (!response.data.success)
        throw new Error(response.data.message || "Unable to send OTP");
      toast.dismiss(toastId);
      toast.success("Verification code sent");
      beginOtp("verify-account", response.data.clientId, 90);
    } catch (error) {
      if (toastId) toast.dismiss(toastId);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to send verification code",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (event) => {
    event.preventDefault();
    const email = identifier.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }
    let toastId;
    try {
      setLoading(true);
      toastId = toast.loading("Requesting password reset...");
      const response = await axios.post(
        `${backendUrl}/api/clientAuth/${paramShop}/forgot-password`,
        { email },
        { withCredentials: true, headers: tenantHeaders() },
      );
      if (!response.data.success)
        throw new Error(response.data.message || "Failed to send reset OTP");
      toast.dismiss(toastId);
      toast.success("Password reset code sent");
      setResetClientId(response.data.clientId);
      beginOtp("reset-password", response.data.clientId, 90);
    } catch (error) {
      if (toastId) toast.dismiss(toastId);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to request password reset",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (incomingCode = otp.join("")) => {
    const code = String(incomingCode).trim();
    if (code.length !== OTP_LENGTH || loading || !clientId) {
      if (code.length !== OTP_LENGTH)
        toast.error("Enter the complete 6-digit code");
      return;
    }
    // Password-reset OTP is validated by the existing create-new-password endpoint.
    // Do not send it to the normal account-verification endpoint.
    if (otpPurpose === "reset-password") {
      setOtp(code.split(""));
      setScreen("new-password");
      return;
    }

    let toastId;
    try {
      setLoading(true);
      toastId = toast.loading("Verifying code...");
      const response = await axios.post(
        `${backendUrl}/api/clientAuth/verify-otp`,
        { clientId, otp: code },
        { withCredentials: true, headers: tenantHeaders() },
      );
      if (!response.data.success)
        throw new Error(response.data.message || "Invalid verification code");
      toast.dismiss(toastId);

      toast.success(
        otpPurpose === "login"
          ? "Account verified. Welcome back!"
          : "Email verified successfully",
      );
      finishLogin(response.data);
    } catch (error) {
      if (toastId) toast.dismiss(toastId);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "OTP verification failed",
      );
      setOtp(Array(OTP_LENGTH).fill(""));
      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNewPassword = async (event) => {
    event.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must contain at least 6 characters");
      return;
    }
    if (otp.join("").length !== OTP_LENGTH || !resetClientId) {
      toast.error("Your reset session is incomplete. Request a new code.");
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUrl}/api/clientAuth/create-new-password`,
        { clientId: resetClientId, otp: otp.join(""), newPassword },
        { withCredentials: true, headers: tenantHeaders() },
      );
      if (!response.data.success)
        throw new Error(response.data.message || "Password update failed");
      toast.success("Password updated. Please sign in.");
      setPassword("");
      setNewPassword("");
      setResetClientId(null);
      setClientId(null);
      setOtp(Array(OTP_LENGTH).fill(""));
      setScreen("login");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to update password",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0 || loading || !clientId) return;
    let toastId;
    try {
      setLoading(true);
      toastId = toast.loading("Sending a new code...");
      let response;
      if (otpPurpose === "reset-password") {
        response = await axios.post(
          `${backendUrl}/api/clientAuth/${paramShop}/forgot-password`,
          { email: identifier.trim().toLowerCase() },
          { withCredentials: true, headers: tenantHeaders() },
        );
      } else {
        response = await axios.post(
          `${backendUrl}/api/clientAuth/client/resend-otp`,
          { clientId },
          { withCredentials: true, headers: tenantHeaders() },
        );
      }
      if (!response.data.success)
        throw new Error(response.data.message || "Could not resend code");
      if (response.data.clientId) {
        setClientId(response.data.clientId);
        if (otpPurpose === "reset-password")
          setResetClientId(response.data.clientId);
      }
      toast.dismiss(toastId);
      toast.success("A new code has been sent");
      setOtp(Array(OTP_LENGTH).fill(""));
      setResendTimer(90);
      otpRefs.current[0]?.focus();
    } catch (error) {
      if (toastId) toast.dismiss(toastId);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Could not resend code",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (event, index) => {
    const digits = event.target.value.replace(/\D/g, "");
    if (!digits) {
      setOtp((current) =>
        current.map((digit, i) => (i === index ? "" : digit)),
      );
      return;
    }
    if (digits.length >= OTP_LENGTH) {
      const next = digits.slice(0, OTP_LENGTH).split("");
      setOtp(next);
      handleVerifyOtp(next.join(""));
      return;
    }
    const next = [...otp];
    next[index] = digits.slice(-1);
    setOtp(next);
    if (index < OTP_LENGTH - 1) otpRefs.current[index + 1]?.focus();
    if (next.every(Boolean)) handleVerifyOtp(next.join(""));
  };

  const handleOtpKeyDown = (event, index) => {
    if (event.key === "Backspace") {
      if (otp[index]) {
        setOtp((current) =>
          current.map((digit, i) => (i === index ? "" : digit)),
        );
      } else if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
    if (event.key === "ArrowLeft" && index > 0)
      otpRefs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1)
      otpRefs.current[index + 1]?.focus();
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();
    const code = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (code.length !== OTP_LENGTH) return;
    setOtp(code.split(""));
    handleVerifyOtp(code);
  };

  const goToLogin = () => {
    setScreen("login");
    setVerifyAccountToggle(false);
    setIsLogin(true);
    setOtp(Array(OTP_LENGTH).fill(""));
  };

  const title = {
    login: "Welcome back",
    "verify-account": "Verify your account",
    forgot: "Reset your password",
    otp: "Enter verification code",
    "new-password": "Create new password",
  }[screen];

  const subtitle = {
    login: "Sign in to continue shopping and manage your orders.",
    "verify-account":
      "Enter your registered email to receive a verification code.",
    forgot: "We'll send a one-time code to your registered email.",
    otp: "Enter the 6-digit code sent to your email address.",
    "new-password": "Choose a new password for your account.",
  }[screen];

  const shopName = shop?.shopName || "your account";

  const renderField = (label, icon, children) => {
    const Icon = icon;
    return (
      <label className="block">
        <span className="mb-1.5 block text-xs font-bold text-slate-700">
          {label}
        </span>
        <span className="relative block">
          <Icon
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          {children}
        </span>
      </label>
    );
  };

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[430px] flex-col justify-center py-2">
      <AnimatePresence mode="wait" initial={false}>
        {screen === "otp" ? (
          <motion.section key="otp" {...panelMotion} className="w-full">
            <button
              type="button"
              onClick={() =>
                setScreen(
                  otpPurpose === "reset-password"
                    ? "forgot"
                    : otpPurpose === "verify-account"
                      ? "verify-account"
                      : "login",
                )
              }
              disabled={loading}
              className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-[#63854a] disabled:opacity-50"
            >
              <ArrowLeft size={15} /> Back
            </button>

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#80AB5E]/10 text-[#63854a]">
              <ShieldCheck size={24} />
            </div>
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#63854a]">
              Secure verification
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {subtitle}{" "}
              {client?.email && (
                <span className="font-semibold text-slate-700">
                  {client.email}
                </span>
              )}
            </p>

            <div
              onPaste={handleOtpPaste}
              className="mt-7 grid grid-cols-6 gap-2 sm:gap-2.5"
            >
              {otp.map((digit, index) => (
                <motion.input
                  key={index}
                  ref={(element) => {
                    otpRefs.current[index] = element;
                  }}
                  whileFocus={{ scale: 1.04 }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  aria-label={`Verification digit ${index + 1}`}
                  maxLength={OTP_LENGTH}
                  value={digit}
                  disabled={loading}
                  onChange={(event) => handleOtpChange(event, index)}
                  onKeyDown={(event) => handleOtpKeyDown(event, index)}
                  className={`h-12 min-w-0 rounded-md border text-center text-lg font-extrabold outline-none transition sm:h-14 ${
                    digit
                      ? "border-[#80AB5E] bg-[#80AB5E]/10 text-slate-900"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  } focus:border-[#80AB5E] focus:ring-4 focus:ring-[#80AB5E]/10`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleVerifyOtp()}
              disabled={loading || otp.join("").length !== OTP_LENGTH}
              className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#63854a] px-4 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#55743e] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <CheckCircle2 size={17} />
              )}
              Verify and continue
              {!loading && <ArrowRight size={16} />}
            </button>

            <div className="mt-5 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">Didn't receive the code?</span>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendTimer > 0 || loading}
                className="font-bold text-[#63854a] hover:underline disabled:cursor-not-allowed disabled:text-slate-400"
              >
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend code"}
              </button>
            </div>
          </motion.section>
        ) : screen === "new-password" ? (
          <motion.section
            key="new-password"
            {...panelMotion}
            className="w-full"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#80AB5E]/10 text-[#63854a]">
              <KeyRound size={23} />
            </div>
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#63854a]">
              Password recovery
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>

            <form onSubmit={handleCreateNewPassword} className="mt-6 space-y-4">
              {renderField(
                "New password",
                LockKeyhole,
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  className={inputBase}
                  required
                  minLength={6}
                />,
              )}
              <button
                type="button"
                onClick={() => setShowNewPassword((value) => !value)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label={showNewPassword ? "Hide password" : "Show password"}
              >
                {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#63854a] text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:bg-[#55743e] disabled:opacity-50"
              >
                {loading ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={17} />
                )}
                Update password
              </button>
            </form>
          </motion.section>
        ) : (
          <motion.section key={screen} {...panelMotion} className="w-full">
            <div className="mb-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#80AB5E]/10 text-[#63854a]">
                {screen === "login" ? (
                  <ShoppingBag size={23} />
                ) : screen === "forgot" ? (
                  <KeyRound size={23} />
                ) : (
                  <ShieldCheck size={23} />
                )}
              </div>

              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#63854a]">
                {screen === "login"
                  ? `Welcome to ${shopName}`
                  : "Account assistance"}
              </p>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-[27px]">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {subtitle}
              </p>
            </div>

            {screen === "login" ? (
              <form onSubmit={handleLogin} className="space-y-3.5">
                {renderField(
                  "Email or mobile number",
                  UserRound,
                  <input
                    ref={identifierRef}
                    type="text"
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    placeholder="Enter email or phone number"
                    autoComplete="username"
                    className={inputBase}
                    required
                  />,
                )}
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-slate-700">
                    Password
                  </span>
                  <span className="relative block">
                    <LockKeyhole
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className={inputBase}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </span>
                </label>

                <div className="-mt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setScreen("forgot")}
                    className="text-xs font-bold text-[#63854a] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#63854a] px-4 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#55743e] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <>
                      Sign in{" "}
                      <ArrowRight
                        size={16}
                        className="transition group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form
                onSubmit={
                  screen === "forgot"
                    ? handleForgotPassword
                    : (event) => {
                        event.preventDefault();
                        handleRequestVerification();
                      }
                }
                className="space-y-4"
              >
                {renderField(
                  "Registered email address",
                  Mail,
                  <input
                    ref={identifierRef}
                    type="email"
                    value={identifier}
                    onChange={(event) => setIdentifier(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputBase}
                    required
                  />,
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#63854a] px-4 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#55743e] disabled:opacity-50"
                >
                  {loading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <>
                      {screen === "forgot"
                        ? "Send reset code"
                        : "Send verification code"}{" "}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-100" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                {screen === "login" ? "Need help?" : "Already have access?"}
              </span>
              <div className="h-px flex-1 bg-slate-100" />
            </div>

            <div className="space-y-2">
              {screen === "login" && (
                <button
                  type="button"
                  onClick={() => {
                    setScreen("verify-account");
                    setVerifyAccountToggle(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-[#80AB5E] hover:bg-[#80AB5E]/5 hover:text-[#55743e]"
                >
                  <ShieldCheck size={15} /> Verify an existing account
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setScreen("login");
                  setVerifyAccountToggle(false);
                  setIsLogin(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-[#80AB5E] hover:bg-[#80AB5E]/5 hover:text-[#55743e]"
              >
                <ArrowLeft size={15} /> Back to sign in
              </button>
            </div>

            <p className="mt-5 text-center text-xs text-slate-500">
              {screen === "login"
                ? "New to this store?"
                : "Want to create a new account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setSignUpToggle(true);
                  setIsLogin(false);
                  setVerifyAccountToggle(false);
                }}
                className="font-extrabold text-[#63854a] hover:underline"
              >
                Create account
              </button>
            </p>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClientLogin;
