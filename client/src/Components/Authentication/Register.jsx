// import React, { useContext, useState } from "react";
// import "./Styles/Register.scss";
// import logo from "../../assets/logo/Shop4u.png";
// import { Link, useNavigate } from "react-router-dom";
// import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
// import { FaMobileAlt, FaUserAlt, FaUserTag } from "react-icons/fa";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { AppContext } from "../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, EffectFade } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/effect-fade";
// import StoreAnime from "../../assets/Lottie_Animation/My-Store-animated.json";
// import mobileAnime from "../../assets/Lottie_Animation/e-comerce_mobile.json";
// import Lottie from "lottie-react";
// import { motion } from "framer-motion";
// import { Helmet } from "react-helmet-async";
// import BackImage from "../../assets/RegisterPage/BackImage.png";
// export default function Register() {
//   const navigate = useNavigate();
//   let { backendUrl } = useContext(AppContext);
//   let [show, setShow] = useState(false);

//   const formik = useFormik({
//     initialValues: {
//       firstname: "",
//       username: "",
//       email: "",
//       mobilenumber: "",
//       password: "",
//       role: "user",
//     },
//     validationSchema: Yup.object({
//       firstname: Yup.string().required("FullName is required!"),
//       username: Yup.string().required("UserName is required!"),
//       email: Yup.string().email("Invalid email").required("Email is required!"),
//       mobilenumber: Yup.string()
//         .matches(/^[0-9]{10}$/, "Must be a 10-digit number")
//         .required("Mobile Number is required!"),
//       password: Yup.string()
//         .min(6, "Min 6 characters")
//         .required("Password is required!"),
//     }),
//     onSubmit: async (values) => {
//       const toastId = toast.loading("Registering...");
//       try {
//         const response = await axios.post(
//           `${backendUrl}/api/auth/register`,
//           values,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//               "Content-Type": "application/json",
//             },
//             withCredentials: true,
//           },
//         );
//         toast.dismiss(toastId);
//         toast.success(response.data.message);

//         localStorage.setItem("registeredEmail", response.data?.data.email);

//         if (response.data.success) {
//           setTimeout(() => {
//             navigate("/email_note");
//           }, 1000);
//         }
//       } catch (error) {
//         toast.dismiss(toastId);
//         toast.error(error.response?.data?.message || "Something went wrong!");
//       }
//     },
//   });

//   const handleShow = () => setShow(!show);

//   return (
//     <div className="register_page">
//       <Helmet>
//         {/* Basic Meta */}
//         <title>OnlineShop4U — Create Your Store in Minutes</title>
//         <meta
//           name="description"
//           content="Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
//         />
//         <meta
//           name="keywords"
//           content="ecommerce, online shop builder, custom domain, shop, online store, business website"
//         />
//         <meta name="author" content="OnlineShop4U" />

//         {/* Open Graph (for WhatsApp, Facebook, etc.) */}
//         <meta
//           property="og:title"
//           content="Create Your Online Store in Minutes | OnlineShop4U"
//         />
//         <meta
//           property="og:description"
//           content="Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
//         />
//         <meta
//           property="og:image"
//           content="https://onlineshop4u.in/og-image.png"
//         />
//         <meta property="og:url" content="https://onlineshop4u.in" />
//         <meta property="og:type" content="website" />

//         {/* Twitter Meta */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta
//           name="twitter:title"
//           content="OnlineShop4U — Launch Your Store Fast"
//         />
//         <meta
//           name="twitter:description"
//           content="Create and manage your online store easily. Start selling today!"
//         />
//         <meta
//           name="twitter:image"
//           content="https://onlineshop4u.in/og-image.png"
//         />

//         {/* ✅ Favicon from public folder */}
//         <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
//         <link rel="apple-touch-icon" href="/shop4ufav.png" />
//       </Helmet>
//       {/* Left Section */}
//       <div
//         className="register_left hidden md:flex flex-col items-center justify-center text-white bg-gradient-to-br from-[#3b6d5b] via-[#559e83] to-[#3b6d5b] relative h-full overflow-hidden z-1

//       "
//       >
//         <img
//           src={BackImage}
//           alt=""
//           className="h-full object-center cover-full"
//         />
//       </div>

//       {/* Right Form Section */}
//       <div className="register_right">
//         <div className="form_wrapper">
//           <Link to={"/"} className="logo">
//             <img src={logo} alt="OnlineShop4U Logo" />
//           </Link>

//           <h1 className="title">
//             Join <span>OnlineShop4U</span> Today!
//           </h1>

//           <p className="subtitle">
//             Sign up and start building your online store in minutes 🚀
//           </p>

//           <form onSubmit={formik.handleSubmit} className="sm:mt-5">
//             <motion.div
//               className="reg_title text-left mb-0 sm:mb-2 px-2 sm:px-0"
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="flex items-center gap-2 sm:gap-3">
//                 <div className="w-1 h-5 sm:h-6 bg-[#559e83] rounded-full"></div>
//                 <h4 className="text-lg sm:text-2xl font-semibold text-gray-800 leading-snug">
//                   Create Your New Account
//                 </h4>
//               </div>
//               <p className="text-gray-500 text-xs sm:text-sm ml-3 sm:ml-4 mt-1 sm:mt-2 max-w-md">
//                 Please fill out the form below to get started.
//               </p>
//             </motion.div>

//             {/* First + user Name */}
//             <div className="form_group two_col ">
//               <div className="input_box relative sm:m-0 mt-5">
//                 <label
//                   htmlFor="firstName"
//                   className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
//                 >
//                   FullName
//                 </label>
//                 <FaUserAlt className="icon" />
//                 <input
//                   type="text"
//                   placeholder="Enter Your FullName"
//                   {...formik.getFieldProps("firstname")}
//                 />
//                 {formik.touched.firstname && formik.errors.firstname && (
//                   <small className="error">{formik.errors.firstname}</small>
//                 )}
//               </div>
//               <div className="input_box relative sm:m-0 mt-5">
//                 <label
//                   htmlFor="username"
//                   className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
//                 >
//                   UserName
//                 </label>
//                 <FaUserTag className="icon" />
//                 <input
//                   type="text"
//                   placeholder="Eg:John01"
//                   {...formik.getFieldProps("username")}
//                 />
//                 {formik.touched.username && formik.errors.username && (
//                   <small className="error">{formik.errors.username}</small>
//                 )}
//               </div>
//             </div>

//             {/* Email */}
//             <div className="form_group relative">
//               <label
//                 htmlFor="email"
//                 className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
//               >
//                 Email
//               </label>
//               <div className="input_box">
//                 <MdEmail className="icon" />
//                 <input
//                   type="email"
//                   placeholder="Enter Your Email"
//                   {...formik.getFieldProps("email")}
//                   className="lowercase"
//                 />
//               </div>
//               {formik.touched.email && formik.errors.email && (
//                 <small className="error">{formik.errors.email}</small>
//               )}
//             </div>

//             {/* Mobile Number */}
//             <div className="form_group relative">
//               <label
//                 htmlFor="mobilenumber"
//                 className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
//               >
//                 MobileNumber
//               </label>
//               <div className="input_box">
//                 <FaMobileAlt className="icon" />
//                 <input
//                   type="tel"
//                   placeholder="Enter Your MobileNumber"
//                   {...formik.getFieldProps("mobilenumber")}
//                 />
//               </div>
//               {formik.touched.mobilenumber && formik.errors.mobilenumber && (
//                 <small className="error">{formik.errors.mobilenumber}</small>
//               )}
//             </div>

//             {/* Password */}
//             <div className="form_group relative">
//               <label
//                 htmlFor="password"
//                 className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
//               >
//                 Password
//               </label>
//               <div className="input_box">
//                 <MdOutlinePassword className="icon" />
//                 <input
//                   type={show ? "text" : "password"}
//                   placeholder="Create Strong Password"
//                   {...formik.getFieldProps("password")}
//                 />
//                 <div className="toggle_pass" onClick={handleShow}>
//                   {!show ? <FaRegEyeSlash /> : <FaRegEye />}
//                 </div>
//               </div>
//               {formik.touched.password && formik.errors.password && (
//                 <small className="error">{formik.errors.password}</small>
//               )}
//             </div>

//             {/* Button */}
//             <button type="submit" className="btn_submit">
//               <MdLogin /> Sign Up
//             </button>
//           </form>

//           <p className="switch">
//             Already a member? <Link to="/login">Log In</Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useContext, useState } from "react";
import logo from "../../assets/logo/shop4ufav.png";
import BackImage from "../../assets/RegisterPage/BackImage.png";

import { Link, useNavigate } from "react-router-dom";
import { MdEmail, MdOutlinePassword, MdLogin } from "react-icons/md";
import {
  FaMobileAlt,
  FaUserAlt,
  FaUserTag,
  FaRegEyeSlash,
  FaRegEye,
} from "react-icons/fa";

import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { AppContext } from "../../../Context/Global_Context";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, ShieldCheck, CheckCircle2, LogIn } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);

  const [show, setShow] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstname: "",
      username: "",
      email: "",
      mobilenumber: "",
      password: "",
      role: "user",
    },

    validationSchema: Yup.object({
      firstname: Yup.string().trim().required("Full name is required!"),

      username: Yup.string().trim().required("Username is required!"),

      email: Yup.string()
        .email("Enter a valid email address!")
        .required("Email address is required!"),

      mobilenumber: Yup.string()
        .matches(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number!")
        .required("Mobile number is required!"),

      password: Yup.string()
        .min(6, "Password must contain at least 6 characters!")
        .required("Password is required!"),
    }),

    onSubmit: async (values) => {
      const toastId = toast.loading("Creating your account...");

      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/register`,
          values,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );

        toast.dismiss(toastId);

        if (response.data.success) {
          toast.success(
            response.data.message || "Account created successfully!",
          );

          const registeredEmail = response.data?.data?.email || values.email;

          localStorage.setItem("registeredEmail", registeredEmail);

          setTimeout(() => {
            navigate("/email_note");
          }, 800);
        } else {
          toast.error(response.data.message || "Registration failed");
        }
      } catch (error) {
        toast.dismiss(toastId);

        toast.error(error.response?.data?.message || "Something went wrong!");
      }
    },
  });

  const inputBase =
    "h-[50px] w-full rounded-md border !border-gray-300 bg-[#fffdfd] text-sm text-[#35233a] outline-none transition-all duration-200 placeholder:text-[#b5a8b0] hover:!border-[#d9b5c6] focus:!border-[#b75e7c] focus:ring-4 focus:ring-[#b75e7c]/10";

  const iconBase =
    "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[17px] text-[#a0929e]";

  const labelBase =
    "mb-2 block text-[12px] font-bold tracking-wide text-[#514657]";

  const errorClass =
    "absolute -top-1 right-1 mt-1.5 block text-[11px] font-medium text-red-500";

  return (
    <>
      <Helmet>
        <title>Create Your Online Store | OnlineShop4U</title>

        <meta
          name="description"
          content="Create your OnlineShop4U account and launch your own ecommerce store with beautiful templates, secure payments and easy store management."
        />

        <meta
          name="keywords"
          content="ecommerce, online store builder, create online shop, OnlineShop4U registration"
        />

        <meta name="author" content="OnlineShop4U" />

        <meta
          property="og:title"
          content="Create Your Online Store | OnlineShop4U"
        />

        <meta
          property="og:description"
          content="Start your online business with OnlineShop4U."
        />

        <meta property="og:type" content="website" />

        <link rel="icon" type="image/png" href="/shop4ufav.png" />
        <link rel="apple-touch-icon" href="/shop4ufav.png" />
      </Helmet>

      <main className="relative min-h-screen overflow-hidden bg-[#fffaf9]">
        {/* ================= MAIN LAYOUT ================= */}
        <div className="mx-auto grid min-h-screen max-w-[1800px] grid-cols-1 lg:grid-cols-[1fr_1.08fr]">
          {/* ================= LEFT FULL-BLEED IMAGE PANEL ================= */}
          <section className="relative hidden min-h-screen self-stretch overflow-hidden bg-[#fff0ee] md:flex">
            {/* Full-width, full-height background artwork */}
            <motion.img
              src={BackImage}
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

          {/* ================= RIGHT FORM PANEL ================= */}
          <section className="relative flex min-h-screen items-center justify-center px-2 py-3 sm:px-8 sm:py-2 lg:px-2 xl:px-2">
            {/* Mobile decoration */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#f8e2eb]/60 blur-3xl md:hidden" />

            <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#f8e9dc]/60 blur-3xl md:hidden" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-[520px]"
            >
              {/* Mobile logo */}
              <div className="mb-3 flex items-center justify-between md:hidden">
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
                  to="/login"
                  className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#a74777] transition-all duration-300 hover:text-[#49334b]"
                >
                  <LogIn
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:-translate-x-0.5"
                  />

                  <span>Log in</span>

                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              {/* Registration Card */}
              <div className="rounded-md border border-[#eee2e8] bg-white p-2 shadow-[0_15px_60px_rgba(73,51,75,0.07)] sm:p-3 lg:p-3">
                {/* Heading */}
                <div className="mb-2">
                  {/* Desktop logo */}
                  <div className="mb-5 hidden justify-center md:flex">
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

                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c65d83]" />

                    <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#b75e7c]">
                      Get started today
                    </span>
                  </div>

                  <h1 className="mt-2 text-[27px] font-extrabold leading-tight tracking-[-0.04em] text-[#35233a] sm:text-[32px]">
                    Create your account.
                  </h1>

                  <p className="mt-1 text-[13px] leading-6 text-[#887987]">
                    Join OnlineShop4U and start building your own online store
                    in just a few simple steps.
                  </p>
                </div>

                {/* Form section heading */}
                {/* <div className="mb-2 flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f9edf2] text-[#b75e7c]">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <h2 className="text-sm font-extrabold text-[#49334b]">
                      Your account details
                    </h2>

                    <p className="mt-1 text-[11px] text-[#9a8b96]">
                      Enter your details to get started.
                    </p>
                  </div>
                </div> */}

                <form
                  onSubmit={formik.handleSubmit}
                  noValidate
                  className="space-y-[5px]"
                >
                  {/* Full name and Username */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {/* Full name */}
                    <div className="relative">
                      <label htmlFor="firstname" className={labelBase}>
                        Full name
                      </label>

                      <div className="relative">
                        <FaUserAlt className={iconBase} />

                        <input
                          id="firstname"
                          name="firstname"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter full name"
                          {...formik.getFieldProps("firstname")}
                          aria-invalid={Boolean(
                            formik.touched.firstname && formik.errors.firstname,
                          )}
                          className={`${inputBase} pl-11 pr-3 ${
                            formik.touched.firstname && formik.errors.firstname
                              ? "border-red-300"
                              : "border-[#e9dfe5]"
                          }`}
                        />
                      </div>

                      {formik.touched.firstname && formik.errors.firstname && (
                        <small className={errorClass}>
                          {formik.errors.firstname}
                        </small>
                      )}
                    </div>

                    {/* Username */}
                    <div className="relative">
                      <label htmlFor="username" className={labelBase}>
                        Username
                      </label>

                      <div className="relative">
                        <FaUserTag className={iconBase} />

                        <input
                          id="username"
                          name="username"
                          type="text"
                          autoComplete="username"
                          placeholder="Eg: John01"
                          {...formik.getFieldProps("username")}
                          aria-invalid={Boolean(
                            formik.touched.username && formik.errors.username,
                          )}
                          className={`${inputBase} pl-11 pr-3 ${
                            formik.touched.username && formik.errors.username
                              ? "border-red-300"
                              : "border-[#e9dfe5]"
                          }`}
                        />
                      </div>

                      {formik.touched.username && formik.errors.username && (
                        <small className={errorClass}>
                          {formik.errors.username}
                        </small>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label htmlFor="email" className={labelBase}>
                      Email address
                    </label>

                    <div className="relative">
                      <MdEmail className={iconBase} />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email address"
                        {...formik.getFieldProps("email")}
                        className={`${inputBase} pl-11 pr-3 lowercase ${
                          formik.touched.email && formik.errors.email
                            ? "border-red-300"
                            : "border-[#e9dfe5]"
                        }`}
                      />
                    </div>

                    {formik.touched.email && formik.errors.email && (
                      <small className={errorClass}>
                        {formik.errors.email}
                      </small>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="relative">
                    <label htmlFor="mobilenumber" className={labelBase}>
                      Mobile number
                    </label>

                    <div className="relative">
                      <FaMobileAlt className={iconBase} />

                      <input
                        id="mobilenumber"
                        name="mobilenumber"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={10}
                        placeholder="Enter 10-digit mobile number"
                        {...formik.getFieldProps("mobilenumber")}
                        className={`${inputBase} pl-11 pr-3 ${
                          formik.touched.mobilenumber &&
                          formik.errors.mobilenumber
                            ? "border-red-300"
                            : "border-[#e9dfe5]"
                        }`}
                      />
                    </div>

                    {formik.touched.mobilenumber &&
                      formik.errors.mobilenumber && (
                        <small className={errorClass}>
                          {formik.errors.mobilenumber}
                        </small>
                      )}
                  </div>

                  {/* Password */}
                  <div className="relative">
                    <label htmlFor="password" className={labelBase}>
                      Password
                    </label>

                    <div className="relative">
                      <MdOutlinePassword className={iconBase} />

                      <input
                        id="password"
                        name="password"
                        type={show ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create a strong password"
                        {...formik.getFieldProps("password")}
                        className={`${inputBase} pl-11 pr-12 ${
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
                      <small className={errorClass}>
                        {formik.errors.password}
                      </small>
                    )}

                    <p className="mt-2 text-[10px] text-[#a0929e]">
                      Use at least 6 characters.
                    </p>
                  </div>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={formik.isSubmitting}
                    whileTap={{ scale: 0.985 }}
                    className="group mt-2 flex h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#49334b] px-5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(73,51,75,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35233a] hover:shadow-[0_10px_24px_rgba(73,51,75,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a74777] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formik.isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <MdLogin size={19} />
                        Create my account
                        <ArrowUpRight
                          size={17}
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </motion.button>

                  {/* Security note */}
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <ShieldCheck
                      size={14}
                      className="shrink-0 text-[#a74777]"
                    />

                    <p className="text-center text-[10px] text-[#9b8c98]">
                      Your account information is securely submitted.
                    </p>
                  </div>
                </form>

                {/* Login link */}
                <div className="mt-1 border-t border-[#f0e7ec] pt-1 text-center">
                  <p className="text-[13px] text-[#887987]">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="font-extrabold text-[#a74777] transition hover:text-[#49334b]"
                    >
                      Log in
                    </Link>
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-1 flex items-center justify-center gap-2 text-[10px] text-[#a0929e]">
                <CheckCircle2 size={13} className="text-[#b75e7c]" />
                <span>
                  © {new Date().getFullYear()} OnlineShop4U. All rights
                  reserved.
                </span>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    </>
  );
}
