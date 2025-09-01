// import React, { useState } from "react";
// import "./Styles/Login.scss";
// import logo from "../../assets/logo/Shop4u.png";
// import { Link, useNavigate } from "react-router-dom";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
// import { FaRegEyeSlash } from "react-icons/fa6";
// import { FaRegEye } from "react-icons/fa6";
// import { useContext } from "react";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../Context/Global_Context";
// import axios from "axios";
// import { SiMinutemailer } from "react-icons/si";
// import Cookies from "js-cookie";
// import loginSvg from '../../assets/undraw/login.svg'
// let Login = () => {
//   let { backendUrl, token, checkAuth } = useContext(AppContext);
//   let [LoginLoader, setLoginLoader] = useState(false);
//   let [show, setShow] = useState(false);
//   let [EmailToggle, setEmailToggle] = useState(false);
//   const navigate = useNavigate();
//   const formik = useFormik({
//     initialValues: {
//       email: "",
//       password: "",
//     },
//     validationSchema: Yup.object({
//       email: Yup.string().email("Invalid email").required("Email is Required!"),
//       password: Yup.string()
//         .min(6, "Min 6 characters")
//         .required("Password is Required!"),
//     }),
//     onSubmit: async (values) => {
//       const toastId = toast.loading("Submitting...");
//       try {
//         const response = await axios.post(
//           `${backendUrl}/api/auth/login`,
//           values,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//               "Content-Type": "application/json",
//             },
//             withCredentials: true,
//           } // Important if backend sets httpOnly cookie
//         );

//         // If using httpOnly cookie, token is stored automatically by browser
//         // If storing manually (not httpOnly), you can do:
//         if (response.data.AccessToken) {
//           localStorage.setItem('token', response.data.AccessToken);
//           Cookies.set("AccessToken", response.data.AccessToken, {
//             expires: 30,
//           });
//         }
//         await checkAuth();
//         toast.dismiss(toastId); // ✅ remove loading
//         toast.success(response.data.message);

//         setTimeout(() => {
//           // Navigate to admin panel
//           navigate("/admin/My-Shop");
//         }, 1000);
//       } catch (error) {
//         toast.dismiss(toastId); // ✅ remove loading
//         toast.error(error.response.data.message); // ✅ remove loading

//         if (
//           error.response.data.message ==
//           "Please verify your email before logging in!"
//         ) {
//           setTimeout(() => {
//             setEmailToggle(true);
//           }, 2000);
//         }
//       }
//     },
//   });
//   const ResendEmailformik = useFormik({
//     initialValues: {
//       email: "",
//     },
//     validationSchema: Yup.object({
//       email: Yup.string().email("Invalid email").required("Email is Required!"),
//     }),
//     onSubmit: async (values) => {
//       const toastId = toast.loading("Submitting...");
//       try {
//         const response = await axios.post(
//           `${backendUrl}/api/auth/resend-verify-email`,
//           values,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//               "Content-Type": "application/json",
//             },
//             withCredentials: true,
//           } // Important if backend sets httpOnly cookie
//         );
//         toast.dismiss(toastId); // ✅ remove loading
//         toast.success(response.data.message);
//         setEmailToggle(false);
//         setTimeout(() => {
//           // Navigate to admin panel
//           navigate("/email_note");
//         }, 1000);
//       } catch (error) {
//         toast.dismiss(toastId); // ✅ remove loading
//         toast.error(error.response.data.messag || error.messsage); // ✅ remove loading

//         if (error.response.data.message == "User is already verified!") {
//           setEmailToggle(false);
//           setTimeout(() => {
//             navigate("/login");
//           }, 1000);
//         }
//       }
//     },
//   });
//   const handleShow = () => {
//     setShow(!show);
//   };

//   return (
//     <div className="flex h-screen w-full login_container">
//       {/* Left Image Section */}
//       <div className="w-1/1 hidden md:block border-r-cyan-900 left_side">
//         <img
//           src={loginSvg}// replace with your image path
//           alt="Rejpgstaurant"

//         />
//       </div>

//       {/* Right Form Section */}
//       <div className="w-full  flex flex-col align-middle mx-auto items-center p-6 bg-white right_side">
//         <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL} className="logo">
//           <img src={logo} alt="logo" />
//         </Link>

//         <h1 className="text-3xl font-bold text-center">
//           Back to OnlineShop4U!
//         </h1>
//         {/* <p className="text-sm text-gray-500 mt-2 text-center">
//           Seamless Dining, One Tap Away🚀
//           <br />
//           Enter your details to get started.
//         </p> */}

//         {EmailToggle ? (
//           <div className="form_title">
//             <h4>
//               Resend Verification <span>Email</span>{" "}
//             </h4>
//           </div>
//         ) : (
//           <div className="form_title">
//             <h4>
//               Login to <span>Dashboard</span>{" "}
//             </h4>
//           </div>
//         )}

//         {/* Mobile Input */}

//         {!EmailToggle ? (
//           <form className="w-full max-w-sm mt-6" onSubmit={formik.handleSubmit}>
//             <div className="form_group">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 placeholder="Enter Your email!"
//                 name="email"
//                 id="email"
//                 onChange={formik.handleChange}
//                 value={formik.values.email}
//               />
//               {formik.errors.email && (
//                 <small className="text-red-500">{formik.errors.email}</small>
//               )}
//               <div className="icon">
//                 <MdEmail />
//               </div>
//             </div>
//             <div className="form_group">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Password
//               </label>
//               <input
//                 type={show ? "text" : "password"}
//                 placeholder="Enter Your password!"
//                 name="password"
//                 id="password"
//                 onChange={formik.handleChange}
//                 value={formik.values.password}
//               />
//               {formik.errors.password && (
//                 <small className="text-red-500">{formik.errors.password}</small>
//               )}
//               <div className="show_pass" onClick={() => handleShow()}>
//                 {!show ? <FaRegEyeSlash /> : <FaRegEye />}
//               </div>
//               <div className="icon">
//                 <MdOutlinePassword />
//               </div>
//             </div>
//             {/* Submit Button */}
//             <button
//               className="w-full  text-white mt-6 py-2 rounded-md  transition"
//               type="submit"
//             >
//               Sign In <MdLogin className="icon" />
//             </button>
//           </form>
//         ) : (
//           <form
//             className="w-full max-w-sm mt-6"
//             onSubmit={ResendEmailformik.handleSubmit}
//           >
//             <div className="form_group">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 placeholder="Enter Your email!"
//                 name="email"
//                 id="email"
//                 onChange={ResendEmailformik.handleChange}
//                 value={ResendEmailformik.values.email}
//               />
//               {ResendEmailformik.errors.email && (
//                 <small className="text-red-500">
//                   {ResendEmailformik.errors.email}
//                 </small>
//               )}
//               <div className="icon">
//                 <MdEmail />
//               </div>
//             </div>
//             {/* Submit Button */}
//             <button
//               className="w-full bg-green-600 text-white mt-6 py-2 rounded-md hover:bg-green-700 transition"
//               type="submit"
//             >
//               Send Verify Email <SiMinutemailer className="icon" />
//             </button>
//           </form>
//         )}

//         {EmailToggle ? (
//           <div className="back_to_signup">
//             <p>
//               Back To Login?
//               <Link onClick={() => setEmailToggle(false)}>Sign In </Link>
//             </p>
//           </div>
//         ) : (
//           <div className="back_to_signup">
//             <p>
//               Create new Account?<Link to={"/register"}>Sign Up</Link>
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState, useContext, useEffect } from "react";
import "./Styles/Login.scss";
import logo from "../../assets/logo/Shop4u.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import { FaRegEyeSlash, FaRegEye, FaPaperPlane } from "react-icons/fa6";
import { SiMinutemailer } from "react-icons/si";
import toast from "react-hot-toast";
import { AppContext } from "../../../Context/Global_Context";
import axios from "axios";
import Cookies from "js-cookie";
import loginSvg from "../../assets/undraw/login.svg"; // left

import loginAnime from "../../assets/Lottie_Animation/online_store_mobile_anime.json";
import Lottie from "lottie-react";
let Login = () => {
  let { backendUrl, checkAuth } = useContext(AppContext);
  let [show, setShow] = useState(false);
  let [EmailToggle, setEmailToggle] = useState(false);
  const navigate = useNavigate();

  let [verifyToken, setVerifyToken] = useState(null); // NEW

  // --- Login Form
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is Required!"),
      password: Yup.string()
        .min(6, "Min 6 characters")
        .required("Password is Required!"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Signing in...");
      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/login`,
          values,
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
        console.log(response.data.data);

        if (response?.data?.data?.role === "user") {
          setTimeout(() => navigate("/admin/My-Shop"), 1000);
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
      email: Yup.string().email("Invalid email").required("Email is Required!"),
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

  return (
    <div className="login_container flex h-screen w-full">
      {/* Left Section (Gradient + Illustration) */}
      <div className="login_left hidden md:flex flex-col items-center justify-start text-white p-10 bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-900 relative h-full overflow-hidden z-1">
        <h1 className="text-4xl font-extrabold mb-1 text-center animate-fadeIn">
          Welcome Back 👋
        </h1>
        <p className="text-lg text-center opacity-90 animate-fadeIn delay-200">
          Manage your store, track orders, and grow your business faster 🚀
        </p>

        <div className="features grid grid-cols-2 gap-4 w-full max-w-md mt-8 z-10">
          <div className="feature-card animate-float">📊 Sales Dashboard</div>
          <div className="feature-card animate-float delay-200">
            📦 Order Management
          </div>
          <div className="feature-card animate-float delay-400">
            💳 Secure Checkout
          </div>
          <div className="feature-card animate-float delay-600">
            📈 Growth Insights
          </div>
        </div>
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
      </div>

      {/* Right Section (Login Form) */}
      <div className="login_right w-full md:w-1/2 flex flex-col justify-center items-center p-1 bg-white shadow-lg">
        <a href={"https://onlineshop4u.in"} className="logo mb-6">
          <img src={logo} alt="logo" className="h-12" />
        </a>

        {!EmailToggle && (
          <>
            <h1 className="title">
              Sign in to your <span>Dashboard</span> 🎉
            </h1>
            <p className="form_subtitle text-sm text-gray-500">
              Create/Update Your Ecom-Store Details!
            </p>
          </>
        )}

        {/* Toggle Title */}
        {EmailToggle ? (
          <>
            <h2 className="text-2xl font-bold text-purple-700">
              Verify Your Email ✨
            </h2>
            <p className="text-gray-600 mt-2">
              We sent a verification link to your email. Didn’t get it? Enter
              your email below to resend.
            </p>
          </>
        ) : (
          ""
        )}

        {/* Forms */}
        {!EmailToggle ? (
          <form
            className="w-full max-w-sm mt-6 space-y-4"
            onSubmit={formik.handleSubmit}
          >
            {/* Email */}
            <div className="form_group relative">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={formik.handleChange}
                value={formik.values.email}
                className="input_field"
              />
              {formik.errors.email && (
                <small className="error">{formik.errors.email}</small>
              )}
              <div className="icon">
                <MdEmail />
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

            <div className="text-end mt-4 w-full flex justify-end place-items-center">
              <button
                type="button"
                className="flex items-center justify-center gap-2 text-sm text-blue-600 hover:underline"
                onClick={() => setEmailToggle(true)} // or set a verify toggle
              >
                <SiMinutemailer className="text-lg" />
                Verify your email
              </button>
            </div>

            {/* Submit */}
            <button className="btn_primary w-full mt-6" type="submit">
              Sign In <MdLogin />
            </button>
            {/* 🔗 Verify Email Link */}
          </form>
        ) : (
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
              {ResendEmailformik.errors.email && (
                <small className="error absolute b-0 r-0">
                  {ResendEmailformik.errors.email}
                </small>
              )}
              <div className="icon">
                <MdEmail />
              </div>
            </div>

            <button className="btn_secondary w-full" type="submit">
              Send Verification Link <FaPaperPlane />
            </button>
          </form>
        )}

        {/* Footer Links */}
        <p className="mt-6 text-sm text-gray-600">
          {EmailToggle ? (
            <>
              {/* Back to Login?{" "}
              <Link onClick={() => setEmailToggle(false)} className="link">
                Sign In
              </Link> */}
              <p className="mt-4 text-sm text-gray-600">
                Already verified?{" "}
                <Link
                  to="/login"
                  onClick={() => setEmailToggle(false)}
                  className="text-blue-600 hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </>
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
