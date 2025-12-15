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
import statesOptions from "./stateOptions";
import { State, City } from "country-state-city";
import CreatableSelect from "react-select/creatable";
import {
  FaTruck,
  FaRupeeSign,
  FaInfoCircle,
  FaArrowRight,
  FaSpinner,
} from "react-icons/fa";
import { ImCancelCircle } from "react-icons/im";

import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaSave,
} from "react-icons/fa";
import { SiZomato, SiSwiggy } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import debounce from "lodash.debounce";
import Select from "react-select";
import {
  Utensils,
  ShoppingCart,
  Shirt,
  Laptop,
  Cake,
  Coffee,
  Apple,
  Fish,
  Pill,
  Book,
  Gem,
  Sofa,
  Dumbbell,
  Sparkles,
  Baby,
  Dog,
  Car,
  Smartphone,
  Monitor,
  Gift,
  Flower,
  Milk,
  Cigarette,
  IceCream,
  Truck,
  Scissors,
  Wrench,
} from "lucide-react";
import UpdateShopForm from "./UpdateShopForm";
import AIGenerateButton from "./GenerateDescription";
import DeliveryOptions from "./DeliveryOptions";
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
  fetchPlanAndShop,
}) => {
  let navigate = useNavigate();
  let { backendUrl, user, CurrentShopData, setReload } = useContext(AppContext);
  // Predefined shop types
  const shopTypeOptions = [
    {
      value: "Pure Veg Hotels",
      label: "Pure Veg Hotels",
      icon: <Utensils size={18} />,
    },
    {
      value: "Non-Veg Specials",
      label: "Non-Veg Specials",
      icon: <Utensils size={18} />,
    },
    {
      value: "Both Veg & Non-Veg",
      label: "Both Veg & Non-Veg",
      icon: <Utensils size={18} />,
    },
    {
      value: "Grocery & Essentials",
      label: "Grocery & Essentials",
      icon: <ShoppingCart size={18} />,
    },
    {
      value: "Fashion & Apparel",
      label: "Fashion & Apparel",
      icon: <Shirt size={18} />,
    },
    {
      value: "Electronics & Gadgets",
      label: "Electronics & Gadgets",
      icon: <Laptop size={18} />,
    },
    {
      value: "Bakery & Sweets",
      label: "Bakery & Sweets",
      icon: <Cake size={18} />,
    },
    {
      value: "Café & Beverages",
      label: "Café & Beverages",
      icon: <Coffee size={18} />,
    },
    {
      value: "Fruits & Vegetables",
      label: "Fruits & Vegetables",
      icon: <Apple size={18} />,
    },
    {
      value: "Meat & Seafood",
      label: "Meat & Seafood",
      icon: <Fish size={18} />,
    },
    {
      value: "Pharmacy & Healthcare",
      label: "Pharmacy & Healthcare",
      icon: <Pill size={18} />,
    },
    {
      value: "Books & Stationery",
      label: "Books & Stationery",
      icon: <Book size={18} />,
    },
    {
      value: "Jewelry & Accessories",
      label: "Jewelry & Accessories",
      icon: <Gem size={18} />,
    },
    {
      value: "Home & Furniture",
      label: "Home & Furniture",
      icon: <Sofa size={18} />,
    },
    {
      value: "Sports & Fitness",
      label: "Sports & Fitness",
      icon: <Dumbbell size={18} />,
    },
    {
      value: "Beauty & Personal Care",
      label: "Beauty & Personal Care",
      icon: <Sparkles size={18} />,
    },
    { value: "Toys & Kids", label: "Toys & Kids", icon: <Baby size={18} /> },
    { value: "Pet Supplies", label: "Pet Supplies", icon: <Dog size={18} /> },
    {
      value: "Automobiles & Spares",
      label: "Automobiles & Spares",
      icon: <Car size={18} />,
    },
    {
      value: "Mobile & Accessories",
      label: "Mobile & Accessories",
      icon: <Smartphone size={18} />,
    },
    {
      value: "Computer & IT Services",
      label: "Computer & IT Services",
      icon: <Monitor size={18} />,
    },
    {
      value: "Gift & Handicrafts",
      label: "Gift & Handicrafts",
      icon: <Gift size={18} />,
    },
    {
      value: "Flower & Decoration",
      label: "Flower & Decoration",
      icon: <Flower size={18} />,
    },
    {
      value: "Dairy & Milk Products",
      label: "Dairy & Milk Products",
      icon: <Milk size={18} />,
    },
    {
      value: "Paan & Cigarettes",
      label: "Paan & Cigarettes",
      icon: <Cigarette size={18} />,
    },
    {
      value: "Ice Cream Parlors",
      label: "Ice Cream Parlors",
      icon: <IceCream size={18} />,
    },
    { value: "Food Trucks", label: "Food Trucks", icon: <Truck size={18} /> },
    {
      value: "Salon & Spa",
      label: "Salon & Spa",
      icon: <Scissors size={18} />,
    },
    {
      value: "Repair & Services",
      label: "Repair & Services",
      icon: <Wrench size={18} />,
    },
  ];
  const customSelectStyles = {
    control: (base, state) => ({
      ...base,
      borderRadius: "0.5rem",
      borderColor: state.selectProps.error
        ? "#f87171"
        : state.isFocused
        ? "#9333ea"
        : "#d1d5db",
      boxShadow: state.isFocused ? "0 0 0 2px rgba(139,92,246,0.3)" : "none",
      paddingLeft: "0rem",
      paddingTop: "0.5rem",
      paddingBottom: "0.5rem",
    }),
    option: (base) => ({
      ...base,
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    }),
    singleValue: (base) => ({
      ...base,
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
    }),
  };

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

  const [updatedBannerImages, setUpdatedBannerImages] = useState(
    data?.banner || []
  );
  //Upload Image
  const [uploading, setUploading] = useState(false);
    const [uploadingFiles, setUploadingFiles] = useState([]);
  const [progress, setProgress] = useState(0);
console.log(uploadingFiles)
  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Logo must be under 2MB");
      return;
    }

    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "zap_dine");
    formData.append("folder", "logos");

    try {
      // ✅ Use Axios to track upload progress
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
        formData,
        {
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setProgress(percent);
          },
        }
      );

      const data = res.data;

      if (data.secure_url && data.public_id) {
        const newLogo = {
          url: data.secure_url,
          public_id: data.public_id,
          size: file.size,
        };

        formik.setFieldValue("logo", newLogo);
        toast.success(formik.values.logo ? "Logo updated!" : "Logo uploaded!");
      } else {
        toast.error("Logo upload failed");
      }
    } catch (err) {
      console.error("Cloudinary upload error:", err);
      toast.error("Upload failed");
    } finally {
      // Wait a moment so the user sees the completed bar
      setTimeout(() => {
        setUploading(false);
        setProgress(0);
      }, 600);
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
      deliveryType: "free", // <-- initially "Add Delivery Type"
      deliveryPrice: 0,
      freeDeliveryLimit: 0,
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
      // addressLine2: Yup.string().required("Address2 is required!"),
      city: Yup.string().required("City is required!"),
      state: Yup.string().required("State is required!"),
      pincode: Yup.string()
        .matches(/^[0-9]{6}$/, "Pincode must be 6 digits.")
        .required("Pincode is required!"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be exactly 10 digits.")
        .required("Mobile Number is required!"),

      shopUsername: Yup.string()
        .matches(
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
          "Only lowercase letters, numbers, and dashes allowed (e.g., my-shop123)"
        )
        .min(3, "Shop username must be at least 3 characters.")
        .max(30, "Shop username must be under 30 characters.")
        .required("Shop UserName is required!"),

      upiId: Yup.string()
        .nullable()
        .notRequired()
        .matches(
          /^([6-9]\d{9}@upi|[\w.\-_]{2,256}@[a-zA-Z]{2,64})$/,
          "Enter a valid UPI ID (e.g., 9876543210@upi or name@bank)!"
        ),
      // 🟢 Custom Delivery Validation
      deliveryType: Yup.string().oneOf(["free", "custom"]).required(),
      deliveryPrice: Yup.number().when("deliveryType", {
        is: "custom",
        then: (schema) =>
          schema
            .required("Delivery price is required for custom delivery!")
            .min(1, "Delivery price must be greater than 0!"),
        otherwise: (schema) => schema.notRequired(),
      }),

      freeDeliveryLimit: Yup.number()
        .nullable()
        .notRequired()
        .min(0, "Free delivery limit must be a positive number!"),

      logo: Yup.object({
        url: Yup.string().url().required("Logo is required!"),
        public_id: Yup.string().required("Logo public_id is required!"),
        size: Yup.number()
          .max(2 * 1024 * 1024, "Logo must be less than 2MB..!")
          .required("Logo file size is required!"),
      }),
      banner: Yup.array()
        .min(1, "Atleast 1 banner is required!")
        .max(5, `You can upload up to 5 banners!`),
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
        navigate("/client/My-Shop");
        await fetchPlanAndShop();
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
  function markAllTouched(values) {
    const touched = {};
    Object.keys(values).forEach((key) => {
      const value = values[key];
      if (
        value !== null &&
        typeof value === "object" &&
        !Array.isArray(value)
      ) {
        touched[key] = markAllTouched(value);
      } else if (Array.isArray(value)) {
        touched[key] = value.map((v) =>
          typeof v === "object" ? markAllTouched(v) : true
        );
      } else {
        touched[key] = true;
      }
    });
    return touched;
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      // 🔹 Step 1: Recursively mark all fields (including nested) as touched
      const allTouched = markAllTouched(formik.values);
      await formik.setTouched(allTouched);

      // 🔹 Step 2: Validate entire form
      const errors = await formik.validateForm();

      if (Object.keys(errors).length > 0) {
        // Find the first invalid field key (even nested)
        const firstErrorKey = findFirstErrorKey(errors);

        if (firstErrorKey) {
          const selector = `[name="${firstErrorKey
            .replace(/\./g, "\\.")
            .replace(/\[/g, "\\[")
            .replace(/\]/g, "\\]")}"]`;

          const errorElement = document.querySelector(selector);

          if (errorElement) {
            errorElement.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            errorElement.focus({ preventScroll: true });

            // Highlight the field visually
            errorElement.classList.add("ring-1", "ring-red-400");
            setTimeout(
              () => errorElement.classList.remove("ring-1", "ring-red-400"),
              500
            );
          } else {
            // If field not in DOM (like hidden section), show a toast
            toast.error("Please fill all required fields!");
          }
        }

        return; // Stop submission
      }

      // 🔹 Step 3: Submit form if valid
      await formik.submitForm();
    } catch (err) {
      console.error("Validation error:", err);
    }
  };

  // 🧩 Helper function to get first nested error key
  function findFirstErrorKey(obj, prefix = "") {
    for (const key in obj) {
      const value = obj[key];
      const fullKey = prefix ? `${prefix}.${key}` : key;

      if (typeof value === "string") {
        return fullKey;
      }
      if (typeof value === "object" && value !== null) {
        const nested = findFirstErrorKey(value, fullKey);
        if (nested) return nested;
      }
    }
    return null;
  }
  //Update Session
  const updateFormik = useFormik({
    initialValues: {
      userId: data?.userId || "",
      // Step 1
      shopName: data?.shopName || "",
      type: data?.type || "",
      description: data?.description || "",
      currency: data?.currency || "INR (₹)",
      deliveryType: data?.deliveryType || "",
      deliveryPrice: data?.deliveryPrice || 0,
      freeDeliveryLimit: data?.freeDeliveryLimit || 0,
      upiId: data?.upiId || "",

      // Step 2
      addressLine1: data?.addressLine1 || "",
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
      gst: Yup.number()
        .min(0, "GST cannot be negative!")
        .max(100, "GST cannot exceed 100%!")
        .nullable(),

      addressLine1: Yup.string().required("Address1 is required!"),
      // addressLine2: Yup.string().required("Address2 is required!"),
      city: Yup.string().required("City is required!"),
      state: Yup.string().required("State is required!"),
      pincode: Yup.string()
        .matches(/^[0-9]{6}$/, "Pincode must be 6 digits!")
        .required("Pincode is required!"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be exactly 10 digits!")
        .required("Mobile Number is required!"),

      shopUsername: Yup.string().required("Shop UserName is required!"),
      logo: Yup.object({
        url: Yup.string().url().required("Logo is required!"),
        public_id: Yup.string().required("Logo public_id is required!"),
        size: Yup.number()
          .max(2 * 1024 * 1024, "Logo must be less than 2MB!")
          .required("Logo file size is required!"),
      }),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Updating...");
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

  const [usernameStatus, setUsernameStatus] = useState(null); // null | "checking" | "available" | "taken" | "owned"
  const [existingShopUrl, setExistingShopUrl] = useState("");

  const checkUsername = async () => {
    const username = formik.values?.shopUsername?.trim();

    // ✅ Skip if empty or too short
    if (!username || username.length < 3) {
      setUsernameStatus(null);
      return;
    }

    // ✅ Skip checking if username hasn't changed (for edit mode)
    if (username === user?.shopUsername) {
      setUsernameStatus(null); // don’t show any status if same as original
      setExistingShopUrl("");
      return;
    }

    setUsernameStatus("checking");
    try {
      const res = await axios.get(
        `${backendUrl}/api/shop/check-username/${username}`,
        { withCredentials: true }
      );
      if (res.data.available) {
        // setUsernameStatus("available");
        setUsernameStatus(res.data.message);
      } else if (res.data.ownedByUser) {
        setUsernameStatus(res.data.message);

        setExistingShopUrl(`https://onlineshop4u.in/${username}`);
      } else {
        setUsernameStatus(res.data.message);
      }
    } catch (error) {
      setUsernameStatus("taken");
      setExistingShopUrl("");
    }
  };
  // debounce the API call (500ms delay after stop typing)
  const debouncedCheckUsername = debounce(checkUsername, 500);

  useEffect(() => {
    if (formik.values.shopUsername) {
      debouncedCheckUsername(formik.values.shopUsername.toLowerCase());
    } else {
      setUsernameStatus(null);
    }
  }, [formik.values?.shopUsername]);
  const [pincodeOptions, setPincodeOptions] = useState([]);
  const [loadingPincode, setLoadingPincode] = useState(false);

  // Fetch pincodes when city changes
  useEffect(() => {
    const fetchPincodes = async () => {
      if (formik.values.city) {
        try {
          setLoadingPincode(true);
          const res = await axios.get(
            `https://api.postalpincode.in/postoffice/${formik.values.city}`
          );

          const data = res.data?.[0]?.PostOffice || [];
          const options = data.map((po) => ({
            value: po.Pincode,
            label: `${po.Pincode} (${po.Name})`,
          }));

          setPincodeOptions(options);
        } catch (err) {
          console.error("Error fetching pincodes", err);
          setPincodeOptions([]);
        } finally {
          setLoadingPincode(false);
        }
      } else {
        setPincodeOptions([]);
      }
    };

    fetchPincodes();
  }, [formik.values.city]);
  return (
    <>
      {OpenForm && (
        <motion className="shop_form_container fixed inset-0 bg-white flex items-center justify-center z-[1000]">
          <motion className="bg-white mx-auto p-1 sm:p-8 w-full max-w-8xl sm:shadow-2xl overflow-y-auto min-h-[100vh] relative ">
            {/* Header */}
            <motion className="flex justify-between items-center mb-6">
              <h2 className="text-[1.4rem] md:text-3xl font-bold text-gray-800">
                Add Your <span className="text-purple-600">Shop Info</span>
              </h2>
              <motion.button
                whileHover={{ x: -3, scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setOpenForm(false)}
                className="fixed sm:top-25 top-23 right-3 md:right-10 flex items-center gap-2 px-3 py-1
                            rounded-sm bg-white shadow-md border border-gray-200
                            text-gray-700 font-medium hover:bg-gradient-to-r hover:from-red-500 hover:to-red-600 
                            hover:text-white hover:shadow-lg transition-all duration-300 z-[999]"
              >
                <span>Back</span>
                <FaArrowRight className=" text-lg" />
              </motion.button>
            </motion>

            {/* Form */}
            <form
              className="form space-y-5 max-w-6xl"
              onSubmit={handleFormSubmit}
            >
              {/* Section: Basic Details */}
              <div>
                <h3 className="font-semibold text-xl mb-2 text-gray-700">
                  🏪 Basic Shop Details
                </h3>

                <div className="grid md:grid-cols-2 sm:gap-6 gap-10">
                  {/* Shop Name */}
                  <div className="relative">
                    <span className="absolute left-3 top-7 -translate-y-1/2 text-gray-400">
                      🏷️
                    </span>
                    <input
                      type="text"
                      name="shopName"
                      value={formik.values.shopName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder=" "
                      className={`peer w-full pl-10 pr-3 pt-5 pb-2 rounded-sm text-gray-700 border outline-none transition
          ${
            formik.touched.shopName && formik.errors.shopName
              ? "border-red-500 focus:border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
          }`}
                    />
                    <label
                      htmlFor="shopName"
                      className="absolute left-10 top-0 text-gray-400 text-sm transition-all
          peer-placeholder-shown:top-7 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base
          peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-600"
                    >
                      Shop Name *
                    </label>
                    {formik.touched.shopName && formik.errors.shopName && (
                      <p className="text-red-500 text-sm mt-1 absolute right-1 bottom-0">
                        {formik.errors.shopName}
                      </p>
                    )}
                  </div>

                  {/* Shop Type */}
                  <div className="relative">
                    <Select
                      options={shopTypeOptions}
                      className="rounded-sm z-[1005] bg-white"
                      value={
                        shopTypeOptions.find(
                          (opt) => opt.value === formik.values.type
                        ) || {
                          value: formik.values.type,
                          label: formik.values.type || "Select your Shop Type",
                        }
                      }
                      onChange={(selected) =>
                        formik.setFieldValue("type", selected.value)
                      }
                      onInputChange={(inputValue, actionMeta) => {
                        if (actionMeta.action === "input-change") {
                          formik.setFieldValue("type", inputValue);
                        }
                      }}
                      placeholder="Select or enter shop type *"
                      isSearchable
                      isClearable
                      styles={customSelectStyles}
                      formatOptionLabel={(option) => (
                        <div className="flex items-center gap-2">
                          <span>{option.icon || "🏷️"}</span>
                          <span>{option.label}</span>
                        </div>
                      )}
                      error={formik.touched.type && formik.errors.type}
                    />
                    <label
                      htmlFor="type"
                      className="absolute left-1 -top-5 text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
        peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-600"
                    >
                      What Type of Shop Are You? *
                    </label>
                    {formik.touched.type && formik.errors.type && (
                      <p className="text-red-500 text-sm mt-1 absolute bottom-0 right-10">
                        {formik.errors.type}
                      </p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="relative mt-6">
                  <span className="absolute left-3 top-5 text-gray-400">
                    📝
                  </span>
                  <textarea
                    name="description"
                    id="description"
                    rows={5}
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder=" "
                    className={`peer text-gray-700  w-full pl-10 pr-3 pt-5 pb-2 rounded-sm border outline-none transition resize-none
        ${
          formik.touched.description && formik.errors.description
            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
        }`}
                  />
                  {/* Absolute Generate button inside textarea */}
                  {/* <div className="absolute top-2 right-4">
                 
                    <AIGenerateButton
                      backendUrl={backendUrl} 
                      formik={formik} 
                      fieldName="type" 
                      apiEndpoint="generate-shop-description" 
                    />
                  </div> */}
                  <label
                    htmlFor="description"
                    className="absolute left-10 top-0 text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
        peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-600"
                  >
                    Shop Description *
                  </label>
                  {formik.touched.description && formik.errors.description && (
                    <p className="text-red-500 text-sm mt-1 absolute right-1 bottom-2">
                      {formik.errors.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Section: Address & Contact */}
              <div>
                <h3 className="font-semibold text-xl mb-2 text-gray-700">
                  📍 Address & Contact
                </h3>

                {/* State & City */}
                <div className="grid md:grid-cols-2 gap-6 mt-2">
                  {/* Address Line 1 */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      🏠
                    </span>
                    <input
                      type="text"
                      name="addressLine1"
                      value={formik.values.addressLine1}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder=" "
                      className={`peer text-gray-700 w-full pl-10 pr-3 pt-5 pb-2 rounded-sm border outline-none transition
        ${
          formik.touched.addressLine1 && formik.errors.addressLine1
            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
        }`}
                    />
                    <label
                      htmlFor="addressLine1"
                      className="absolute left-10 top-1 text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
        peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
        peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-600"
                    >
                      Address Line 1 *
                    </label>
                    {formik.touched.addressLine1 &&
                      formik.errors.addressLine1 && (
                        <p className="text-red-500 text-sm mt-1 absolute right-1 bottom-0">
                          {formik.errors.addressLine1}
                        </p>
                      )}
                  </div>
                  {/* State Dropdown */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-[1000]">
                      🌐
                    </span>
                    <Select
                      options={State.getStatesOfCountry("IN").map((s) => ({
                        value: s.isoCode,
                        label: s.name,
                      }))}
                      name="state"
                      value={
                        State.getStatesOfCountry("IN")
                          .map((s) => ({ value: s.isoCode, label: s.name }))
                          .find((opt) => opt.label === formik.values.state) ||
                        null
                      }
                      onChange={(option) => {
                        formik.setFieldValue("state", option.label);
                        formik.setFieldValue("city", ""); // reset city when state changes
                      }}
                      onBlur={() => formik.setFieldTouched("state", true)}
                      placeholder="Select State"
                      className="w-full z-[999]"
                      styles={{
                        control: (base, state) => ({
                          ...base,
                          borderRadius: "0.5rem",
                          padding: "0.5rem",
                          paddingLeft: "1.5rem",

                          borderColor:
                            formik.touched.state && formik.errors.state
                              ? "red"
                              : state.isFocused
                              ? "#9333ea"
                              : "#d1d5db",
                          boxShadow: state.isFocused
                            ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
                            : "none",
                        }),
                      }}
                    />
                    {formik.touched.state && formik.errors.state && (
                      <p className="text-red-500 text-sm mt-1 absolute right-1 -bottom-5">
                        {formik.errors.state}
                      </p>
                    )}
                  </div>

                  {/* City Dropdown */}
                  <div className="relative z-[2]">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-[1000]">
                      🏙️
                    </span>
                    <Select
                      options={
                        formik.values.state
                          ? City.getCitiesOfState(
                              "IN",
                              State.getStatesOfCountry("IN").find(
                                (s) => s.name === formik.values.state
                              )?.isoCode
                            ).map((c) => ({ value: c.name, label: c.name }))
                          : []
                      }
                      name="city"
                      value={
                        formik.values.city
                          ? {
                              value: formik.values.city,
                              label: formik.values.city,
                            }
                          : null
                      }
                      onChange={(option) =>
                        formik.setFieldValue("city", option.value)
                      }
                      onBlur={() => formik.setFieldTouched("city", true)}
                      placeholder="Select City"
                      className="w-full z-[999] bg-white"
                      styles={{
                        control: (base, state) => ({
                          ...base,
                          borderRadius: "0.5rem",
                          padding: "0.5rem",
                          paddingLeft: "1.5rem",
                          zIndex: "5",
                          borderColor:
                            formik.touched.city && formik.errors.city
                              ? "red"
                              : state.isFocused
                              ? "#9333ea"
                              : "#d1d5db",
                          boxShadow: state.isFocused
                            ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
                            : "none",
                        }),
                      }}
                    />
                    {formik.touched.city && formik.errors.city && (
                      <p className="text-red-500 text-sm mt-1 absolute right-1 -bottom-0 z-[10]">
                        {formik.errors.city}
                      </p>
                    )}
                  </div>
                  {/* Pincode */}
                  <div className="relative z-[1]">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-[1000]">
                      📮
                    </span>

                    {pincodeOptions.length > 0 ? (
                      // ✅ Dropdown + manual entry allowed
                      <CreatableSelect
                        options={pincodeOptions}
                        name="pincode"
                        isLoading={loadingPincode}
                        value={
                          formik.values.pincode
                            ? {
                                value: formik.values.pincode,
                                label: formik.values.pincode,
                              }
                            : null
                        }
                        onChange={(option) =>
                          formik.setFieldValue("pincode", option?.value || "")
                        }
                        onBlur={() => formik.setFieldTouched("pincode", true)}
                        placeholder="Select or enter Pincode"
                        isDisabled={!formik.values.city}
                        className="z-[999]"
                        styles={{
                          control: (base, state) => ({
                            ...base,
                            borderRadius: "0.5rem",
                            padding: "0.5rem",
                            paddingLeft: "1.5rem",
                            zIndex: "5",
                            borderColor:
                              formik.touched.pincode && formik.errors.pincode
                                ? "red"
                                : state.isFocused
                                ? "#9333ea"
                                : "#d1d5db",
                            boxShadow: state.isFocused
                              ? "0 0 0 1px rgba(147, 51, 234, 0.3)"
                              : "none",
                          }),
                        }}
                      />
                    ) : (
                      // ✅ Regular text input if no options from API
                      <input
                        type="text"
                        name="pincode"
                        value={formik.values.pincode}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter Pincode"
                        disabled={!formik.values.city}
                        className={`w-full border rounded-md outline-none pl-10 pr-3 pt-4 pb-3 ${
                          formik.touched.pincode && formik.errors.pincode
                            ? "border-red-500"
                            : "border-gray-300"
                        }`}
                      />
                    )}

                    {formik.touched.pincode && formik.errors.pincode && (
                      <p className="text-red-500 text-sm mt-1 absolute right-1 bottom-0">
                        {formik.errors.pincode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="relative mt-6">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    📞
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder=" "
                    className={`peer text-gray-700 w-full pl-10 pr-3 pt-5 pb-2 rounded-sm border outline-none transition
        ${
          formik.touched.phone && formik.errors.phone
            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
        }`}
                  />
                  <label
                    htmlFor="phone"
                    className="absolute left-10 top-2 text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
        peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
        peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-600"
                  >
                    Mobile Number *
                  </label>
                  {formik.touched.phone && formik.errors.phone && (
                    <p className="text-red-500 text-sm mt-1 absolute right-1 bottom-0">
                      {formik.errors.phone}
                    </p>
                  )}
                </div>

                {/* Google Map URL */}
                <div className="relative mt-6">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    🗺️
                  </span>
                  <input
                    type="url"
                    name="mapUrl"
                    value={formik.values.mapUrl}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder=" "
                    className={`peer text-gray-700 w-full pl-10 pr-3 pt-5 pb-2 rounded-sm border outline-none transition
        ${
          formik.touched.mapUrl && formik.errors.mapUrl
            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
        }`}
                  />
                  <label
                    htmlFor="mapUrl"
                    className="absolute left-10 top-2 text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
        peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
        peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-600"
                  >
                    Google Map URL (Optional)
                  </label>
                  {formik.touched.mapUrl && formik.errors.mapUrl && (
                    <p className="text-red-500 text-sm mt-1">
                      {formik.errors.mapUrl}
                    </p>
                  )}
                </div>
              </div>

              {/* Section: Social Links */}
              <div>
                <h3 className="font-semibold text-xl mb-5 text-gray-700">
                  🌐 Social Link{" "}
                  <span className="text-gray-400 font-normal text-sm">
                    (Optional)
                  </span>
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {socialInputs.map((field) => (
                    <div key={field.name} className="relative">
                      <div className="icon absolute top-3 left-2">
                        {field.icon}
                      </div>

                      <input
                        type="text"
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formik.values[field.name]}
                        onChange={formik.handleChange}
                        className="peer text-gray-700 w-full pl-10 pr-3 py-3 rounded-sm border border-gray-300 
                  outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Section: Branding */}
              <div>
                <h3 className="font-semibold text-xl mb-5 text-gray-700">
                  🎨 Branding
                </h3>

                {/* -------------------- Shop Username Field -------------------- */}
                <div className="relative mb-6">
                  {/* Label */}
                  <label
                    htmlFor="shopUsername"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Shop URL <span className="text-red-500">*</span>
                  </label>

                  {/* Input Wrapper */}
                  <div className="relative">
                    {/* Left Icon */}
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                      🔗
                    </span>

                    {/* Username Input */}
                    <input
                      id="shopUsername"
                      type="text"
                      name="shopUsername"
                      placeholder="Enter your unique shop username"
                      value={formik.values.shopUsername}
                      onChange={(e) => {
                        let value = e.target.value.toLowerCase();
                        value = value.replace(/[^a-z0-9-]/g, ""); // Allow only letters, numbers & hyphens
                        value = value.replace(/--+/g, "-"); // Prevent multiple consecutive hyphens
                        formik.setFieldValue("shopUsername", value);
                      }}
                      onBlur={(e) => {
                        formik.handleBlur(e);
                        checkUsername(); // Trigger availability check
                      }}
                      className={`peer w-full pl-10 pr-28 py-3 rounded-sm border outline-none text-gray-700 transition duration-200 focus:ring-2
        ${
          formik.touched.shopUsername && formik.errors.shopUsername
            ? "border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
        }`}
                    />

                    {/* Status Indicator (Right Side) */}
                    {usernameStatus === "checking" && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm flex items-center gap-1">
                        <span className="animate-spin">⏳</span>
                        Checking...
                      </div>
                    )}

                    {usernameStatus === "✅ Shop URL is available!" && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 text-sm font-medium flex items-center gap-1">
                        {usernameStatus}
                      </div>
                    )}

                    {usernameStatus ===
                      "⚠️ This shop URL is already taken!" && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 text-sm font-medium flex items-center gap-1">
                        {usernameStatus}
                      </div>
                    )}

                    {usernameStatus === "🔒 You already own this shop URL!" && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 text-sm font-medium flex items-center gap-1">
                        🔗 {usernameStatus}
                      </div>
                    )}
                    {/* Validation Error */}
                    {formik.touched.shopUsername &&
                      formik.errors.shopUsername && (
                        <p className="text-red-500 text-sm mt-1 absolute right-3 bottom-1">
                          {formik.errors.shopUsername}
                        </p>
                      )}
                  </div>

                  {/* Live URL Preview */}
                  <div className="mt-2 text-sm text-gray-600">
                    Live Shop URL:{" "}
                    <a
                      href={`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${
                        formik.values.shopUsername
                      }`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {import.meta.env.VITE_APP_FRONTEND_API_URL}/
                      {formik.values.shopUsername || "---"}
                    </a>
                  </div>

                  {/* Owned Shop Info Box */}
                  {usernameStatus === "🔒 You already own this shop URL!" && (
                    <div className="mt-3 text-sm text-blue-700 bg-blue-50 border border-blue-200 px-4 py-2 rounded-sm">
                      <span className="font-medium">
                        You already own this shop —{" "}
                      </span>
                      <a
                        href={`${import.meta.env.VITE_APP_FRONTEND_API_URL}/${
                          formik.values.shopUsername
                        }`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-blue-900"
                      >
                        View your shop
                      </a>
                    </div>
                  )}
                </div>
                {/* 🆕 UPI ID Input */}
                <div className="relative mb-6">
                  <input
                    type="text"
                    name="upiId"
                    placeholder=""
                    value={formik.values.upiId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`peer text-gray-700 w-full pl-10 pr-3 py-3 rounded-sm border outline-none transition
        ${
          formik.touched.upiId && formik.errors.upiId
            ? "border-red-500 focus:border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:border-purple-600 focus:ring-purple-200"
        }`}
                  />
                  <span className="absolute left-3 top-6 -translate-y-1/2 text-gray-400">
                    💳
                  </span>
                  <label
                    htmlFor="upiId"
                    className="absolute left-10 top-0 text-gray-400 text-sm transition-all
        peer-placeholder-shown:top-2 peer-placeholder-shown:translate-y-0
        peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
        peer-focus:top-0 peer-focus:text-sm peer-focus:text-purple-600"
                  >
                    UPI ID
                  </label>
                  {formik.touched.upiId && formik.errors.upiId && (
                    <p className="text-red-500 text-sm mt-1 absolute right-2 bottom-0">
                      {formik.errors.upiId}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Example: <span className="font-mono">shopowner@upi</span>
                  </p>
                </div>

                {/* Delivery Charges */}
                <DeliveryOptions formik={formik} />

                {/* ===============================
     🖼️ Banner + Logo Upload Section
   =============================== */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-3">
                  {/* Banner Upload (Left on large screens, Top on mobile) */}

                  {/* Logo Upload (Right on large screens, Bottom on mobile) */}
                  <div className="">
                    <div className="sm:my-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Shop Logo
                      </label>

                      {/* ✅ Responsive wrapper */}
                      <div className=" h-[120px] grid grid-cols-2 w-full gap-2">
                        {/* Upload Box */}
                        <div
                          className="
            flex flex-col items-center justify-center 
            border-2 border-dashed border-gray-300 
            rounded-sm p-4 sm:p-6 text-gray-500 
            cursor-pointer hover:border-purple-500 transition
            w-35 sm:w-32 max-h-[120px]
          "
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (e.dataTransfer.files.length > 0) {
                              handleLogoUpload({
                                target: { files: [e.dataTransfer.files[0]] },
                              });
                            }
                          }}
                        >
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden"
                            id="logoUpload"
                          />
                          <label
                            htmlFor="logoUpload"
                            className="flex flex-col items-center justify-center"
                          >
                            <span className="text-3xl sm:text-4xl">📂</span>
                            <span className="mt-1 text-xs sm:text-sm text-center">
                              Tap or Drop Logo
                            </span>
                          </label>
                        </div>

                        {/* Preview Box */}
                        <div
                          className="
            flex-1 border border-gray-300 rounded-sm p-3 sm:p-2 
            flex items-center justify-center sm:justify-start bg-gray-50 max-h-[120px]
          "
                        >
                          <div className="relative flex items-center justify-center sm:justify-start w-full h-full">
                            {/* Upload progress bar */}
                            {uploading && (
                              <div className="absolute bottom-2 left-2 right-2 px-2">
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                  <div
                                    className="
          bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-600 
          h-2 rounded-full 
          transition-[width] duration-500 ease-in-out
          animate-gradient-x
        "
                                    style={{ width: `${progress}%` }}
                                  />
                                </div>
                              </div>
                            )}

                            {/* Show logo preview */}
                            {formik.values.logo?.url ? (
                              <div className="relative w-[100%] h-[100%] sm:w-full sm:h-full   overflow-hidden max-h-[120px] mx-auto justify-center flex">
                                <img
                                  src={formik.values.logo.url}
                                  alt="logo"
                                  className="w-auto object-contain rounded-md"
                                />
                                <button
                                  type="button"
                                  className="
                    absolute top-0 right-0 bg-red-500 
                    text-white rounded-sm px-1 text-xs sm:text-sm
                  "
                                  onClick={() =>
                                    formik.setFieldValue("logo", {
                                      url: "",
                                      public_id: "",
                                      size: 0,
                                    })
                                  }
                                >
                                  ✕
                                </button>
                              </div>
                            ) : (
                              <span className="text-gray-400 text-sm sm:text-base text-center justify-center flex place-items-center w-full">
                                Logo Not Found!
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 block grid-cols-2 col-span-2">
                          Note : Logo must be under 2MB!.
                        </p>
                      </div>

                      {/* Error Message */}
                      {formik.touched.logo && formik.errors.logo?.url && (
                        <p className="text-red-500 text-sm sm:mt-8">
                          {formik.errors.logo.url}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <UploadBanners
                      formik={formik}
                      ShopEditFormToggle={ShopEditFormToggle}
                      updatedBannerImages={updatedBannerImages}
                      setUpdatedBannerImages={setUpdatedBannerImages}
                      uploadingFiles={uploadingFiles} setUploadingFiles={setUploadingFiles}
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="flex sm:justify-end justify-between w-[100%] mx-auto sm:gap-15  sm:mr-1">
                <button
                  type="button"
                  className="bg-gradient-to-r flex justify-center place-items-center gap-3 from-gray-600 to-gray-700 text-white px-8 py-2 rounded-sm shadow-lg hover:from-gray-700 hover:to-gray-800 transition"
                  onClick={() => setOpenForm(false)}
                >
                  <ImCancelCircle /> Cancel
                </button>

             
                <button
                  type="submit"
                  disabled={uploading || uploadingFiles.length>0}
                  className={`flex justify-center items-center gap-3 px-8 py-2 rounded-sm shadow-lg text-white transition 
        ${
          uploading || uploadingFiles.length>0
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800"
        }`}
                >
                  {uploading || uploadingFiles.length>0 ? (
                    <>
                      <FaSpinner className="animate-spin text-white" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Save
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion>
        </motion>
      )}
      {ShopEditFormToggle && (
        <motion className="shop_form_container fixed inset-0 bg-white flex items-center justify-center z-[1000]">
          <UpdateShopForm
            updateFormik={updateFormik}
            setOpenForm={setOpenForm}
            ShopEditFormToggle={ShopEditFormToggle}
            setShopEditFormToggle={setShopEditFormToggle}
          />
        </motion>
      )}
    </>
  );
};

export default AddShopForm;
