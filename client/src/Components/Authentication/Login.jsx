import React, { useState, useContext } from "react";
import "./Styles/Login.scss";
import logo from "../../assets/logo/shop4ufav.png";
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

import LoginBackImage from "../../assets/Login/LeftImage.png";

import { ArrowUpRight, LogIn, ShieldCheck } from "lucide-react";

import { AnimatePresence } from "framer-motion";

let Login = () => {
  let { backendUrl, checkAuth } = useContext(AppContext);
  let [show, setShow] = useState(false);
  let [EmailToggle, setEmailToggle] = useState(false);
  let [ForgotToggle, setForgotToggle] = useState(false); // ✅ New state
  const navigate = useNavigate();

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
          },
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
          },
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
          },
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

  // return (
  //   <div className="login_container flex h-screen w-full">
  //        <Helmet>
  //             {/* Basic Meta */}
  //             <title>OnlineShop4U — Create Your Store in Minutes</title>
  //             <meta
  //               name="description"
  //               content="Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
  //             />
  //             <meta
  //               name="keywords"
  //               content="ecommerce, online shop builder, custom domain, shop, online store, business website"
  //             />
  //             <meta name="author" content="OnlineShop4U" />

  //             {/* Open Graph (for WhatsApp, Facebook, etc.) */}
  //             <meta
  //               property="og:title"
  //               content="Create Your Online Store in Minutes | OnlineShop4U"
  //             />
  //             <meta
  //               property="og:description"
  //               content="Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
  //             />
  //             <meta
  //               property="og:image"
  //               content="https://onlineshop4u.in/og-image.png"
  //             />
  //             <meta property="og:url" content="https://onlineshop4u.in" />
  //             <meta property="og:type" content="website" />

  //             {/* Twitter Meta */}
  //             <meta name="twitter:card" content="summary_large_image" />
  //             <meta
  //               name="twitter:title"
  //               content="OnlineShop4U — Launch Your Store Fast"
  //             />
  //             <meta
  //               name="twitter:description"
  //               content="Create and manage your online store easily. Start selling today!"
  //             />
  //             <meta
  //               name="twitter:image"
  //               content="https://onlineshop4u.in/og-image.png"
  //             />

  //             {/* ✅ Favicon from public folder */}
  //             <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
  //             <link rel="apple-touch-icon" href="/shop4ufav.png" />
  //           </Helmet>
  //     {/* Left Section */}
  //     <div className="login_left hidden md:flex flex-col items-center justify-center text-white p-4 bg-gradient-to-br from-[#3b6d5b] via-[#559e83] to-[#3b6d5b] relative h-full overflow-hidden z-1">

  //       {/* 🌈 Animated Overlay Glow */}
  //       <motion.div
  //         className="absolute inset-0 bg-gradient-to-t from-transparent via-indigo-500/10 to-purple-400/10 blur-2xl"
  //         animate={{ opacity: [0.4, 0.7, 0.4] }}
  //         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  //       />

  //       {/* ✨ Floating Orbs */}
  //       <motion.div
  //         animate={{ y: [0, -15, 0] }}
  //         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
  //         className="absolute top-16 left-10 w-20 h-20 bg-purple-400/30 rounded-full blur-3xl"
  //       />
  //       <motion.div
  //         animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
  //         transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  //         className="absolute bottom-24 right-10 w-16 h-16 bg-pink-300/40 rounded-full blur-3xl"
  //       />
  //       <motion.div
  //         animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
  //         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
  //         className="absolute top-1/3 right-1/4 w-24 h-24 bg-indigo-300/30 rounded-full blur-2xl"
  //       />

  //       {/* 🌟 Animated Heading */}
  //       <motion.h1
  //         initial={{ y: -30, opacity: 0 }}
  //         animate={{ y: 0, opacity: 1 }}
  //         transition={{ duration: 0.8 }}
  //         className="text-4xl font-bold mb-4 text-center text-white z-10"
  //       >
  //         Welcome Back 👋
  //       </motion.h1>

  //       {/* 💬 Subtitle */}
  //       <motion.p
  //         initial={{ y: 30, opacity: 0 }}
  //         animate={{ y: 0, opacity: 1 }}
  //         transition={{ duration: 0.9, delay: 0.2 }}
  //         className="text-md text-center text-gray-200 max-w-md leading-relaxed z-10"
  //       >
  //         Manage your store, track orders, and grow your business faster 🚀
  //         Let’s get you back to where you left off.
  //       </motion.p>

  //       {/* 🖼️ Illustration */}
  //       <motion.div
  //         initial={{ opacity: 0, scale: 0.9 }}
  //         animate={{ opacity: 1, scale: 1 }}
  //         transition={{ duration: 1, delay: 0.5 }}
  //         className="relative mt-0 w-[280px] md:w-[540px] p-0 z-10"
  //       >
  //         <Lottie
  //           animationData={loginImage}
  //           background="transparent"
  //           speed="1"
  //           style={
  //             window.innerWidth > 776 ? { width: "100%" } : { width: "100%" }
  //           }
  //           loop
  //           autoplay
  //         />
  //       </motion.div>

  //       {/* 🧩 Floating Features Grid */}
  //       <motion.div
  //         initial={{ opacity: 0 }}
  //         animate={{ opacity: 1 }}
  //         transition={{ delay: 1, duration: 0.8 }}
  //         className="absolute bottom-6 flex flex-wrap justify-center gap-3 px-4 z-10"
  //       >
  //         {[
  //           "📦 Orders",
  //           "🛒 Products",
  //           "💬 Customers",
  //           "📈 Analytics",
  //           "⚙️ Settings",
  //         ].map((item, i) => (
  //           <motion.div
  //             key={i}
  //             whileHover={{ scale: 1.1 }}
  //             transition={{ type: "spring", stiffness: 200 }}
  //             className="text-xs md:text-sm bg-white/10 backdrop-blur-md px-3 py-2 rounded-full text-white font-medium"
  //           >
  //             {item}
  //           </motion.div>
  //         ))}
  //       </motion.div>

  //       {/* 🌌 Subtle Rotating Gradient Ring */}
  //       <motion.div
  //         animate={{ rotate: 360 }}
  //         transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
  //         className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-gradient-to-r from-[#336854] via-[#559e83] to-[#336854] opacity-30 blur-3xl rounded-full"
  //       />
  //     </div>

  //     {/* Right Section */}
  //     <div className="login_right w-full md:w-1/2 flex flex-col justify-center items-center p-1 bg-white shadow-lg">
  //       <Link to={"/"} className="logo mb-6">
  //         <img src={logo} alt="logo" className="h-12" />
  //       </Link>

  //       {!EmailToggle && !ForgotToggle && (
  //         <>
  //           <h1 className="title">
  //             Sign in to your <span>Dashboard</span> 🎉
  //           </h1>
  //           <p className="form_subtitle text-sm text-gray-500">
  //             Use your email or username to log in
  //           </p>
  //         </>
  //       )}

  //       {/* Forms */}
  //       {!EmailToggle && !ForgotToggle ? (
  //         <form
  //           className="w-full max-w-sm mt-6 space-y-4"
  //           onSubmit={formik.handleSubmit}
  //         >
  //           {/* Identifier */}
  //           <div className="form_group relative">
  //             <label>Email or Username</label>
  //             <input
  //               type="text"
  //               name="identifier"
  //               placeholder="Enter your email or username"
  //               onChange={formik.handleChange}
  //               value={formik.values.identifier}
  //               className="input_field"
  //             />
  //             {formik.errors.identifier && (
  //               <small className="error">{formik.errors.identifier}</small>
  //             )}
  //             <div className="icon">
  //               <FaUser />
  //             </div>
  //           </div>

  //           {/* Password */}
  //           <div className="form_group relative">
  //             <label>Password</label>
  //             <input
  //               type={show ? "text" : "password"}
  //               name="password"
  //               placeholder="Enter your password"
  //               onChange={formik.handleChange}
  //               value={formik.values.password}
  //               className="input_field"
  //             />
  //             {formik.errors.password && (
  //               <small className="error">{formik.errors.password}</small>
  //             )}
  //             <div className="icon">
  //               <MdOutlinePassword />
  //             </div>
  //             <div className="show_pass" onClick={() => setShow(!show)}>
  //               {show ? <FaRegEye /> : <FaRegEyeSlash />}
  //             </div>
  //           </div>

  //           <div className="text-end mt-10 w-full flex justify-between items-center">
  //             <button
  //               type="button"
  //               className="flex items-center gap-2 text-sm text-[#559e83] hover:underline"
  //               onClick={() => setForgotToggle(true)}
  //             >
  //               Forgot Password?
  //             </button>

  //             <button
  //               type="button"
  //               className="flex items-center gap-2 text-sm text-[#559e83] hover:underline"
  //               onClick={() => setEmailToggle(true)}
  //             >
  //               <SiMinutemailer className="text-lg" />
  //               Verify your email
  //             </button>
  //           </div>

  //           <button className="btn_primary w-full mt-6" type="submit">
  //             Sign In <MdLogin />
  //           </button>
  //         </form>
  //       ) : ForgotToggle ? (
  //         <form
  //           className="w-full max-w-sm mt-6 space-y-4"
  //           onSubmit={ForgotPasswordFormik.handleSubmit}
  //         >
  //           <h2 className="text-lg font-semibold text-gray-700 mb-2">
  //             Reset Your Password 🔑
  //           </h2>
  //           <div className="form_group relative">
  //             <label>Email</label>
  //             <input
  //               type="email"
  //               name="email"
  //               placeholder="Enter your Registered email"
  //               onChange={ForgotPasswordFormik.handleChange}
  //               value={ForgotPasswordFormik.values.email}
  //               className="input_field"
  //             />
  //             <div className="icon">
  //               <MdEmail />
  //             </div>
  //             {ForgotPasswordFormik.errors.email && (
  //               <small className="error">
  //                 {ForgotPasswordFormik.errors.email}
  //               </small>
  //             )}
  //           </div>
  //           <button className="btn_secondary w-full" type="submit">
  //             Send Reset Link <FaPaperPlane />
  //           </button>
  //           <p
  //             className="text-sm text-gray-600 text-center mt-3 cursor-pointer hover:underline"
  //             onClick={() => setForgotToggle(false)}
  //           >
  //             Back to Login
  //           </p>
  //         </form>
  //       ) : (
  //         <>
  //           <h1 className="title">
  //             Verify your <span>Account</span> 🎉
  //           </h1>
  //           <p className="form_subtitle text-sm text-gray-500">
  //             Fill your Registered Email and get a Verification Link to your
  //             Account!
  //           </p>
  //           <form
  //             className="w-full max-w-sm mt-6 space-y-4"
  //             onSubmit={ResendEmailformik.handleSubmit}
  //           >
  //             <div className="form_group relative">
  //               <label>Email</label>
  //               <input
  //                 type="email"
  //                 name="email"
  //                 placeholder="Enter your Registered email"
  //                 onChange={ResendEmailformik.handleChange}
  //                 value={ResendEmailformik.values.email}
  //                 className="input_field"
  //               />
  //               <div className="icon">
  //                 <MdEmail />
  //               </div>
  //               {ResendEmailformik.errors.email && (
  //                 <small className="error absolute b-0 r-0">
  //                   {ResendEmailformik.errors.email}
  //                 </small>
  //               )}
  //             </div>

  //             <button className="btn_secondary w-full" type="submit">
  //               Send Verification Link <FaPaperPlane />
  //             </button>
  //           </form>
  //         </>
  //       )}

  //       <p className="mt-6 text-sm text-gray-600">
  //         {EmailToggle || ForgotToggle ? (
  //           <p className="mt-4 text-sm text-gray-600">
  //             Already have an account?{" "}
  //             <Link
  //               to="/login"
  //               onClick={() => {
  //                 setEmailToggle(false);
  //                 setForgotToggle(false);
  //               }}
  //               className="text-blue-600 hover:underline"
  //             >
  //               Sign In
  //             </Link>
  //           </p>
  //         ) : (
  //           <>
  //             New here?{" "}
  //             <Link to={"/register"} className="link">
  //               Create Account
  //             </Link>
  //           </>
  //         )}
  //       </p>
  //     </div>
  //   </div>
  // );

  return (
    <>
      <Helmet>
        <title>Login to Your Store | OnlineShop4U</title>
        <meta
          name="description"
          content="Sign in to your OnlineShop4U account to manage your online store, products, customers, orders and business."
        />
        <meta name="theme-color" content="#fffaf9" />
        <meta property="og:title" content="OnlineShop4U Login" />
        <meta
          property="og:description"
          content="Manage your online business with OnlineShop4U."
        />
        <link rel="icon" type="image/png" href="/shop4ufav.png" />
      </Helmet>

      <main className="min-h-screen overflow-x-hidden bg-[#fffaf9] text-[#35233a]">
        <div className="grid min-h-screen w-full grid-cols-1 md:grid-cols-[1fr_1.12fr]">
          {/* ================= LEFT BRAND PANEL ================= */}
          {/* ================= LEFT FULL-BLEED IMAGE PANEL ================= */}
          <section className="relative hidden min-h-screen self-stretch overflow-hidden bg-[#fff0ee] md:flex">
            {/* Full-width, full-height background artwork */}
            <motion.img
              src={LoginBackImage}
              alt="OnlineShop4U ecommerce platform and online store features"
              initial={{
                opacity: 0,
                scale: 1.08,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { duration: 0.8 },
                scale: {
                  duration: 1.5,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />

            {/* Soft color overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fff5f2]/5 via-transparent to-[#49334b]/[0.07]" />

            {/* Premium edge lighting */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_-18px_0_45px_rgba(73,51,75,0.07)]" />

            {/* Subtle decorative glow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ duration: 1.5, delay: 0.4 }}
              className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#f5a9c2]/30 blur-[100px]"
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-[#ffd7a8]/40 blur-[100px]"
            />

            {/* Bottom branding */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="absolute bottom-0 left-0 right-0 z-20 flex justify-center bg-gradient-to-t from-[#fff0ee]/90 to-transparent px-4 pb-4 pt-12"
            >
              <p className="text-center text-[10px] font-bold tracking-[0.13em] text-[#76596c]">
                © {new Date().getFullYear()} OnlineShop4U
                <span className="mx-2 text-[#c65d83]">•</span>
                BUILD. LAUNCH. GROW.
              </p>
            </motion.div>
          </section>

          {/* ================= RIGHT LOGIN PANEL ================= */}
          <section className="relative flex min-h-screen item-start sm:items-center justify-center overflow-hidden px-2 py-2 sm:px-8 sm:py-10 lg:px-12 xl:px-16">
            {/* Mobile background glow */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#f8e2eb]/60 blur-3xl md:hidden" />

            <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#f8e9dc]/60 blur-3xl md:hidden" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-[490px]"
            >
              {/* Mobile branding */}
              <div className="mb-6 flex items-center justify-between md:hidden">
                <Link
                  to="/"
                  aria-label="OnlineShop4U home"
                  className="flex justify-start place-items-center"
                >
                  <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#eadfe4] transition duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-11 sm:w-11">
                    <img
                      src={logo}
                      alt=""
                      className="h-full w-full object-contain p-1"
                    />
                  </span>

                  <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.8px] text-[#35233A] sm:text-[21px]">
                    OnlineShop<span className="text-[#bd527d]">4U</span>
                  </span>
                </Link>

                <Link
                  to="/register"
                  className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#a74777] transition-all duration-300 hover:text-[#49334b]"
                >
                  <LogIn
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:-translate-x-0.5"
                  />

                  <span>Create Account</span>

                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              {/* Main card */}
              <div className="rounded-md border border-[#eee2e8] bg-white p-2 shadow-[0_15px_60px_rgba(73,51,75,0.07)] sm:p-2 lg:p-2">
                {/* Desktop logo */}
                <div className="mb-4 hidden justify-center md:flex">
                  <Link
                    to="/"
                    className="flex place-items-center justify-center"
                  >
                    <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#eadfe4] transition duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-11 sm:w-11">
                      <img
                        src={logo}
                        alt=""
                        className="h-full w-full object-contain p-1"
                      />
                    </span>

                    <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.8px] text-[#35233A] sm:text-[21px]">
                      OnlineShop<span className="text-[#bd527d]">4U</span>
                    </span>
                  </Link>
                </div>

                {/* Dynamic heading */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={
                      ForgotToggle ? "forgot" : EmailToggle ? "verify" : "login"
                    }
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mb-7"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c65d83]" />

                      <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#b75e7c]">
                        {ForgotToggle
                          ? "Account recovery"
                          : EmailToggle
                            ? "Email verification"
                            : "Welcome back"}
                      </span>
                    </div>

                    <h1 className="text-[27px] font-extrabold leading-tight tracking-[-0.04em] text-[#35233a] sm:text-[32px]">
                      {ForgotToggle
                        ? "Reset your password."
                        : EmailToggle
                          ? "Verify your account."
                          : "Welcome back."}
                    </h1>

                    <p className="mt-2 text-[13px] leading-6 text-[#887987]">
                      {ForgotToggle
                        ? "Enter your registered email address to receive a password reset link."
                        : EmailToggle
                          ? "Enter your registered email address to receive a new verification link."
                          : "Sign in to manage your store, products, customers and business."}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* ================= LOGIN FORM ================= */}
                {!EmailToggle && !ForgotToggle && (
                  <form
                    onSubmit={formik.handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Identifier */}
                    <div className="relative">
                      <label
                        htmlFor="identifier"
                        className="mb-2 block text-xs font-bold text-[#514657]"
                      >
                        Email or username
                      </label>

                      <div className="relative">
                        <FaUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a0929e]" />

                        <input
                          id="identifier"
                          name="identifier"
                          type="text"
                          autoComplete="username"
                          placeholder="Enter your email or username"
                          {...formik.getFieldProps("identifier")}
                          aria-invalid={Boolean(
                            formik.touched.identifier &&
                            formik.errors.identifier,
                          )}
                          className={`h-[50px] w-full rounded-md border !border-gray-300 bg-[#fffdfd] pl-11 pr-3 text-sm text-[#35233a] outline-none transition-all placeholder:text-[#b5a8b0] hover:!border-[#d9b5c6] focus:!border-[#b75e7c] focus:ring-4 focus:ring-[#b75e7c]/10 ${
                            formik.touched.identifier &&
                            formik.errors.identifier
                              ? "border-red-300"
                              : "border-[#e9dfe5]"
                          }`}
                        />
                      </div>

                      {formik.touched.identifier &&
                        formik.errors.identifier && (
                          <small className="absolute bottom-0 right-2 mt-1.5 block text-xs font-medium text-red-500">
                            {formik.errors.identifier}
                          </small>
                        )}
                    </div>

                    {/* Password */}
                    <div className="relative">
                      <div className="mb-2 flex items-center justify-between">
                        <label
                          htmlFor="password"
                          className="text-xs font-bold text-[#514657]"
                        >
                          Password
                        </label>

                        <button
                          type="button"
                          onClick={() => {
                            setForgotToggle(true);
                            setEmailToggle(false);
                          }}
                          className="text-[11px] font-bold text-[#a74777] transition hover:text-[#49334b]"
                        >
                          Forgot password?
                        </button>
                      </div>

                      <div className="relative">
                        <MdOutlinePassword className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[#a0929e]" />

                        <input
                          id="password"
                          name="password"
                          type={show ? "text" : "password"}
                          autoComplete="current-password"
                          placeholder="Enter your password"
                          {...formik.getFieldProps("password")}
                          aria-invalid={Boolean(
                            formik.touched.password && formik.errors.password,
                          )}
                          className={`h-[50px] w-full rounded-md border !border-gray-300 bg-[#fffdfd] pl-11 pr-12 text-sm text-[#35233a] outline-none transition-all placeholder:text-[#b5a8b0] hover:!border-[#d9b5c6] focus:!border-[#b75e7c] focus:ring-4 focus:ring-[#b75e7c]/10 ${
                            formik.touched.password && formik.errors.password
                              ? "border-red-300"
                              : "border-[#e9dfe5]"
                          }`}
                        />

                        <button
                          type="button"
                          onClick={() => setShow((prev) => !prev)}
                          aria-label={show ? "Hide password" : "Show password"}
                          aria-pressed={show}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9b8c98] transition hover:text-[#a74777]"
                        >
                          {show ? (
                            <FaRegEye size={17} />
                          ) : (
                            <FaRegEyeSlash size={17} />
                          )}
                        </button>
                      </div>

                      {formik.touched.password && formik.errors.password && (
                        <small className="absolute bottom-0 right-2 mt-1.5 block text-xs font-medium text-red-500">
                          {formik.errors.password}
                        </small>
                      )}
                    </div>

                    {/* Secondary actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEmailToggle(true);
                          setForgotToggle(false);
                        }}
                        className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#887987] transition hover:text-[#a74777]"
                      >
                        <SiMinutemailer size={15} />
                        Resend verification
                        <ArrowUpRight
                          size={12}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>

                    {/* Login button */}
                    <motion.button
                      type="submit"
                      disabled={formik.isSubmitting}
                      whileTap={{ scale: 0.985 }}
                      className="group flex h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#49334b] px-5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(73,51,75,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35233a] hover:shadow-[0_10px_24px_rgba(73,51,75,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {formik.isSubmitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          Signing in...
                        </>
                      ) : (
                        <>
                          <MdLogin size={19} />
                          Sign in to your account
                          <ArrowUpRight
                            size={16}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}

                {/* ================= FORGOT PASSWORD FORM ================= */}
                {ForgotToggle && (
                  <form
                    onSubmit={ForgotPasswordFormik.handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="relative">
                      <label
                        htmlFor="forgot-email"
                        className="mb-2 block text-xs font-bold text-[#514657]"
                      >
                        Registered email address
                      </label>

                      <div className="relative">
                        <MdEmail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#a0929e]" />

                        <input
                          id="forgot-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="Enter your registered email"
                          {...ForgotPasswordFormik.getFieldProps("email")}
                          className="h-[50px] w-full rounded-md border !border-gray-300 bg-[#fffdfd] pl-11 pr-3 text-sm outline-none transition-all placeholder:text-[#b5a8b0] focus:!border-[#b75e7c]  hover:!border-[#d9b5c6] focus:ring-4 focus:!ring-[#b75e7c]/10"
                        />
                      </div>

                      {ForgotPasswordFormik.touched.email &&
                        ForgotPasswordFormik.errors.email && (
                          <small className="absolute bottom-0 right-2 mt-1.5 block text-xs font-medium text-red-500">
                            {ForgotPasswordFormik.errors.email}
                          </small>
                        )}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={ForgotPasswordFormik.isSubmitting}
                      whileTap={{ scale: 0.985 }}
                      className="flex h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#49334b] text-sm font-bold text-white transition hover:bg-[#35233a] disabled:opacity-60"
                    >
                      <FaPaperPlane size={15} />
                      {ForgotPasswordFormik.isSubmitting
                        ? "Sending..."
                        : "Send reset link"}
                    </motion.button>

                    {/* <button
                      type="button"
                      onClick={() => setForgotToggle(false)}
                      className="w-full text-center text-xs font-bold text-[#a74777] transition hover:text-[#49334b]"
                    >
                      ← Back to login
                    </button> */}
                  </form>
                )}

                {/* ================= RESEND VERIFICATION FORM ================= */}
                {EmailToggle && (
                  <form
                    onSubmit={ResendEmailformik.handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="relative">
                      <label
                        htmlFor="verify-email"
                        className="mb-2 block text-xs font-bold text-[#514657]"
                      >
                        Registered email address{" "}
                        <sup className="text-red-500">*</sup>
                      </label>

                      <div className="relative">
                        <MdEmail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#a0929e]" />

                        <input
                          id="verify-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="Enter your registered email"
                          {...ResendEmailformik.getFieldProps("email")}
                          className="h-[50px] w-full rounded-md border !border-gray-300 bg-[#fffdfd] pl-11 pr-3 text-sm outline-none transition-all placeholder:text-[#b5a8b0] focus:!border-[#b75e7c]  hover:!border-[#d9b5c6] focus:ring-4 focus:ring-[#b75e7c]/10"
                        />
                      </div>

                      {ResendEmailformik.touched.email &&
                        ResendEmailformik.errors.email && (
                          <small className="absolute bottom-0 right-2 mt-1.5 block text-xs font-medium text-red-500">
                            {ResendEmailformik.errors.email}
                          </small>
                        )}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={ResendEmailformik.isSubmitting}
                      whileTap={{ scale: 0.985 }}
                      className="flex h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#49334b] text-sm font-bold text-white transition hover:bg-[#35233a] disabled:opacity-60"
                    >
                      <FaPaperPlane size={15} />
                      {ResendEmailformik.isSubmitting
                        ? "Sending..."
                        : "Send verification link"}
                    </motion.button>

                    {/* <button
                      type="button"
                      onClick={() => setEmailToggle(false)}
                      className="w-full text-center text-xs font-bold text-[#a74777] transition hover:text-[#49334b]"
                    >
                      ← Back to login
                    </button> */}
                  </form>
                )}

                {/* Account footer */}
                <div className="mt-1 border-t !border-[#f0e7ec] pt-5 text-center">
                  <p className="text-[13px] text-[#887987]">
                    {EmailToggle || ForgotToggle ? (
                      <>
                        Remember your password?{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setEmailToggle(false);
                            setForgotToggle(false);
                          }}
                          className="font-extrabold text-[#a74777] hover:text-[#49334b]"
                        >
                          Sign in
                        </button>
                      </>
                    ) : (
                      <>
                        New to OnlineShop4U?{" "}
                        <Link
                          to="/register"
                          className="font-extrabold text-[#a74777] transition hover:text-[#49334b]"
                        >
                          Create account
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Bottom footer */}
              <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-[#a0929e]">
                <ShieldCheck size={13} className="text-[#b75e7c]" />
                Secure access to your OnlineShop4U account
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    </>
  );
};

export default Login;
