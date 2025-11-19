import React, { useState, useEffect, useContext } from "react";
import { SketchPicker } from "react-color";
import Select from "react-select";
import { Heart, ShoppingCart, Eye, X, Save } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import { RxUpdate } from "react-icons/rx";

// ✅ Font imports
import "@fontsource/poppins";
import "@fontsource/roboto";
import "@fontsource/montserrat";
import "@fontsource/lato";
import "@fontsource/open-sans";
import "@fontsource/playfair-display";
import "@fontsource/merriweather";
import "@fontsource/raleway";
import { AppContext } from "../../../../../../Context/Global_Context";
import toast from "react-hot-toast";

// Font & Unit options
const fontOptions = [
  { value: "Poppins", label: "Poppins" },
  { value: "Roboto", label: "Roboto" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Lato", label: "Lato" },
  { value: "Open Sans", label: "Open Sans" },
  { value: "Playfair Display", label: "Playfair Display" },
  { value: "Merriweather", label: "Merriweather" },
  { value: "Raleway", label: "Raleway" },
];

const fontWeightOptions = [
  { value: 400, label: "Regular (400)" },
  { value: 500, label: "Medium (500)" },
  { value: 600, label: "Semi-Bold (600)" },
  { value: 700, label: "Bold (700)" },
];

const unitOptions = [
  { value: "px", label: "px" },
  { value: "%", label: "%" },
  { value: "rem", label: "rem" },
];

const DynamicNavbar = () => {
  const { shop } = useOutletContext();
  let { backendUrl } = useContext(AppContext);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  let[toggleUpdateButton , setToggleUpdateButton]=useState(false)

const formik = useFormik({
  initialValues: {
    userId: shop[0]?.userId || "",
    shopId: shop[0]?._id || "",
    shopUsername:shop[0]?.shopUsername,
    backgroundColor: "#ffffff",
    textColor: "#000000",
    fontSize: 14,
    fontFamily: "Poppins",
    fontWeight: 400,
    iconColor: "#000000",
    logoWidth: 40,
    logoHeight: 40,
    logoRadius: 10,
    logoUnit: "px",
    showShopInfo: true,
    paddingVertical: 5,
    paddingHorizontal: 10,
    menuItems: ["Home", "About", "Contact"],
  },

  validationSchema: Yup.object({
    fontSize: Yup.number().min(10).max(40),
    logoWidth: Yup.number().min(1).max(300),
    logoHeight: Yup.number().min(1).max(300),
    paddingVertical: Yup.number().min(0).max(100),
    paddingHorizontal: Yup.number().min(0).max(200),
  }),

  onSubmit: async (values) => {
    setLoading(true);
    try {
      const payload = {
        userId: shop[0]?.userId,
        shopId: shop[0]?._id,
        shopUsername:shop[0]?.shopUsername,
        navbarStyle: values,
      };

      if (toggleUpdateButton) {
        // ✅ Update existing theme
        await axios.put(`${backendUrl}/api/theme/navbar/update`, payload);
        toast.success("✅ Theme updated successfully!");
      } else {
        // ✅ Create new theme
        await axios.post(`${backendUrl}/api/theme/navbar`, payload);
        toast.success("✅ Theme saved successfully!");
        setToggleUpdateButton(true);
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to save or update theme");
    } finally {
      setLoading(false);
    }
  },
});

const values = formik.values;

// ✅ Fetch saved theme once shopId is available
useEffect(() => {
  const fetchTheme = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/theme/navbar/${shop[0]?._id}`);
      if (res.data?.navbarStyle) {
        formik.setValues(res.data.navbarStyle);
        setToggleUpdateButton(true);
      }
    } catch (err) {
      console.log("No saved theme found for this shop.");
      setToggleUpdateButton(false);
    }
  };

  if (shop[0]?._id) fetchTheme();
}, [shop]);


  return (
    <div className="p-0 h-full mx-auto font-sans relative">
      {/* --- Customization Form --- */}
      {!showPreview && (
        <>
          {/* Header */}
          <div className="flex justify-between items-center mb-0">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              🎨 Advanced Navbar Customizer
            </h2>
            <div className="flex fixed mt-5 right-8 gap-3 z-50">
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center gap-2 bg-white text-indigo-600  px-5 py-2 rounded-sm shadow hover:text-indigo-700 transition-all"
              >
                <Eye size={18} /> Preview
              </button>
            </div>
          </div>
          <form className="bg-white px-2 py-6 flex flex-col gap-10 ">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Colors */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Navbar Background
                </label>
                <SketchPicker
                  color={values.backgroundColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("backgroundColor", c.hex)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Text Color</label>
                <SketchPicker
                  color={values.textColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("textColor", c.hex)
                  }
                />
              </div>
              {/* 🆕 Hover Text Color */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Hover Text Color
                </label>
                <SketchPicker
                  color={values.hoverTextColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("hoverTextColor", c.hex)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Icon Color</label>
                <SketchPicker
                  color={values.iconColor}
                  onChangeComplete={(c) =>
                    formik.setFieldValue("iconColor", c.hex)
                  }
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Font Controls */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Font Family</label>
                <Select
                  options={fontOptions}
                  value={fontOptions.find((f) => f.value === values.fontFamily)}
                  onChange={(opt) =>
                    formik.setFieldValue("fontFamily", opt.value)
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Font Weight</label>
                <Select
                  options={fontWeightOptions}
                  value={fontWeightOptions.find(
                    (f) => f.value === values.fontWeight
                  )}
                  onChange={(opt) =>
                    formik.setFieldValue("fontWeight", opt.value)
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Font Size</label>
                <input
                  type="range"
                  min="12"
                  max="40"
                  value={values.fontSize}
                  onChange={(e) =>
                    formik.setFieldValue("fontSize", parseInt(e.target.value))
                  }
                  className="w-full accent-blue-500"
                />
                <p className="text-sm text-gray-500">{values.fontSize}px</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Logo Width (always px) */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Logo Width (px)
                </label>
                <input
                  type="number"
                  min="1"
                  max="300"
                  value={values.logoWidth}
                  onChange={(e) =>
                    formik.setFieldValue("logoWidth", parseInt(e.target.value))
                  }
                  className="w-full border border-gray-300 rounded-md p-2"
                />
              </div>

              {/* Logo Height (always px) */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Logo Height (px)
                </label>
                <input
                  type="number"
                  min="1"
                  max="300"
                  value={values.logoHeight}
                  onChange={(e) =>
                    formik.setFieldValue("logoHeight", parseInt(e.target.value))
                  }
                  className="w-full border border-gray-300 rounded-md p-2"
                />
              </div>

              {/* Logo Border Radius (unit-selectable) */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Logo Border Radius
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={values.logoRadius}
                    onChange={(e) =>
                      formik.setFieldValue(
                        "logoRadius",
                        parseInt(e.target.value)
                      )
                    }
                    className="w-full accent-blue-500"
                  />
                  <span className="text-sm text-gray-500 w-10 text-right">
                    {values.logoRadius}
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  {values.logoRadius}
                  {values.logoUnit}
                </p>
              </div>

              {/* Unit selector (only for border radius) */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">Radius Unit</label>
                <Select
                  options={unitOptions}
                  value={unitOptions.find((u) => u.value === values.logoUnit)}
                  onChange={(opt) =>
                    formik.setFieldValue("logoUnit", opt.value)
                  }
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {/* Padding Controls */}
              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Vertical Padding
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={values.paddingVertical}
                  onChange={(e) =>
                    formik.setFieldValue(
                      "paddingVertical",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full border border-gray-300 rounded-md p-2"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-gray-700 font-medium">
                  Horizontal Padding
                </label>
                <input
                  type="number"
                  min="0"
                  max="200"
                  value={values.paddingHorizontal}
                  onChange={(e) =>
                    formik.setFieldValue(
                      "paddingHorizontal",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full border border-gray-300 rounded-md p-2"
                />
              </div>
            </div>

            {/* 🏪 Show Shop Info Toggle */}
            <div className="flex  flex-col items-start">
              <div className="flex gap-5 items-center justify-between border border-gray-200 rounded-lg px-0 py-3 hover:bg-gray-50 transition">
                <label className="text-gray-700 font-medium">
                  Show Shop Info
                </label>
                <input
                  type="checkbox"
                  checked={values.showShopInfo}
                  onChange={(e) =>
                    formik.setFieldValue("showShopInfo", e.target.checked)
                  }
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
              </div>
              {/* --- Mini Live Preview --- */}
              <div className="mt-0 bg-gray-50 border border-gray-200 shadow-inner">
                <h3 className="text-gray-800 font-semibold mb-3 flex items-center gap-2">
                  Info Preview 👁️
                </h3>

                <div
                  className="flex flex-row items-center place-items-center justify-center text-center transition-all duration-300"
                  style={{
                    fontFamily: values.fontFamily,
                    fontSize: `${values.fontSize}px`,
                    fontWeight: values.fontWeight,
                  }}
                >
                  {/* Logo + Shop Info */}
                  <div className="flex flex-row items-center place-items-center justify-center gap-2">
                    <img
                      src={
                        shop[0]?.logo?.url || "https://via.placeholder.com/100"
                      }
                      alt="Logo"
                      style={{
                        width: `${values.logoWidth}px`, // ✅ always px
                        height: `${values.logoHeight}px`, // ✅ always px
                        borderRadius: `${values.logoRadius}${values.logoUnit}`, // ✅ dynamic unit
                        objectFit: "cover",
                      }}
                    />
                    {values.showShopInfo && (
                      <div className="mt-2 leading-tight flex flex-col justify-center place-items-start">
                        <h1 className="font-semibold text-base">
                          {shop[0]?.shopName || "My Shop"}
                        </h1>
                        <p className="text-xs text-gray-600">
                          {shop[0]?.type || "Store"}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="action grid-cols-3 col-span-3 items-end place-content-end place-items-end">
              <button
                onClick={formik.handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-sm shadow hover:bg-green-700 transition-all"
              >
                {loading ? (
                  "Saving..."
                ) : (
                  <>
             {toggleUpdateButton ? (
  <>
    <RxUpdate size={18} /> Update
  </>
) : (
  <>
    <Save size={18} /> Save
  </>
)}

                  
                  </>
                )}
              </button>
            </div>
          </form>
        </>
      )}

      {/* --- Preview Modal --- */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            className="absolute  inset-0 flex justify-center place-items-center items-center bg-orange-200 z-50 h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPreview(false)}
          >
               {/* Close */}
              <button
                onClick={() => setShowPreview(false)}
                className="absolute top-0 right-0 bg-red-400 hover:bg-gray-200 hover:text-red-400 text-white rounded-none p-1 shadow transition"
              >
                <X size={18} />
              </button>
            <motion.div
              className="relative bg-white w-[95%] md:w-[95%] overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
           

              {/* Navbar Preview */}
              <div
                className="transition-all duration-300"
                style={{
                  backgroundColor: values.backgroundColor,
                  color: values.textColor,
                  fontFamily: values.fontFamily,
                  fontSize: `${values.fontSize}px`,
                  fontWeight: values.fontWeight,
                  padding: `${values.paddingVertical}px ${values.paddingHorizontal}px`,
                }}
              >
                <div className="flex justify-between items-center flex-wrap">
                  {/* Left */}
                  <div className="flex items-center gap-3">
                    <img
                      src={shop[0]?.logo?.url || ""}
                      alt="Logo"
                      style={{
                        width: `${values.logoWidth}px`, // ✅ always px
                        height: `${values.logoHeight}px`, // ✅ always px
                        borderRadius: `${values.logoRadius}${values.logoUnit}`, // ✅
                      }}
                      className="object-cover"
                    />
                    {values.showShopInfo && (
                      <div>
                        <h1>{shop[0]?.shopName || "My Shop"}</h1>
                        <p className="text-xs opacity-75">
                          {shop[0]?.type || "Store"}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Center */}
                  <div className="flex gap-6">
                    {values.menuItems.map((item, i) => (
                      <span key={i}>{item}</span>
                    ))}
                  </div>

                  {/* Right */}
                  <div className="flex items-center gap-4">
                    <Heart color={values.iconColor} size={22} />
                    <ShoppingCart color={values.iconColor} size={22} />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DynamicNavbar;
