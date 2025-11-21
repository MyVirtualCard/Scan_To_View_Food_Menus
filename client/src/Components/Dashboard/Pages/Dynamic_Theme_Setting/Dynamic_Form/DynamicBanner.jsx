import React, { useState, useContext, useEffect ,useRef} from "react";
import { Link, useOutletContext } from "react-router-dom";
import { AppContext } from "../../../../../../Context/Global_Context";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { Eye, Save, Plus, Trash2, MapPin } from "lucide-react";
import Select from "react-select";
import { motion } from "framer-motion";
const fontOptions = [
  "Poppins", "Roboto", "Montserrat", "Lato", "Open Sans",
  "Raleway", "Playfair Display", "Merriweather", "Nunito",
  "Inter", "Oswald", "Quicksand", "Kanit", "Josefin Sans",
  "Rubik", "Ubuntu", "PT Sans", "Heebo", "DM Sans", "Exo 2",
].map((f) => ({ label: f, value: f }));

const inputClass =
  "w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-300 outline-none transition";

const DynamicBanner = () => {
  const { shop } = useOutletContext();
  const { backendUrl } = useContext(AppContext);

  const [banners, setBanners] = useState(shop?.[0]?.banner || []);
  const [selectedBannerIndex, setSelectedBannerIndex] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const[singleBannerData,setSingleBannerData]=useState(null)
  const [selectedBanner, setSelectedBanner] = useState(null); // single banner user is editing
  let[reload,setReload]=useState(false);
  let[DesktopView,setDesktopView]=useState(true);
    let[MobileView,setMobileView]=useState(false);
const [positionUpdated, setPositionUpdated] = useState(false);

let[deviceType,setDeviceType]=useState('iphone-14')

  const shopId = shop?.[0]?._id;
  const userId = shop?.[0]?.userId;
  const shopUsername=shop[0]?.shopUsername;


 useEffect(() => {
    if (!shopId) return;
  setBanners(shop[0]?.banner);
    const fetchBanners = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/theme/banner/${shopUsername}`);
       console.log(res.data.data)
        if (res.data.success) {
          if (res.data.data.length > 0) {
            setSelectedBanner(res.data?.data[selectedBannerIndex]);
          }
        }else{
            setBanners(shop[0]?.banner);
        }
      } catch (err) {
        console.error("Error fetching banners:", err);
      }
    };

    fetchBanners();
  }, [shopId,selectedBannerIndex]);


  // ✅ Validation
  const validationSchema = Yup.object({
    offerQuote: Yup.string().required("Offer text is required"),
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
  });



  const defaultValues = {
    offerQuote: selectedBanner?.offerQuote || "50% OFF",
    offerFontSize: selectedBanner?.offerFontSize || 65,
    offerFontWeight: selectedBanner?.offerFontWeight || 600,
    offerFontFamily: selectedBanner?.offerFontFamily || "Playfair Display",
    offerColor: selectedBanner?.offerColor ||"#000000",
    offerTop: Number(selectedBanner?.offerTop) ||32,
    offerLeft: Number(selectedBanner?.offerLeft) ||50,

    title: selectedBanner?.title ||"Mega Sale",
    titleFontSize: selectedBanner?.titleFontSize ||70,
    titleFontWeight: selectedBanner?.titleFontWeight ||600,
    titleFontFamily: selectedBanner?.titleFontFamily ||"Poppins",
    titleColor: selectedBanner?.titleColor ||"#000000",
    titleTop: Number(selectedBanner?.titleTop) ||50,
    titleLeft: Number(selectedBanner?.titleLeft) ||50,

    description: selectedBanner?.description ||"Get amazing deals on top products today!",
    descFontSize: selectedBanner?.descFontSize ||30,
    descFontWeight: selectedBanner?.descFontWeight ||400,
    descFontFamily: selectedBanner?.descFontFamily ||"Lato",
    descColor: selectedBanner?.descColor ||"#444444",
    descTop: Number(selectedBanner?.descTop) ||65,
    descLeft: Number(selectedBanner?.descLeft) ||50,

    mobileOfferFontSize: selectedBanner?.mobileOfferFontSize || 18,
mobileOfferTop: Number(selectedBanner?.mobileOfferTop) || 21,
mobileOfferLeft: Number(selectedBanner?.mobileOfferLeft) || 30,
mobileOfferColor: selectedBanner?.mobileOfferColor || "#000000",

mobileTitleFontSize: selectedBanner?.mobileTitleFontSize || 18,
mobileTitleTop: Number(selectedBanner?.mobileTitleTop) || 40,
mobileTitleLeft: Number(selectedBanner?.mobileTitleLeft) || 25,
mobileTitleColor: selectedBanner?.mobileTitleColor || "#fff",

mobileDescFontSize: selectedBanner?.mobileDescFontSize || 10,
mobileDescTop: Number(selectedBanner?.mobileDescTop) || 63,
mobileDescLeft: Number(selectedBanner?.mobileDescLeft) || 10,
mobileDescColor: selectedBanner?.mobileDescColor || "#444444",


    buttons: selectedBanner?.buttons || [],
  };
// Toggle Grid
const [showGrid, setShowGrid] = useState(false);

// Reset all positions
const resetAllPositions = () => {
  if (!defaultValues) return;

  // Desktop
  setFieldValue("offerTop", defaultValues.offerTop);
  setFieldValue("offerLeft", defaultValues.offerLeft);

  setFieldValue("titleTop", defaultValues.titleTop);
  setFieldValue("titleLeft", defaultValues.titleLeft);

  setFieldValue("descTop", defaultValues.descTop);
  setFieldValue("descLeft", defaultValues.descLeft);

  // Mobile
  setFieldValue("mobileOfferTop", defaultValues.mobileOfferTop);
  setFieldValue("mobileOfferLeft", defaultValues.mobileOfferLeft);

  setFieldValue("mobileTitleTop", defaultValues.mobileTitleTop);
  setFieldValue("mobileTitleLeft", defaultValues.mobileTitleLeft);

  setFieldValue("mobileDescTop", defaultValues.mobileDescTop);
  setFieldValue("mobileDescLeft", defaultValues.mobileDescLeft);

  // Buttons reset
  if (defaultValues.buttons?.length > 0) {
    defaultValues.buttons.forEach((btn, i) => {
      setFieldValue(`buttons.${i}.top`, btn.top || 50);
      setFieldValue(`buttons.${i}.left`, btn.left || 50);
    });
  }

  console.log("Reset to original defaults!");
};

// Replace banner upload
const triggerBannerUpload = () => {
  document.getElementById("bannerReuploadInput").click();
};

// Delete banner
const deleteBanner = async (index) => {
  await axios.delete(`${backendUrl}/api/theme/banner/delete/${shopId}/${index}`).then((res)=>{
    console.log(res)
  })
  setReload(!reload);
};

const handleSave = async (values) => {
  try {
    if (!shopId || !userId) {
      toast.error("Shop ID or User ID missing");
      return;
    }

    if (!singleBannerData?.url) {
      toast.error("Please select a banner image");
      return;
    }

    setLoading(true);

    const bannerData = {
      ...values,
      banner: {
        url: singleBannerData.url,
        public_id: singleBannerData.public_id,
        _id: singleBannerData._id,
      },
    };

    let res;
    let isEdit = Boolean(selectedBanner?._id);

    if (isEdit) {
      // UPDATE EXISTING
      res = await axios.put(
        `${backendUrl}/api/theme/banner/${shopId}/${selectedBanner._id}`,
        bannerData
      );
    } else {
      // CREATE NEW
      res = await axios.post(`${backendUrl}/api/theme/banner`, {
        userId,
        shopId,
        shopUsername,
        bannerData,
      });
    }

    if (res.data.success) {
      toast.success(isEdit ? "Banner updated!" : "Banner saved!");

      const updatedBanner = res.data;

      setBanners((prev) => {
        const updated = [...prev];

        if (isEdit) {
          // UPDATE EXISTING IN ARRAY
          updated[selectedBannerIndex] = updatedBanner;
        } else {
          // ADD NEW BANNER
          updated.push(updatedBanner);
        }

        return updated;
      });

      // UPDATE SELECTED BANNER
      setSelectedBanner(updatedBanner);

      // SELECT NEW BANNER INDEX WHEN CREATED
      if (!isEdit) {
        setSelectedBannerIndex((prevIndex) => prevIndex + 1);
      }

    } else {
      toast.error(res.data.message || "Failed to save banner!");
    }

  } catch (error) {
    console.error("Banner save error:", error);
    toast.error(error.response?.data?.message || "Server Error");
  } finally {
    setLoading(false);
  }
};

  const getInitialValues = () => {
    if (selectedBannerIndex !== null && banners[selectedBannerIndex]) {
      return { ...defaultValues, ...banners[selectedBannerIndex] };
    }
    return defaultValues;
  };
  return (
    <div className="p-0 bg-white  shadow-none space-y-3">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          🎨 Advanced Banner Customizer
        </h2>
        {selectedBannerIndex !== null && (
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition"
          >
            <Eye size={16} /> {showPreview ? "Hide Preview" : "Show Preview"}
          </button>
        )}
      </div>

 {/* ✅ Banner Selection Section */}
<div className="px-5 py-0">
  <h3 className="text-lg font-semibold text-gray-800 mb-3">
    Choose Your Shop Banner
  </h3>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
    {banners.map((data, index) => (
      <label
        key={index}
        className={`relative group cursor-pointer rounded-sm overflow-hidden border-2 shadow-sm transition-all duration-300 ${
          selectedBannerIndex === index
            ? "border-green-600 ring-1 ring-green-500 scale-[1.02]"
            : "border-gray-200 hover:border-green-300 hover:shadow-md"
        }`}
      >
        {/* Radio Button Overlay */}
        <input
          type="radio"
          name="banner"
          className="absolute top-2 left-2 z-10 scale-125 cursor-pointer accent-green-400"
          checked={selectedBannerIndex === index}
          onChange={() => {
            setSelectedBannerIndex(index);
            setSingleBannerData(data);
          }}
        />

        {/* Banner Image */}
        <img
          src={data?.url}
          alt={`Banner ${index + 1}`}
          className="w-full h-[140px] object-cover rounded-md group-hover:opacity-90 transition"
        />

        {/* Selected Overlay */}
        {selectedBannerIndex === index && (
          <div className="absolute inset-0 bg-green-400/20 flex items-center justify-center">
            <span className="bg-green-600 text-white px-3 py-1 rounded-sm text-sm font-medium">
              Selected
            </span>
          </div>
        )}
      </label>
    ))}
  </div>

  {/* Helpful Note */}
  <div className="mt-5 bg-yellow-50 border border-green-200 rounded-lg p-3 flex items-start gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 text-yellow-600 mt-[2px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
    <p className="text-sm text-gray-700 leading-snug">
      <strong>Note:</strong> If you delete a banner image, please visit your
      <span className="text-yellow-700 font-medium"> <Link to={'/client/My-Shop'}>“My Store”</Link> </span>
      page and update your banner to keep your shop visuals up to date.
    </p>
  </div>
</div>


      {/* Form */}
      {selectedBannerIndex !== null && (
     <Formik
  enableReinitialize
  initialValues={getInitialValues(selectedBanner)} // ✅ Pass selectedBanner as dependency
  validationSchema={validationSchema}
  onSubmit={handleSave}
>
  {({ values, setFieldValue }) => {
    return (
      <Form className="space-y-8">

{/* VIEW MODE TOGGLE */}
<div className="flex justify-center mb-6">
  <div className="relative flex items-center bg-white border border-gray-300 rounded-full shadow-md p-1 w-[260px]">

    {/* Highlight Slider */}
    <div
      className={`
        absolute top-1 bottom-1 w-[48%] rounded-full bg-blue-600 transition-all duration-300
        ${DesktopView ? "left-1" : "left-[51%]"}
      `}
    ></div>

    {/* Desktop */}
    <button
      type="button"
      onClick={() => {
        setDesktopView(true);
        setMobileView(false);
      }}
      className={`
        relative z-10 flex-1 py-2 text-sm font-semibold flex items-center justify-center gap-2
        ${DesktopView ? "text-white" : "text-gray-700"}
      `}
    >
      <span className="text-lg">💻</span>
      Desktop
    </button>

    {/* Mobile */}
    <button
      type="button"
      onClick={() => {
        setMobileView(true);
        setDesktopView(false);
      }}
      className={`
        relative z-10 flex-1 py-2 text-sm font-semibold flex items-center justify-center gap-2
        ${MobileView ? "text-white" : "text-gray-700"}
      `}
    >
      <span className="text-lg">📱</span>
      Mobile
    </button>

  </div>
</div>



{/* 🧭 Enhanced Banner Preview Section */}
{showPreview && (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.25 }}
    className="mt-8 w-full px-6 py-6 bg-white rounded-2xl border border-gray-200 shadow-md"
  >
    {/* HEADER + ACTION BAR */}
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
        🖼️ Banner Customizer – Live Preview
      </h3>

    <div className="flex flex-wrap gap-3 mt-3">

  {/* Show Grid Toggle */}
  <button
    type="button"
    onClick={() => {
      setShowGrid(!showGrid);
      toast.success(showGrid ? "Grid hidden" : "Grid shown");
    }}
    className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-md shadow-sm transition
      ${showGrid ? "bg-yellow-400 text-black" : "bg-gray-200 hover:bg-gray-300"}`}
    title={showGrid ? "Hide alignment grid" : "Show alignment grid"}
  >
    {showGrid ? "Hide Grid" : "Show Grid"}
  </button>

  {/* Reset Positions */}
  <button
    type="button"
    onClick={() => {
      resetAllPositions();
      toast.success("All text positions have been reset.");
    }}
    className="flex items-center gap-2 text-xs px-3 py-1.5 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition shadow-sm"
    title="Reset all draggable text to default positions"
  >
    🔄 Reset Positions
  </button>

  {/* Delete Banner */}
  <button
    onClick={() => {
      if (window.confirm("Are you sure? This will permanently delete this banner's settings.")) {
        deleteBanner(selectedBannerIndex);
        toast.success("Current Banner details deleted.!");
      }
    }}
    type="button"
    className="flex items-center gap-2 text-xs px-3 py-1.5 bg-red-600 text-white rounded-md hover:bg-red-700 transition shadow-sm"
    title="Delete all settings for this banner"
  >
    🗑 Delete Banner
  </button>
</div>

    </div>



    {/* FOOTER NOTE */}
    <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
      <svg className="w-5 h-5 text-yellow-600 mt-[2px]" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <p className="text-sm text-gray-700">
        <strong>Tip:</strong> After updating your banner, visit your <span className="font-medium text-yellow-700">My Shop</span> page to ensure everything matches your store branding.
      </p>
    </div>
  </motion.div>
)}



{/* PREVIEW LAYOUT HANDLER */}
<div className="relative w-full min-h-[90vh]">

  {/* DESKTOP FULL-WIDTH PREVIEW */}
  {DesktopView && !MobileView && (
    <div className="w-full">
      <motion.div
    className="
      w-full h-full 

      flex items-center justify-center z-[99999]
    "
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* Main Preview Box */}
    <div
      className="
        relative bg-white/10 backdrop-blur-xl 
        border border-white/20 
        w-full max-w-[100%] h-[90vh] 
        overflow-hidden
      "
    >
      {/* Header */}
      <div
        className="
          absolute top-0 left-0 w-full h-auto 
      
          
          flex items-center justify-center 
          z-50
        "
      >
        <div className="text-gray-500 text-sm font-medium tracking-wide">
          💻 Desktop Preview (88vh)
        </div>

      
      </div>

      {/* Save Button */}
      <motion.button
        onClick={()=>{handleSave(),setShowPreview(false) ,setDesktopView(true),
        setMobileView(false)}}
        animate={{
          boxShadow: positionUpdated
            ? [
                "0 0 12px rgba(0,255,120,0.8)",
                "0 0 24px rgba(0,255,120,0.8)",
                "0 0 12px rgba(0,255,120,0.8)",
              ]
            : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 1.2, repeat: Infinity }}
        className="
          absolute bottom-6 left-1/2 -translate-x-1/2
          bg-green-500 hover:bg-green-600 
          text-white font-semibold py-2 px-6 
          rounded-full shadow-xl
          z-50
        "
      >
        Save Changes
      </motion.button>

      {/* Banner Preview Container */}
      <div className="relative w-full h-full pt-[0px]">

        <div
          className="
            relative bg-gray-300 w-full h-full 
            max-w-[1600px] mx-auto overflow-hidden 
           
          "
        >
          {/* Banner Image */}
          <div className="relative h-full w-full">
            <img
              src={banners[selectedBannerIndex]?.url}
              className="absolute inset-0 w-full h-full object-cover"
              draggable="false"
            />

            {/* Grid */}
            {showGrid && (
              <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none">
                {[...Array(144)].map((_, i) => (
                  <div key={i} className="border border-white/10"></div>
                ))}
              </div>
            )}

            {/* Dynamic Overlay */}
            <div
              id="desktop-banner-overlay"
              className="absolute inset-0 w-full h-full"
              style={{ touchAction: "none" }}
            >
              {/* OFFER */}
              {values.offerQuote && (
                <DraggableText
                  valueKey="offer"
                  text={values.offerQuote}
                  color={values.offerColor}
                  fontFamily={values.offerFontFamily}
                  fontSize={values.offerFontSize}
                  fontWeight={values.offerFontWeight}
                  top={values.offerTop}
                  left={values.offerLeft}
                  animateOnDrag
                  bounded
                  usePercent
                  parentSelector="#desktop-banner-overlay"
                  setFieldValue={(k, v) => {
                    setFieldValue(k, v);
                    setPositionUpdated(true); // glow trigger
                  }}
                />
              )}

              {/* TITLE */}
              {values.title && (
                <DraggableText
                  valueKey="title"
                  text={values.title}
                  color={values.titleColor}
                  fontFamily={values.titleFontFamily}
                  fontSize={values.titleFontSize}
                  fontWeight={values.titleFontWeight}
                  top={values.titleTop}
                  left={values.titleLeft}
                  animateOnDrag
                  bounded
                  usePercent
                  parentSelector="#desktop-banner-overlay"
                  setFieldValue={(k, v) => {
                    setFieldValue(k, v);
                    setPositionUpdated(true);
                  }}
                />
              )}

              {/* DESCRIPTION */}
              {values.description && (
                <DraggableText
                  valueKey="desc"
                  text={values.description}
                  color={values.descColor}
                  fontFamily={values.descFontFamily}
                  fontSize={values.descFontSize}
                  fontWeight={values.descFontWeight}
                  top={values.descTop}
                  left={values.descLeft}
                  animateOnDrag
                  bounded
                  usePercent
                  parentSelector="#desktop-banner-overlay"
                  setFieldValue={(k, v) => {
                    setFieldValue(k, v);
                    setPositionUpdated(true);
                  }}
                />
              )}

              {/* BUTTONS */}
              {values.buttons.map((btn, i) => (
                <DraggableButton
                  key={i}
                  index={i}
                  btn={btn}
                  animateOnDrag
                  bounded
                  usePercent
                  parentSelector="#desktop-banner-overlay"
                  setFieldValue={(k, v) => {
                    setFieldValue(k, v);
                    setPositionUpdated(true);
                  }}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  </motion.div>
    </div>
  )}

  {/* MOBILE DEVICE OVERLAY PREVIEW */}
{MobileView && !DesktopView && (
  <div className="flex flex-col items-center">

    {/* Header */}
    <div className="text-sm font-medium text-gray-700 mb-3 mt-3">
      📱 Mobile View (Real Device Preview)
    </div>

    {/* Device Selector */}
    <div className="flex gap-3 mb-4">
      {["iphone-14", "pixel-7", "samsung-s22", "auto"].map((d) => (
        <button
        type="button"
          key={d}
          onClick={() => setDeviceType(d)}
          className={`
            px-4 py-2 rounded-md text-sm border 
            ${deviceType === d ? "bg-blue-600 text-white" : "bg-white"}
          `}
        >
          {d === "auto" ? "Auto" : d.replace("-", " ").toUpperCase()}
        </button>
      ))}
    </div>

    {/* MAIN DEVICE FRAME */}
    <div className="relative flex justify-center items-center p-4">
      
      <div
        className={`
          relative overflow-hidden shadow-2xl bg-black rounded-[2.5rem]
          border-[10px] border-black
          ${deviceType === "iphone-14" ? "w-[390px] h-[844px]" : ""}
          ${deviceType === "pixel-7" ? "w-[270px] h-[560px]" : ""}
          ${deviceType === "samsung-s22" ? "w-[275px] h-[565px]" : ""}
          ${deviceType === "auto" ? "w-[260px] h-[540px]" : ""}
        `}
      >
        {/* Notch */}
        <div className="absolute top-2 w-24 h-6 bg-black rounded-full z-20"></div>

        {/* SCREEN */}
        <div className="absolute inset-0 rounded-[2rem] bg-white overflow-hidden">

          {/* BANNER IMAGE (140px like editor) */}
          <img
            src={banners[selectedBannerIndex]?.url}
            className="w-full h-[250px] object-cover pointer-events-none"
          />

          {/* GRID */}
          {showGrid && (
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none">
              {[...Array(144)].map((_, i) => (
                <div key={i} className="border border-white/10"></div>
              ))}
            </div>
          )}

          {/* OVERLAY (Draggable) */}
          <div
            id="mobile-banner-overlay"
            className="absolute top-0 w-full h-[140px]"
            style={{ touchAction: "none" }}
          >
            {/* OFFER */}
            {values.offerQuote && (
              <DraggableText
                valueKey="mobileOffer"
                text={values.offerQuote}
                color={values.mobileOfferColor}
                fontFamily={values.offerFontFamily}
                fontSize={values.mobileOfferFontSize}
                fontWeight={values.offerFontWeight}
                top={values.mobileOfferTop}
                left={values.mobileOfferLeft}
                animateOnDrag
                bounded
                parentSelector="#mobile-banner-overlay"
                setFieldValue={setFieldValue}
              />
            )}

            {/* TITLE */}
            {values.title && (
              <DraggableText
                valueKey="mobileTitle"
                text={values.title}
                color={values.mobileTitleColor}
                fontFamily={values.titleFontFamily}
                fontSize={values.mobileTitleFontSize}
                fontWeight={values.titleFontWeight}
                top={values.mobileTitleTop}
                left={values.mobileTitleLeft}
                animateOnDrag
                bounded
                parentSelector="#mobile-banner-overlay"
                setFieldValue={setFieldValue}
              />
            )}

            {/* DESCRIPTION */}
            {values.description && (
              <DraggableText
                valueKey="mobileDesc"
                text={values.description}
                color={values.mobileDescColor}
                fontFamily={values.descFontFamily}
                fontSize={values.mobileDescFontSize}
                fontWeight={values.descFontWeight}
                top={values.mobileDescTop}
                left={values.mobileDescLeft}
                animateOnDrag
                bounded
                parentSelector="#mobile-banner-overlay"
                setFieldValue={setFieldValue}
              />
            )}

            {/* BUTTONS */}
            {values.buttons.map((btn, i) => (
              <DraggableButton
                key={i}
                index={i}
                btn={{ ...btn, fontSize: btn.fontSize * 0.8 }}
                animateOnDrag
                bounded
                parentSelector="#mobile-banner-overlay"
                setFieldValue={setFieldValue}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)}


</div>



   
{/* Offer Section */}
<Section title="Offer Text" icon={<MapPin />}>

  {/* Desktop View */}
  {DesktopView && (
    <>
      <LabeledField name="offerQuote" label="Offer Text" />

      <ThreeFieldRow>
        <LabeledNumber name="offerFontSize" label="Font Size (Desktop)" />
        <LabeledNumber name="offerFontWeight" label="Weight" />
        <SelectField
          label="Font Family"
          name="offerFontFamily"
          options={fontOptions}
          value={values.offerFontFamily}
          setFieldValue={setFieldValue}
        />
      </ThreeFieldRow>

      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="offerTop" label="Top (%) (Desktop)" />
        <LabeledNumber name="offerLeft" label="Left (%) (Desktop)" />
      </div>

      <ColorField name="offerColor" label="Color (Desktop)" />
    </>
  )}


 {/* Mobile View */}
{MobileView && (
  <div className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-md">
    <h4 className="font-semibold text-sm text-gray-700 mb-3">
      📱 Mobile Settings
    </h4>

    <div className="space-y-2">
      <LabeledNumber name="mobileOfferFontSize" label="Font Size (Mobile)" />

      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="mobileOfferTop" label="Top (%) (Mobile)" />
        <LabeledNumber name="mobileOfferLeft" label="Left (%) (Mobile)" />
      </div>

      <ColorField name="mobileOfferColor" label="Color (Mobile)" />
    </div>
  </div>
)}

</Section>


{/* Title Section */}
<Section title="Title Text" icon={<MapPin />}>

  {DesktopView && (
    <>
      <LabeledField name="title" label="Title Text" />
      <ThreeFieldRow>
        <LabeledNumber name="titleFontSize" label="Font Size (Desktop)" />
        <LabeledNumber name="titleFontWeight" label="Weight" />
        <SelectField
          label="Font Family"
          name="titleFontFamily"
          options={fontOptions}
          value={values.titleFontFamily}
          setFieldValue={setFieldValue}
        />
      </ThreeFieldRow>

      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="titleTop" label="Top (%) (Desktop)" />
        <LabeledNumber name="titleLeft" label="Left (%) (Desktop)" />
      </div>

      <ColorField name="titleColor" label="Color (Desktop)" />
    </>
  )}
{MobileView && (
  <div className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-md">
    <h4 className="font-semibold text-sm text-gray-700 mb-3">
      📱 Mobile Settings
    </h4>

    <div className="space-y-2">
      <LabeledNumber name="mobileTitleFontSize" label="Font Size (Mobile)" />

      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="mobileTitleTop" label="Top (%) (Mobile)" />
        <LabeledNumber name="mobileTitleLeft" label="Left (%) (Mobile)" />
      </div>

      <ColorField name="mobileTitleColor" label="Color (Mobile)" />
    </div>
  </div>
)}

</Section>



{/* Description Section */}
<Section title="Description" icon={<MapPin />}>

  {/* Common Text */}
  <LabeledField name="description" label="Description Text" />

  {/* ---------------------- DESKTOP VIEW ---------------------- */}
  {DesktopView && (
    <>
      <ThreeFieldRow>
        <LabeledNumber name="descFontSize" label="Font Size (Desktop)" />
        <LabeledNumber name="descFontWeight" label="Weight" />
        <SelectField
          label="Font Family"
          name="descFontFamily"
          options={fontOptions}
          value={values.descFontFamily}
          setFieldValue={setFieldValue}
        />
      </ThreeFieldRow>

      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="descTop" label="Top (%) (Desktop)" />
        <LabeledNumber name="descLeft" label="Left (%) (Desktop)" />
      </div>

      <ColorField name="descColor" label="Color (Desktop)" />
    </>
  )}

 {/* ---------------------- MOBILE VIEW ---------------------- */}
{MobileView && (
  <div className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-md">
    <h4 className="font-semibold text-sm text-gray-700 mb-3">
      📱 Mobile Settings
    </h4>

    <div className="space-y-2">
      <LabeledNumber name="mobileDescFontSize" label="Font Size (Mobile)" />

      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="mobileDescTop" label="Top (%) (Mobile)" />
        <LabeledNumber name="mobileDescLeft" label="Left (%) (Mobile)" />
      </div>

      <ColorField name="mobileDescColor" label="Color (Mobile)" />
    </div>
  </div>
)}


</Section>



        {/* Buttons Section */}
<Section title="Banner Link Buttons">

  {DesktopView && (
    <FieldArray
      name="buttons"
      render={(arrayHelpers) => (
        <>
          <button
            type="button"
            onClick={() =>
              arrayHelpers.push({
                text: "Shop Now",
                link: "",
                bgColor: "#FACC15",
                textColor: "#000000",
                borderRadius: 6,
                top: 80,
                left: 50,
              })
            }
            className="bg-blue-400 hover:bg-blue-500 text-white px-3 py-1.5 rounded-sm text-sm mb-3"
          >
            + Add Button
          </button>

          {values.buttons.map((btn, index) => (
            <div
              key={index}
              className="grid md:grid-cols-8 gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200 mb-2"
            >
              {/* Fields */}
            </div>
          ))}
        </>
      )}
    />
  )}

  {MobileView && (
    <p className="text-sm text-gray-500 italic">Buttons hidden in mobile preview.</p>
  )}

</Section>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-violet-400 hover:bg-violet-500 text-white px-6 py-2.5 rounded-sm transition disabled:opacity-60"
          >
            <Save size={18} />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </Form>
    );
  }}
</Formik>

      )}
    </div>
  );
};

export default DynamicBanner;
/* ✅ Helper Components */
const Section = ({ title, icon, children }) => (
  <div className="bg-white border border-gray-100 p-5 rounded-lg shadow-sm space-y-3">
    <h3 className="font-semibold text-gray-700 flex items-center gap-2 mb-2">
      {icon} {title}
    </h3>
    {children}
  </div>
);

const LabeledField = ({ name, label }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <Field name={name} className={inputClass} />
    <ErrorMessage name={name} component="div" className="text-xs text-red-500" />
  </div>
);

const LabeledNumber = ({ name, label }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <Field name={name} type="number" className={inputClass} />
  </div>
);

const ColorField = ({ name, label }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <Field name={name} type="color" className="h-10 w-24 border rounded-md" />
  </div>
);

const ThreeFieldRow = ({ children }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">{children}</div>
);

const SelectField = ({ name, label, options, value, setFieldValue }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <Select
      options={options}
      value={options.find((opt) => opt.value === value)}
      onChange={(opt) => setFieldValue(name, opt.value)}
    />
  </div>
);


// ✅ Fixed DraggableText

// ✅ DraggableText
export const DraggableText = ({
  valueKey,
  text,
  color,
  fontFamily,
  fontSize,
  fontWeight,
  top,
  left,
  setFieldValue,
  textAlign = "left",
  width = "auto",
  parentSelector = "",
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const textRef = useRef(null);
  const parentRef = useRef(null);

  // ✅ Get parent container once
  useEffect(() => {
    parentRef.current = parentSelector
      ? document.querySelector(parentSelector)
      : textRef.current?.parentElement;
  }, [parentSelector]);

  // ✅ Sync saved position on mount/update
  useEffect(() => {
    if (textRef.current) {
      textRef.current.style.top = `${top}%`;
      textRef.current.style.left = `${left}%`;
    }
  }, [top, left]);

  // ✅ Drag end → Save relative top-left position (not center)
  const handleDragEnd = () => {
    if (!parentRef.current || !textRef.current) return;

    const parentRect = parentRef.current.getBoundingClientRect();
    const textRect = textRef.current.getBoundingClientRect();

    // Use top-left corner relative to parent
    const offsetY = textRect.top - parentRect.top;
    const offsetX = textRect.left - parentRect.left;

    let newTop = (offsetY / parentRect.height) * 100;
    let newLeft = (offsetX / parentRect.width) * 100;

    // Clamp + round
    newTop = Math.max(0, Math.min(100, Number(newTop.toFixed(2))));
    newLeft = Math.max(0, Math.min(100, Number(newLeft.toFixed(2))));

    // Save new position in Formik
    setFieldValue(`${valueKey}Top`, newTop);
    setFieldValue(`${valueKey}Left`, newLeft);

    setIsDragging(false);
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isDragging) setIsSelected(!isSelected);
  };

  return (
    <motion.div
      ref={textRef}
      drag
      dragMomentum={false}
      dragElastic={0.05}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      animate={{
        scale: isDragging ? 1.05 : 1,
        opacity: isDragging ? 0.9 : 1,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      style={{
        position: "absolute",
        top: `${top}%`,
        left: `${left}%`,
        color,
        fontFamily,
        fontSize,
        fontWeight,
        cursor: isDragging ? "grabbing" : isSelected ? "grab" : "pointer",
        userSelect: "none",
        textAlign,
        width,
        transform: "translate(-50%, -50%)",
      }}
      className={`p-1 rounded-sm select-none ${
        isSelected ? "ring-1 ring-gray-400 bg-white/5" : ""
      }`}
    >
      {isSelected && (
        <div className="absolute top-0 right-0  bg-black text-white px-1 py-1 shadow-md opacity-30 pointer-events-none text-[0.5rem] font-light">
          Drag to reposition
        </div>
      )}
      {text}
    </motion.div>
  );
};

// ✅ DraggableButton
export const DraggableButton = ({
  btn,
  index,
  setFieldValue,
  parentSelector = "",
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const buttonRef = useRef(null);
  const parentRef = useRef(null);

  useEffect(() => {
    parentRef.current = parentSelector
      ? document.querySelector(parentSelector)
      : buttonRef.current?.parentElement;
  }, [parentSelector]);

  // ✅ Sync saved position
  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.style.top = `${btn.top}%`;
      buttonRef.current.style.left = `${btn.left}%`;
    }
  }, [btn.top, btn.left]);

  // ✅ Use top-left coordinates for consistent position
  const handleDragEnd = () => {
    if (!parentRef.current || !buttonRef.current) return;

    const parentRect = parentRef.current.getBoundingClientRect();
    const btnRect = buttonRef.current.getBoundingClientRect();

    const offsetY = btnRect.top - parentRect.top;
    const offsetX = btnRect.left - parentRect.left;

    let newTop = (offsetY / parentRect.height) * 100;
    let newLeft = (offsetX / parentRect.width) * 100;

    newTop = Math.max(0, Math.min(100, Number(newTop.toFixed(2))));
    newLeft = Math.max(0, Math.min(100, Number(newLeft.toFixed(2))));

    setFieldValue(`buttons[${index}].top`, newTop);
    setFieldValue(`buttons[${index}].left`, newLeft);

    setIsDragging(false);
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isDragging) setIsSelected(!isSelected);
  };

  return (
    <motion.button
      type="button"
      ref={buttonRef}
      drag
      dragMomentum={false}
      dragElastic={0.05}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      animate={{ scale: isDragging ? 1.05 : 1 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      style={{
        position: "absolute",
        top: `${btn.top}%`,
        left: `${btn.left}%`,
        background: btn.bgColor,
        color: btn.textColor,
        borderRadius: btn.borderRadius,
        padding: "8px 16px",
        fontWeight: "600",
        cursor: isDragging ? "grabbing" : isSelected ? "grab" : "pointer",
        transform: "translate(-50%, -50%)",
      }}
      className={`shadow-md ${isSelected ? "ring-2 ring-yellow-400" : ""}`}
    >
      {isSelected && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded shadow-md opacity-80 pointer-events-none">
          Drag to reposition
        </div>
      )}
      {btn.text}
    </motion.button>
  );
};


