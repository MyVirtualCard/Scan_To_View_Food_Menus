import React, { useState } from "react";
import "./Styles/Login.scss";
import logo from "../../assets/logo/brand_logo.png";
import { Link, useNavigate } from "react-router-dom";
import {useFormik} from "formik";
import * as Yup from "yup";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa6";
import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
import axios from "axios";
import Cookies from "js-cookie";
let Login=()=>{
  let { backendUrl, token } = useContext(AppContext);
  let [LoginLoader, setLoginLoader] = useState(false);
  let [show, setShow] = useState();
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is Required!"),
      password: Yup.string().min(6, "Min 6 characters").required("Password is Required!"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await axios.post(
          `${backendUrl}/api/auth/login`,
          values,
          { withCredentials: true } // Important if backend sets httpOnly cookie
        );

        console.log(response.data)

        // If using httpOnly cookie, token is stored automatically by browser
        // If storing manually (not httpOnly), you can do:
        if (response.data.AccessToken) {
          Cookies.set("AccessToken", response.data.AccessToken, {
            expires: 30,
          });
        }

        // Navigate to admin panel
        navigate("/uadmin/dashboard");
      } catch (error) {
        console.error(error.message);
        alert("Invalid credentials");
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
          src="https://img.freepik.com/free-photo/close-up-man-holding-smartphone_23-2149303456.jpg?uid=R128523969&ga=GA1.1.1921029559.1745998632&semt=ais_hybrid&w=740" // replace with your image path
          alt="Rejpgstaurant"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Form Section */}
      <div className="w-full md:w-1/2 flex flex-col align-middle mx-auto items-center p-6 bg-white right_side">
        <Link to={"/"} className="logo">
          <img src={logo} alt="logo" />
          <div className="name_one">
            <p>
              <span>Z</span>AP
            </p>
          </div>
          <div className="name_second">
            <p>
              <span>D</span>INE
            </p>
          </div>
        </Link>

        <h1 className="text-3xl font-bold text-center">Welcome to Zap Dine!</h1>
        <p className="text-sm text-gray-500 mt-2 text-center">
          Seamless Dining, One Tap Away🚀
          <br />
          Enter your details to get started.
        </p>
        {/* Mobile Input */}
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
              type={show ? 'text' :'password'}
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
                        {!show ? <FaRegEyeSlash  className="text-blue-700"/> : <FaRegEye  className="text-green-600"/>}
                      </div>
            <div className="icon">
              <MdOutlinePassword />
            </div>
          </div>
          {/* Submit Button */}
          <button className="w-full bg-green-600 text-white mt-6 py-2 rounded-md hover:bg-green-700 transition">
            Sign In <MdLogin className="icon" />
          </button>
        </form>
        <div className="back_to_signup">
          <p>
            Create new Account?<Link to={"/register"}>Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
