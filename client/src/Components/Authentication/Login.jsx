
// import React, { useState, useContext } from "react";
// import "./Styles/Login.scss";
// import logo from "../../assets/logo/Shop4u.png";
// import { Link, useNavigate } from "react-router-dom";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { MdLogin, MdOutlinePassword } from "react-icons/md";
// import { FaRegEyeSlash, FaRegEye, FaPaperPlane, FaUser } from "react-icons/fa6";
// import { SiMinutemailer } from "react-icons/si";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../Context/Global_Context";
// import axios from "axios";
// import Cookies from "js-cookie";
// import Lottie from "lottie-react";
// import loginAnime from "../../assets/Lottie_Animation/online_store_mobile_anime.json";

// let Login = () => {
//   let { backendUrl, checkAuth } = useContext(AppContext);
//   let [show, setShow] = useState(false);
//   let [EmailToggle, setEmailToggle] = useState(false);
//   const navigate = useNavigate();

//   // --- Login Form
//   const formik = useFormik({
//     initialValues: { identifier: "", password: "" },
//     validationSchema: Yup.object({
//       identifier: Yup.string()
//         .required("Email or Username is required!")
//         .test("is-valid", "Enter valid email or username", function (value) {
//           if (!value) return false;
//           // allow username (min 3 chars) or valid email
//           const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//           return value.length >= 3 || emailRegex.test(value);
//         }),
//       password: Yup.string()
//         .min(6, "Min 6 characters")
//         .required("Password is required!"),
//     }),
//     onSubmit: async (values) => {
//       const toastId = toast.loading("Signing in...");
//       try {
//         const response = await axios.post(
//           `${backendUrl}/api/auth/login`,
//           {
//             email: values.identifier, // ✅ backend expects "email", we send identifier as email
//             password: values.password,
//           },
//           {
//             headers: { "Content-Type": "application/json" },
//             withCredentials: true,
//           }
//         );

//         if (response.data.AccessToken) {
//           localStorage.setItem("token", response.data.AccessToken);
//           Cookies.set("AccessToken", response.data.AccessToken, {
//             expires: 30,
//           });
//         }

//         await checkAuth();
//         toast.dismiss(toastId);
//         toast.success(response.data.message);

//         if (response?.data?.data?.role === "user") {
//           setTimeout(() => navigate("/client/My-Shop"), 1000);
//         } else {
//           setTimeout(() => navigate("/super-admin/dashboard"), 1000);
//         }
//       } catch (error) {
//         toast.dismiss(toastId);
//         toast.error(error.response?.data?.message || "Login Failed!");

//         if (
//           error.response?.data?.message ===
//           "Please verify your email before logging in!"
//         ) {
//           setTimeout(() => setEmailToggle(true), 2000);
//         }
//       }
//     },
//   });

//   // --- Resend Email Form
//   const ResendEmailformik = useFormik({
//     initialValues: { email: "" },
//     validationSchema: Yup.object({
//       email: Yup.string().email("Invalid email").required("Email is required!"),
//     }),
//     onSubmit: async (values) => {
//       const toastId = toast.loading("Sending...");
//       try {
//         const response = await axios.post(
//           `${backendUrl}/api/auth/resend-verify-email`,
//           values,
//           {
//             headers: { "Content-Type": "application/json" },
//             withCredentials: true,
//           }
//         );

//         toast.dismiss(toastId);
//         toast.success(response.data.message);
//         setEmailToggle(false);
//         setTimeout(() => navigate("/email_note"), 1000);
//       } catch (error) {
//         toast.dismiss(toastId);
//         toast.error(error.response?.data?.message || "Something went wrong!");

//         if (error.response?.data?.message === "User is already verified!") {
//           setEmailToggle(false);
//           setTimeout(() => navigate("/login"), 1000);
//         }
//       }
//     },
//   });

//   return (
//     <div className="login_container flex h-screen w-full">
//       {/* Left Section */}
//       <div className="login_left hidden md:flex flex-col items-center justify-start text-white p-10 bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-900 relative h-full overflow-hidden z-1">
//         <h1 className="text-4xl font-extrabold mb-1 text-center animate-fadeIn">
//           Welcome Back 👋
//         </h1>
//         <p className="text-lg text-center opacity-90 animate-fadeIn delay-200">
//           Manage your store, track orders, and grow your business faster 🚀
//         </p>

//         <div className="anime absolute bottom-0 left-10">
//           <Lottie
//             animationData={loginAnime}
//             background="transparent"
//             speed="1"
//             style={
//               window.innerWidth > 776 ? { width: "auto" } : { width: "220px" }
//             }
//             loop
//             autoplay
//           />
//         </div>
//       </div>

//       {/* Right Section */}
//       <div className="login_right w-full md:w-1/2 flex flex-col justify-center items-center p-1 bg-white shadow-lg">
//         <Link to={"/"} className="logo mb-6">
//           <img src={logo} alt="logo" className="h-12" />
//         </Link>

//         {!EmailToggle && (
//           <>
//             <h1 className="title">
//               Sign in to your <span>Dashboard</span> 🎉
//             </h1>
//             <p className="form_subtitle text-sm text-gray-500">
//               Use your email or username to log in
//             </p>
//           </>
//         )}

//         {/* Forms */}
//         {!EmailToggle ? (
//           <form
//             className="w-full max-w-sm mt-6 space-y-4"
//             onSubmit={formik.handleSubmit}
//           >
//             {/* Identifier */}
//             <div className="form_group relative">
//               <label>Email or Username</label>
//               <input
//                 type="text"
//                 name="identifier"
//                 placeholder="Enter your email or username"
//                 onChange={formik.handleChange}
//                 value={formik.values.identifier}
//                 className="input_field"
//               />
//               {formik.errors.identifier && (
//                 <small className="error">{formik.errors.identifier}</small>
//               )}
//               <div className="icon">
//                 <FaUser />
//               </div>
//             </div>

//             {/* Password */}
//             <div className="form_group relative">
//               <label>Password</label>
//               <input
//                 type={show ? "text" : "password"}
//                 name="password"
//                 placeholder="Enter your password"
//                 onChange={formik.handleChange}
//                 value={formik.values.password}
//                 className="input_field"
//               />
//               {formik.errors.password && (
//                 <small className="error">{formik.errors.password}</small>
//               )}
//               <div className="icon">
//                 <MdOutlinePassword />
//               </div>
//               <div className="show_pass" onClick={() => setShow(!show)}>
//                 {show ? <FaRegEye /> : <FaRegEyeSlash />}
//               </div>
//             </div>

//             <div className="text-end mt-4 w-full flex justify-end place-items-center">
//               <button
//                 type="button"
//                 className="flex items-center justify-center gap-2 text-sm text-blue-600 hover:underline"
//                 onClick={() => setEmailToggle(true)}
//               >
//                 <SiMinutemailer className="text-lg" />
//                 Verify your email
//               </button>
//             </div>

//             <button className="btn_primary w-full mt-6" type="submit">
//               Sign In <MdLogin />
//             </button>
//           </form>
//         ) : (
//           <form
//             className="w-full max-w-sm mt-6 space-y-4"
//             onSubmit={ResendEmailformik.handleSubmit}
//           >
//             <div className="form_group relative">
//               <label>Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 onChange={ResendEmailformik.handleChange}
//                 value={ResendEmailformik.values.email}
//                 className="input_field"
//               />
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
//         )}

//         <p className="mt-6 text-sm text-gray-600">
//           {EmailToggle ? (
//             <p className="mt-4 text-sm text-gray-600">
//               Already verified?{" "}
//               <Link
//                 to="/login"
//                 onClick={() => setEmailToggle(false)}
//                 className="text-blue-600 hover:underline"
//               >
//                 Sign In
//               </Link>
//             </p>
//           ) : (
//             <>
//               New here?{" "}
//               <Link to={"/register"} className="link">
//                 Create Account
//               </Link>
//             </>
//           )}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// after initiating forgot password


import React, { useState, useContext } from "react";
import "./Styles/Login.scss";
import logo from "../../assets/logo/Shop4u.png";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import loginImage from '../../assets/undraw/undraw_web-shopping_xd5k.svg'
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
import {motion} from 'framer-motion'
let Login = () => {
  let { backendUrl, checkAuth } = useContext(AppContext);
  let [show, setShow] = useState(false);
  let [EmailToggle, setEmailToggle] = useState(false);
  let [ForgotToggle, setForgotToggle] = useState(false); // ✅ New state
  const navigate = useNavigate();

  // --- Login Form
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
        const response = await axios.post(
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

        if (response.data.AccessToken) {
          localStorage.setItem("token", response.data.AccessToken);
          Cookies.set("AccessToken", response.data.AccessToken, {
            expires: 30,
          });
        }

        await checkAuth();
        toast.dismiss(toastId);
        toast.success(response.data.message);

        if (response?.data?.data?.role === "user") {
          setTimeout(() => navigate("/client/My-Shop"), 1000);
        } else {
          setTimeout(() => navigate("/super-admin/dashboard"), 1000);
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
      {/* Left Section */}
      {/* <div className="login_left hidden md:flex flex-col items-center justify-start text-white p-10 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 relative h-full overflow-hidden z-1">
        <h1 className="text-4xl font-extrabold mb-1 text-center animate-fadeIn">
          Welcome Back 👋
        </h1>
        <p className="text-lg text-center opacity-90 animate-fadeIn delay-200">
          Manage your store, track orders, and grow your business faster 🚀
        </p>

        <div className="anime absolute bottom-0 left-10">
          <Lottie
            animationData={loginAnime}
            background="transparent"
            speed="1"
            style={
              window.innerWidth > 776 ? { width: "auto" } : { width: "220px" }
            }
            loop
            autoplay
          />
        </div>
      </div> */}




{/* Left Section */}
<div className="login_left hidden md:flex flex-col items-center justify-center text-gray-800 p-10 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-50 relative h-full overflow-hidden z-10 border-r border-gray-300">

  {/* Animated Heading */}
  <motion.h1
    initial={{ y: -30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.7 }}
    className="text-4xl font-bold mb-3 text-center text-indigo-800"
  >
    Welcome Back 👋
  </motion.h1>

  {/* Subtext */}
  <motion.p
    initial={{ y: 30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="text-md text-center text-gray-600 max-w-md"
  >
    Manage your store, track orders, and grow your business faster 🚀
  </motion.p>

  {/* Illustration Card */}
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.9, delay: 0.4 }}
    className="relative mt-10 w-[280px] md:w-[540px] bg-white rounded-2xl l p-5"
  >
    <img
      src={loginImage}
      alt="Login Illustration"
      className="w-full h-auto object-contain rounded-lg drop-shadow-2xl"
      loading="lazy"
    />
  </motion.div>

  {/* Decorative Floating Circles */}
  <motion.div
    animate={{ y: [0, -12, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className="absolute top-20 left-12 w-14 h-14 bg-indigo-300/40 rounded-full blur-2xl"
  />
  <motion.div
    animate={{ scale: [1, 1.15, 1] }}
    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    className="absolute bottom-24 right-16 w-12 h-12 bg-pink-300/40 rounded-full blur-2xl"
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

            <div className="text-end mt-4 w-full flex justify-between items-center">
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
                placeholder="Enter your email"
                onChange={ForgotPasswordFormik.handleChange}
                value={ForgotPasswordFormik.values.email}
                className="input_field"
              />
              <div className="icon">
                <MdEmail/>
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
              Fill your Registered Email and get a Verification Link to your Account!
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
                placeholder="Enter your email"
                onChange={ResendEmailformik.handleChange}
                value={ResendEmailformik.values.email}
                className="input_field"
              />
                <div className="icon">
                <MdEmail/>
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
