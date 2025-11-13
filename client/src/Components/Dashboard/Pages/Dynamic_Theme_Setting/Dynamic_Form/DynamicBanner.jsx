// import React, { useState, useContext, useEffect ,useRef} from "react";
// import { useOutletContext } from "react-router-dom";
// import { AppContext } from "../../../../../../Context/Global_Context";
// import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Eye, Save, Plus, Trash2, MapPin } from "lucide-react";
// import Select from "react-select";
// import { motion } from "framer-motion";
// const fontOptions = [
//   "Poppins", "Roboto", "Montserrat", "Lato", "Open Sans",
//   "Raleway", "Playfair Display", "Merriweather", "Nunito",
//   "Inter", "Oswald", "Quicksand", "Kanit", "Josefin Sans",
//   "Rubik", "Ubuntu", "PT Sans", "Heebo", "DM Sans", "Exo 2",
// ].map((f) => ({ label: f, value: f }));

// const inputClass =
//   "w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-300 outline-none transition";

// const DynamicBanner = () => {
//   const { shop } = useOutletContext();
//   const { backendUrl } = useContext(AppContext);

//   const [banners, setBanners] = useState(shop?.[0]?.banner || []);
//   const [selectedBannerIndex, setSelectedBannerIndex] = useState(0);
//   const [showPreview, setShowPreview] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const[singleBannerData,setSingleBannerData]=useState(null)
//   const [selectedBanner, setSelectedBanner] = useState(null); // single banner user is editing

//   const shopId = shop?.[0]?._id;
//   const userId = shop?.[0]?.userId;


//  useEffect(() => {
//     if (!shopId) return;
//   setBanners(shop[0]?.banner);
//     const fetchBanners = async () => {
//       try {
//         const res = await axios.get(`${backendUrl}/api/theme/banner/${shopId}`);
//        console.log(res.data.data)
//         if (res.data.success) {
//           if (res.data.data.length > 0) {
//             setSelectedBanner(res.data?.data[selectedBannerIndex]);
//           }
//         }else{
//             setBanners(shop[0]?.banner);
//         }
//       } catch (err) {
//         console.error("Error fetching banners:", err);
//       }
//     };

//     fetchBanners();
//   }, [shopId,selectedBannerIndex]);


//   // ✅ Validation
//   const validationSchema = Yup.object({
//     offerQuote: Yup.string().required("Offer text is required"),
//     title: Yup.string().required("Title is required"),
//     description: Yup.string().required("Description is required"),
//   });



//   const defaultValues = {
//     offerQuote: selectedBanner?.offerQuote || "50% OFF",
//     offerFontSize: selectedBanner?.offerFontSize || 52,
//     offerFontWeight: selectedBanner?.offerFontWeight || 600,
//     offerFontFamily: selectedBanner?.offerFontFamily || "Playfair Display",
//     offerColor: selectedBanner?.offerColor ||"#000000",
//     offerTop: Number(selectedBanner?.offerTop) ||32,
//     offerLeft: Number(selectedBanner?.offerLeft) ||50,

//     title: selectedBanner?.title ||"Mega Sale",
//     titleFontSize: selectedBanner?.titleFontSize ||62,
//     titleFontWeight: selectedBanner?.titleFontWeight ||600,
//     titleFontFamily: selectedBanner?.titleFontFamily ||"Poppins",
//     titleColor: selectedBanner?.titleColor ||"#000000",
//     titleTop: Number(selectedBanner?.titleTop) ||50,
//     titleLeft: Number(selectedBanner?.titleLeft) ||50,

//     description: selectedBanner?.description ||"Get amazing deals on top products today!",
//     descFontSize: selectedBanner?.descFontSize ||18,
//     descFontWeight: selectedBanner?.descFontWeight ||400,
//     descFontFamily: selectedBanner?.descFontFamily ||"Lato",
//     descColor: selectedBanner?.descColor ||"#444444",
//     descTop: Number(selectedBanner?.descTop) ||65,
//     descLeft: Number(selectedBanner?.descLeft) ||50,

//     buttons: selectedBanner?.buttons || [],
//   };
// // const handleSave = async (values) => {
// //   try {
// //     if (!shopId || !userId) {
// //       toast.error("Shop ID or User ID missing");
// //       return;
// //     }

// //     if (!singleBannerData?.url) {
// //       toast.error("Please select a banner image");
// //       return;
// //     }

// //     setLoading(true);

// //     // ✅ Build the banner data object
// //     const bannerData = {
// //       ...values,
// //       banner: {
// //         url: singleBannerData.url,
// //         public_id: singleBannerData.public_id,
// //         _id: singleBannerData._id, // for update
// //       },
// //     };

// //     let res;

// //     // ✅ If banner already has an ID, update it
// //     if (selectedBanner?._id) {
// //       res = await axios.put(
// //         `${backendUrl}/api/theme/banner/${shopId}/${selectedBanner?._id}`,
// //         bannerData
// //       );
// //     } else {
// //       // ✅ Otherwise, create a new banner
// //       res = await axios.post(`${backendUrl}/api/theme/banner`, {
// //         userId,
// //         shopId,
// //         bannerData,
// //       });
// //     }

// //     if (res.data.success) {
// //       toast.success(
// //         singleBannerData?._id
// //           ? "Banner updated successfully!"
// //           : "Banner saved successfully!"
// //       );
// //     } else {
// //       toast.error(res.data.message || "Failed to save banner");
// //     }
// //   } catch (error) {
// //     console.error("Banner save error:", error);
// //     toast.error(error.response?.data?.message || "Server Error");
// //   } finally {
// //     setLoading(false);
// //   }
// // };
// const handleSave = async (values) => {
//   try {
//     if (!shopId || !userId) {
//       toast.error("Shop ID or User ID missing");
//       return;
//     }

//     if (!singleBannerData?.url) {
//       toast.error("Please select a banner image");
//       return;
//     }

//     setLoading(true);

//     const bannerData = {
//       ...values,
//       banner: {
//         url: singleBannerData.url,
//         public_id: singleBannerData.public_id,
//         _id: singleBannerData._id,
//       },
//     };

//     let res;
//     if (selectedBanner?._id) {
//       // ✅ Update existing
//       res = await axios.put(
//         `${backendUrl}/api/theme/banner/${shopId}/${selectedBanner._id}`,
//         bannerData
//       );
//     } else {
//       // ✅ Create new
//       res = await axios.post(`${backendUrl}/api/theme/banner`, {
//         userId,
//         shopId,
//         bannerData,
//       });
//     }

//     if (res.data.success) {
//       toast.success(
//         selectedBanner?._id
//           ? "Banner updated successfully!"
//           : "Banner saved successfully!"
//       );

//       const updatedBanner = res.data.data || bannerData; // depending on your backend response

//       // ✅ Update local state immediately
//       setBanners((prev) => {
//         const updated = [...prev];
//         updated[selectedBannerIndex] = updatedBanner;
//         return updated;
//       });

//       // ✅ Update the selected banner to reflect latest data
//       setSelectedBanner(updatedBanner);

//     } else {
//       toast.error(res.data.message || "Failed to save banner");
//     }
//   } catch (error) {
//     console.error("Banner save error:", error);
//     toast.error(error.response?.data?.message || "Server Error");
//   } finally {
//     setLoading(false);
//   }
// };

//   const getInitialValues = () => {
//     if (selectedBannerIndex !== null && banners[selectedBannerIndex]) {
//       return { ...defaultValues, ...banners[selectedBannerIndex] };
//     }
//     return defaultValues;
//   };
//   return (
//     <div className="p-0 bg-white  shadow-none space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h2 className="text-xl font-semibold text-gray-800">
//           🎨 Advanced Banner Customizer
//         </h2>
//         {selectedBannerIndex !== null && (
//           <button
//             onClick={() => setShowPreview(!showPreview)}
//             className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition"
//           >
//             <Eye size={16} /> {showPreview ? "Hide Preview" : "Show Preview"}
//           </button>
//         )}
//       </div>

//       {/* Banner Selection */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-5">
//         {banners.map((data, index) => (
//           <label
//             key={index}
//             className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition ${
//               selectedBannerIndex === index
//                 ? "border-yellow-400 ring-2 ring-yellow-200"
//                 : "border-gray-200 hover:border-yellow-300"
//             }`}
//           >
//             <input
//               type="radio"
//               name="banner"
//               className="absolute top-2 left-2 z-10 scale-125 cursor-pointer"
//               checked={selectedBannerIndex === index}
//               onChange={() => {setSelectedBannerIndex(index),setSingleBannerData(data)}}
//             />
//             <img
//               src={data?.url}
//               alt="banner"
//               className="w-full h-[140px] object-cover rounded-md"
//             />
//           </label>
//         ))}
//       </div>

//       {/* Form */}
//       {selectedBannerIndex !== null && (
//      <Formik
//   enableReinitialize
//   initialValues={getInitialValues(selectedBanner)} // ✅ Pass selectedBanner as dependency
//   validationSchema={validationSchema}
//   onSubmit={handleSave}
// >
//   {({ values, setFieldValue }) => {
//     console.log("OfferLeft:", values.offerLeft);

//     return (
//       <Form className="space-y-8">
      
// {/* ✅ Banner Preview Section */}
// {showPreview && (
//   <div className="flex flex-col lg:flex-row gap-8 mt-6 w-full justify-center items-start">
//     {/* 💻 Laptop Preview */}
//     <div className="relative flex flex-col items-center">
//       <div className="text-gray-700 text-sm font-medium mb-2">Laptop Preview</div>

//       {/* Laptop Frame */}
//       <div className="relative w-[700px] px-4 max-w-full bg-gray-800 rounded-[10px] overflow-hidden border border-gray-400 shadow-lg">
//         {/* Top black bezel */}
//         <div className="bg-gray-800 w-full h-6 flex justify-center items-center">
//           <div className="w-3 h-3 bg-gray-600 rounded-full" />
//         </div>

//         {/* Banner Display Area */}
//         <div className="relative aspect-[16/9] w-full bg-gray-800 overflow-hidden">
//           <img
//             src={banners[selectedBannerIndex]?.url}
//             alt="desktop-preview"
//             className="w-[100%] h-[400px] object-cover pointer-events-none select-none mx-auto"
//             draggable="false"
//           />

//           <div
//             id="desktop-banner-overlay"
//             className="absolute inset-0 w-full h-full overflow-hidden "
//             style={{ touchAction: "none" }}
//           >
//             {/* 🏷 Offer */}
//             {values?.offerQuote && (
//               <DraggableText
//                 valueKey="offer"
//                 text={values.offerQuote}
//                 color={values.offerColor}
//                 fontFamily={values.offerFontFamily}
//                 fontSize={values.offerFontSize}
//                 fontWeight={values.offerFontWeight}
//                 top={values.offerTop}
//                 left={values.offerLeft}
//                 setFieldValue={setFieldValue}
//                 parentSelector="#desktop-banner-overlay"
//               />
//             )}

//             {/* 🧾 Title */}
//             {values?.title && (
//               <DraggableText
//                 valueKey="title"
//                 text={values.title}
//                 color={values.titleColor}
//                 fontFamily={values.titleFontFamily}
//                 fontSize={values.titleFontSize}
//                 fontWeight={values.titleFontWeight}
//                 top={values.titleTop}
//                 left={values.titleLeft}
//                 setFieldValue={setFieldValue}
//                 parentSelector="#desktop-banner-overlay"
//               />
//             )}

//             {/* 📝 Description */}
//             {values?.description && (
//               <DraggableText
//                 valueKey="desc"
//                 text={values.description}
//                 color={values.descColor}
//                 fontFamily={values.descFontFamily}
//                 fontSize={values.descFontSize}
//                 fontWeight={values.descFontWeight}
//                 top={values.descTop}
//                 left={values.descLeft}
//                 textAlign="center"
//                 setFieldValue={setFieldValue}
//                 parentSelector="#desktop-banner-overlay"
//               />
//             )}

//             {/* 🎯 Buttons */}
//             {values?.buttons?.map((btn, i) => (
//               <DraggableButton
//                 key={i}
//                 index={i}
//                 btn={btn}
//                 setFieldValue={setFieldValue}
//                 parentSelector="#desktop-banner-overlay"
//               />
//             ))}
//           </div>
//         </div>

//         {/* Laptop Base */}
//         <div className="bg-gray-800 h-4 w-[100%]  mx-auto mt-[-1px]" />
//       </div>
//     </div>

//     {/* 📱 Mobile Preview */}
//     <div className="relative flex flex-col items-center">
//       <div className="text-gray-700 text-sm font-medium mb-2">Mobile Preview</div>

//       {/* Mobile Frame */}
//       <div className="relative bg-black rounded-[2rem] w-[270px] h-[450px] shadow-xl border-[6px] border-gray-800 overflow-hidden flex justify-center items-center">
//         <div className="absolute top-2 w-24 h-4 bg-gray-900 rounded-full" />

//         {/* Mobile Banner Display */}
//         <div className="relative w-[240px] h-[350px] rounded-[0.3rem] overflow-hidden bg-gray-100 mt-6">
//           <img
//             src={banners[selectedBannerIndex]?.url}
//             alt="mobile-preview"
//             className="w-full h-[130px] object-cover pointer-events-none select-none mt-10"
//             draggable="false"
//           />

//           <div
//             id="mobile-banner-overlay"
//             className="absolute inset-0 w-full h-[130px] overflow-hidden  mt-10"
//             style={{ touchAction: "none" }}
//           >
//             {/* 🏷 Offer */}
//             {values?.offerQuote && (
//               <DraggableText
//                 valueKey="offer"
//                 text={values.offerQuote}
//                 color={values.offerColor}
//                 fontFamily={values.offerFontFamily}
//                 fontSize={Math.max(values.offerFontSize * 0.6, 10)}
//                 fontWeight={values.offerFontWeight}
//                 top={values.offerTop}
//                 left={values.offerLeft}
//                 setFieldValue={setFieldValue}
//                 parentSelector="#mobile-banner-overlay"
//               />
//             )}

//             {/* 🧾 Title */}
//             {values?.title && (
//               <DraggableText
//                 valueKey="title"
//                 text={values.title}
//                 color={values.titleColor}
//                 fontFamily={values.titleFontFamily}
//                 fontSize={Math.max(values.titleFontSize * 0.7, 12)}
//                 fontWeight={values.titleFontWeight}
//                 top={values.titleTop}
//                 left={values.titleLeft}
//                 setFieldValue={setFieldValue}
//                 parentSelector="#mobile-banner-overlay"
//               />
//             )}

//             {/* 📝 Description */}
//             {values?.description && (
//               <DraggableText
//                 valueKey="desc"
//                 text={values.description}
//                 color={values.descColor}
//                 fontFamily={values.descFontFamily}
//                 fontSize={Math.max(values.descFontSize * 0.7, 10)}
//                 fontWeight={values.descFontWeight}
//                 top={values.descTop}
//                 left={values.descLeft}
//                 textAlign="center"
//                 setFieldValue={setFieldValue}
//                 parentSelector="#mobile-banner-overlay"
//               />
//             )}

//             {/* 🎯 Buttons */}
//             {values?.buttons?.map((btn, i) => (
//               <DraggableButton
//                 key={i}
//                 index={i}
//                 btn={{
//                   ...btn,
//                   fontSize: Math.max(btn.fontSize * 0.8, 10),
//                 }}
//                 setFieldValue={setFieldValue}
//                 parentSelector="#mobile-banner-overlay"
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// )}


//         {/* Offer Section */}
//         <Section title="Offer Text" icon={<MapPin />}>
//           <LabeledField name="offerQuote" label="Offer Text" />
//           <ThreeFieldRow>
//             <LabeledNumber name="offerFontSize" label="Font Size" />
//             <LabeledNumber name="offerFontWeight" label="Weight" />
//             <SelectField
//               label="Font Family"
//               name="offerFontFamily"
//               options={fontOptions}
//               value={values.offerFontFamily}
//               setFieldValue={setFieldValue}
//             />
//           </ThreeFieldRow>
//           <div className="grid grid-cols-2 gap-3">
//             <LabeledNumber name="offerTop" label="Top (%)" />
//             <LabeledNumber name="offerLeft" label="Left (%)" />
//           </div>
//           <ColorField name="offerColor" label="Color" />
//         </Section>

//         {/* Title Section */}
//         <Section title="Title" icon={<MapPin />}>
//           <LabeledField name="title" label="Title Text" />
//           <ThreeFieldRow>
//             <LabeledNumber name="titleFontSize" label="Font Size" />
//             <LabeledNumber name="titleFontWeight" label="Weight" />
//             <SelectField
//               label="Font Family"
//               name="titleFontFamily"
//               options={fontOptions}
//               value={values.titleFontFamily}
//               setFieldValue={setFieldValue}
//             />
//           </ThreeFieldRow>
//           <div className="grid grid-cols-2 gap-3">
//             <LabeledNumber name="titleTop" label="Top (%)" />
//             <LabeledNumber name="titleLeft" label="Left (%)" />
//           </div>
//           <ColorField name="titleColor" label="Color" />
//         </Section>

//         {/* Description Section */}
//         <Section title="Description" icon={<MapPin />}>
//           <LabeledField name="description" label="Description Text" />
//           <ThreeFieldRow>
//             <LabeledNumber name="descFontSize" label="Font Size" />
//             <LabeledNumber name="descFontWeight" label="Weight" />
//             <SelectField
//               label="Font Family"
//               name="descFontFamily"
//               options={fontOptions}
//               value={values.descFontFamily}
//               setFieldValue={setFieldValue}
//             />
//           </ThreeFieldRow>
//           <div className="grid grid-cols-2 gap-3">
//             <LabeledNumber name="descTop" label="Top (%)" />
//             <LabeledNumber name="descLeft" label="Left (%)" />
//           </div>
//           <ColorField name="descColor" label="Color" />
//         </Section>

//         {/* Buttons Section */}
//         <Section title="Banner Link Buttons">
//           <FieldArray
//             name="buttons"
//             render={(arrayHelpers) => (
//               <>
//                 <button
//                   type="button"
//                   onClick={() =>
//                     arrayHelpers.push({
//                       text: "Shop Now",
//                       link: "",
//                       bgColor: "#FACC15",
//                       textColor: "#000000",
//                       borderRadius: 6,
//                       top: 80,
//                       left: 50,
//                     })
//                   }
//                   className="bg-blue-400 hover:bg-blue-500 text-white px-3 py-1.5 rounded-sm text-sm mb-3"
//                 >
//                   + Add Button
//                 </button>
//                 {values.buttons.map((btn, index) => (
//                   <div
//                     key={index}
//                     className="grid md:grid-cols-8 gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200 mb-2"
//                   >
//                     <Field name={`buttons[${index}].text`} className={inputClass} placeholder="Text" />
//                     <Field name={`buttons[${index}].link`} className={inputClass} placeholder="Link" />
//                     <Field name={`buttons[${index}].top`} type="number" className={inputClass} placeholder="Top" />
//                     <Field name={`buttons[${index}].left`} type="number" className={inputClass} placeholder="Left" />
//                     <Field name={`buttons[${index}].bgColor`} type="color" className="h-10 w-full border rounded-md" />
//                     <Field name={`buttons[${index}].textColor`} type="color" className="h-10 w-full border rounded-md" />
//                     <Field name={`buttons[${index}].borderRadius`} type="number" className={inputClass} placeholder="Radius" />
//                     <div className="flex items-end justify-center">
//                       <button
//                         type="button"
//                         onClick={() => arrayHelpers.remove(index)}
//                         className="text-red-500 hover:text-red-600"
//                       >
//                         <Trash2 size={18} />
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </>
//             )}
//           />
//         </Section>

//         {/* Save Button */}
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             disabled={loading}
//             className="flex items-center gap-2 bg-violet-400 hover:bg-violet-500 text-white px-6 py-2.5 rounded-sm transition disabled:opacity-60"
//           >
//             <Save size={18} />
//             {loading ? "Saving..." : "Save Changes"}
//           </button>
//         </div>
//       </Form>
//     );
//   }}
// </Formik>

//       )}
//     </div>
//   );
// };

// export default DynamicBanner;
// /* ✅ Helper Components */
// const Section = ({ title, icon, children }) => (
//   <div className="bg-white border border-gray-100 p-5 rounded-lg shadow-sm space-y-3">
//     <h3 className="font-semibold text-gray-700 flex items-center gap-2 mb-2">
//       {icon} {title}
//     </h3>
//     {children}
//   </div>
// );

// const LabeledField = ({ name, label }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-sm font-medium text-gray-700">{label}</label>
//     <Field name={name} className={inputClass} />
//     <ErrorMessage name={name} component="div" className="text-xs text-red-500" />
//   </div>
// );

// const LabeledNumber = ({ name, label }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-sm font-medium text-gray-700">{label}</label>
//     <Field name={name} type="number" className={inputClass} />
//   </div>
// );

// const ColorField = ({ name, label }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-sm font-medium text-gray-700">{label}</label>
//     <Field name={name} type="color" className="h-10 w-24 border rounded-md" />
//   </div>
// );

// const ThreeFieldRow = ({ children }) => (
//   <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">{children}</div>
// );

// const SelectField = ({ name, label, options, value, setFieldValue }) => (
//   <div className="flex flex-col gap-1">
//     <label className="text-sm font-medium text-gray-700">{label}</label>
//     <Select
//       options={options}
//       value={options.find((opt) => opt.value === value)}
//       onChange={(opt) => setFieldValue(name, opt.value)}
//     />
//   </div>
// );

// // ✅ Fixed DraggableText
// const DraggableText = ({
//   valueKey,
//   text,
//   color,
//   fontFamily,
//   fontSize,
//   fontWeight,
//   top,
//   left,
//   setFieldValue,
//   textAlign = "left",
//   width = "auto",
// }) => {
//   const [isDragging, setIsDragging] = useState(false);
//   const [isSelected, setIsSelected] = useState(false);
//   const textRef = useRef(null);
//   const parentRef = useRef(null);

//   // ✅ Ensure parent ref is available
//   useEffect(() => {
//     parentRef.current = textRef.current?.parentElement;
//   }, []);

//   // ✅ Force initial position to apply properly
//   useEffect(() => {
//     if (textRef.current) {
//       textRef.current.style.top = `${top}%`;
//       textRef.current.style.left = `${left}%`;
//     }
//   }, [top, left]);

//   const handleDragEnd = () => {
//     if (!parentRef.current) return;

//     const parentRect = parentRef.current.getBoundingClientRect();
//     const textRect = textRef.current.getBoundingClientRect();

//     let newTop = ((textRect.top - parentRect.top + textRect.height / 2) / parentRect.height) * 100;
//     let newLeft = ((textRect.left - parentRect.left + textRect.width / 2) / parentRect.width) * 100;

//     const maxTop = 100 - (textRect.height / parentRect.height) * 100;
//     const maxLeft = 100 - (textRect.width / parentRect.width) * 100;

//     newTop = Math.max(0, Math.min(newTop, maxTop));
//     newLeft = Math.max(0, Math.min(newLeft, maxLeft));

//     setFieldValue(`${valueKey}Top`, parseFloat(newTop.toFixed(2)));
//     setFieldValue(`${valueKey}Left`, parseFloat(newLeft.toFixed(2)));
//     setIsDragging(false);
//   };

//   const handleClick = (e) => {
//     e.stopPropagation();
//     if (!isDragging) setIsSelected(!isSelected);
//   };

//   return (
// <motion.div
//   ref={textRef}
//   drag
//   dragMomentum={false}
//   dragElastic={0.05}
//   onDragStart={() => setIsDragging(true)}
//   onDragEnd={handleDragEnd}
//   onClick={handleClick}
//   animate={{
//     scale: isDragging ? 1.05 : 1,
//     opacity: isDragging ? 0.9 : 1,
//   }}
//   transition={{ type: "spring", stiffness: 220, damping: 20 }}
//   style={{
//     position: "absolute",
//     top: `${top}%`,         // ✅ applied immediately
//     left: `${left}%`,       // ✅ applied immediately
//     color,
//     fontFamily,
//     fontSize,
//     fontWeight,
//     cursor: isDragging ? "grabbing" : isSelected ? "grab" : "pointer",
//     userSelect: "none",
//     textAlign,
//     width:'full',
//     transform: "translate(-50%, -50%)",
//   }}
//   className={`p-1 rounded-md select-none ${
//     isSelected ? "ring-2 ring-yellow-400 bg-white/10" : ""
//   }`}
// >
//   {isSelected && (
//     <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded shadow-md opacity-80 pointer-events-none">
//       Drag to reposition
//     </div>
//   )}
//   {text}
// </motion.div>

//   );
// };

// // ✅ Fixed DraggableButton
// const DraggableButton = ({ btn, index, setFieldValue }) => {
//   const [isDragging, setIsDragging] = useState(false);
//   const [isSelected, setIsSelected] = useState(false);
//   const buttonRef = useRef(null);
//   const parentRef = useRef(null);

//   useEffect(() => {
//     parentRef.current = buttonRef.current?.parentElement;
//   }, []);

//   // ✅ Ensure initial render position applies correctly
//   useEffect(() => {
//     if (buttonRef.current) {
//       buttonRef.current.style.top = `${btn.top}%`;
//       buttonRef.current.style.left = `${btn.left}%`;
//     }
//   }, [btn.top, btn.left]);

//   const handleDragEnd = () => {
//     if (!parentRef.current) return;

//     const parentRect = parentRef.current.getBoundingClientRect();
//     const btnRect = buttonRef.current.getBoundingClientRect();

//     let newTop = ((btnRect.top - parentRect.top + btnRect.height / 2) / parentRect.height) * 100;
//     let newLeft = ((btnRect.left - parentRect.left + btnRect.width / 2) / parentRect.width) * 100;

//     const maxTop = 100 - (btnRect.height / parentRect.height) * 100;
//     const maxLeft = 100 - (btnRect.width / parentRect.width) * 100;

//     newTop = Math.max(0, Math.min(newTop, maxTop));
//     newLeft = Math.max(0, Math.min(newLeft, maxLeft));

//     requestAnimationFrame(() => {
//       setFieldValue(`buttons[${index}].top`, parseFloat(newTop.toFixed(2)));
//       setFieldValue(`buttons[${index}].left`, parseFloat(newLeft.toFixed(2)));
//     });

//     setIsDragging(false);
//   };

//   const handleClick = (e) => {
//     e.stopPropagation();
//     if (!isDragging) setIsSelected(!isSelected);
//   };

//   return (
//     <motion.button
//       type="button"
//       ref={buttonRef}
//       drag
//       dragMomentum={false}
//       dragElastic={0.05}
//       onDragStart={() => setIsDragging(true)}
//       onDragEnd={handleDragEnd}
//       onClick={handleClick}
//       animate={{ scale: isDragging ? 1.05 : 1 }}
//       transition={{ type: "spring", stiffness: 250, damping: 20 }}
//       style={{
//         position: "absolute",
//         background: btn.bgColor,
//         color: btn.textColor,
//         borderRadius: btn.borderRadius,
//         padding: "8px 16px",
//         fontWeight: "600",
//         cursor: isDragging ? "grabbing" : isSelected ? "grab" : "pointer",
//         transform: "translate(-50%, -50%)",
//       }}
//       className={`shadow-md ${isSelected ? "ring-2 ring-yellow-400" : ""}`}
//     >
//       {isSelected && (
//         <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded shadow-md opacity-80 pointer-events-none">
//           Drag to reposition
//         </div>
//       )}
//       {btn.text}
//     </motion.button>
//   );
// };






import React, { useState, useContext, useEffect ,useRef} from "react";
import { useOutletContext } from "react-router-dom";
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
  const [selectedBannerIndex, setSelectedBannerIndex] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [loading, setLoading] = useState(false);
  const[singleBannerData,setSingleBannerData]=useState(null)
  const [selectedBanner, setSelectedBanner] = useState(null); // single banner user is editing

  const shopId = shop?.[0]?._id;
  const userId = shop?.[0]?.userId;


 useEffect(() => {
    if (!shopId) return;
  setBanners(shop[0]?.banner);
    const fetchBanners = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/theme/banner/${shopId}`);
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
    offerFontSize: selectedBanner?.offerFontSize || 52,
    offerFontWeight: selectedBanner?.offerFontWeight || 600,
    offerFontFamily: selectedBanner?.offerFontFamily || "Playfair Display",
    offerColor: selectedBanner?.offerColor ||"#000000",
    offerTop: Number(selectedBanner?.offerTop) ||32,
    offerLeft: Number(selectedBanner?.offerLeft) ||50,

    title: selectedBanner?.title ||"Mega Sale",
    titleFontSize: selectedBanner?.titleFontSize ||62,
    titleFontWeight: selectedBanner?.titleFontWeight ||600,
    titleFontFamily: selectedBanner?.titleFontFamily ||"Poppins",
    titleColor: selectedBanner?.titleColor ||"#000000",
    titleTop: Number(selectedBanner?.titleTop) ||50,
    titleLeft: Number(selectedBanner?.titleLeft) ||50,

    description: selectedBanner?.description ||"Get amazing deals on top products today!",
    descFontSize: selectedBanner?.descFontSize ||18,
    descFontWeight: selectedBanner?.descFontWeight ||400,
    descFontFamily: selectedBanner?.descFontFamily ||"Lato",
    descColor: selectedBanner?.descColor ||"#444444",
    descTop: Number(selectedBanner?.descTop) ||65,
    descLeft: Number(selectedBanner?.descLeft) ||50,

    mobileOfferFontSize: selectedBanner?.mobileOfferFontSize || 18,
mobileOfferTop: Number(selectedBanner?.mobileOfferTop) || 31,
mobileOfferLeft: Number(selectedBanner?.mobileOfferLeft) || 45,
mobileOfferColor: selectedBanner?.mobileOfferColor || "#000000",

mobileTitleFontSize: selectedBanner?.mobileTitleFontSize || 18,
mobileTitleTop: Number(selectedBanner?.mobileTitleTop) || 51,
mobileTitleLeft: Number(selectedBanner?.mobileTitleLeft) || 45,
mobileTitleColor: selectedBanner?.mobileTitleColor || "#fff",

mobileDescFontSize: selectedBanner?.mobileDescFontSize || 14,
mobileDescTop: Number(selectedBanner?.mobileDescTop) || 73,
mobileDescLeft: Number(selectedBanner?.mobileDescLeft) || 45,
mobileDescColor: selectedBanner?.mobileDescColor || "#444444",


    buttons: selectedBanner?.buttons || [],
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
    if (selectedBanner?._id) {
      // ✅ Update existing
      res = await axios.put(
        `${backendUrl}/api/theme/banner/${shopId}/${selectedBanner._id}`,
        bannerData
      );
    } else {
      // ✅ Create new
      res = await axios.post(`${backendUrl}/api/theme/banner`, {
        userId,
        shopId,
        bannerData,
      });
    }

    if (res.data.success) {
      toast.success(
        selectedBanner?._id
          ? "Banner updated successfully!"
          : "Banner saved successfully!"
      );

      const updatedBanner = res.data.data || bannerData; // depending on your backend response

      // ✅ Update local state immediately
      setBanners((prev) => {
        const updated = [...prev];
        updated[selectedBannerIndex] = updatedBanner;
        return updated;
      });

      // ✅ Update the selected banner to reflect latest data
      setSelectedBanner(updatedBanner);

    } else {
      toast.error(res.data.message || "Failed to save banner");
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
    <div className="p-0 bg-white  shadow-none space-y-6">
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

      {/* Banner Selection */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-5">
        {banners.map((data, index) => (
          <label
            key={index}
            className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition ${
              selectedBannerIndex === index
                ? "border-yellow-400 ring-2 ring-yellow-200"
                : "border-gray-200 hover:border-yellow-300"
            }`}
          >
            <input
              type="radio"
              name="banner"
              className="absolute top-2 left-2 z-10 scale-125 cursor-pointer"
              checked={selectedBannerIndex === index}
              onChange={() => {setSelectedBannerIndex(index),setSingleBannerData(data)}}
            />
            <img
              src={data?.url}
              alt="banner"
              className="w-full h-[140px] object-cover rounded-md"
            />
          </label>
        ))}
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
    console.log("OfferLeft:", values.offerLeft);
    console.log("MobileOfferLeft:", values.mobileOfferLeft);
    return (
      <Form className="space-y-8">
      
{/* ✅ Banner Preview Section */}
{showPreview && (
  <div className="flex flex-col lg:flex-row gap-8 mt-6 w-full justify-center items-start">
    {/* 💻 Laptop Preview */}
    <div className="relative flex flex-col items-center">
      <div className="text-gray-700 text-sm font-medium mb-2">Laptop Preview</div>

      {/* Laptop Frame */}
      <div className="relative w-[700px]  px-4 max-w-full bg-gray-800 rounded-[10px] overflow-hidden border border-gray-400 shadow-lg">
        {/* Top black bezel */}
        <div className="bg-gray-800 w-full h-6 flex justify-center items-center">
          <div className="w-3 h-3 bg-gray-600 rounded-full" />
        </div>

        {/* Banner Display Area */}
        <div className="relative aspect-[16/9] w-full bg-gray-800 overflow-hidden h-[400px]">
          <img
            src={banners[selectedBannerIndex]?.url}
            alt="desktop-preview"
            className="w-[100%] absolute inset-0 h-[400px] object-cover pointer-events-none select-none mx-auto"
            draggable="false"
          />

          <div
            id="desktop-banner-overlay"
            className="absolute inset-0 w-full h-full overflow-hidden "
            style={{ touchAction: "none" }}
          >
            {/* 🏷 Offer */}
            {values?.offerQuote && (
              <DraggableText
                valueKey="offer"
                text={values.offerQuote}
                color={values.offerColor}
                fontFamily={values.offerFontFamily}
                fontSize={values.offerFontSize}
                fontWeight={values.offerFontWeight}
                top={values.offerTop}
                left={values.offerLeft}
                setFieldValue={setFieldValue}
                parentSelector="#desktop-banner-overlay"
              />
            )}

            {/* 🧾 Title */}
            {values?.title && (
              <DraggableText
                valueKey="title"
                text={values.title}
                color={values.titleColor}
                fontFamily={values.titleFontFamily}
                fontSize={values.titleFontSize}
                fontWeight={values.titleFontWeight}
                top={values.titleTop}
                left={values.titleLeft}
                setFieldValue={setFieldValue}
                parentSelector="#desktop-banner-overlay"
              />
            )}

            {/* 📝 Description */}
            {values?.description && (
              <DraggableText
                valueKey="desc"
                text={values.description}
                color={values.descColor}
                fontFamily={values.descFontFamily}
                fontSize={values.descFontSize}
                fontWeight={values.descFontWeight}
                top={values.descTop}
                left={values.descLeft}
                textAlign="center"
                setFieldValue={setFieldValue}
                parentSelector="#desktop-banner-overlay"
              />
            )}

            {/* 🎯 Buttons */}
            {values?.buttons?.map((btn, i) => (
              <DraggableButton
                key={i}
                index={i}
                btn={btn}
                setFieldValue={setFieldValue}
                parentSelector="#desktop-banner-overlay"
              />
            ))}


          </div>
        </div>

        {/* Laptop Base */}
        <div className="bg-gray-800 h-4 w-[100%]  mx-auto mt-[-1px]" />
      </div>
    </div>

    {/* 📱 Mobile Preview */}
    <div className="relative flex flex-col items-center">
      <div className="text-gray-700 text-sm font-medium mb-2">Mobile Preview</div>

      {/* Mobile Frame */}
      <div className="relative bg-black rounded-[2rem] w-[270px] h-[450px] shadow-xl border-[6px] border-gray-800 overflow-hidden flex justify-center items-center">
        <div className="absolute top-2 w-24 h-4 bg-gray-900 rounded-full" />

        {/* Mobile Banner Display */}
        <div className="relative w-[240px] h-[350px] rounded-[0.3rem] overflow-hidden bg-gray-100 mt-6">
          <img
            src={banners[selectedBannerIndex]?.url}
            alt="mobile-preview"
            className="w-full h-[130px] object-cover pointer-events-none select-none mt-10"
            draggable="false"
          />

          <div
            id="mobile-banner-overlay"
            className="absolute inset-0 w-full h-[130px] overflow-hidden  mt-10"
            style={{ touchAction: "none" }}
          >
      {/* 🏷 Offer */}
{values?.offerQuote && (
  <DraggableText
    valueKey="mobileOffer"
    text={values.offerQuote}
    color={values.mobileOfferColor}
    fontFamily={values.offerFontFamily}
    fontSize={values.mobileOfferFontSize}
    fontWeight={values.offerFontWeight}
    top={values.mobileOfferTop}
    left={values.mobileOfferLeft}
    setFieldValue={setFieldValue}
    parentSelector="#mobile-banner-overlay"
  />
)}

{/* 🧾 Title */}
{values?.title && (
  <DraggableText
    valueKey="mobileTitle"
    text={values.title}
    color={values.mobileTitleColor}
    fontFamily={values.titleFontFamily}
    fontSize={values.mobileTitleFontSize}
    fontWeight={values.titleFontWeight}
    top={values.mobileTitleTop}
    left={values.mobileTitleLeft}
    setFieldValue={setFieldValue}
    parentSelector="#mobile-banner-overlay"
  />
)}

{/* 📝 Description */}
{values?.description && (
  <DraggableText
    valueKey="mobileDesc"
    text={values.description}
    color={values.mobileDescColor}
    fontFamily={values.descFontFamily}
    fontSize={values.mobileDescFontSize}
    fontWeight={values.descFontWeight}
    top={values.mobileDescTop}
    left={values.mobileDescLeft}
    textAlign="center"
    setFieldValue={setFieldValue}
    parentSelector="#mobile-banner-overlay"
  />
)}


            {/* 🎯 Buttons */}
            {values?.buttons?.map((btn, i) => (
              <DraggableButton
                key={i}
                index={i}
                btn={{
                  ...btn,
                  fontSize: Math.max(btn.fontSize * 0.8, 10),
                }}
                setFieldValue={setFieldValue}
                parentSelector="#mobile-banner-overlay"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)}


    {/* Offer Section */}
<Section title="Offer Text" icon={<MapPin />}>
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

  {/* ✅ Mobile-specific settings */}
  <details className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-md">
    <summary className="cursor-pointer font-semibold text-sm text-gray-700">
      📱 Mobile Settings
    </summary>
    <div className="mt-3 space-y-2">
      <LabeledNumber name="mobileOfferFontSize" label="Font Size (Mobile)" />
      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="mobileOfferTop" label="Top (%) (Mobile)" />
        <LabeledNumber name="mobileOfferLeft" label="Left (%) (Mobile)" />
      </div>
      <ColorField name="mobileOfferColor" label="Color (Mobile)" />
    </div>
  </details>
</Section>

{/* Title Section */}
<Section title="Title Text" icon={<MapPin />}>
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

  {/* ✅ Mobile settings */}
  <details className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-md">
    <summary className="cursor-pointer font-semibold text-sm text-gray-700">
      📱 Mobile Settings
    </summary>
    <div className="mt-3 space-y-2">
      <LabeledNumber name="mobileTitleFontSize" label="Font Size (Mobile)" />
      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="mobileTitleTop" label="Top (%) (Mobile)" />
        <LabeledNumber name="mobileTitleLeft" label="Left (%) (Mobile)" />
      </div>
      <ColorField name="mobileTitleColor" label="Color (Mobile)" />
    </div>
  </details>
</Section>

{/* Description Section */}
<Section title="Description" icon={<MapPin />}>
  <LabeledField name="description" label="Description Text" />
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

  {/* ✅ Mobile settings */}
  <details className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-md">
    <summary className="cursor-pointer font-semibold text-sm text-gray-700">
      📱 Mobile Settings
    </summary>
    <div className="mt-3 space-y-2">
      <LabeledNumber name="mobileDescFontSize" label="Font Size (Mobile)" />
      <div className="grid grid-cols-2 gap-3">
        <LabeledNumber name="mobileDescTop" label="Top (%) (Mobile)" />
        <LabeledNumber name="mobileDescLeft" label="Left (%) (Mobile)" />
      </div>
      <ColorField name="mobileDescColor" label="Color (Mobile)" />
    </div>
  </details>
</Section>


        {/* Buttons Section */}
        <Section title="Banner Link Buttons">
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
                    <Field name={`buttons[${index}].text`} className={inputClass} placeholder="Text" />
                    <Field name={`buttons[${index}].link`} className={inputClass} placeholder="Link" />
                    <Field name={`buttons[${index}].top`} type="number" className={inputClass} placeholder="Top" />
                    <Field name={`buttons[${index}].left`} type="number" className={inputClass} placeholder="Left" />
                    <Field name={`buttons[${index}].bgColor`} type="color" className="h-10 w-full border rounded-md" />
                    <Field name={`buttons[${index}].textColor`} type="color" className="h-10 w-full border rounded-md" />
                    <Field name={`buttons[${index}].borderRadius`} type="number" className={inputClass} placeholder="Radius" />
                    <div className="flex items-end justify-center">
                      <button
                        type="button"
                        onClick={() => arrayHelpers.remove(index)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          />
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
      className={`p-1 rounded-md select-none ${
        isSelected ? "ring-2 ring-yellow-400 bg-white/10" : ""
      }`}
    >
      {isSelected && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded shadow-md opacity-80 pointer-events-none">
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


