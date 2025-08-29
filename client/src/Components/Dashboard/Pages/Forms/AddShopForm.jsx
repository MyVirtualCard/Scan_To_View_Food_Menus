import React, { useState, useEffect } from "react";
import { IoCloseSharp } from "react-icons/io5";
import "./AddShopForm.scss";
import { IoArrowRedoSharp } from "react-icons/io5";
import { IoArrowBack } from "react-icons/io5";
import { GrCaretNext } from "react-icons/gr";
import { useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import axios from "axios";
import { AppContext } from "../../../../../Context/Global_Context";
import { GiFinishLine } from "react-icons/gi";
import UploadBanners from "./UploadBanners";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { SiZomato, SiSwiggy } from "react-icons/si";
import { useNavigate } from "react-router-dom";
const AddShopForm = ({
  setOpenForm,
  ShopEditFormToggle,
  setShopEditFormToggle,
  SingleShopId,
  setSingleShopId,
  OpenForm,
  selectedCategory,
  setSelectedCategory,
  selectedShopId,
  HandleShopDetailFetch,
}) => {
  let navigate = useNavigate();
  let { backendUrl, user, CurrentShopData, setReload } = useContext(AppContext);

  let [data, setData] = useState([]);

  let HandleFetchItem = async () => {
    let toastId;

    if (ShopEditFormToggle) {
      toastId = toast.loading("Fetching...");
    }
    try {
      await axios
        .get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        })
        .then((res) => {
          if (toastId) toast.dismiss(toastId);
          setData(res.data.data[0]);
        })
        .catch((error) => {
          if (toastId) toast.dismiss(toastId);
        });
    } catch (error) {
      if (toastId) toast.dismiss(toastId);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    HandleFetchItem();
  }, []);
  const [uploading, setUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [uploadedBannerUrl, setUploadedBannerUrl] = useState("");
  const [step, setStep] = useState(1);
  const [updatedBannerImages, setUpdatedBannerImages] = useState(
    data?.banner || []
  );
  const [formData, setFormData] = useState({
    acceptHomeDelivery: false,
    acceptTakeaway: false,
    logo: null,
    deliveryFee: "",
    takeawayFee: "",
  });
  //Edit States
  const stepFields = {
    1: ["shopName", "type", "themeColor", "description", "currency"],
    2: ["addressLine1", "addressLine2", "city", "state", "pincode", "phone"],
    3: [], // Optional social links
    4: ["shopUsername", "deliveryFee", "takeawayFee"],
  };
  const nextStep = async () => {
    const currentFields = stepFields[step];
    const touchedObj = {};
    currentFields.forEach((field) => {
      touchedObj[field] = true;
    });
    formik.setTouched(touchedObj, true);

    const errors = await formik.validateForm();

    const hasErrors = currentFields.some((field) => errors[field]);
    if (!hasErrors) {
      setStep((prev) => prev + 1);
    } else {
      toast.error("Please fill all required fields.");
    }
  };
  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };
  //Upload Image
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // ✅ Check file size (2MB = 2 * 1024 * 1024 bytes)
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error("Image size should be under 2MB");
      return;
    }
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // replace with your preset
    formData.append("folder", "items"); // optional
    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await res.json();

      if (data.secure_url && data.public_id) {
        setUploadedUrl(data.secure_url); // show preview

        // ✅ set both in Formik
        formik.setFieldValue("logo", {
          url: data.secure_url,
          public_id: data.public_id,
          size: file.size, // 👈 Include this
        });
      } else {
        toast.error("Logo upload failed");
      }
    } catch (err) {
      toast.error("Upload failed");
      console.error("Cloudinary error", err);
    } finally {
      setUploading(false);
    }
  };
  const formik = useFormik({
    initialValues: {
      userId: user?.id || "",
      // Step 1
      shopName: "",
      type: "",
      themeColor: "#600697",
      description: "",
      currency: "INR (₹)",
      gst: "",
      upiId: "",

      // Step 2
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
      phone: "",
      locationUrl: "",

      // Step 3
      instagram: "",
      facebook: "",
      linkedin: "",
      youtube: "",
      zomato: "",
      swiggy: "",

      // Step 4
      shopUsername: "",
      acceptHomeDelivery: false,
      acceptTakeaway: false,
      banner: [],
      logo: {
        url: "",
        public_id: "",
      },
      deliveryFee: "",
      takeawayFee: "",
    },
    enableReinitialize: true, // 👈 ADD THIS LINE
    validationSchema: Yup.object({
      shopName: Yup.string().required("ShopName is required!"),
      type: Yup.string().required("Category is required!"),
      description: Yup.string().required("Description is required!"),
      currency: Yup.string().required("Currency is required!"),

      addressLine1: Yup.string().required("Address1 is required!"),
      addressLine2: Yup.string().required("Address2 is required!"),
      city: Yup.string().required("City is required!"),
      state: Yup.string().required("State is required!"),
      pincode: Yup.string().required("Pincode is required!"),
      phone: Yup.string()
        .min(10, "Phone must be in 10-digit1")
        // .max(10, "Invalid Phone Number!")
        .required("MobileNumber is required!"),

      shopUsername: Yup.string().required("Shop UserName is required!"),
      deliveryFee: Yup.string().when("acceptHomeDelivery", {
        is: true,
        then: Yup.string().required("Delivery Fees required!"),
      }),
      takeawayFee: Yup.string().when("acceptTakeaway", {
        is: true,
        then: Yup.string().required("TakeAway Fees required!"),
      }),
      logo: Yup.object({
        url: Yup.string().url().required("Logo is required"),
        public_id: Yup.string().required("Logo public_id is required"),
        size: Yup.number()
          .max(2 * 1024 * 1024, "Logo must be less than 2MB")
          .required("Logo file size is required"),
      }),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Creating...");
      try {
        const response = await axios.post(
          `${backendUrl}/api/shop`,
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
        navigate("/admin/My-Category");
        await HandleShopDetailFetch();
        setTimeout(() => {
          setOpenForm(false);
          setReload(true);
        }, [1000]);
      } catch (error) {
        toast.dismiss(toastId); // ✅ remove loading
        toast.error(error.response.data.message); // ✅ remove loading
      }
    },
  });

  //Update Session
  const updateStepFields = {
    1: ["shopName", "type", "themeColor", "description", "currency"],
    2: ["addressLine1", "addressLine2", "city", "state", "pincode", "phone"],
    3: [], // Optional social links
    4: ["shopUsername", "deliveryFee", "takeawayFee"],
  };
  const updateNextStep = async () => {
    const currentFields = updateStepFields[step];
    const touchedObj = {};
    currentFields.forEach((field) => {
      touchedObj[field] = true;
    });
    updateFormik.setTouched(touchedObj, true);

    const errors = await updateFormik.validateForm();

    const hasErrors = currentFields.some((field) => errors[field]);

    if (!hasErrors) {
      setStep((prev) => prev + 1);
    } else {
      toast.error("Please fill all required fields.");
    }
  };

  const updatePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };
  const handleUpdateFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine"); // replace with your preset
    formData.append("folder", "items"); // optional

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.secure_url && data.public_id) {
        setUploadedUrl(data.secure_url); // show preview

        // ✅ set both in Formik
        updateFormik.setFieldValue("logo", {
          url: data.secure_url,
          public_id: data.public_id,
        });
      } else {
        toast.error("Image Updation failed!");
      }
    } catch (err) {
      toast.error("Upload failed");
      console.error("Cloudinary error", err);
    } finally {
      setUploading(false);
    }
  };
  const updateFormik = useFormik({
    initialValues: {
      userId: data?.userId || "",
      // Step 1
      shopName: data?.shopName || "",
      type: data?.type || "",
      themeColor: data?.themeColor || "#600697",
      description: data?.description || "",
      currency: data?.currency || "INR (₹)",
      gst: data?.gst || "",
      upiId: data?.upiId || "",

      // Step 2
      addressLine1: data?.addressLine1 || "",
      addressLine2: data?.addressLine2 || "",
      city: data?.city || "",
      state: data?.state || "",
      pincode: data?.pincode || "",
      country: data?.country || "India",
      phone: data?.phone || "",
      locationUrl: data?.locationUrl || "",

      // Step 3
      instagram: data?.instagram || "",
      facebook: data?.facebook || "",
      linkedin: data?.linkedin || "",
      youtube: data?.youtube || "",
      zomato: data?.zomato || "",
      swiggy: data?.swiggy || "",

      // Step 4
      shopUsername: data?.shopUsername || "",
      acceptHomeDelivery: data?.acceptHomeDelivery || false,
      acceptTakeaway: data?.acceptTakeaway || false,
      banner: data?.banner || [
        {
          url: "",
          public_id: "",
        },
      ],
      logo: data?.logo || {
        url: "",
        public_id: "",
      },
      deliveryFee: data?.deliveryFee || "",
      takeawayFee: data?.takeawayFee || "",
    },
    enableReinitialize: true, // 👈 ADD THIS LINE
    validationSchema: Yup.object({
      shopName: Yup.string().required("ShopName is required!"),
      type: Yup.string().required("Category is required!"),
      description: Yup.string().required("Description is required!"),
      currency: Yup.string().required("Currency is required!"),

      addressLine1: Yup.string().required("Address1 is required!"),
      addressLine2: Yup.string().required("Address2 is required!"),
      city: Yup.string().required("City is required!"),
      state: Yup.string().required("State is required!"),
      pincode: Yup.string().required("Pincode is required!"),
      phone: Yup.string()
        .min(10, "Phone must be in 10-digit1")
        .max(10, "Invalid Phone Number!")
        .required("MobileNumber is required!"),

      shopUsername: Yup.string().required("Shop UserName is required!"),
      deliveryFee: Yup.string().when("acceptHomeDelivery", {
        is: true,
        then: Yup.string().required("Delivery Fees required!"),
      }),
      takeawayFee: Yup.string().when("acceptTakeaway", {
        is: true,
        then: Yup.string().required("TakeAway Fees required!"),
      }),
      logo: Yup.object({
        url: Yup.string().url().required("Logo is required"),
        public_id: Yup.string().required("Logo public_id is required"),
      }),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Creating...");
      values.banner = updatedBannerImages; // 🔄 inject updated banners
      try {
        const response = await axios.put(
          `${backendUrl}/api/shop/${data?.shopName}/${data._id}`,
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
        setReload((prev) => !prev); // toggle to re-fetch
        setTimeout(() => {
          setOpenForm(false);
        }, [1000]);
      } catch (error) {
        toast.dismiss(toastId); // ✅ remove loading
        toast.error(error.response.data.message); // ✅ remove loading
      }
    },
  });

  const steps = ["Details", "Location", "Social", "Logo & Info"];
  const handlePaste = async (field) => {
    try {
      const text = await navigator.clipboard.readText();
      formik.setFieldValue(field, text);
    } catch {
      alert("Clipboard access denied!");
    }
  };
  const socialInputs = [
    {
      name: "instagram",
      icon: <FaInstagram className="text-pink-500 text-2xl" />,
      placeholder: "Instagram Profile Link",
    },
    {
      name: "facebook",
      icon: <FaFacebook className="text-blue-600 text-2xl" />,
      placeholder: "Facebook Page Link",
    },
    {
      name: "linkedin",
      icon: <FaLinkedin className="text-blue-700 text-2xl" />,
      placeholder: "LinkedIn Profile Link",
    },
    {
      name: "youtube",
      icon: <FaYoutube className="text-red-600 text-2xl" />,
      placeholder: "YouTube Channel Link",
    },
    {
      name: "zomato",
      icon: <SiZomato className="text-red-500 text-2xl" />,
      placeholder: "Zomato Page Link",
    },
    {
      name: "swiggy",
      icon: <SiSwiggy className="text-orange-500 text-2xl" />,
      placeholder: "Swiggy Page Link",
    },
  ];
  return (
    <>
      {OpenForm && (
        <div className="shop_form_container ">
          <div className="bg-white mx-auto p-6 addshop_container shadow-gray-500 m-1  overflow-y-scroll addshop_container">
            <div className="title">
              <h2 className="text-xl font-semibold mb-4">
                Add Your <span>Shop Details</span>
              </h2>
              <div
                className="flex item-center my-auto justify-center close absolute top-0 right-2 text-1xl text-red-500 cursor-pointer close"
                onClick={() => setOpenForm(false)}
              >
                Back <IoArrowRedoSharp />
              </div>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-between w-full max-w-3xl mx-auto mb-8 relative">
              {steps.map((title, index) => {
                const s = index + 1;
                const isActive = step === s;
                const isCompleted = step > s;

                return (
                  <div
                    key={s}
                    className="flex-1 flex flex-col items-center relative"
                  >
                    {/* Connector Line */}
                    {index < steps.length - 1 && (
                      <div
                        className={`absolute top-4 left-1/2 w-full h-0.5 -z-10 ${
                          isCompleted ? "bg-purple-600" : "bg-gray-300"
                        }`}
                      />
                    )}

                    {/* Circle */}
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0.5 }}
                      animate={{
                        scale: isActive ? 1.2 : 1,
                        opacity: 1,
                        backgroundColor: isCompleted
                          ? "#9333ea" // completed (purple)
                          : isActive
                          ? "#600697" // active
                          : "#d1d5db", // gray
                      }}
                      transition={{ duration: 0.3 }}
                      className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-white shadow-md`}
                    >
                      {isCompleted ? "✔" : s}
                    </motion.div>

                    {/* Label */}
                    <motion.div
                      animate={{ color: isActive ? "#600697" : "#6b7280" }}
                      className="text-sm mt-2 font-medium"
                    >
                      {title}
                    </motion.div>
                  </div>
                );
              })}
            </div>
            {/* //Form */}
            <form className="form" onSubmit={formik.handleSubmit}>
              {step === 1 && (
                <div className="space-y-2 w-2xl step-1">
                  <div className="form_group">
                    <label
                      htmlFor="shopname"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Shop Name*
                    </label>
                    <input
                      type="text"
                      name="shopName"
                      placeholder=""
                      value={formik.values.shopName}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {formik.touched.shopName && formik.errors.shopName && (
                      <p className="text-red-500 text-sm mt-1 error">
                        {formik.errors.shopName}
                      </p>
                    )}
                  </div>
                  <div className="form_group">
                    <label
                      htmlFor="type"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Type*
                    </label>
                    <select
                      name="type"
                      value={formik.values.type}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0 text-gray-600 cursor-pointer"
                    >
                      <option value="">Select Type</option>
                      <option value="Pure Veg Hotels">Pure Veg Hotels</option>
                      <option value="Non-Veg Specials">Non-Veg Specials</option>
                      <option value="Both">Both Veg & Non-Veg</option>
                      <option value="Grocery & Essentials">
                        Grocery & Essentials
                      </option>
                      <option value="Garment Shop">Garment Shop</option>

                      <option value="Fashion & Apparel">
                        Fashion & Apparel
                      </option>
                      <option value="Machinery & equipment">
                        Machinery & equipment
                      </option>
                      <option value="Electronics & Gadgets">
                        Electronics & Gadgets
                      </option>

                      <option value="Home & Kitchen">Home & Kitchen</option>
                      <option value="Health & Wellness">
                        Health & Wellness
                      </option>
                      <option value="Beauty & Personal Care">
                        Beauty & Personal Care
                      </option>
                      <option value="Bakery & Sweets">Bakery & Sweets</option>
                      <option value="Mobile Accessories">
                        Mobile Accessories
                      </option>
                      <option value="Footwear">Footwear</option>
                      <option value="Stationery & Books">
                        Stationery & Books
                      </option>
                      <option value="Toys & Baby Care">Toys & Baby Care</option>
                      <option value="Jewellery & Accessories">
                        Jewellery & Accessories
                      </option>
                      <option value="Pet Supplies">Pet Supplies</option>
                      <option value="Automobile Accessories">
                        Automobile Accessories
                      </option>
                      <option value="Footwear">Footwear</option>
                    </select>
                    {formik.touched.type && formik.errors.type && (
                      <p className="text-red-500 text-sm mt-1 error">
                        {formik.errors.type}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-4 color_group">
                    <label className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded"
                        style={{ backgroundColor: formik.values.themeColor }}
                      />
                      <input
                        type="color"
                        name="themeColor"
                        value={formik.values.themeColor}
                        onChange={formik.handleChange}
                      />
                      <span className="text-gray-600 font-medium ml-2 cursor-pointer">
                        Choose Color
                      </span>
                    </label>
                  </div>

                  <div className="form_group desc">
                    <label
                      htmlFor="description"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Description*
                    </label>
                    <textarea
                      name="description"
                      placeholder="Description*"
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                      rows={5}
                    />
                    {formik.touched.description &&
                      formik.errors.description && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {formik.errors.description}
                        </p>
                      )}
                    {/* <button
                    className="text-green-600 text-sm mt-1 underline"
                    onClick={() => handleClick()}
                  >
                    🎯 Generate with ZapDine AI
                  </button> */}
                  </div>
                  <div className="form_group">
                    <label
                      htmlFor="currency"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Currency*
                    </label>
                    <select
                      name="currency"
                      value={formik.values.currency}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    >
                      <option>INR (₹)</option>
                    </select>
                    {formik.touched.currency && formik.errors.currency && (
                      <p className="text-red-500 text-sm mt-1 error">
                        {formik.errors.currency}
                      </p>
                    )}
                  </div>

                  <div className="form_group">
                    <label
                      htmlFor="gst"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      GST (In %) (Optional)
                    </label>
                    <input
                      type="number"
                      name="gst"
                      placeholder=""
                      value={formik.values.gst}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                  </div>

                  <div className="form_group">
                    <label
                      htmlFor="upiId"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      UPI ID (Optional)
                    </label>
                    <input
                      type="text"
                      name="upiId"
                      placeholder=""
                      value={formik.values.upiId}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-2">
                  <div className="form_group">
                    <label
                      htmlFor="addressLine1"
                      className="text-gray-500 text-1xl"
                    >
                      Address Line 1*
                    </label>
                    <input
                      type="text"
                      name="addressLine1"
                      placeholder=""
                      value={formik.values.addressLine1}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {formik.touched.addressLine1 &&
                      formik.errors.addressLine1 && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {formik.errors.addressLine1}
                        </p>
                      )}
                  </div>

                  <div className="form_group">
                    <label
                      htmlFor="addressLine2"
                      className="text-gray-500 text-1xl"
                    >
                      Address Line 2*
                    </label>
                    <input
                      type="text"
                      name="addressLine2"
                      placeholder=""
                      value={formik.values.addressLine2}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {formik.touched.addressLine2 &&
                      formik.errors.addressLine2 && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {formik.errors.addressLine2}
                        </p>
                      )}
                  </div>

                  <div className="flex gap-4 w-full">
                    <div className="form_group w-100 ">
                      <label
                        htmlFor="address1"
                        className="text-gray-500 text-1xl"
                      >
                        City*
                      </label>
                      <input
                        type="text"
                        name="city"
                        placeholder=""
                        value={formik.values.city}
                        onChange={formik.handleChange}
                        className="w-full border rounded p-2.5 border-gray-400 outline-0"
                      />
                      {formik.touched.city && formik.errors.city && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {formik.errors.city}
                        </p>
                      )}
                    </div>
                    <div className="form_group w-100">
                      <label
                        htmlFor="address1"
                        className="text-gray-500 text-1xl"
                      >
                        State*
                      </label>
                      <input
                        type="text"
                        name="state"
                        placeholder=""
                        value={formik.values.state}
                        onChange={formik.handleChange}
                        className="w-full border rounded p-2.5 border-gray-400 outline-0"
                      />
                      {formik.touched.state && formik.errors.state && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {formik.errors.state}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="form_group">
                    <label htmlFor="Pincode" className="text-gray-500 text-1xl">
                      Pincode*
                    </label>
                    <input
                      type="number"
                      name="pincode"
                      placeholder="Pincode"
                      value={formik.values.pincode}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {formik.touched.pincode && formik.errors.pincode && (
                      <p className="text-red-500 text-sm mt-1 error">
                        {formik.errors.pincode}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-4 form_group">
                    <select
                      name="country"
                      value={formik.values.country}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    >
                      <option value="India">India</option>
                    </select>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91-XXXXXXXXXX"
                      value={formik.values.phone}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {formik.touched.phone && formik.errors.phone && (
                      <p className="text-red-500 text-sm mt-1 error">
                        {formik.errors.phone}
                      </p>
                    )}
                  </div>

                  <input
                    type="text"
                    name="locationUrl"
                    placeholder="Map Location URL"
                    value={formik.values.locationUrl}
                    onChange={formik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                </div>
              )}
              {step === 3 && (
                <div className="grid md:grid-cols-2 gap-6 w-full">
                  {socialInputs.map((field) => (
                    <div
                      key={field.name}
                      className="flex items-center justify-between bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200 w-full"
                    >
                      {/* Clickable Icon */}
                      <a
                        href={formik.values[field.name] || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 hover:scale-110 transition-transform duration-200"
                      >
                        {field.icon}
                      </a>

                      {/* Input */}
                      <input
                        type="text"
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formik.values[field.name]}
                        onChange={formik.handleChange}
                        className="flex-1 mx-3 px-3 py-2 border border-gray-300 rounded-sm bg-gray-50 outline-none text-gray-700 placeholder-gray-400 focus:border-gray-500   transition-all "
                      />

                      {/* Paste Button */}
                      <button
                        type="button"
                        onClick={() => handlePaste(field.name)}
                        className="ml-2 text-xs text-purple-600 hover:text-purple-800 transition"
                      >
                        Paste
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {step === 4 && (
                <div className="space-y-4 w-2xl ">
                  <div className="form_group">
                    <label
                      htmlFor="shop"
                      className="text-gray-500 text-0.55xl font-medium"
                    >
                      Shop URL <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="text"
                      name="shopUsername"
                      placeholder=""
                      value={formik.values.shopUsername}
                      onChange={formik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {formik.touched.shopUsername &&
                      formik.errors.shopUsername && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {formik.errors.shopUsername}
                        </p>
                      )}
                  </div>
                  <p className="text-gray-600 text-sm">
                    Shop URL:{" "}
                    <span className="text-blue-500">
                      {import.meta.env.VITE_APP_FRONTEND_API_URL}/
                      {formik.values.shopUsername}
                    </span>
                  </p>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="acceptHomeDelivery"
                        checked={formData.acceptHomeDelivery}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            acceptHomeDelivery: e.target.checked,
                          }))
                        }
                      />
                      Accept Home Delivery Orders
                    </label>
                    {/* Delivery Fee input shown only if checked */}
                    {formData.acceptHomeDelivery && (
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">
                          Delivery Charge
                        </label>
                        <div className="flex items-center border border-green-500 rounded px-2">
                          <span className="text-gray-700">₹</span>
                          <input
                            type="number"
                            name="deliveryFee"
                            value={formik.values.deliveryFee}
                            onChange={formik.handleChange}
                            className="w-full p-2 outline-none"
                            placeholder=""
                            min="0"
                          />
                          {formik.touched.deliveryFee &&
                            formik.errors.deliveryFee && (
                              <p className="text-red-500 text-sm mt-1 error">
                                {formik.errors.deliveryFee}
                              </p>
                            )}
                        </div>
                      </div>
                    )}

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="acceptTakeaway"
                        checked={formData.acceptTakeaway}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            acceptTakeaway: e.target.checked,
                          }))
                        }
                      />
                      Accept Take Away Orders
                    </label>
                    {formData.acceptTakeaway && (
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">
                          Take Away Charge
                        </label>
                        <div className="flex items-center border border-green-500 rounded px-2">
                          <span className="text-gray-700">₹</span>
                          <input
                            type="number"
                            name="takeawayFee"
                            value={formik.values.takeawayFee}
                            onChange={formik.handleChange}
                            className="w-full p-2 outline-none"
                            placeholder=""
                            min="0"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  {/* Image */}
                  <div className="flex flex-col gap-0.3 max-h-max">
                    <h4 className="text-gray-500 text-md">
                      Upload Shop Banner <sup className="text-red-500">*</sup>
                    </h4>
                    <UploadBanners
                      uploading={uploading}
                      formik={formik}
                      setUploading={setUploading}
                      setUploadedBannerUrl={setUploadedBannerUrl}
                      setBannerUploading={setBannerUploading}
                      bannerUploading={bannerUploading}
                    />
                    <h4 className="text-gray-500 text-md">
                      Upload Shop Logo <sup className="text-red-500">*</sup>
                    </h4>
                    <div className="my-4 flex max-h-max flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                      {uploading ? (
                        <div className="text-blue-500 font-medium">
                          Uploading Image...
                        </div>
                      ) : (
                        <div className="flex w-full items-center justify-between">
                          <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
                            <div className="text-4xl mb-2">📷</div>
                            <span className="block text-sm font-medium">
                              Upload Logo
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </label>

                          <>
                            <img
                              src={
                                formik.values?.logo?.url ||
                                "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                              }
                              alt="image"
                              className="w-32 h-32 object-cover  shadow rounded-full"
                            />
                          </>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>

            {/* Navigation Buttons */}
            {/* <div
              className={`flex w-full ${
                step > 1 ? "justify-between" : "justify-end"
              } mt-6 actions`}
            >
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="bg-gray-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-500 hover:text-white back"
                >
                  <IoArrowBack />
                  Previous
                </button>
              )}
              {step != 4 ? (
                <button
                  onClick={nextStep}
                  className="bg-green-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-green-800 next"
                >
                  Next <GrCaretNext />
                </button>
              ) : (
                <button
                  className="bg-green-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-green-800 next"
                  type="submit"
                  onClick={formik.handleSubmit}
                >
                  Finish
                  <GiFinishLine />
                </button>
              )}
            </div> */}
            {/* Navigation Buttons */}
            <div
              className={`flex w-full ${
                step > 1 ? "justify-between" : "justify-end"
              } mt-8 space-x-4`}
            >
              {step > 1 && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={prevStep}
                  className="flex items-center gap-2 bg-gray-500 text-white px-5 py-2.5 rounded-sm shadow-md transition-all duration-300 hover:bg-gray-700"
                >
                  <IoArrowBack className="text-lg" />
                  <span className="font-medium">Previous</span>
                </motion.button>
              )}

              {step !== 4 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextStep}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2.5 rounded-sm shadow-lg transition-all duration-300 hover:from-green-700 hover:to-green-800"
                >
                  <span className="font-medium">Next</span>
                  <GrCaretNext className="text-lg" />
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  onClick={formik.handleSubmit}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-700 text-white px-6 py-2.5 rounded-sm shadow-lg transition-all duration-300 hover:from-purple-700 hover:to-indigo-800"
                >
                  <span className="font-medium">Finish</span>
                  <GiFinishLine className="text-lg" />
                </motion.button>
              )}
            </div>
          </div>
        </div>
      )}
      {ShopEditFormToggle && (
        <div className="shop_form_container">
          <div className="bg-white mx-auto p-6 addshop_container shadow-gray-500 m-1  overflow-y-scroll addshop_container">
            <div className="title">
              <h2 className="text-xl font-semibold mb-4">
                Edit Your <span>Shop Details</span>
              </h2>
              <div
                className="flex item-center my-auto justify-center close absolute top-0 right-2 text-1xl text-red-500 cursor-pointer close"
                onClick={() => setShopEditFormToggle(false)}
              >
                Back <IoArrowRedoSharp />
              </div>
            </div>

            {/* Stepper */}
            <div className=" stepper">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex-1 text-center">
                  <div
                    className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-bold count ${
                      step === s ? "bg-[#600697] text-white" : "bg-gray-300"
                    }`}
                  >
                    {s}
                  </div>
                  <div className="text-xs mt-1 title">
                    {["Details", "Location", "Social", "Logo & Info"][s - 1]}
                  </div>
                </div>
              ))}
            </div>
            <form className="form" onSubmit={updateFormik.handleSubmit}>
              {step === 1 && (
                <div className="space-y-2 w-2xl step-1">
                  <div className="form_group">
                    <label
                      htmlFor="shopname"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Shop Name*
                    </label>
                    <input
                      type="text"
                      name="shopName"
                      placeholder=""
                      value={updateFormik.values.shopName}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {updateFormik.touched.shopName &&
                      updateFormik.errors.shopName && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.shopName}
                        </p>
                      )}
                  </div>
                  <div className="form_group">
                    <label
                      htmlFor="type"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Type*
                    </label>
                    <select
                      name="type"
                      value={updateFormik.values.type}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0 text-gray-600 cursor-pointer"
                    >
                      <option value="">Select Type</option>
                      <option value="Pure Veg Hotels">Pure Veg Hotels</option>
                      <option value="Non-Veg Specials">Non-Veg Specials</option>
                      <option value="Both">Both Veg & Non-Veg</option>
                      <option value="Grocery & Essentials">
                        Grocery & Essentials
                      </option>
                      <option value="Garment Shop">Garment Shop</option>

                      <option value="Fashion & Apparel">
                        Fashion & Apparel
                      </option>
                      <option value="Machinery & equipment">
                        Machinery & equipment
                      </option>
                      <option value="Electronics & Gadgets">
                        Electronics & Gadgets
                      </option>

                      <option value="Home & Kitchen">Home & Kitchen</option>
                      <option value="Health & Wellness">
                        Health & Wellness
                      </option>
                      <option value="Beauty & Personal Care">
                        Beauty & Personal Care
                      </option>
                      <option value="Bakery & Sweets">Bakery & Sweets</option>
                      <option value="Mobile Accessories">
                        Mobile Accessories
                      </option>
                      <option value="Footwear">Footwear</option>
                      <option value="Stationery & Books">
                        Stationery & Books
                      </option>
                      <option value="Toys & Baby Care">Toys & Baby Care</option>
                      <option value="Jewellery & Accessories">
                        Jewellery & Accessories
                      </option>
                      <option value="Pet Supplies">Pet Supplies</option>
                      <option value="Automobile Accessories">
                        Automobile Accessories
                      </option>
                      <option value="Footwear">Footwear</option>
                    </select>
                    {updateFormik.touched.type && updateFormik.errors.type && (
                      <p className="text-red-500 text-sm mt-1 error">
                        {updateFormik.errors.type}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-4 color_group">
                    <label className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded"
                        style={{
                          backgroundColor: updateFormik.values.themeColor,
                        }}
                      />
                      <input
                        type="color"
                        name="themeColor"
                        value={updateFormik.values.themeColor}
                        onChange={updateFormik.handleChange}
                      />
                      <span className="text-gray-600 font-medium ml-2 cursor-pointer">
                        Choose Color
                      </span>
                    </label>
                  </div>

                  <div className="form_group desc">
                    <label
                      htmlFor="description"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Description*
                    </label>
                    <textarea
                      name="description"
                      placeholder="Description*"
                      value={updateFormik.values.description}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                      rows={5}
                    />
                    {updateFormik.touched.description &&
                      updateFormik.errors.description && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.description}
                        </p>
                      )}
                    {/* <button
                    className="text-green-600 text-sm mt-1 underline"
                    onClick={() => handleClick()}
                  >
                    🎯 Generate with ZapDine AI
                  </button> */}
                  </div>
                  <div className="form_group">
                    <label
                      htmlFor="currency"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      Currency*
                    </label>
                    <select
                      name="currency"
                      value={updateFormik.values.currency}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    >
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </select>
                    {updateFormik.touched.currency &&
                      updateFormik.errors.currency && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.currency}
                        </p>
                      )}
                  </div>

                  <div className="form_group">
                    <label
                      htmlFor="gst"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      GST (In %) (Optional)
                    </label>
                    <input
                      type="text"
                      name="gst"
                      placeholder=""
                      value={updateFormik.values.gst}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                  </div>

                  <div className="form_group">
                    <label
                      htmlFor="upiId"
                      className="text-gray-500 text-1xl font-medium"
                    >
                      UPI ID (Optional)
                    </label>
                    <input
                      type="text"
                      name="upiId"
                      placeholder=""
                      value={updateFormik.values.upiId}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                  </div>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-2">
                  <div className="form_group">
                    <label
                      htmlFor="addressLine1"
                      className="text-gray-500 text-1xl"
                    >
                      Address Line 1*
                    </label>
                    <input
                      type="text"
                      name="addressLine1"
                      placeholder=""
                      value={updateFormik.values.addressLine1}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {updateFormik.touched.addressLine1 &&
                      updateFormik.errors.addressLine1 && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.addressLine1}
                        </p>
                      )}
                  </div>

                  <div className="form_group">
                    <label
                      htmlFor="addressLine2"
                      className="text-gray-500 text-1xl"
                    >
                      Address Line 2*
                    </label>
                    <input
                      type="text"
                      name="addressLine2"
                      placeholder=""
                      value={updateFormik.values.addressLine2}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {updateFormik.touched.addressLine2 &&
                      updateFormik.errors.addressLine2 && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.addressLine2}
                        </p>
                      )}
                  </div>

                  <div className="flex gap-4 w-full">
                    <div className="form_group w-100 ">
                      <label
                        htmlFor="address1"
                        className="text-gray-500 text-1xl"
                      >
                        City*
                      </label>
                      <input
                        type="text"
                        name="city"
                        placeholder=""
                        value={updateFormik.values.city}
                        onChange={updateFormik.handleChange}
                        className="w-full border rounded p-2.5 border-gray-400 outline-0"
                      />
                      {updateFormik.touched.city &&
                        updateFormik.errors.city && (
                          <p className="text-red-500 text-sm mt-1 error">
                            {updateFormik.errors.city}
                          </p>
                        )}
                    </div>
                    <div className="form_group w-100">
                      <label
                        htmlFor="address1"
                        className="text-gray-500 text-1xl"
                      >
                        State*
                      </label>
                      <input
                        type="text"
                        name="state"
                        placeholder=""
                        value={updateFormik.values.state}
                        onChange={updateFormik.handleChange}
                        className="w-full border rounded p-2.5 border-gray-400 outline-0"
                      />
                      {updateFormik.touched.state &&
                        updateFormik.errors.state && (
                          <p className="text-red-500 text-sm mt-1 error">
                            {updateFormik.errors.state}
                          </p>
                        )}
                    </div>
                  </div>
                  <div className="form_group">
                    <label htmlFor="Pincode" className="text-gray-500 text-1xl">
                      Pincode*
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      placeholder="Pincode"
                      value={updateFormik.values.pincode}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {updateFormik.touched.pincode &&
                      updateFormik.errors.pincode && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.pincode}
                        </p>
                      )}
                  </div>

                  <div className="flex gap-4 form_group">
                    <select
                      name="country"
                      value={updateFormik.values.country}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="UK">UK</option>
                      <option value="Australia">Australia</option>
                    </select>

                    <input
                      type="text"
                      name="phone"
                      placeholder="+91-XXXXXXXXXX"
                      value={updateFormik.values.phone}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {updateFormik.touched.phone &&
                      updateFormik.errors.phone && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.phone}
                        </p>
                      )}
                  </div>

                  <input
                    type="text"
                    name="locationUrl"
                    placeholder="Map Location URL"
                    value={updateFormik.values.locationUrl}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                </div>
              )}
              {step === 3 && (
                <div className="space-y-2">
                  <label
                    htmlFor="insta"
                    className="text-gray-500 text-0.55xl font-medium"
                  >
                    Instagram Link (Optional)
                  </label>
                  <input
                    type="text"
                    name="instagram"
                    placeholder=""
                    value={updateFormik.values.instagram}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                  <label
                    htmlFor="facebook"
                    className="text-gray-500 text-0.55xl font-medium"
                  >
                    Facebook Link (Optional)
                  </label>
                  <input
                    type="text"
                    name="facebook"
                    placeholder=""
                    value={updateFormik.values.facebook}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                  <label
                    htmlFor="linkedin"
                    className="text-gray-500 text-0.55xl font-medium"
                  >
                    LinkedIn Link (Optional)
                  </label>
                  <input
                    type="text"
                    name="linkedin"
                    placeholder=""
                    value={updateFormik.values.linkedin}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                  <label
                    htmlFor="youtube"
                    className="text-gray-500 text-0.55xl font-medium"
                  >
                    YouTube Channel Link (Optional)
                  </label>
                  <input
                    type="text"
                    name="youtube"
                    placeholder=""
                    value={updateFormik.values.youtube}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                  <label
                    htmlFor="zomato"
                    className="text-gray-500 text-0.55xl font-medium"
                  >
                    Zomato Page Link (Optional)
                  </label>
                  <input
                    type="text"
                    name="zomato"
                    placeholder=""
                    value={updateFormik.values.zomato}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                  <label
                    htmlFor="swiggy"
                    className="text-gray-500 text-0.55xl font-medium"
                  >
                    Swiggy Page Link (Optional)
                  </label>
                  <input
                    type="text"
                    name="swiggy"
                    placeholder=""
                    value={updateFormik.values.swiggy}
                    onChange={updateFormik.handleChange}
                    className="w-full border rounded p-2.5 border-gray-400 outline-0"
                  />
                </div>
              )}
              {step === 4 && (
                <div className="space-y-4 w-2xl ">
                  <div className="form_group">
                    <label
                      htmlFor="shop"
                      className="text-gray-500 text-0.55xl font-medium"
                    >
                      Shop URL <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="text"
                      name="shopUsername"
                      placeholder=""
                      value={updateFormik.values.shopUsername}
                      onChange={updateFormik.handleChange}
                      className="w-full border rounded p-2.5 border-gray-400 outline-0"
                    />
                    {updateFormik.touched.shopUsername &&
                      updateFormik.errors.shopUsername && (
                        <p className="text-red-500 text-sm mt-1 error">
                          {updateFormik.errors.shopUsername}
                        </p>
                      )}
                  </div>
                  <p className="text-gray-600 text-sm">
                    Shop URL:{" "}
                    <span className="text-blue-500">
                      {import.meta.env.VITE_APP_FRONTEND_API_URL}/
                      {updateFormik.values.shopUsername}
                    </span>
                  </p>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="acceptHomeDelivery"
                        checked={updateFormik.acceptHomeDelivery}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            acceptHomeDelivery: e.target.checked,
                          }))
                        }
                      />
                      Accept Home Delivery Orders
                    </label>
                    {/* Delivery Fee input shown only if checked */}
                    {formData.acceptHomeDelivery && (
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">
                          Delivery Charge
                        </label>
                        <div className="flex items-center border border-green-500 rounded px-2">
                          <span className="text-gray-700">₹</span>
                          <input
                            type="number"
                            name="deliveryFee"
                            value={updateFormik.values.deliveryFee}
                            onChange={updateFormik.handleChange}
                            className="w-full p-2 outline-none"
                            placeholder=""
                            min="0"
                          />
                          {updateFormik.touched.deliveryFee &&
                            updateFormik.errors.deliveryFee && (
                              <p className="text-red-500 text-sm mt-1 error">
                                {updateFormik.errors.deliveryFee}
                              </p>
                            )}
                        </div>
                      </div>
                    )}

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="acceptTakeaway"
                        checked={formData.acceptTakeaway}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            acceptTakeaway: e.target.checked,
                          }))
                        }
                      />
                      Accept Take Away Orders
                    </label>
                    {formData.acceptTakeaway && (
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">
                          Take Away Charge
                        </label>
                        <div className="flex items-center border border-green-500 rounded px-2">
                          <span className="text-gray-700">₹</span>
                          <input
                            type="number"
                            name="takeawayFee"
                            value={updateFormik.values.takeawayFee}
                            onChange={updateFormik.handleChange}
                            className="w-full p-2 outline-none"
                            placeholder=""
                            min="0"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5 max-h-max">
                    <UploadBanners
                      uploading={uploading}
                      formik={formik}
                      setUploading={setUploading}
                      setUploadedBannerUrl={setUploadedBannerUrl}
                      setBannerUploading={setBannerUploading}
                      bannerUploading={bannerUploading}
                      data={data}
                      ShopEditFormToggle={ShopEditFormToggle}
                      updatedBannerImages={updatedBannerImages}
                      setUpdatedBannerImages={setUpdatedBannerImages}
                    />
                    <div className="my-4 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 p-4 rounded-md">
                      {uploading ? (
                        <div className="text-blue-500 font-medium">
                          Updating Image...
                        </div>
                      ) : (
                        <div className="flex w-full items-center justify-between">
                          <label className="cursor-pointer text-center w-50 text-gray-500 hover:text-gray-700 border-r-green-600 justify-center flex-col">
                            <div className="text-4xl mb-2">📷</div>
                            <span className="block text-sm font-medium">
                              Update Logo
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleUpdateFileChange}
                              className="hidden"
                            />
                          </label>

                          <>
                            <img
                              src={
                                updateFormik.values?.logo?.url ||
                                "https://t4.ftcdn.net/jpg/14/45/81/09/240_F_1445810973_qx0Fcca4Q5IiqMPTlpnSohhN37JJYEiu.jpg"
                              }
                              alt="image"
                              className="w-32 h-32 object-cover  shadow rounded-full"
                            />
                          </>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>

            {/* Navigation Buttons */}
            <div
              className={`flex w-full ${
                step > 1 ? "justify-between" : "justify-end"
              } mt-6 actions`}
            >
              {step > 1 && (
                <button
                  onClick={updatePrevStep}
                  className="bg-gray-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-500 hover:text-white back"
                >
                  <IoArrowBack />
                  Previous
                </button>
              )}
              {step != 4 ? (
                <button
                  onClick={updateNextStep}
                  className="bg-green-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-green-800 next"
                >
                  Next <GrCaretNext />
                </button>
              ) : (
                <button
                  className="bg-green-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-green-800 next"
                  type="submit"
                  onClick={updateFormik.handleSubmit}
                >
                  Update
                  <GiFinishLine />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddShopForm;
