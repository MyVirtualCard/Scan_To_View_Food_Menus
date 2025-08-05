import React, { useState } from "react";
import "./Styles/Login.scss";
import logo from "../../assets/logo/Shop4u.png";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa6";
import { useContext } from "react";
import toast from "react-hot-toast";
import { AppContext } from "../../../Context/Global_Context";
import axios from "axios";
import { SiMinutemailer } from "react-icons/si";
import Cookies from "js-cookie";
let Login = () => {
  let { backendUrl, token, checkAuth } = useContext(AppContext);
  let [LoginLoader, setLoginLoader] = useState(false);
  let [show, setShow] = useState(false);
  let [EmailToggle, setEmailToggle] = useState(false);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is Required!"),
      password: Yup.string()
        .min(6, "Min 6 characters")
        .required("Password is Required!"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Submitting...");
      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/login`,
          values,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          } // Important if backend sets httpOnly cookie
        );

        // If using httpOnly cookie, token is stored automatically by browser
        // If storing manually (not httpOnly), you can do:
        if (response.data.AccessToken) {
          localStorage.setItem('token', response.data.AccessToken);
          Cookies.set("AccessToken", response.data.AccessToken, {
            expires: 30,
          });
        }
        await checkAuth();
        toast.dismiss(toastId); // ✅ remove loading
        toast.success(response.data.message);

        setTimeout(() => {
          // Navigate to admin panel
          navigate("/admin/My-Shop");
        }, 1000);
      } catch (error) {
        toast.dismiss(toastId); // ✅ remove loading
        toast.error(error.response.data.message); // ✅ remove loading

        if (
          error.response.data.message ==
          "Please verify your email before logging in!"
        ) {
          setTimeout(() => {
            setEmailToggle(true);
          }, 2000);
        }
      }
    },
  });
  const ResendEmailformik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is Required!"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Submitting...");
      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/resend-verify-email`,
          values,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          } // Important if backend sets httpOnly cookie
        );
        toast.dismiss(toastId); // ✅ remove loading
        toast.success(response.data.message);
        setEmailToggle(false);
        setTimeout(() => {
          // Navigate to admin panel
          navigate("/email_note");
        }, 1000);
      } catch (error) {
        toast.dismiss(toastId); // ✅ remove loading
        toast.error(error.response.data.messag || error.messsage); // ✅ remove loading

        if (error.response.data.message == "User is already verified!") {
          setEmailToggle(false);
          setTimeout(() => {
            navigate("/login");
          }, 1000);
        }
      }
    },
  });
  const handleShow = () => {
    setShow(!show);
  };

  return (
    <div className="flex h-screen w-full login_container">
      {/* Left Image Section */}
      <div className="w-1/1 hidden md:block border-r-cyan-900 left_side">
        <img
          src="http://img.freepik.com/free-photo/online-shop-buy-internet-shopping-store-concept_53876-127377.jpg?uid=R128523969&ga=GA1.1.797873182.1752061799&semt=ais_hybrid&w=740&q=80" // replace with your image path
          alt="Rejpgstaurant"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Form Section */}
      <div className="w-full  flex flex-col align-middle mx-auto items-center p-6 bg-white right_side">
        <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL} className="logo">
          <img src={logo} alt="logo" />
        </Link>

        <h1 className="text-3xl font-bold text-center">
          Back to OnlineShop4U!
        </h1>
        {/* <p className="text-sm text-gray-500 mt-2 text-center">
          Seamless Dining, One Tap Away🚀
          <br />
          Enter your details to get started.
        </p> */}

        {EmailToggle ? (
          <div className="form_title">
            <h4>
              Resend Verification <span>Email</span>{" "}
            </h4>
          </div>
        ) : (
          <div className="form_title">
            <h4>
              Login to <span>Dashboard</span>{" "}
            </h4>
          </div>
        )}

        {/* Mobile Input */}

        {!EmailToggle ? (
          <form className="w-full max-w-sm mt-6" onSubmit={formik.handleSubmit}>
            <div className="form_group">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter Your email!"
                name="email"
                id="email"
                onChange={formik.handleChange}
                value={formik.values.email}
              />
              {formik.errors.email && (
                <small className="text-red-500">{formik.errors.email}</small>
              )}
              <div className="icon">
                <MdEmail />
              </div>
            </div>
            <div className="form_group">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type={show ? "text" : "password"}
                placeholder="Enter Your password!"
                name="password"
                id="password"
                onChange={formik.handleChange}
                value={formik.values.password}
              />
              {formik.errors.password && (
                <small className="text-red-500">{formik.errors.password}</small>
              )}
              <div className="show_pass" onClick={() => handleShow()}>
                {!show ? <FaRegEyeSlash /> : <FaRegEye />}
              </div>
              <div className="icon">
                <MdOutlinePassword />
              </div>
            </div>
            {/* Submit Button */}
            <button
              className="w-full  text-white mt-6 py-2 rounded-md  transition"
              type="submit"
            >
              Sign In <MdLogin className="icon" />
            </button>
          </form>
        ) : (
          <form
            className="w-full max-w-sm mt-6"
            onSubmit={ResendEmailformik.handleSubmit}
          >
            <div className="form_group">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter Your email!"
                name="email"
                id="email"
                onChange={ResendEmailformik.handleChange}
                value={ResendEmailformik.values.email}
              />
              {ResendEmailformik.errors.email && (
                <small className="text-red-500">
                  {ResendEmailformik.errors.email}
                </small>
              )}
              <div className="icon">
                <MdEmail />
              </div>
            </div>
            {/* Submit Button */}
            <button
              className="w-full bg-green-600 text-white mt-6 py-2 rounded-md hover:bg-green-700 transition"
              type="submit"
            >
              Send Verify Email <SiMinutemailer className="icon" />
            </button>
          </form>
        )}

        {EmailToggle ? (
          <div className="back_to_signup">
            <p>
              Back To Login?
              <Link onClick={() => setEmailToggle(false)}>Sign In </Link>
            </p>
          </div>
        ) : (
          <div className="back_to_signup">
            <p>
              Create new Account?<Link to={"/register"}>Sign Up</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
