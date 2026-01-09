import React, { useState, useContext } from "react";
import "./Styles/Login.scss";
import logo from "../../assets/logo/Shop4u.png";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import loginImage from "../../assets/Lottie_Animation/login screen.json";
import {
  FaRegEyeSlash,
  FaRegEye,
  FaPaperPlane,
  FaUser,
  FaVoicemail,
} from "react-icons/fa6";
import { SiMinutemailer } from "react-icons/si";
import toast from "react-hot-toast";
import { AppContext } from "../../../Context/Global_Context";
import axios from "axios";
import Cookies from "js-cookie";
import Lottie from "lottie-react";
import loginAnime from "../../assets/Lottie_Animation/online_store_mobile_anime.json";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
let Login = () => {
  let { backendUrl, checkAuth } = useContext(AppContext);
  let [show, setShow] = useState(false);
  let [EmailToggle, setEmailToggle] = useState(false);
  let [ForgotToggle, setForgotToggle] = useState(false); // ✅ New state
  const navigate = useNavigate();

  // --- Login Form
//   const formik = useFormik({
//     initialValues: { identifier: "", password: "" },
//     validationSchema: Yup.object({
//       identifier: Yup.string()
//         .required("Email or Username is required!")
//         .test("is-valid", "Enter valid email or username", function (value) {
//           if (!value) return false;
//           const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//           return value.length >= 3 || emailRegex.test(value);
//         }),
//       password: Yup.string()
//         .min(6, "Min 6 characters")
//         .required("Password is required!"),
//     }),
//   onSubmit: async (values) => {
//   const toastId = toast.loading("Signing in...");
//   try {
//     const response = await axios.post(
//       `${backendUrl}/api/auth/login`,
//       {
//         email: values.identifier,
//         password: values.password,
//       },
//       { headers: { "Content-Type": "application/json" }, withCredentials: true }
//     );

//     if (response.data.AccessToken) {
//       localStorage.setItem("token", response.data.AccessToken);
//       Cookies.set("AccessToken", response.data.AccessToken, { expires: 30 });
//     }

//     toast.dismiss(toastId);
//     toast.success(response.data.message);

//     // ⚡ Run checkAuth in background
//     checkAuth().catch(console.error);

//     // 🚀 Redirect instantly
//     if (response?.data?.data?.role === "user") {
//       navigate("/client/My-Shop");
//     } else {
//       navigate("/super-admin/dashboard");
//     }

//   } catch (error) {
//     toast.dismiss(toastId);
//     toast.error(error.response?.data?.message || "Login Failed!");

//     if (error.response?.data?.message ===
//         "Please verify your email before logging in!") {
//       setTimeout(() => setEmailToggle(true), 2000);
//     }
//   }
// }

//   });
const formik = useFormik({
  initialValues: { identifier: "", password: "" },
  validationSchema: Yup.object({
    identifier: Yup.string()
      .required("Email or Username is required!")
      .test("is-valid", "Enter valid email or username", function (value) {
        if (!value) return false;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return value.length >= 3 || emailRegex.test(value);
      }),
    password: Yup.string()
      .min(6, "Min 6 characters")
      .required("Password is required!"),
  }),

  onSubmit: async (values) => {
    const toastId = toast.loading("Signing in...");
    try {
      const res = await axios.post(
        `${backendUrl}/api/auth/login`,
        {
          email: values.identifier,
          password: values.password,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      const token = res?.data?.AccessToken;
      if (!token) throw new Error("No token received");

      // ✅ Store token
      localStorage.setItem("token", token);
      Cookies.set("AccessToken", token, { expires: 30 });

      // ✅ IMPORTANT: wait for auth state
      await checkAuth();

      toast.dismiss(toastId);
      toast.success(res.data.message);

      // ✅ Navigate AFTER auth is ready
      if (res.data.data.role === "user") {
        navigate("/client/My-Shop", { replace: true });
      } else {
        navigate("/super-admin/dashboard", { replace: true });
      }

    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.response?.data?.message || "Login Failed!");

      if (
        error.response?.data?.message ===
        "Please verify your email before logging in!"
      ) {
        setTimeout(() => setEmailToggle(true), 2000);
      }
    }
  },
});

  // --- Resend Email Form
  const ResendEmailformik = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required!"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Sending...");
      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/resend-verify-email`,
          values,
          {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
          }
        );

        toast.dismiss(toastId);
        toast.success(response.data.message);
        setEmailToggle(false);
        setTimeout(() => navigate("/email_note"), 1000);
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Something went wrong!");

        if (error.response?.data?.message === "User is already verified!") {
          setEmailToggle(false);
          setTimeout(() => navigate("/login"), 1000);
        }
      }
    },
  });

  // --- Forgot Password Form
  const ForgotPasswordFormik = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required!"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Sending reset link...");
      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/forgot-password`,
          values,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
        toast.dismiss(toastId);
        toast.success(response.data.message);
        setForgotToggle(false);
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Something went wrong!");
      }
    },
  });

  return (
    <div className="login_container flex h-screen w-full">
         <Helmet>
              {/* Basic Meta */}
              <title>OnlineShop4U — Create Your Store in Minutes</title>
              <meta
                name="description"
                content="Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
              />
              <meta
                name="keywords"
                content="ecommerce, online shop builder, custom domain, shop, online store, business website"
              />
              <meta name="author" content="OnlineShop4U" />
      
              {/* Open Graph (for WhatsApp, Facebook, etc.) */}
              <meta
                property="og:title"
                content="Create Your Online Store in Minutes | OnlineShop4U"
              />
              <meta
                property="og:description"
                content="Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
              />
              <meta
                property="og:image"
                content="https://onlineshop4u.in/og-image.png"
              />
              <meta property="og:url" content="https://onlineshop4u.in" />
              <meta property="og:type" content="website" />
      
              {/* Twitter Meta */}
              <meta name="twitter:card" content="summary_large_image" />
              <meta
                name="twitter:title"
                content="OnlineShop4U — Launch Your Store Fast"
              />
              <meta
                name="twitter:description"
                content="Create and manage your online store easily. Start selling today!"
              />
              <meta
                name="twitter:image"
                content="https://onlineshop4u.in/og-image.png"
              />
      
           
              {/* ✅ Favicon from public folder */}
              <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
              <link rel="apple-touch-icon" href="/shop4ufav.png" />
            </Helmet>
      {/* Left Section */}
      <div className="login_left hidden md:flex flex-col items-center justify-center text-white p-4 bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-900 relative h-full overflow-hidden z-1">
        {/* 🌈 Animated Overlay Glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-transparent via-indigo-500/10 to-purple-400/10 blur-2xl"
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ✨ Floating Orbs */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 left-10 w-20 h-20 bg-purple-400/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-24 right-10 w-16 h-16 bg-pink-300/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-24 h-24 bg-indigo-300/30 rounded-full blur-2xl"
        />

        {/* 🌟 Animated Heading */}
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4 text-center text-white z-10"
        >
          Welcome Back 👋
        </motion.h1>

        {/* 💬 Subtitle */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-md text-center text-gray-200 max-w-md leading-relaxed z-10"
        >
          Manage your store, track orders, and grow your business faster 🚀
          Let’s get you back to where you left off.
        </motion.p>

        {/* 🖼️ Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative mt-0 w-[280px] md:w-[540px] p-0 z-10"
        >
          <Lottie
            animationData={loginImage}
            background="transparent"
            speed="1"
            style={
              window.innerWidth > 776 ? { width: "100%" } : { width: "100%" }
            }
            loop
            autoplay
          />
        </motion.div>

        {/* 🧩 Floating Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-6 flex flex-wrap justify-center gap-3 px-4 z-10"
        >
          {[
            "📦 Orders",
            "🛒 Products",
            "💬 Customers",
            "📈 Analytics",
            "⚙️ Settings",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-xs md:text-sm bg-white/10 backdrop-blur-md px-3 py-2 rounded-full text-white font-medium"
            >
              {item}
            </motion.div>
          ))}
        </motion.div>

        {/* 🌌 Subtle Rotating Gradient Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 opacity-30 blur-3xl rounded-full"
        />
      </div>

      {/* Right Section */}
      <div className="login_right w-full md:w-1/2 flex flex-col justify-center items-center p-1 bg-white shadow-lg">
        <Link to={"/"} className="logo mb-6">
          <img src={logo} alt="logo" className="h-12" />
        </Link>

        {!EmailToggle && !ForgotToggle && (
          <>
            <h1 className="title">
              Sign in to your <span>Dashboard</span> 🎉
            </h1>
            <p className="form_subtitle text-sm text-gray-500">
              Use your email or username to log in
            </p>
          </>
        )}

        {/* Forms */}
        {!EmailToggle && !ForgotToggle ? (
          <form
            className="w-full max-w-sm mt-6 space-y-4"
            onSubmit={formik.handleSubmit}
          >
            {/* Identifier */}
            <div className="form_group relative">
              <label>Email or Username</label>
              <input
                type="text"
                name="identifier"
                placeholder="Enter your email or username"
                onChange={formik.handleChange}
                value={formik.values.identifier}
                className="input_field"
              />
              {formik.errors.identifier && (
                <small className="error">{formik.errors.identifier}</small>
              )}
              <div className="icon">
                <FaUser />
              </div>
            </div>

            {/* Password */}
            <div className="form_group relative">
              <label>Password</label>
              <input
                type={show ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                onChange={formik.handleChange}
                value={formik.values.password}
                className="input_field"
              />
              {formik.errors.password && (
                <small className="error">{formik.errors.password}</small>
              )}
              <div className="icon">
                <MdOutlinePassword />
              </div>
              <div className="show_pass" onClick={() => setShow(!show)}>
                {show ? <FaRegEye /> : <FaRegEyeSlash />}
              </div>
            </div>

            <div className="text-end mt-10 w-full flex justify-between items-center">
              <button
                type="button"
                className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                onClick={() => setForgotToggle(true)}
              >
                Forgot Password?
              </button>

              <button
                type="button"
                className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                onClick={() => setEmailToggle(true)}
              >
                <SiMinutemailer className="text-lg" />
                Verify your email
              </button>
            </div>

            <button className="btn_primary w-full mt-6" type="submit">
              Sign In <MdLogin />
            </button>
          </form>
        ) : ForgotToggle ? (
          <form
            className="w-full max-w-sm mt-6 space-y-4"
            onSubmit={ForgotPasswordFormik.handleSubmit}
          >
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Reset Your Password 🔑
            </h2>
            <div className="form_group relative">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your Registered email"
                onChange={ForgotPasswordFormik.handleChange}
                value={ForgotPasswordFormik.values.email}
                className="input_field"
              />
              <div className="icon">
                <MdEmail />
              </div>
              {ForgotPasswordFormik.errors.email && (
                <small className="error">
                  {ForgotPasswordFormik.errors.email}
                </small>
              )}
            </div>
            <button className="btn_secondary w-full" type="submit">
              Send Reset Link <FaPaperPlane />
            </button>
            <p
              className="text-sm text-gray-600 text-center mt-3 cursor-pointer hover:underline"
              onClick={() => setForgotToggle(false)}
            >
              Back to Login
            </p>
          </form>
        ) : (
          <>
            <h1 className="title">
              Verify your <span>Account</span> 🎉
            </h1>
            <p className="form_subtitle text-sm text-gray-500">
              Fill your Registered Email and get a Verification Link to your
              Account!
            </p>
            <form
              className="w-full max-w-sm mt-6 space-y-4"
              onSubmit={ResendEmailformik.handleSubmit}
            >
              <div className="form_group relative">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your Registered email"
                  onChange={ResendEmailformik.handleChange}
                  value={ResendEmailformik.values.email}
                  className="input_field"
                />
                <div className="icon">
                  <MdEmail />
                </div>
                {ResendEmailformik.errors.email && (
                  <small className="error absolute b-0 r-0">
                    {ResendEmailformik.errors.email}
                  </small>
                )}
              </div>

              <button className="btn_secondary w-full" type="submit">
                Send Verification Link <FaPaperPlane />
              </button>
            </form>
          </>
        )}

        <p className="mt-6 text-sm text-gray-600">
          {EmailToggle || ForgotToggle ? (
            <p className="mt-4 text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                onClick={() => {
                  setEmailToggle(false);
                  setForgotToggle(false);
                }}
                className="text-blue-600 hover:underline"
              >
                Sign In
              </Link>
            </p>
          ) : (
            <>
              New here?{" "}
              <Link to={"/register"} className="link">
                Create Account
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Login;
