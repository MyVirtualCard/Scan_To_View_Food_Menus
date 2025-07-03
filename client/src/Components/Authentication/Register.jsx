import React, { useState } from "react";
import "./Styles/Register.scss";
import logo from "../../assets/logo/brand_logo.png";
import { Link } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { MdEmail, MdLogin, MdOutlinePassword } from "react-icons/md";
import { FaMobileAlt, FaUserAlt, FaUserTag } from "react-icons/fa";
export default function Register() {
  return (
    <div className="flex h-screen w-full register_container">
      {/* Left Image Section */}
      <div className="w-1/1 hidden md:block border-r-cyan-900 left_side">
        <img
          src="https://img.freepik.com/free-photo/close-up-man-holding-smartphone_23-2149303456.jpg?uid=R128523969&ga=GA1.1.1921029559.1745998632&semt=ais_hybrid&w=740" // replace with your image path
          alt="Rejpgstaurant"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Form Section */}
      <div className="w-full md:w-1/2 flex flex-col align-middle mx-auto items-center bg-white right_side">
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
        <p className="text-sm text-gray-500 mt-1 text-center">
          Seamless Dining, One Tap Away🚀
          <br />
          Enter your details to get started.
        </p>
        {/* Mobile Input */}
        <form className="w-full  mt-6">
          <div className="form_group ">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="text"
              placeholder="Enter Your FirstName!"
              name="firstname"
              id="firstname"
            />
            <div className="icon">
              <FaUserAlt />
            </div>
          </div>
          <div className="form_group ">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Enter Your LastName!"
              name="lastname"
              id="lastname"
            />
            <div className="icon">
              <FaUserTag />
            </div>
          </div>
          <div className="form_group row1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter Your email!"
              name="email"
              id="email"
            />
            <div className="icon">
              <MdEmail />
            </div>
          </div>
             <div className="form_group row1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              placeholder="Enter Your MobileNumber!"
              name="mobilenumber"
              id="mobilenumber"
            />
            <div className="icon">
              <FaMobileAlt />
            </div>
          </div>
          <div className="form_group row1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Your password!"
              name="password"
              id="password"
            />
            <div className="icon">
              <MdOutlinePassword />
            </div>
          </div>
          {/* Submit Button */}
          <div className="actions mt-8 w-full row1">
  <button className=" bg-green-600 text-white  py-2 rounded-md hover:bg-green-700 transition items-center">
            Sign Up <MdLogin className="icon" />
          </button>
          </div>
        
        </form>
        <div className="back_to_login">
          <p>Already A Member?   <Link to={'/login'}>Log In</Link></p>
       
        </div>
      </div>
    </div>
  );
}
