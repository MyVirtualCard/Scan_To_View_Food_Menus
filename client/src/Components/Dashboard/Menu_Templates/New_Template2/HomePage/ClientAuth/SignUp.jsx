import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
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
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const ClientSignup = ({
  signUpToggle,
  setSignUpToggle,
  loading,
  setLoading,
}) => {
  const { backendUrl, setClient, client } = useContext(AppContext);
  const [Shop, setShop] = useState();
  const [isLogin, setIsLogin] = useState(false);

  const [otpModal, setOtpModal] = useState(false);
  const [resendTimer, setResendTimer] = useState(120);
  const [clientId, setClientId] = useState(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Fetch shop data
  useEffect(() => {
    setIsLogin(false);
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
  const getTenantInfo = () => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();
    const pathParts = window.location.pathname.split("/").filter(Boolean);

    return {
      host: hostname,
      shop: pathParts[0] || "",
    };
  };

  const RegisterSchema = Yup.object({
    fullName: Yup.string()
      .min(3, "Too short")
      .required("Full name is required!"),

    email: Yup.string().email("Invalid email").required("Email is required!"),

    phone: Yup.string()
      .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number!")
      .required("Mobile number is required!"),
    // password: Yup.string()
    //   .min(6, "Minimum 6 characters")
    //   .required("Password is required!"),
  });

  const RegisterForm = ({ setIsLogin }) => {
    return (
      <div className="w-full sm:max-w-md sm:p-4  border border-gray-100 ">
        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-900">
          Create your account
        </h2>
        <p className="text-sm text-gray-500 mt-1 mb-4">
          Faster checkout • Exclusive offers • Order tracking
        </p>

        <Formik
          initialValues={{ fullName: "", email: "", phone: "" }}
          enableReinitialize={false} // 🔥 important
          validationSchema={RegisterSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            let toastId;

            try {
              const cleanedData = {
                fullName: values.fullName.trim(),
                email: values.email.trim().toLowerCase(),
                phone: values.phone.trim(),
              };

              setLoading(true);
              setSubmitting(true);

              toastId = toast.loading("Creating account...");

              const hostname = window.location.hostname
                .replace(/^www\./, "")
                .toLowerCase();

              const pathParts = window.location.pathname
                .split("/")
                .filter(Boolean);

              const shopUsername = pathParts[0] || "";

              const res = await axios.post(
                `${backendUrl}/api/clientAuth/register`,
                cleanedData,
                {
                  withCredentials: true,
                  headers: {
                    "x-tenant-host": hostname,
                    "x-tenant-path": shopUsername,
                  },
                },
              );

              // ✅ SUCCESS
              toast.dismiss(toastId);
              toast.success("OTP sent successfully");

              // 🔥 RESET FORM ONLY ON SUCCESS
              resetForm();

              setClientId(res.data.clientId);
              setClient(res.data.client);
              setOtp(Array(6).fill(""));
              setResendTimer(120);

              setTimeout(() => setOtpModal(true), 300);
            } catch (err) {
              toast.dismiss(toastId);

              const message =
                err?.response?.data?.message || "Something went wrong";

              toast.error(message);

              // ❌ DO NOT reset here
            } finally {
              setSubmitting(false);
              setLoading(false);
            }
          }}
        >
          {({ isSubmitting, touched, errors }) => (
            <>
              {isSubmitting && (
                <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-gray-300 border-t-[#80AB5E] rounded-full animate-spin" />
                    <span className="text-sm font-medium">
                      Creating account...
                    </span>
                  </div>
                </div>
              )}
              <Form className={`space-y-3`}>
                {/* Full Name */}
                <div className="relative">
                  <label className="text-xs font-semibold text-gray-600">
                    Full Name *
                  </label>

                  <div className="relative mt-1">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <Field
                      name="fullName"
                      placeholder="John Doe"
                      className={`w-full pl-10 pr-3 py-2.5 rounded-md border text-sm outline-none transition
                    ${
                      touched.fullName && errors.fullName
                        ? "border-red-400 focus:ring-red-300"
                        : "border-gray-300 focus:ring-[#80AB5E]"
                    }`}
                    />
                  </div>

                  <ErrorMessage
                    name="fullName"
                    component="p"
                    className="text-xs text-red-500 mt-1 absolute right-2 bottom-0"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <label className="text-xs font-semibold text-gray-600">
                    Email *
                  </label>

                  <div className="relative mt-1">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <Field
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className={`w-full pl-10 pr-3 py-2.5 rounded-md border text-sm outline-none transition
                    ${
                      touched.email && errors.email
                        ? "border-red-400 focus:ring-red-300"
                        : "border-gray-300 focus:ring-[#80AB5E]"
                    }`}
                    />
                  </div>

                  <ErrorMessage
                    name="email"
                    component="p"
                    className="text-xs text-red-500 mt-1 absolute right-2 bottom-0"
                  />
                </div>
                {/* Phone */}
                <div className="relative">
                  <label className="text-xs font-semibold text-gray-600">
                    Phone *
                  </label>

                  <div className="relative mt-1">
                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <Field
                      name="phone"
                      type="tel"
                      placeholder="+91 --"
                      className={`w-full pl-10 pr-3 py-2.5 rounded-md border text-sm outline-none transition
                    ${
                      touched.phone && errors.phone
                        ? "border-red-400 focus:ring-red-300"
                        : "border-gray-300 focus:ring-[#80AB5E]"
                    }`}
                    />
                  </div>

                  <ErrorMessage
                    name="phone"
                    component="p"
                    className="text-xs text-red-500 mt-1 absolute right-2 bottom-0"
                  />
                </div>
                {/* Password */}
                {/* <div className="relative">
                  <label className="text-xs font-semibold text-gray-600">
                    Password *
                  </label>
                  <div className="relative mt-1">
                    <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

                    <Field
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className={`w-full pl-10 pr-10 py-2.5 rounded-md border text-sm outline-none transition
      ${
        touched.password && errors.password
          ? "border-red-400"
          : "border-gray-300 focus:ring-[#80AB5E]"
      }`}
                    />

                    <span
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                    >
                      {!showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>

                  <ErrorMessage
                    name="password"
                    component="p"
                    className="text-xs text-red-500 mt-1 absolute right-2 bottom-0"
                  />
                </div> */}

                {/* CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-[100%] mt-6 flex items-center justify-center gap-2
    bg-gradient-to-r from-[#80AB5E] to-[#63854a]
    text-white py-3 rounded-sm font-semibold text-sm
    transition-all shadow-md mx-auto
    ${
      isSubmitting || loading
        ? "opacity-70 cursor-not-allowed"
        : "hover:scale-[1.02] active:scale-[0.98]"
    }`}
                >
                  {isSubmitting || loading ? (
                    <>
                      {/* Spinner */}
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      Create Account
                      <RiMailSendFill className="text-lg" />
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  We’ll send a verification OTP to your email
                </p>
              </Form>
            </>
          )}
        </Formik>

        {/* Footer */}
        <p className="text-center text-sm mt-5 text-gray-600">
          Already have an account?{" "}
          <button
            onClick={() => setIsLogin(true)}
            className="text-[#80AB5E] font-semibold hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    );
  };
  const OTP_LENGTH = 6;

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [isVerifying, setIsVerifying] = useState(false);
  const otpRefs = useRef([]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "");

    const newOtp = [...otp];

    // allow delete
    if (value === "") {
      newOtp[index] = "";
      setOtp(newOtp);
      return;
    }

    // store single digit
    newOtp[index] = value[0];
    setOtp(newOtp);

    // move cursor forward
    if (index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }

    // check if OTP fully filled
    const otpValue = newOtp.join("");

    const isComplete = newOtp.every((d) => d !== "");

    if (isComplete && !loading) {
      handleVerifyOtp(otpValue);
    }
  };

  // const handleOtpBackspace = (e, index) => {
  //   if (e.key !== "Backspace") return;

  //   const newOtp = [...otp];

  //   if (newOtp[index]) {
  //     // Clear current box
  //     newOtp[index] = "";
  //     setOtp(newOtp);
  //   } else if (index > 0) {
  //     // Move back and clear previous
  //     otpRefs.current[index - 1]?.focus();

  //     newOtp[index - 1] = "";
  //     setOtp(newOtp);
  //   }
  // };
  const handleOtpBackspace = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
  };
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

  const handleVerifyOtp = async (passedOtp) => {
    if (loading) return;

    const finalOtp = (passedOtp || otp.join("")).trim();

    if (finalOtp.length !== 6) {
      return toast.error("Enter complete 6-digit OTP");
    }

    if (!clientId) {
      return toast.error("Session expired. Please signup again.");
    }

    try {
      let loading = toast.loading("OTP Validating...");
      setLoading(true);
      setIsVerifying(true);
      // 🔹 Tenant logic
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const pathParts = window.location.pathname.split("/").filter(Boolean);
      const shopUsername = pathParts[0] || "";
      const { data } = await axios.post(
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

      if (!data.success) {
        throw new Error(data.message || "Invalid OTP");
      }

      // ✅ success state
      setClient(data.client);
      toast.success("Email verified successfully 🎉");
      toast.dismiss(loading);
      // smooth UX transition
      setTimeout(() => {
        setOtpModal(false);
        setSignUpToggle(false);

        // ensure Shop exists
        if (!Shop) {
          navigate("/");
          return;
        }

        // Custom domain redirect
        if (Shop.customDomain) {
          window.location.replace(`https://${Shop.customDomain}`);
          return;
        }

        // Username based route
        if (Shop.shopUsername) {
          navigate(`/${Shop.shopUsername}`, { replace: true });
          return;
        }

        // fallback
        navigate("/", { replace: true });
      }, 300);
    } catch (err) {
      const message =
        err?.response?.data?.message || err.message || "Verification failed";

      toast.error(message);
      toast.dismiss(loading);
      // 🔥 UX upgrade: reset + focus
      setOtp(Array(6).fill(""));

      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    } finally {
      setIsVerifying(false);
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0 || loading) return;

    if (!clientId) {
      return toast.error("Session expired. Please signup again.");
    }

    try {
      let loading = toast.loading("Re-Sending Verification OTP..");
      setLoading(true);
      // 🔹 Tenant logic
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();

      const pathParts = window.location.pathname.split("/").filter(Boolean);
      const shopUsername = pathParts[0] || "";
      const { data } = await axios.post(
        `${backendUrl}/api/clientAuth/client/resend-otp`,
        { clientId },
        {
          withCredentials: true,
          headers: {
            "x-tenant-host": hostname,
            "x-tenant-path": shopUsername,
          },
        },
      );

      if (!data.success) {
        throw new Error(data.message || "Resend failed");
      }
      toast.dismiss(loading);

      toast.success("New OTP sent 📩");

      // reset inputs
      setOtp(Array(6).fill(""));

      // restart timer
      setResendTimer(120);

      // focus first input
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    } catch (err) {
      toast.dismiss(loading);
      const message =
        err?.response?.data?.message || err.message || "Resend failed";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Focus control
  useEffect(() => {
    const el = otpModal ? otpRefs.current[0] : inputRef.current;

    if (!el) return;

    const timer = setTimeout(() => el.focus(), 100);
    return () => clearTimeout(timer);
  }, [otpModal]);

  // Timer control
  useEffect(() => {
    if (!otpModal || resendTimer <= 0) return;

    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [otpModal]);
  const [verifyAccountToggle, setVerifyAccountToggle] = useState(false);
  useEffect(() => {
    setVerifyAccountToggle(false);
  }, []);
  return (
    <>
      {!isLogin ? (
        <>
          {!otpModal && (
            <div className="flex items-center justify-start w-full">
              <RegisterForm setIsLogin={setIsLogin} />
            </div>
          )}

          {/* OTP Modal */}
          {otpModal && (
            <div className="flex items-start justify-start w-full">
              <div className="bg-white w-full max-w-md p-2 sm:p-5  border border-gray-100">
                {/* Header */}
                <h3 className="text-2xl font-bold text-gray-900">
                  Verify your email
                </h3>

                <p className="text-sm text-gray-500 mt-1 mb-6 leading-relaxed text-center sm:text-left">
                  Enter the 6-digit code sent to{" "}
                  <span className="font-semibold text-gray-700 break-all">
                    {client?.email || "your email"}
                  </span>
                </p>

                {/* OTP INPUT */}
                <div
                  className="flex justify-between gap-2 mb-6"
                  onPaste={handlePaste}
                >
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => (otpRefs.current[i] = el)}
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="one-time-code"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(e, i)}
                      onKeyDown={(e) => handleOtpBackspace(e, i)}
                      className={`w-12 h-12 text-center text-xl font-bold rounded-md
      border transition-all duration-200
      ${digit ? "border-[#80AB5E] bg-green-50" : "border-gray-300"}
      focus:ring-2 focus:ring-[#80AB5E] focus:scale-105 outline-none`}
                    />
                  ))}
                </div>

                {/* VERIFY BUTTON */}
                <button
                  onClick={() => handleVerifyOtp()}
                  disabled={isVerifying || otp.join("").length !== OTP_LENGTH}
                  className="w-full bg-gradient-to-r from-[#80AB5E] to-[#63854a]
      text-white py-3 rounded-md font-semibold
      hover:scale-[1.02] active:scale-[0.98]
      transition-all shadow-md disabled:opacity-50"
                >
                  {isVerifying ? "Verifying..." : "Verify OTP"}
                </button>

                {/* Footer */}
                <div className="mt-5 text-center space-y-2">
                  <p className="text-xs text-gray-400">
                    Didn’t receive code? Check spam or try again.
                  </p>

                  <button
                    onClick={handleResendOtp}
                    disabled={resendTimer > 0}
                    className={`text-sm font-semibold ${
                      resendTimer > 0
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-[#80AB5E] hover:underline"
                    }`}
                  >
                    {resendTimer > 0
                      ? `Resend in ${resendTimer}s`
                      : "Resend OTP"}
                  </button>

                  <button
                    onClick={() => {
                      setOtpModal(false);
                      setSignUpToggle(true);
                    }}
                    className="flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-red-500 mx-auto"
                  >
                    <FaRegTimesCircle /> Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex items-start justify-start w-full h-full">
          <div className="w-full   p-1 sm:p-1 h-full">
            <ClientLogin
              signUpToggle={signUpToggle}
              setSignUpToggle={setSignUpToggle}
              setIsLogin={setIsLogin}
              verifyAccountToggle={verifyAccountToggle}
              setVerifyAccountToggle={setVerifyAccountToggle}
              loading={loading}
              setLoading={setLoading}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ClientSignup;
