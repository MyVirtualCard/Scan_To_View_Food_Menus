import React, { useContext, useEffect, useState } from "react";
import "./styles/ProfileSetting.scss";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
  FaMobileAlt,
  FaRegUser,
  FaUserAstronaut,
} from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { FaUsersViewfinder } from "react-icons/fa6";
import { RxUpdate } from "react-icons/rx";
import { BsShieldCheck } from "react-icons/bs";
import { HiOutlineIdentification } from "react-icons/hi2";

const ProfileSetting = () => {
  const { backendUrl } = useContext(AppContext);
  const [userDatas, setUserDatas] = useState(null);

  // Fetch current user data
  useEffect(() => {
    axios
      .get(`${backendUrl}/api/auth/current`, { withCredentials: true })
      .then((res) => {
        setUserDatas(res.data?.data);
      })
      .catch((err) => console.log(err));
  }, [backendUrl]);

  const formik = useFormik({
    initialValues: {
      firstname: userDatas?.firstname || "",
      username: userDatas?.username || "",
      email: userDatas?.email || "",
      mobilenumber: userDatas?.mobilenumber || "",
      role: userDatas?.role || "",
      isVerified: userDatas?.isVerified || false,
      subscription: {
        planName: userDatas?.subscription?.planName || "",
        duration: userDatas?.subscription?.duration || "",
        paymentMethod: userDatas?.subscription?.paymentMethod || "",
        startDate: userDatas?.subscription?.startDate || "",
        endDate: userDatas?.subscription?.endDate || "",
        status: userDatas?.subscription?.status || "",
      },
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      firstname: Yup.string().required("Full name is required"),
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      mobilenumber: Yup.string().required("Mobile number is required"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Updating...");
      try {
        const response = await axios.put(
          `${backendUrl}/api/user/update`,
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
        toast.success(response.data.message || "Profile updated!");
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Update failed!");
      }
    },
  });

  return (
    <div className="profile_setting_container min-h-screen flex justify-center items-start py-5 px-4 sm:px-5 bg-gray-50">
      <div className="bg-white shadow-xl w-full max-w-7xl rounded-2xl p-3 border border-gray-100">
        {/* Title */}
        <div className="flex items-center justify-between border-b border-gray-300 pb-3 mb-5">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <HiOutlineIdentification className="text-purple-600" />
            User Profile
          </h2>
          <div className="flex items-center gap-2">
            {formik.values.isVerified ? (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <BsShieldCheck /> Verified
              </span>
            ) : (
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                Not Verified
              </span>
            )}
          </div>
        </div>

        {/* Personal Details Section */}
        <form onSubmit={formik.handleSubmit}>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Personal Details
          </h3>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                name: "firstname",
                label: "Full Name",
                icon: <FaRegUser className="text-gray-500 text-xl" />,
                placeholder: "Enter your full name",
              },
              {
                name: "username",
                label: "Username",
                icon: <FaUserAstronaut className="text-blue-600 text-xl" />,
                placeholder: "Enter your username",
              },
              {
                name: "email",
                label: "Email",
                icon: <MdOutlineAlternateEmail className="text-blue-700 text-xl" />,
                placeholder: "Enter your email",
              },
              {
                name: "mobilenumber",
                label: "Mobile Number",
                icon: <FaMobileAlt className="text-red-600 text-xl" />,
                placeholder: "Enter your mobile number",
              },
              {
                name: "role",
                label: "Role",
                icon: <FaUsersViewfinder className="text-red-500 text-xl" />,
                placeholder: "User Role",
              },
            ].map((field) => (
              <div key={field.name} className="relative">
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  {field.label}
                </label>
                <div className="absolute top-10 left-3">{field.icon}</div>
                <input
                  type="text"
                  name={field.name}
                  placeholder={field.placeholder}
                  value={formik.values[field.name]}
                  onChange={formik.handleChange}
                  className="w-full pl-10 pr-3 py-3 border rounded-lg border-gray-300 text-gray-700 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
                />
                {formik.touched[field.name] && formik.errors[field.name] && (
                  <p className="text-red-500 text-xs mt-1">
                    {formik.errors[field.name]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Subscription Section */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-5 rounded-xl border border-purple-100 shadow-sm mb-8">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Subscription Details
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { label: "Plan Name", name: "planName" },
                { label: "Duration", name: "duration" },
                { label: "Payment Method", name: "paymentMethod" },
                { label: "Start Date", name: "startDate" },
                { label: "End Date", name: "endDate" },
                { label: "Status", name: "status" },
              ].map((subField) => (
                <div key={subField.name}>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    {subField.label}
                  </label>
                  <input
                    type="text"
                    name={`subscription.${subField.name}`}
                    value={formik.values.subscription[subField.name]}
                    onChange={formik.handleChange}
                    className="w-full border border-gray-300 py-3 px-3 rounded-lg text-gray-700 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
                    readOnly
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Update Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white flex items-center gap-2 px-8 py-3 rounded-lg shadow-md hover:from-purple-700 hover:to-indigo-800 transition"
            >
              <RxUpdate className="text-xl" /> Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetting;
