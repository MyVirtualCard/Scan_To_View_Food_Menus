// import React, { useContext, useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { AppContext } from "../../../../../../Context/Global_Context";
// import axios from "axios";
// import toast from "react-hot-toast";
// import StoreFooter from "../Footer/StoreFooter";

// const ClientLogin = () => {
//   const { backendUrl } = useContext(AppContext);
//   const inputRef = useRef(null);
//   const [Shop, setShop] = useState();
//   const [formData, setFormData] = useState({ identifier: "", password: "" });
//   const [otpModal, setOtpModal] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [clientId, setClientId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   // ✅ Fetch shop data
//   useEffect(() => {
//     inputRef.current.focus();
//     const fetchShopData = async () => {
//       try {
//         const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
//         let apiUrl = "";

//         if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//           const pathSegment = window.location.pathname.split("/").filter(Boolean)[0];
//           if (!pathSegment) throw new Error("Shop path not provided");
//           apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
//         } else {
//           apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
//         }

//         const res = await axios.get(apiUrl);
//         setShop(res.data.shop || null);
//       } catch (err) {
//         console.error("❌ Fetch error:", err);
//       }
//     };
//     fetchShopData();
//   }, []);

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   // ✅ Handle login
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       const res = await axios.post(`${backendUrl}/api/clientAuth/login`, {
//         shopUsername: Shop?.shopUsername,
//         ...formData,
//       }, { withCredentials: true });

//       if (res.data.success) {
//         toast.success("✅ Logged in!");
//         navigate(`/${Shop?.shopUsername}`);
//       }
//     } catch (err) {
//       if (err.response?.status === 403 && err.response.data.clientId) {
//         // 🔥 Unverified, OTP required
//         setClientId(err.response.data.clientId);
//         setOtpModal(true);
//       } else {
//         toast.error(err.response?.data?.message || "Login failed");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Verify OTP
//   const handleVerifyOtp = async () => {
//     if (!otp) return alert("Enter OTP");
//     try {
//       setLoading(true);
//       const res = await axios.post(`${backendUrl}/api/clientAuth/verify-otp`, {
//         clientId,
//         otp,
//       }, { withCredentials: true });

//       if (res.data.success) {
//         toast.success("✅ Verified & Logged in!");
//         setOtpModal(false);
//         navigate(`/${Shop?.shopUsername}`);
//       } else {
//         alert(res.data.message);
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "OTP verification failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Resend OTP
//   const handleResendOtp = async () => {
//     try {
//       const res = await axios.post(`${backendUrl}/api/clientAuth/resend-otp`, { clientId });
//       toast.success(res.data.message);
//     } catch (err) {
//       toast.error("Error resending OTP");
//     }
//   };

//   return (
//     <>
//        <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
//         <h2 className="text-2xl font-semibold text-center mb-6">
//           LOGIN TO YOUR ACCOUNT
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           {/* Phone or Email */}
//           <div>
//             <label className="block text-sm mb-1">Phone or Email</label>
//             <input
//               ref={inputRef}
//               type="text"
//               name="identifier"
//               placeholder="Phone or Email"
//               value={formData.identifier}
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2 outline-none"
//               required
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-sm mb-1">Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2 outline-none"
//               required
//             />
//             <div className="text-right mt-1">
//               <a href="/forgot-password" className="text-blue-600 text-sm">
//                 Forgot Password?
//               </a>
//             </div>
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
//           >
//             {loading ? "Logging in..." : "LOGIN"}
//           </button>
//         </form>

//         <p className="text-center text-sm mt-5">
//           Don’t have an account?{" "}
//           <Link
//             to={`/${Shop?.shopUsername}/signup`}
//             className="text-blue-600 hover:underline"
//           >
//             Create
//           </Link>
//         </p>
//       </div>

//       {/* OTP Modal */}
//       {otpModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
//             <h3 className="text-xl font-semibold text-center mb-4">Verify OTP</h3>
//             <p className="text-gray-600 text-sm text-center mb-4">
//               Enter the OTP sent to your email
//             </p>
//             <input
//               type="text"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//               placeholder="Enter 6-digit OTP"
//               className="w-full border border-gray-400 rounded outline-none px-3 py-2 text-center tracking-widest text-lg mb-4"
//             />
//             <button
//               onClick={handleVerifyOtp}
//               disabled={loading}
//               className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
//             >
//               {loading ? "Verifying..." : "Verify OTP"}
//             </button>
//             <button
//               onClick={handleResendOtp}
//               className="w-full mt-3 text-blue-600 text-sm hover:underline"
//             >
//               Resend OTP
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//        <div className="footer">
//           <StoreFooter Shop={Shop}/>
//     </div>
//     </>

//   );
// };

// export default ClientLogin;

import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";
import StoreFooter from "../Footer/StoreFooter";
import {
  FaUserAlt,
  FaLock,
  FaEnvelope,
  FaPhoneAlt,
  FaRedoAlt,
} from "react-icons/fa";

import { MdOutlineLogin } from "react-icons/md";
const ClientLogin = () => {
  const { backendUrl,setClient } = useContext(AppContext);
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
  const handleNavigateSignup = () => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    if (hostname === "localhost" || hostname === "onlineshop4u.in") {
      // 👉 Subpath model: /shopUsername/signup
      navigate(`/${Shop?.shopUsername}/signup`);
    } else {
      // 👉 Custom domain model: /signup
      navigate(`/signup`);
    }
  };
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/login`,
        { shopUsername: Shop?.shopUsername, ...formData },
        { withCredentials: true }
      );

      console.log(res.data.client)
      if (res.data.success) {
        toast.success("✅ Logged in!");
     setClient(res.data.client)
         const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          // 👉 Subpath model: /shopUsername/signup
          navigate(`/${Shop?.shopUsername}`);
        } else {
          // 👉 Custom domain model: /login
          navigate(`/`);
        }
    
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
  const handleVerifyOtp = async () => {
    if (!otp) return toast.error("Enter OTP");
    try {
      setLoading(true);
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/verify-otp`,
        { clientId, otp },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("✅ Verified & Logged in!");
        setOtpModal(false);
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
    try {
      const res = await axios.post(`${backendUrl}/api/clientAuth/resend-otp`, {
        clientId,
      });
      toast.success(res.data.message);
    } catch (err) {
      toast.error("Error resending OTP");
    }
  };
  // State
  // const [forgotMode, setForgotMode] = useState(false);

  // // Handle Forgot Password
  // const handleForgotPassword = async (e) => {
  //   e.preventDefault();
  //   if (!formData.identifier) {
  //     return toast.error("Enter your email to reset password");
  //   }

  //   try {
  //     setLoading(true);
  //     const res = await axios.post(`${backendUrl}/api/clientAuth/forgot-password`, {
  //       email: formData.identifier, // using identifier field
  //       shopUsername: Shop?.shopUsername,
  //     });

  //     if (res.data.success) {
  //       toast.success("Reset link sent to your email!");
  //       setForgotMode(false); // back to normal login
  //       setFormData({ identifier: "", password: "" });
  //     } else {
  //       toast.error(res.data.message || "Failed to send reset link");
  //     }
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "Server error");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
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

    try {
      setLoading(true);
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/forgot-password`,
        {
          email: formData.identifier,
          shopUsername: Shop?.shopUsername,
        }
      );

      if (res.data.success) {
        toast.success("OTP sent to your email!");
        setResetClientId(res.data.clientId);

        setResetOtpModal(true); // open OTP modal
        setForgotMode(false);
        setFormData({ identifier: "", password: "" });
      } else {
        toast.error(res.data.message || "Failed to send reset OTP");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  // Verify Reset OTP
  const handleVerifyResetOtp = async () => {
    if (!resetOtp) return toast.error("Enter OTP");
    // Instead of separate endpoint, we just unlock new password form
    setResetOtpModal(false);
    setForgotMode("setPassword"); // new mode
  };

  // Create New Password
  const handleCreateNewPassword = async (e) => {
    e.preventDefault();
    if (!newPassword) return toast.error("Enter new password");
    if (!resetOtp) return toast.error("Enter OTP");

    try {
      setLoading(true);
      const res = await axios.post(
        `${backendUrl}/api/clientAuth/create-new-password`,
        {
          clientId: resetClientId,
          otp: resetOtp.trim(), // send as string
          newPassword,
        }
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
          navigate(`/${Shop?.shopUsername}/login`);
        } else {
          // 👉 Custom domain model: /login
          navigate(`/login`);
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

  return (
    <>
      <div className="flex items-start place-items-start justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 pt-[10vh]">
        <div className="w-full max-w-md bg-white p-4 sm:p-8">
          <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">
            Login to Your Account
          </h2>

          <form
            onSubmit={
              forgotMode === true
                ? handleForgotPassword
                : forgotMode === "setPassword"
                ? handleCreateNewPassword
                : handleSubmit
            }
            className="space-y-5"
          >
            {/* Identifier field */}
            {forgotMode !== "setPassword" && (
              <div>
                <label className="block text-sm mb-1 font-medium text-gray-600">
                  {forgotMode ? "Email Address" : "Phone or Email"}
                </label>
                <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                  <span className="px-3 bg-gray-100 text-gray-500">
                    <FaUserAlt />
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    name="identifier"
                    placeholder={
                      forgotMode ? "Enter your email" : "Enter phone or email"
                    }
                    value={formData.identifier}
                    onChange={handleChange}
                    className="w-full px-3 py-2 outline-none"
                    required
                  />
                </div>
              </div>
            )}

            {/* Password (normal login only) */}
            {!forgotMode && (
              <div>
                <label className="block text-sm mb-1 font-medium text-gray-600">
                  Password
                </label>
                <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                  <span className="px-3 bg-gray-100 text-gray-500">
                    <FaLock />
                  </span>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-3 py-2 outline-none"
                    required
                  />
                </div>
                <div className="text-right mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotMode(true);
                      setFormData({ identifier: "", password: "" });
                    }}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              </div>
            )}

            {/* New Password Form */}
            {forgotMode === "setPassword" && (
              <div>
                <label className="block text-sm mb-1 font-medium text-gray-600">
                  New Password
                </label>
                <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden">
                  <span className="px-3 bg-gray-100 text-gray-500">
                    <FaLock />
                  </span>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 outline-none"
                    required
                  />
                </div>
              </div>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#80AB5E] text-white py-2.5 flex justify-center items-center gap-2 rounded-xs font-medium hover:bg-[#6d9251] transition disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : forgotMode === true
                ? "Send OTP"
                : forgotMode === "setPassword"
                ? "Update Password"
                : "Login"}
              <MdOutlineLogin className="text-xl" />
            </button>
          </form>
          {resetOtpModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40 z-140">
              <div className="bg-white p-6  w-full max-w-sm">
                <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
                  Reset Password - Verify OTP
                </h3>
                <p className="text-gray-600 text-sm text-center mb-4">
                  Enter the OTP sent to your email
                </p>
                <input
                  type="text"
                  value={resetOtp}
                  onChange={(e) => setResetOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full border border-gray-300 outline-none rounded-xs px-3 py-2 text-center tracking-widest text-lg mb-4"
                />
                <button
                  onClick={handleVerifyResetOtp}
                  className="w-full bg-green-600 text-white py-2 rounded-xs font-medium hover:bg-green-700 transition"
                >
                  Verify OTP
                </button>
                <button
                  onClick={() => handleResendOtp(resetClientId)}
                  className="w-full mt-3 flex items-center justify-center text-blue-600 text-sm hover:underline"
                >
                  <FaRedoAlt className="mr-2" /> Resend OTP
                </button>
              </div>
            </div>
          )}

          <p className="text-center text-sm mt-5 text-gray-600">
            Don’t have an account?{" "}
            <button
              onClick={handleNavigateSignup}
              className="text-blue-600 font-medium hover:underline"
            >
              Create
            </button>
          </p>
        </div>
      </div>

      {/* OTP Modal */}
      {otpModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-40">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
              Verify OTP
            </h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              Enter the OTP sent to your email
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
              className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              onClick={handleResendOtp}
              className="w-full mt-3 flex items-center justify-center text-blue-600 text-sm hover:underline"
            >
              <FaRedoAlt className="mr-2" /> Resend OTP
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

export default ClientLogin;
