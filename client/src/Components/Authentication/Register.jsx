import React, { useContext, useState } from "react";
import "./Styles/Register.scss";
import logo from "../../assets/logo/Shop4u.png";
import { Link, useNavigate } from "react-router-dom";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import { FaMobileAlt, FaUserAlt, FaUserTag } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { AppContext } from "../../../Context/Global_Context";
import toast from "react-hot-toast";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import StoreAnime from "../../assets/Lottie_Animation/My-Store-animated.json";
import mobileAnime from "../../assets/Lottie_Animation/e-comerce_mobile.json";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
export default function Register() {
  const navigate = useNavigate();
  let { backendUrl } = useContext(AppContext);
  let [show, setShow] = useState(false);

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
      firstname: Yup.string().required("FullName is required!"),
      username: Yup.string().required("UserName is required!"),
      email: Yup.string().email("Invalid email").required("Email is required!"),
      mobilenumber: Yup.string()
        .matches(/^[0-9]{10}$/, "Must be a 10-digit number")
        .required("Mobile Number is required!"),
      password: Yup.string()
        .min(6, "Min 6 characters")
        .required("Password is required!"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Registering...");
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
          }
        );
        toast.dismiss(toastId);
        toast.success(response.data.message);

        localStorage.setItem("registeredEmail", response.data?.data.email);

        if (response.data.success) {
          setTimeout(() => {
            navigate("/email_note");
          }, 1000);
        }
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Something went wrong!");
      }
    },
  });

  const handleShow = () => setShow(!show);

  return (
    <div className="register_page">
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
      <div className="register_left hidden md:flex flex-col items-center justify-center text-white p-1 bg-gradient-to-br from-[#3b6d5b] via-[#559e83] to-[#3b6d5b] relative h-full overflow-hidden z-1

      ">
              {/* Content */}
        <h1 className="text-4xl font-extrabold mb-0 text-center  relative z-10 ">
          Create Your Online Store 🚀
        </h1>

        <p className="text-lg mb-8 text-center opacity-90 animate-fadeIn relative z-10">
          Choose from modern templates, customize your shop, and start selling
          in minutes.
        </p>
        {/* Store Anime (Bottom-Left with Glow & Transparency) */}
        <div className="store_anime ">
          <Lottie
            animationData={StoreAnime}
            background="transparent"
            speed="1"
            style={
              window.innerWidth > 776 ? { width: "300px" } : { width: "220px" }
            }
            loop
            autoplay
          />
        </div>
  

        <div className="features grid grid-cols-2 gap-4 w-full max-w-md relative z-10">
          <div className="feature-card animate-float">🛍 Online Shop</div>
          <div className="feature-card animate-float delay-200">
            🎨 Templates
          </div>
          <div className="feature-card animate-float delay-400">
            ⚡ Fast Setup
          </div>
          <div className="feature-card animate-float delay-600">
            📈 Easy Growth
          </div>
          <div className="feature-card animate-float delay-800">
            💳 Secure Payments
          </div>
          <div className="feature-card animate-float delay-1000">
            🌍 Custom Domains
          </div>
          <div className="feature-card animate-float delay-1200">
            📦 Order Management
          </div>
          <div className="feature-card animate-float delay-1400">
            🔒 Data Security
          </div>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="register_right">
        <div className="form_wrapper">
          <Link to={"/"} className="logo">
            <img src={logo} alt="OnlineShop4U Logo" />
          </Link>

          <h1 className="title">
            Join <span>OnlineShop4U</span> Today!
          </h1>

          <p className="subtitle">
            Sign up and start building your online store in minutes 🚀
          </p>



         
          <form onSubmit={formik.handleSubmit} className="sm:mt-5">
<motion.div
  className="reg_title text-left mb-0 sm:mb-2 px-2 sm:px-0"
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  <div className="flex items-center gap-2 sm:gap-3">
    <div className="w-1 h-5 sm:h-6 bg-[#559e83] rounded-full"></div>
    <h4 className="text-lg sm:text-2xl font-semibold text-gray-800 leading-snug">
      Create Your New Account
    </h4>
  </div>
  <p className="text-gray-500 text-xs sm:text-sm ml-3 sm:ml-4 mt-1 sm:mt-2 max-w-md">
    Please fill out the form below to get started.
  </p>
</motion.div>

            {/* First + user Name */}
            <div className="form_group two_col ">
              <div className="input_box relative sm:m-0 mt-5">
                <label
                  htmlFor="firstName"
                  className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
                >
                  FullName
                </label>
                <FaUserAlt className="icon" />
                <input
                  type="text"
                  placeholder="Enter Your FullName"
                  {...formik.getFieldProps("firstname")}
                />
                {formik.touched.firstname && formik.errors.firstname && (
                  <small className="error">{formik.errors.firstname}</small>
                )}
              </div>
              <div className="input_box relative sm:m-0 mt-5">
                <label
                  htmlFor="username"
                  className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
                >
                  UserName
                </label>
                <FaUserTag className="icon" />
                <input
                  type="text"
                  placeholder="Eg:John01"
                  {...formik.getFieldProps("username")}
                />
                {formik.touched.username && formik.errors.username && (
                  <small className="error">{formik.errors.username}</small>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="form_group relative">
              <label
                htmlFor="email"
                className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
              >
                Email
              </label>
              <div className="input_box">
                <MdEmail className="icon" />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  {...formik.getFieldProps("email")}
                  className="lowercase"
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <small className="error">{formik.errors.email}</small>
              )}
            </div>

            {/* Mobile Number */}
            <div className="form_group relative">
              <label
                htmlFor="mobilenumber"
                className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
              >
                MobileNumber
              </label>
              <div className="input_box">
                <FaMobileAlt className="icon" />
                <input
                  type="tel"
                  placeholder="Enter Your MobileNumber"
                  {...formik.getFieldProps("mobilenumber")}
                />
              </div>
              {formik.touched.mobilenumber && formik.errors.mobilenumber && (
                <small className="error">{formik.errors.mobilenumber}</small>
              )}
            </div>

            {/* Password */}
            <div className="form_group relative">
              <label
                htmlFor="password"
                className="absolute -top-6 -left-0 text-sm text-gray-500 font-normal"
              >
                Password
              </label>
              <div className="input_box">
                <MdOutlinePassword className="icon" />
                <input
                  type={show ? "text" : "password"}
                  placeholder="Create Strong Password"
                  {...formik.getFieldProps("password")}
                />
                <div className="toggle_pass" onClick={handleShow}>
                  {!show ? <FaRegEyeSlash /> : <FaRegEye />}
                </div>
              </div>
              {formik.touched.password && formik.errors.password && (
                <small className="error">{formik.errors.password}</small>
              )}
            </div>

            {/* Button */}
            <button type="submit" className="btn_submit">
              <MdLogin /> Sign Up
            </button>
          </form>

          <p className="switch">
            Already a member? <Link to="/login">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
