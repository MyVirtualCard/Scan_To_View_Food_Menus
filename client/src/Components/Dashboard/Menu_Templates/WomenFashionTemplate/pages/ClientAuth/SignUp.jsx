import React, { useContext, useEffect, useRef, useState } from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import toast from "react-hot-toast";

import { Formik, Form, Field, ErrorMessage } from "formik";

import * as Yup from "yup";

import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
  ShoppingBag,
  RefreshCw,
  EyeOff,
  Eye,
  LockKeyhole,
} from "lucide-react";

import { AppContext } from "../../../../../../../Context/Global_Context";

import ClientLogin from "./Login";

const OTP_LENGTH = 6;

const inputClass =
  "w-full rounded-md border border-slate-300 bg-slate-50/80 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#80AB5E] focus:bg-white focus:ring-4 focus:ring-[#80AB5E]/10";

const RegisterSchema = Yup.object({
  fullName: Yup.string()

    .trim()

    .min(3, "Enter at least 3 characters")

    .required("Full name is required!"),

  email: Yup.string()

    .trim()

    .email("Enter a valid email")

    .required("Email is required!"),

  phone: Yup.string()

    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")

    .required("Mobile number is required!"),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password is too long")
    .required("Password is required!"),
});

const panelVariants = {
  initial: { opacity: 0, y: 14 },

  animate: {
    opacity: 1,

    y: 0,

    transition: { duration: 0.32, ease: "easeOut" },
  },

  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

const ClientSignup = ({
  signUpToggle,

  setSignUpToggle,

  loading,

  setLoading,
}) => {
  const { backendUrl, setClient, client } = useContext(AppContext);

  const [shop, setShop] = useState(null);

  const [isLogin, setIsLogin] = useState(false);

  const [otpModal, setOtpModal] = useState(false);

  const [resendTimer, setResendTimer] = useState(120);

  const [clientId, setClientId] = useState(null);

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));

  const [isVerifying, setIsVerifying] = useState(false);

  const [verifyAccountToggle, setVerifyAccountToggle] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const otpRefs = useRef([]);

  const navigate = useNavigate();

  const getTenantHeaders = () => {
    const hostname = window.location.hostname

      .replace(/^www\./, "")

      .toLowerCase();

    const shopUsername =
      window.location.pathname.split("/").filter(Boolean)[0] || "";

    return {
      "x-tenant-host": hostname,

      "x-tenant-path": shopUsername,
    };
  };

  useEffect(() => {
    setIsLogin(false);

    let active = true;

    const fetchShop = async () => {
      try {
        const hostname = window.location.hostname

          .replace(/^www\./, "")

          .toLowerCase();

        let apiUrl;

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const shopUsername = window.location.pathname

            .split("/")

            .filter(Boolean)[0];

          if (!shopUsername) return;

          apiUrl = `${backendUrl}/api/allData/${shopUsername}`;
        } else {
          apiUrl = `${backendUrl}/api/allData/customShop/${hostname}`;
        }

        const response = await axios.get(apiUrl);

        if (active) setShop(response.data.shop || null);
      } catch (error) {
        console.error("Shop details could not be loaded:", error);
      }
    };

    fetchShop();

    return () => {
      active = false;
    };
  }, [backendUrl]);
  useEffect(() => {
    if (!otpModal || resendTimer <= 0) return;

    const timer = window.setInterval(() => {
      setResendTimer((current) => (current <= 1 ? 0 : current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [otpModal, resendTimer === 0]);

  useEffect(() => {
    if (otpModal) otpRefs.current[0]?.focus();
  }, [otpModal]);

  const handleRegister = async (values, { setSubmitting, resetForm }) => {
    let toastId;

    try {
      setLoading(true);

      toastId = toast.loading("Creating your account...");

      const payload = {
        fullName: values.fullName.trim(),

        email: values.email.trim().toLowerCase(),

        phone: values.phone.trim(),
        password: values.password,
      };

      const response = await axios.post(
        `${backendUrl}/api/clientAuth/register`,

        payload,

        { withCredentials: true, headers: getTenantHeaders() },
      );

      toast.dismiss(toastId);

      toast.success("Verification code sent to your email");

      resetForm();

      setClientId(response.data.clientId);

      setClient(response.data.client);

      setOtp(Array(OTP_LENGTH).fill(""));

      setResendTimer(120);

      setOtpModal(true);
    } catch (error) {
      if (toastId) toast.dismiss(toastId);

      toast.error(
        error?.response?.data?.message ||
          "Unable to create account. Please try again.",
      );
    } finally {
      setSubmitting(false);

      setLoading(false);
    }
  };

  const handleVerifyOtp = async (value = otp.join("")) => {
    if (loading || isVerifying) return;

    const code = String(value).trim();

    if (code.length !== OTP_LENGTH) {
      toast.error("Enter the complete 6-digit verification code");

      return;
    }

    if (!clientId) {
      toast.error("Your verification session expired. Please register again.");

      return;
    }

    let toastId;

    try {
      setLoading(true);

      setIsVerifying(true);

      toastId = toast.loading("Verifying your email...");

      const { data } = await axios.post(
        `${backendUrl}/api/clientAuth/verify-otp`,

        { clientId, otp: code },

        { withCredentials: true, headers: getTenantHeaders() },
      );

      if (!data.success)
        throw new Error(data.message || "Invalid verification code");

      setClient(data.client);

      toast.dismiss(toastId);

      toast.success("Email verified successfully");

      setOtpModal(false);

      setSignUpToggle(false);

      if (shop?.customDomain) {
        window.location.replace(`https://${shop.customDomain}`);
      } else if (shop?.shopUsername) {
        navigate(`/${shop.shopUsername}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      if (toastId) toast.dismiss(toastId);

      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Verification failed",
      );

      setOtp(Array(OTP_LENGTH).fill(""));

      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    } finally {
      setIsVerifying(false);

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

    // Supports both a single digit and a full code pasted by mobile keyboards.

    if (digits.length === OTP_LENGTH) {
      const next = digits.slice(0, OTP_LENGTH).split("");

      setOtp(next);

      otpRefs.current[OTP_LENGTH - 1]?.focus();

      handleVerifyOtp(digits);

      return;
    }

    const next = [...otp];

    next[index] = digits.slice(-1);

    setOtp(next);

    if (index < OTP_LENGTH - 1) otpRefs.current[index + 1]?.focus();

    if (next.every(Boolean)) handleVerifyOtp(next.join(""));
  };

  const handleOtpKeyDown = (event, index) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0)
      otpRefs.current[index - 1]?.focus();

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1)
      otpRefs.current[index + 1]?.focus();
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();

    const value = event.clipboardData

      .getData("text")

      .replace(/\D/g, "")

      .slice(0, OTP_LENGTH);

    if (value.length !== OTP_LENGTH) return;

    setOtp(value.split(""));

    handleVerifyOtp(value);
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0 || loading || !clientId) return;

    let toastId;

    try {
      setLoading(true);

      toastId = toast.loading("Sending a new verification code...");

      const { data } = await axios.post(
        `${backendUrl}/api/clientAuth/client/resend-otp`,

        { clientId },

        { withCredentials: true, headers: getTenantHeaders() },
      );

      if (!data.success)
        throw new Error(data.message || "Could not resend code");

      toast.dismiss(toastId);

      toast.success("A new code has been sent");

      setOtp(Array(OTP_LENGTH).fill(""));

      setResendTimer(120);

      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    } catch (error) {
      if (toastId) toast.dismiss(toastId);

      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Could not resend code",
      );
    } finally {
      setLoading(false);
    }
  };

  const shopName = shop?.shopName || "our store";

  return (
    <div className="relative flex min-h-full w-full items-start justify-center overflow-y-auto bg-white px-2 py-2 sm:items-center sm:px-2 sm:py-2">
      <AnimatePresence mode="wait" initial={false}>
        {isLogin ? (
          <motion.div
            key="login"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-[390px]"
          >
            <ClientLogin
              signUpToggle={signUpToggle}
              setSignUpToggle={setSignUpToggle}
              setIsLogin={setIsLogin}
              verifyAccountToggle={verifyAccountToggle}
              setVerifyAccountToggle={setVerifyAccountToggle}
              loading={loading}
              setLoading={setLoading}
            />
          </motion.div>
        ) : otpModal ? (
          <motion.div
            key="otp"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-[390px]"
          >
            <button
              onClick={() => setOtpModal(false)}
              disabled={loading}
              className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900 disabled:opacity-50"
            >
              <ArrowLeft size={16} /> Back to registration
            </button>

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#80AB5E]/10 text-[#63854a]">
              <ShieldCheck size={27} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#63854a]">
              One last step
            </p>

            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Verify your email
            </h2>

            <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-[13px]">
              Enter the 6-digit code sent to{" "}
              <span className="font-semibold text-slate-800">
                {client?.email || "your email address"}
              </span>
              .
            </p>

            <div
              onPaste={handleOtpPaste}
              className="mt-6 flex justify-between gap-2 sm:gap-3"
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    otpRefs.current[index] = element;
                  }}
                  aria-label={`Verification digit ${index + 1}`}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={OTP_LENGTH}
                  value={digit}
                  onChange={(event) => handleOtpChange(event, index)}
                  onKeyDown={(event) => handleOtpKeyDown(event, index)}
                  disabled={loading}
                  className={`h-12 min-w-0 flex-1 rounded-md border border-gray-300 text-center text-xl font-bold outline-none transition sm:h-14 ${digit ? "border-[#80AB5E] bg-[#80AB5E]/5 text-slate-900" : "border-slate-200 bg-slate-50"} focus:border-[#80AB5E] focus:ring-4 focus:ring-[#80AB5E]/10`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleVerifyOtp()}
              disabled={
                loading || isVerifying || otp.join("").length !== OTP_LENGTH
              }
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#63854a] px-4 py-3 text-[13px] font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#55743e] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isVerifying ? (
                <RefreshCw size={17} className="animate-spin" />
              ) : (
                <CheckCircle2 size={17} />
              )}

              {isVerifying ? "Verifying..." : "Verify and continue"}

              {!isVerifying && <ArrowRight size={17} />}
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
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
          </motion.div>
        ) : (
          <motion.div
            key="register"
            variants={panelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-[390px]"
          >
            <div className="mb-4">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#80AB5E]/10 text-[#63854a]">
                <Sparkles size={23} />
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#63854a]">
                Join {shopName}
              </p>

              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Create your account
              </h2>

              <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-[13px]">
                A smoother way to shop, track orders and enjoy member-only
                offers.
              </p>
            </div>

            <Formik
              initialValues={{
                fullName: "",
                email: "",
                phone: "",
                password: "",
              }}
              validationSchema={RegisterSchema}
              onSubmit={handleRegister}
            >
              {({ isSubmitting, touched, errors }) => (
                <Form className="space-y-1">
                  <div className="relative">
                    <label
                      htmlFor="fullName"
                      className="mb-1 block text-[13px] font-semibold text-slate-900"
                    >
                      FullName
                    </label>

                    <div className="relative">
                      <UserRound
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field
                        id="fullName"
                        name="fullName"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        className={`${inputClass} ${touched.fullName && errors.fullName ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                      />
                    </div>

                    <ErrorMessage
                      name="fullName"
                      component="p"
                      className="mt-1 absolute bottom-0 right-1 text-[11px] font-medium text-red-500"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="email"
                      className="mb-1 block text-[13px] font-semibold text-slate-900"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you\@example.com"
                        className={`${inputClass} ${touched.email && errors.email ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                      />
                    </div>

                    <ErrorMessage
                      name="email"
                      component="p"
                      className="mt-1 absolute bottom-0 right-1 text-[11px] font-medium text-red-500"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="phone"
                      className="mb-1 block text-[13px] font-semibold text-slate-900"
                    >
                      Mobile Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        autoComplete="tel-national"
                        placeholder="10-digit mobile number"
                        className={`${inputClass} ${touched.phone && errors.phone ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                      />
                    </div>

                    <ErrorMessage
                      name="phone"
                      component="p"
                      className="mt-1 absolute bottom-0 right-1 text-[11px] font-medium text-red-500"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="password"
                      className="mb-1 block text-[13px] font-semibold text-slate-900"
                    >
                      Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create a strong password"
                        className={`w-full rounded-md border border-slate-300 bg-slate-50/80 py-3 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#80AB5E] focus:bg-white focus:ring-4 focus:ring-[#80AB5E]/10 ${
                          touched.password && errors.password
                            ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                            : ""
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#63854a]"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>

                    <ErrorMessage
                      name="password"
                      component="p"
                      className="mt-1 text-[11px] font-medium text-red-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || loading}
                    className="group mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#63854a] px-4 py-3 text-[13px] font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:-translate-y-0.5 hover:bg-[#55743e] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting || loading ? (
                      <RefreshCw size={17} className="animate-spin" />
                    ) : (
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    )}

                    {isSubmitting || loading
                      ? "Creating account..."
                      : "Create account"}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
                    <ShieldCheck size={14} /> We'll email you a one-time
                    verification code.
                  </p>
                </Form>
              )}
            </Formik>

            <div className="my-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-100" />

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Already a member?
              </span>

              <div className="h-px flex-1 bg-slate-100" />
            </div>

            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[#80AB5E] hover:bg-[#80AB5E]/5 hover:text-[#55743e]"
            >
              Sign in to your account <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClientSignup;
