// import React, { useContext, useState } from "react";
// import "./Styles/Register.scss";
// import logo from "../../assets/logo/Shop4u.png";
// import { Link, useNavigate } from "react-router-dom";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
// import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
// import { FaMobileAlt, FaUserAlt, FaUserTag } from "react-icons/fa";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { AppContext } from "../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { FaRegEyeSlash } from "react-icons/fa6";
// import { FaRegEye } from "react-icons/fa6";
// export default function Register() {
//   const navigate = useNavigate();
//   let { backendUrl } = useContext(AppContext);
//   let [show, setShow] = useState(false);
//   const formik = useFormik({
//     initialValues: {
//       firstname: "",
//       lastname: "",
//       email: "",
//       mobilenumber: "",
//       password: "",
//     },
//     validationSchema: Yup.object({
//       firstname: Yup.string().required("FirstName is required!"),
//       lastname: Yup.string().required("LastName is required!"),
//       email: Yup.string().email("Invalid email").required("Email is required!"),
//       mobilenumber: Yup.string()
//         .matches(/^[0-9]{10}$/, "Must be a 10-digit number")
//         .required("MobileNumber is required!"),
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
//           {  headers: {
//     'Authorization': `Bearer ${localStorage.getItem('token')}`,
//     'Content-Type': 'application/json'
//   }, withCredentials: true }
//         );
//         toast.dismiss(toastId); // ✅ remove loading
//         toast.success(response.data.message);

//         if (response.data.success) {
//           setTimeout(() => {
//             // Navigate to admin panel
//             navigate("/email_note");
//           }, 1000);
//         }
//       } catch (error) {
//         toast.dismiss(toastId); // ✅ remove loading
//         toast.error(error.response.data.message);
//       }
//     },
//   });

//   const handleShow = () => {
//     setShow(!show);
//   };

//   return (
//     <div className="flex h-screen w-full register_container">
//       {/* Left Image Section */}
//       <div className="w-1/1 hidden md:block border-r-cyan-900 left_side">
//         <img
//           src="https://img.freepik.com/free-photo/shop-online-internet-shopping-store-concept_53876-125430.jpg?uid=R128523969&ga=GA1.1.797873182.1752061799&semt=ais_hybrid&w=740&q=80" // replace with your image path
//           alt="Rejpgstaurant"
//           className="h-full w-full object-cover"
//         />
//       </div>

//       {/* Right Form Section */}
//       <div className="w-full md:w-1/2 flex flex-col align-middle mx-auto items-center bg-white right_side">
//         <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL} className="logo">
//           <img src={logo} alt="logo" />

//         </Link>

//         <h1 className="text-3xl font-bold text-center">Welcome to OnlineShop4U!</h1>
//         {/* <p className="text-sm text-gray-500 mt-1 text-center">
//           Seamless Dining, One Tap Away🚀
//           <br />
//           Enter your details to get started.
//         </p> */}
//            <div className="form_title">
//             <h4>
//               Start Your <span>Journey</span>{" "}
//             </h4>
//           </div>
//         {/* Mobile Input */}
//         <form className="w-full  mt-6" onSubmit={formik.handleSubmit}>
//           <div className="form_group ">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               First Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Your FirstName!"
//               name="firstname"
//               id="firstname"
//               {...formik.getFieldProps("firstname")}
//             />
//             {formik.touched.firstname && formik.errors.firstname && (
//               <small className="text-red-500 text-0.1xl py-0.5">
//                 {formik.errors.firstname}
//               </small>
//             )}
//             <div className="icon">
//               <FaUserAlt />
//             </div>
//           </div>
//           <div className="form_group  lastname ">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Last Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Your LastName!"
//               name="lastname"
//               id="lastname"
//               {...formik.getFieldProps("lastname")}
//             />
//             {formik.touched.lastname && formik.errors.lastname && (
//               <small className="text-red-500 text-0.1xl py-0.5">
//                 {formik.errors.lastname}
//               </small>
//             )}
//             <div className="icon">
//               <FaUserTag />
//             </div>
//           </div>
//           <div className="form_group row1">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               placeholder="Enter Your email!"
//               name="email"
//               id="email"
//               {...formik.getFieldProps("email")}
//             />
//             {formik.touched.email && formik.errors.email && (
//               <small className="text-red-500 text-0.1xl py-0.5">
//                 {formik.errors.email}
//               </small>
//             )}
//             <div className="icon">
//               <MdEmail />
//             </div>
//           </div>
//           <div className="form_group row1">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Mobile Number
//             </label>
//             <input
//               type="tel"
//               placeholder="Enter Your MobileNumber!"
//               name="mobilenumber"
//               id="mobilenumber"
//               {...formik.getFieldProps("mobilenumber")}
//             />
//             {formik.touched.mobilenumber && formik.errors.mobilenumber && (
//               <small className="text-red-500 text-0.1xl py-0.5">
//                 {formik.errors.mobilenumber}
//               </small>
//             )}
//             <div className="icon">
//               <FaMobileAlt />
//             </div>
//           </div>
//           <div className="form_group row1">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Password
//             </label>
//             <input
//               type={show ? "text" : "password"}
//               placeholder="Enter Your password!"
//               name="password"
//               id="password"
//               {...formik.getFieldProps("password")}
//             />
//             {formik.touched.password && formik.errors.password && (
//               <small className="text-red-500 text-0.1xl py-0.5">
//                 {formik.errors.password}
//               </small>
//             )}
//             <div className="show_pass" onClick={() => handleShow()}>
//               {!show ? (
//                 <FaRegEyeSlash  />
//               ) : (
//                 <FaRegEye  />
//               )}
//             </div>
//             <div className="icon">
//               <MdOutlinePassword />
//             </div>
//           </div>
//           {/* Submit Button */}
//           <div className="actions mt-8 w-full row1">
//             <button className=" bg-green-600 text-white  py-2 rounded-md hover:bg-green-700 transition items-center">
//               Sign Up <MdLogin className="icon" />
//             </button>
//           </div>
//         </form>
//         <div className="back_to_login">
//           <p>
//             Already A Member? <Link to={"/login"}>Log In</Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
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
      {/* Left Image Section */}
      {/* Left Section */}
      <div className="register_left hidden md:flex flex-col items-center justify-center text-white p-1 bg-gradient-to-br from-gray-900 via-indigo-800 to-purple-900 relative h-full overflow-hidden z-1">
        {/* <div className="store_anime absolute -bottom-10 -right-20 z-0 opacity-100 drop-shadow-[0_0_20px_rgba(167,139,250,0.6)]">
    <Lottie
      animationData={mobileAnime}
      background="transparent"
      speed="1"
      style={window.innerWidth > 776 ? { width: "300px" } : { width: "220px" }}
      loop
      autoplay
    />
  </div> */}
        {/* Store Anime (Bottom-Left with Glow & Transparency) */}
        <div className="store_anime ">
          <Lottie
            animationData={StoreAnime}
            background="transparent"
            speed="1"
            style={
              window.innerWidth > 776 ? { width: "200px" } : { width: "220px" }
            }
            loop
            autoplay
          />
        </div>
        {/* Content */}
        <h1 className="text-4xl font-extrabold mb-0 text-center animate-bounce relative z-10">
          Create Your Online Store 🚀
        </h1>

        <p className="text-lg mb-8 text-center opacity-90 animate-fadeIn relative z-10">
          Choose from modern templates, customize your shop, and start selling
          in minutes.
        </p>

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
          <a  href={"https://onlineshop4u.in"} className="logo">
            <img src={logo} alt="logo" />
          </a>

          <h1 className="title">
            Welcome to <span>OnlineShop4U</span> 🎉
          </h1>
          <p className="subtitle">
            Create your account & start your journey 🚀
          </p>

          <form onSubmit={formik.handleSubmit}>
            {/* First + user Name */}
            <div className="form_group two_col">
                   <div className="input_box">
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
              <div className="input_box">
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

         
            </div>

            {/* Email */}
            <div className="form_group">
              <div className="input_box">
                <MdEmail className="icon" />
                <input
                  type="email"
                  placeholder="Email"
                  {...formik.getFieldProps("email")}
                />
              </div>
              {formik.touched.email && formik.errors.email && (
                <small className="error">{formik.errors.email}</small>
              )}
            </div>

            {/* Mobile Number */}
            <div className="form_group">
              <div className="input_box">
                <FaMobileAlt className="icon" />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  {...formik.getFieldProps("mobilenumber")}
                />
              </div>
              {formik.touched.mobilenumber && formik.errors.mobilenumber && (
                <small className="error">{formik.errors.mobilenumber}</small>
              )}
            </div>
            {/* Role Select */}
            {/* <div className="form-group">
        <label htmlFor="role">Role</label>
        <select
          id="role"
           {...formik.getFieldProps("role")}
          className="role-select"
        >
          <option value="user">User</option>
          <option value="superadmin">Super Admin</option>
        </select>
      </div> */}

            {/* Password */}
            <div className="form_group">
              <div className="input_box">
                <MdOutlinePassword className="icon" />
                <input
                  type={show ? "text" : "password"}
                  placeholder="Password"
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
