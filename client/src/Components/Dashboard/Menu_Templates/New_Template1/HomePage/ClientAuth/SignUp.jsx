
import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate,useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { RiMailSendFill } from "react-icons/ri";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaLock,
  FaRegTimesCircle,
} from "react-icons/fa";
import { AppContext } from "../../../../../../../Context/Global_Context";
import ClientLogin from "./Login";

const ClientSignup = ({signUpToggle,setSignUpToggle}) => {
  const { backendUrl, setClient } = useContext(AppContext);
  // let{shopUsername}=useParams();
  const { shopUsername: paramShop } = useParams();

  const [Shop, setShop] = useState();
  const [isLogin,setIsLogin]=useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });

  const [otpModal, setOtpModal] = useState(false);
const otpRefs = useRef([]);
const [otp, setOtp] = useState(Array(6).fill(""));
const [resendTimer, setResendTimer] = useState(90);
  const [clientId, setClientId] = useState(null);
  const [loading, setLoading] = useState(false);
  let[showPass,setShowPass]=useState(false)
  const inputRef = useRef(null);
  const navigate = useNavigate();
  
  // ✅ Fetch shop data
  useEffect(() => {
    setIsLogin(false)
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


  // ✅ Signup -> Send OTP
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     setLoading(true);
  //     const res = await axios.post(`${backendUrl}/api/clientAuth/${shopUsername}/register`, {
  //       ...formData
  //     });

  //     if (res.data.success) {
  //       setClientId(res.data.clientId);
  //       setOtpModal(true);
  //     } else {
  //       toast.error(res.data.message || "Signup failed!");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     toast.error(err.response.data.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
const handleSubmit = async (e) => {
  e.preventDefault();

  if (loading) return;

  const { fullName, phone, email, password } = formData;

  if (!fullName || !phone || !email || !password) {
    return toast.error("All fields are required");
  }

  if (password.length < 6) {
    return toast.error("Password must be at least 6 characters");
  }

  try {
    setLoading(true);

    const res = await axios.post(
      `${backendUrl}/api/clientAuth/${paramShop}/register`,
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        password,
      }
    );
    console.log(res)

    if (!res.data.success) {
      return toast.error(res.data.message || "Signup failed");
    }

    setClientId(res.data.clientId);
    setOtp(Array(6).fill(""));
    setResendTimer(90);
    setOtpModal(true);

  } catch (err) {
    toast.error(
      err?.response?.data?.message || "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};

  // ✅ Verify OTP
// const handleVerifyOtp = async () => {
//   const finalOtp = otp.join("");

//   if (finalOtp.length !== 6) {
//     return toast.error("Enter complete 6-digit OTP");
//   }

//   try {
//     setLoading(true);

//     const res = await axios.post(
//       `${backendUrl}/api/clientAuth/verify-otp`,
//       {
//         clientId,
//         otp: finalOtp,
//       },
//       { withCredentials: true }
//     );

//     if (res.data.success) {
//       setClient(res.data.client);
//       toast.success("✅ Email verified & logged in!");
//       setOtpModal(false);
//       setSignUpToggle(false)
//       navigate(`/${Shop?.shopUsername}`);
//     } else {
//       toast.error(res.data.message);
//     }
//   } catch (err) {
//     console.error(err);
//     toast.error(err.response.data.message);
//   } finally {
//     setLoading(false);
//   }
// };
const handleVerifyOtp = async () => {
  if (loading) return;

  const finalOtp = otp.join("").trim();

  if (finalOtp.length !== 6) {
    return toast.error("Enter complete 6-digit OTP");
  }

  if (!clientId) {
    return toast.error("Session expired. Please signup again.");
  }

  try {
    setLoading(true);

    const { data } = await axios.post(
      `${backendUrl}/api/clientAuth/verify-otp`,
      { clientId, otp: finalOtp },
      { withCredentials: true }
    );

    if (!data.success) {
      setOtp(Array(6).fill(""));
      return toast.error(data.message || "Invalid OTP");
    }

    setClient(data.client);

    toast.success("Email verified successfully");

    setOtpModal(false);
    setSignUpToggle(false);

    // fallback safety
    const redirectPath = Shop?.shopUsername
      ? `/${Shop.shopUsername}`
      : "/";

    navigate(redirectPath);

  } catch (err) {
    toast.error(
      err?.response?.data?.message || "Verification failed"
    );
  } finally {
    setLoading(false);
  }
};


// const handleOtpChange = (e, index) => {
//   const value = e.target.value.replace(/\D/, "");
//   if (!value) return;

//   const updatedOtp = [...otp];
//   updatedOtp[index] = value;
//   setOtp(updatedOtp);

//   if (index < 5) otpRefs.current[index + 1].focus();
// };
const handleOtpChange = (e, index) => {
  const value = e.target.value.replace(/\D/g, "");

  if (!value) return;

  const updated = [...otp];

  // Support paste full OTP
  if (value.length === 6) {
    setOtp(value.split(""));
    return;
  }

  updated[index] = value[0];
  setOtp(updated);

  if (index < 5) otpRefs.current[index + 1]?.focus();
};

const handleOtpBackspace = (e, index) => {
  if (e.key !== "Backspace") return;
if (e.key === "Backspace") {
  e.preventDefault();
}

  const updatedOtp = [...otp];

  if (updatedOtp[index]) {
    // Case 1: clear current box
    updatedOtp[index] = "";
    setOtp(updatedOtp);
  } else if (index > 0) {
    // Case 2: move back & clear previous
    otpRefs.current[index - 1]?.focus();
    updatedOtp[index - 1] = "";
    setOtp(updatedOtp);
  }
};

// const handleResendOtp = async () => {
//   if (!clientId) {
//     toast.error("Invalid request. Please signup again.");
//     return;
//   }

//   const toastId = toast.loading("Resending OTP...");

//   try {
//     const res = await axios.post(
//       `${backendUrl}/api/clientAuth/client/resend-otp`,
//       { clientId }
//     );

//     if (res.data.success) {
//       toast.success("OTP resent successfully", { id: toastId });

//       setResendTimer(90);
//       setOtp(Array(6).fill(""));

//       setTimeout(() => {
//         otpRefs.current[0]?.focus();
//       }, 100);
//     } else {
//       toast.error(res.data.message || "Failed to resend OTP", {
//         id: toastId,
//       });
//     }
//   } catch (err) {
//        toast.error(err.response.data.message);
//   }
// };
const handleResendOtp = async () => {
  if (resendTimer > 0 || loading) return;

  try {
    setLoading(true);

    const res = await axios.post(
      `${backendUrl}/api/clientAuth/client/resend-otp`,
      { clientId }
    );

    if (!res.data.success)
      return toast.error(res.data.message);

    toast.success("OTP resent");

    setOtp(Array(6).fill(""));
    setResendTimer(90);

  } catch (err) {
    toast.error(
      err?.response?.data?.message || "Resend failed"
    );
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  const timer = setTimeout(() => {
    if (otpModal) {
      otpRefs.current[0]?.focus();
    } else {
      inputRef.current?.focus();
    }
  }, 100);

  return () => clearTimeout(timer);
}, [otpModal]);


useEffect(() => {
  if (!otpModal || resendTimer <= 0) return;

  const interval = setInterval(() => {
    setResendTimer((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(interval);
}, [otpModal, resendTimer]);

  return (
    <>
    {!isLogin ? 
    <>
    {!otpModal && <div className="flex items-center justify-start w-full">

  <div className="w-full sm:max-w-md  p-1 sm:p-1 z-999">

    {/* Header */}
    <h2 className="text-2xl font-bold text-gray-900">
      Create your account
    </h2>
    <p className="text-sm text-gray-500 mt-1 mb-3">
      Faster checkout • Exclusive offers • Order tracking
    </p>

    <form onSubmit={handleSubmit} className="space-y-2">

      {/* Full Name */}
      <div>
        <label className="text-xs font-semibold text-gray-600">
          FullName <sup className="text-red-600">*</sup>
        </label>
        <div className="relative mt-1">
          <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            ref={inputRef}
            type="text"
            name="fullName"
            placeholder="John Doe"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-gray-300
                       focus:ring-1 focus:ring-[#80AB5E] focus:border-transparent
                       transition text-sm outline-none"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="text-xs font-semibold text-gray-600">
          Email <sup className="text-red-600">*</sup>
        </label>
        <div className="relative mt-1">
          <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
           className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-gray-300
                       focus:ring-1 focus:ring-[#80AB5E] focus:border-transparent
                       transition text-sm outline-none"
            required
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label className="text-xs font-semibold text-gray-600">
          Phone <sup className="text-red-600">*</sup>
        </label>
        <div className="relative mt-1">
          <FaPhoneAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="tel"
            name="phone"
            placeholder="+91-"
            value={formData.phone}
            onChange={handleChange}
           className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-gray-300
                       focus:ring-1 focus:ring-[#80AB5E] focus:border-transparent
                       transition text-sm outline-none"
            required
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="text-xs font-semibold text-gray-600">
          Password <sup className="text-red-600">*</sup>
        </label>
        <div className="relative mt-1">
          <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type={showPass ? "text" : "password"}
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
       className="w-full pl-10 pr-3 py-2.5 rounded-sm border border-gray-300
                       focus:ring-1 focus:ring-[#80AB5E] focus:border-transparent
                       transition text-sm outline-none"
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

      {/* CTA */}
<button
  type="submit"
  disabled={loading}
  className="w-full mt-4 flex items-center justify-center gap-2
             bg-gradient-to-r from-[#80AB5E] to-[#63854a]
             text-white py-3 rounded-sm font-semibold text-sm
             hover:scale-[1.02] active:scale-[0.98]
             transition-all shadow-md disabled:opacity-50"
>
  {loading ? "Creating account..." : "Create Account"}
  <RiMailSendFill className="text-lg" />
</button>
<p className="text-xs text-gray-500 text-center mt-2">
  We’ll send a verification OTP to your email..
</p>


    </form>

    {/* Footer */}
    <p className="text-center text-sm mt-6 text-gray-600">
      Already have an account?{" "}
      <button
        onClick={()=>setIsLogin(true)}
        className="text-[#80AB5E] font-semibold hover:underline"
      >
        Login
      </button>
    </p>
  </div>
    </div>
}
    

      {/* OTP Modal */}
    {otpModal && (
  <div className=" flex items-start justify-start">
    <div className="bg-white w-full max-w-sm  p-4 sm:p-5">

      {/* Header */}
      <h3 className="text-2xl font-bold text-start text-gray-900">
        Verify your email
      </h3>
      <p className="text-sm text-gray-500 text-start mt-1 mb-6">
        Enter the 6-digit code sent to{" "}
        <span className="font-semibold">{formData.email || '_ _ _ _ '}</span>
      </p>

      {/* OTP INPUTS */}
      <div className="flex justify-between gap-2 mb-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <input
            key={i}
            ref={(el) => (otpRefs.current[i] = el)}
            type="text"
            maxLength={1}
            value={otp[i] || ""}
            onChange={(e) => handleOtpChange(e, i)}
            onKeyDown={(e) => handleOtpBackspace(e, i)}
            className="w-12 h-12 text-center text-xl font-semibold
                       border border-gray-300 rounded-sm
                       focus:ring-1 focus:ring-[#80AB5E]
                       focus:border-transparent outline-none transition"
          />
        ))}
      </div>

      {/* VERIFY BUTTON */}
      <button
        onClick={handleVerifyOtp}
        disabled={loading || otp.join("").length !== 6}
        className="w-full bg-gradient-to-r from-[#80AB5E] to-[#63854a]
                   text-white py-3 rounded-sm font-semibold
                   hover:scale-[1.02] active:scale-[0.98]
                   transition-all shadow-md disabled:opacity-50"
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>

      {/* FOOTER ACTIONS */}
      <div className="mt-4 text-center space-y-2">
        <button
        type="button"
          onClick={handleResendOtp}
          disabled={resendTimer > 0}
          className={`text-sm font-medium ${
            resendTimer > 0
              ? "text-gray-400 cursor-not-allowed"
              : "text-[#80AB5E] hover:underline"
          }`}
        >
          {resendTimer > 0
            ? `Resend OTP in ${resendTimer}s`
            : "Resend OTP"}
        </button>

        <button
          onClick={() => {setOtpModal(false),setSignUpToggle(true)}}
          className="flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-red-500 mx-auto"
        >
          <FaRegTimesCircle /> Cancel verification
        </button>
      </div>
    </div>
  </div>
)}

    </> : 
        <div className="flex items-start justify-start w-full h-full">

  <div className="w-full   p-1 sm:p-1 h-full">

    <ClientLogin signUpToggle={signUpToggle} setSignUpToggle={setSignUpToggle} setIsLogin={setIsLogin}/>
  </div>

    </div>
    }

    </>
  );
};

export default ClientSignup;
