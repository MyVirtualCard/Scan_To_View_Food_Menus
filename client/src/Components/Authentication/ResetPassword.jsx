import React, { useState, useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { MdOutlinePassword } from "react-icons/md";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import toast from "react-hot-toast";
import axios from "axios";
import { AppContext } from "../../../Context/Global_Context";
import logo from "../../assets/logo/Shop4u.png";
import Lottie from "lottie-react";
import loginAnime from "../../assets/Lottie_Animation/online_store_mobile_anime.json";
import "./Styles/Login.scss";
import { Helmet } from "react-helmet-async";
const ResetPassword = () => {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  // 🔑 Extract token from URL (reset-password?token=...)
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get("token");

  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // --- Formik
  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
        .required("Confirm password is required"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Resetting password...");
      try {
        const res = await axios.post(
          `${backendUrl}/api/auth/reset-password`,
          {
            token,
            newPassword: values.newPassword,
          },
          { withCredentials: true }
        );

        toast.dismiss(toastId);
        toast.success(res.data.message);
        setTimeout(() => navigate("/login"), 1500);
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
      <div className="login_left hidden md:flex flex-col items-center justify-start text-white p-10 bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-900 relative h-full overflow-hidden z-1">
        <h1 className="text-4xl font-extrabold mb-1 text-center animate-fadeIn">
          Reset Password 🔐
        </h1>
        <p className="text-lg text-center opacity-90 animate-fadeIn delay-200">
          Choose a strong password to secure your account 🚀
        </p>
        <div className="anime absolute bottom-0 left-10">
          <Lottie animationData={loginAnime} loop autoplay />
        </div>
      </div>

      {/* Right Section */}
      <div className="login_right w-full md:w-1/2 flex flex-col justify-center items-center p-6 bg-white shadow-lg">
        <Link to={"/"} className="logo mb-6">
          <img src={logo} alt="logo" className="h-12" />
        </Link>

        <h1 className="title">Create New Password</h1>
        <p className="form_subtitle text-sm text-gray-500">
          Enter and confirm your new password
        </p>

        <form
          className="w-full max-w-sm mt-6 space-y-4"
          onSubmit={formik.handleSubmit}
        >
          {/* New Password */}
          <div className="form_group relative">
            <label>New Password</label>
            <input
              type={show ? "text" : "password"}
              name="newPassword"
              placeholder="Enter new password"
              onChange={formik.handleChange}
              value={formik.values.newPassword}
              className="input_field"
            />
            {formik.errors.newPassword && (
              <small className="error">{formik.errors.newPassword}</small>
            )}
            <div className="icon">
              <MdOutlinePassword />
            </div>
            <div className="show_pass" onClick={() => setShow(!show)}>
              {show ? <FaRegEye /> : <FaRegEyeSlash />}
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form_group relative">
            <label>Confirm Password</label>
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Re-enter password"
              onChange={formik.handleChange}
              value={formik.values.confirmPassword}
              className="input_field"
            />
            {formik.errors.confirmPassword && (
              <small className="error">{formik.errors.confirmPassword}</small>
            )}
            <div className="icon">
              <MdOutlinePassword />
            </div>
            <div
              className="show_pass"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaRegEye /> : <FaRegEyeSlash />}
            </div>
          </div>

          <button className="btn_primary w-full mt-6" type="submit">
            Reset Password
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-600">
          Remembered your password?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
