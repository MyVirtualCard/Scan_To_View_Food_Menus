// import React, { useContext, useEffect, useState, useCallback } from "react";
// import "./styles/Template.scss";
// import Template1 from "../../../assets/Template_Image/new4.png";
// import { AppContext } from "../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { useFormik } from "formik";
// import axios from "axios";
// import { RxUpdate } from "react-icons/rx";
// import { FaRegSave } from "react-icons/fa";
// import Lottie from "lottie-react";
// import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Check,
//   CheckCircle2,
//   Eye,
//   LayoutTemplate,
//   Palette,
//   RefreshCw,
//   ShoppingBag,
//   Sparkles,
//   ArrowRight,
//   Monitor,
//   Smartphone,
//   Store,
// } from "lucide-react";

// const Templates = [
//   {
//     id: 1,
//     name: "Template 1",
//     category: "Hotel",
//     image: Template1,
//     note: "A clean ordering experience for restaurants and stores.",
//     tag: "Classic",
//     features: [
//       "Product showcase",
//       "Order-friendly layout",
//       "Responsive design",
//     ],
//   },
// ];

// const Template = () => {
//   const navigate = useNavigate();

//   const { SelectedTemplate, setSelectedTemplate, backendUrl, shop } =
//     useContext(AppContext);

//   const shopUsername = shop?.[0]?.shopUsername;

//   const [templateAdded, setTemplateAdded] = useState(false);
//   const [savedTemplate, setSavedTemplate] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [previewTemplate, setPreviewTemplate] = useState(null);

//   // Fetch existing store template
//   const fetchCurrentTemplate = useCallback(async () => {
//     if (!shopUsername || !backendUrl) {
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await axios.get(
//         `${backendUrl}/api/menu_template/${shopUsername}`,
//         { withCredentials: true },
//       );

//       const template = res.data?.data;
//       const current = template?.SelectedTemplate ?? null;

//       setTemplateAdded(Boolean(current));
//       setSavedTemplate(current);
//       setSelectedTemplate(current);
//     } catch (error) {
//       console.error("Template fetch error:", error);
//       toast.error(error.response?.data?.message || "Failed to fetch template");
//     } finally {
//       setLoading(false);
//     }
//   }, [backendUrl, shopUsername, setSelectedTemplate]);

//   useEffect(() => {
//     if (shopUsername) {
//       fetchCurrentTemplate();
//     }
//   }, [shopUsername, fetchCurrentTemplate]);

//   // Select template
//   const handleTemplateSelection = (id) => {
//     setSelectedTemplate((previous) => (previous === id ? null : id));
//   };

//   // Save template
//   const formik = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       shopUsername: shopUsername || "",
//       SelectedTemplate: savedTemplate || null,
//     },
//     onSubmit: async () => {
//       if (!shopUsername) {
//         toast.error("Please select a store first.");
//         return;
//       }

//       if (!SelectedTemplate) {
//         toast.error("Please select a template first.");
//         return;
//       }

//       const toastId = toast.loading("Saving your store design...");
//       setSubmitting(true);

//       try {
//         const values = {
//           shopUsername,
//           SelectedTemplate,
//         };

//         const res = await axios.post(
//           `${backendUrl}/api/menu_template/${shopUsername}`,
//           values,
//           { withCredentials: true },
//         );

//         toast.dismiss(toastId);
//         toast.success(res.data.message || "Template saved successfully");

//         setTemplateAdded(true);
//         setSavedTemplate(SelectedTemplate);

//         navigate("/client/My-Orders");
//       } catch (error) {
//         toast.dismiss(toastId);
//         toast.error(error.response?.data?.message || "Failed to save template");
//       } finally {
//         setSubmitting(false);
//       }
//     },
//   });

//   // Update existing template
//   const handleTemplateUpdate = async () => {
//     if (!shopUsername || !SelectedTemplate) {
//       toast.error("Please select a template first.");
//       return;
//     }

//     if (SelectedTemplate === savedTemplate) {
//       toast.error("This template is already active.");
//       return;
//     }

//     const toastId = toast.loading("Updating your store design...");
//     setSubmitting(true);

//     try {
//       const data = {
//         shopUsername,
//         SelectedTemplate,
//       };

//       const res = await axios.put(
//         `${backendUrl}/api/menu_template/update_with_URL/${shopUsername}`,
//         data,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         },
//       );

//       toast.dismiss(toastId);
//       toast.success(res.data.message || "Template updated successfully");

//       setSavedTemplate(SelectedTemplate);
//       setTemplateAdded(true);
//     } catch (error) {
//       toast.dismiss(toastId);
//       toast.error(error.response?.data?.message || "Failed to update template");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const activeTemplate = Templates.find((item) => item.id === SelectedTemplate);

//   const hasChanges = SelectedTemplate !== savedTemplate;

//   // No store
//   if (!shop?.length) {
//     return (
//       <div className="min-h-[75vh] bg-[#FFFAF5] p-4 sm:p-8">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-[#F0DFE9] bg-white px-5 py-12 text-center shadow-sm"
//         >
//           <Lottie animationData={nodataAnime} loop className="w-44 sm:w-56" />

//           <h2 className="mt-3 text-xl font-extrabold text-[#382B46]">
//             No Store Created
//           </h2>

//           <p className="mt-2 max-w-sm text-sm leading-6 text-[#85758D]">
//             Create your online store before choosing its design template.
//           </p>

//           <Link
//             to="/client/My-Shop"
//             className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
//           >
//             Create Your Store
//             <ArrowRight size={17} />
//           </Link>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#FFFAF5] px-1 py-1 pb-28 sm:px-1 sm:py-1 lg:px-1">
//       <div className="mx-auto max-w-[1450px] space-y-3">
//         {/* Page Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="relative overflow-hidden rounded-md border border-[#d1c1ca] bg-white p-2 shadow-sm sm:p-2"
//         >
//           <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-[#F8E5F3] blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-[#EFE3FA] blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
//             <div className="flex items-start gap-3">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FCE7F3] to-[#EFE3FA] text-[#913BA5]">
//                 <LayoutTemplate size={24} />
//               </div>

//               <div>
//                 <div className="flex flex-wrap items-center gap-2">
//                   <h1 className="text-xl font-extrabold tracking-tight text-[#382B46] sm:text-2xl">
//                     Store Design Studio
//                   </h1>

//                   <span className="rounded-full border border-[#EAD7F2] bg-[#F9F0FC] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#813A9E]">
//                     Customization
//                   </span>
//                 </div>

//                 <p className="mt-1 max-w-xl text-xs leading-5 text-[#85758D] sm:text-sm">
//                   Choose a professional storefront layout that represents your
//                   business and improves the shopping experience.
//                 </p>

//                 <div className="mt-3 flex flex-wrap items-center gap-2">
//                   <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8F3FA] px-2.5 py-1.5 text-[10px] font-semibold text-[#74677D]">
//                     <Store size={12} />
//                     {shopUsername}
//                   </span>

//                   <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F0FAF4] px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700">
//                     <CheckCircle2 size={12} />
//                     Store Connected
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={fetchCurrentTemplate}
//               disabled={loading || submitting}
//               className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-md border border-[#e7cef1] bg-white px-4 text-xs font-bold text-[#813A9E] transition hover:bg-[#F9F0FC] disabled:opacity-50 md:self-center"
//             >
//               <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
//               Refresh
//             </button>
//           </div>
//         </motion.div>

//         {/* Selection Overview */}
//         <div
//           className="
//     -mx-3 flex snap-x snap-mandatory gap-3
//     overflow-x-auto px-3 pb-3
//     scrollbar-hide
//     sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0
//     lg:grid-cols-3
//   "
//         >
//           <div className="w-[calc(50%-6px)] min-w-[155px] shrink-0 snap-start rounded-xl border border-[#F0DFE9] bg-white p-3.5 shadow-sm sm:w-auto">
//             <div className="flex items-center gap-2 text-[#913BA5]">
//               <Palette size={17} />
//               <span className="text-[10px] font-bold uppercase tracking-wide text-[#85758D]">
//                 Available Designs
//               </span>
//             </div>
//             <p className="mt-2 text-2xl font-extrabold text-[#382B46]">
//               {Templates.length.toString().padStart(2, "0")}
//             </p>
//             <p className="mt-0.5 text-[10px] text-[#A294AA]">
//               Storefront templates
//             </p>
//           </div>

//           <div className="w-[calc(50%-6px)] min-w-[155px] shrink-0 snap-start rounded-xl border border-[#F0DFE9] bg-white p-3.5 shadow-sm sm:w-auto">
//             <div className="flex items-center gap-2 text-[#C83E86]">
//               <CheckCircle2 size={17} />
//               <span className="text-[10px] font-bold uppercase tracking-wide text-[#85758D]">
//                 Current Design
//               </span>
//             </div>
//             <p className="mt-2 truncate text-xl font-extrabold text-[#382B46]">
//               {savedTemplate ? `Template ${savedTemplate}` : "Not selected"}
//             </p>
//             <p className="mt-0.5 text-[10px] text-[#A294AA]">
//               Saved store design
//             </p>
//           </div>

//           <div className="w-[calc(50%-6px)] min-w-[155px] shrink-0 snap-start rounded-xl border border-[#F0DFE9] bg-white p-3.5 shadow-sm sm:w-auto">
//             <div className="flex items-center gap-2 text-[#913BA5]">
//               <Sparkles size={17} />
//               <span className="text-[10px] font-bold uppercase tracking-wide text-[#85758D]">
//                 Your Selection
//               </span>
//             </div>
//             <p className="mt-2 truncate text-xl font-extrabold text-[#382B46]">
//               {activeTemplate?.name || "Choose a design"}
//             </p>
//             <p className="mt-0.5 text-[10px] text-[#A294AA]">
//               {hasChanges ? "Changes not saved yet" : "Selection is up to date"}
//             </p>
//           </div>
//         </div>

//         {/* Template Section */}
//         <div className="space-y-4">
//           <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
//             <div>
//               <h2 className="text-base font-extrabold text-[#382B46] sm:text-lg">
//                 Explore Storefront Designs
//               </h2>
//               <p className="mt-1 text-xs text-[#85758D]">
//                 Select a template to see its highlighted preview.
//               </p>
//             </div>

//             <span className="text-[10px] font-semibold text-[#A294AA]">
//               {Templates.length} design available
//             </span>
//           </div>

//           {loading ? (
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
//               {[1, 2, 3].map((item) => (
//                 <div
//                   key={item}
//                   className="overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white"
//                 >
//                   <div className="aspect-[4/3] animate-pulse bg-[#F6EDF6]" />
//                   <div className="space-y-3 p-4">
//                     <div className="h-4 w-1/2 animate-pulse rounded bg-[#F6EDF6]" />
//                     <div className="h-3 w-full animate-pulse rounded bg-[#F6EDF6]" />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 lg:grid-cols-4 sm:p-0 p-10">
//               {Templates.map((template, index) => {
//                 const isSelected = SelectedTemplate === template.id;
//                 const isSaved = savedTemplate === template.id;

//                 return (
//                   <motion.div
//                     key={template.id}
//                     initial={{ opacity: 0, y: 18 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: index * 0.08 }}
//                     className={`
//                       group relative overflow-hidden rounded-3xl border-2
//                       bg-white transition-all duration-300
//                       ${
//                         isSelected
//                           ? "border-[#913BA5] shadow-[0_10px_30px_rgba(145,59,165,0.14)]"
//                           : "border-[#F0DFE9] shadow-sm hover:-translate-y-1 hover:border-[#D9B5E6] hover:shadow-lg"
//                       }
//                     `}
//                   >
//                     {/* Image Preview */}
//                     <div className="relative aspect-[4/4] overflow-hidden bg-[#F7F0F7]">
//                       <img
//                         src={template.image}
//                         alt={`${template.name} storefront preview`}
//                         loading="lazy"
//                         className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
//                       />

//                       <div className="absolute inset-0 bg-gradient-to-t from-[#24152F]/45 via-transparent to-transparent" />

//                       <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-bold text-[#813A9E] shadow-sm backdrop-blur">
//                         {template.tag}
//                       </span>

//                       {isSaved && (
//                         <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
//                           <Check size={12} />
//                           Active
//                         </span>
//                       )}

//                       {isSelected && (
//                         <motion.div
//                           initial={{ scale: 0.7, opacity: 0 }}
//                           animate={{ scale: 1, opacity: 1 }}
//                           className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#913BA5] text-white shadow-lg"
//                         >
//                           <Check size={19} strokeWidth={3} />
//                         </motion.div>
//                       )}
//                     </div>

//                     {/* Content */}
//                     <div className="p-2">
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="min-w-0">
//                           <h3 className="text-sm font-extrabold text-[#382B46]">
//                             {template.name}
//                           </h3>

//                           <p className="mt-1 text-[11px] leading-5 text-[#85758D]">
//                             {template.note}
//                           </p>
//                         </div>

//                         <span className="shrink-0 rounded-lg bg-[#F8EFFB] px-2 py-1 text-[9px] font-bold text-[#813A9E]">
//                           {template.category}
//                         </span>
//                       </div>

//                       <div className="my-1 space-y-2 border-t border-[#F5ECF2] pt-1">
//                         {template.features.map((feature) => (
//                           <div
//                             key={feature}
//                             className="flex items-center gap-2 text-[10px] font-medium text-[#74677D]"
//                           >
//                             <CheckCircle2
//                               size={13}
//                               className="shrink-0 text-emerald-500"
//                             />
//                             {feature}
//                           </div>
//                         ))}
//                       </div>

//                       <div className="flex gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setPreviewTemplate(template)}
//                           className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-sm border border-[#e6ccf1] bg-white text-[11px] font-bold text-[#813A9E] transition hover:bg-[#F9F0FC]"
//                         >
//                           <Eye size={14} />
//                           Preview
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => handleTemplateSelection(template.id)}
//                           className={`
//                             inline-flex h-9 flex-1 items-center justify-center gap-1  rounded-sm text-[11px] font-bold transition
//                             ${
//                               isSelected
//                                 ? "bg-[#F8EFFB] text-[#813A9E]"
//                                 : "bg-gradient-to-r from-[#E7489B] to-[#913BA5] text-white shadow-sm hover:opacity-90"
//                             }
//                           `}
//                         >
//                           {isSelected ? (
//                             <>
//                               <Check size={14} />
//                               Selected
//                             </>
//                           ) : (
//                             <>
//                               <Palette size={14} />
//                               Select Design
//                             </>
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         {/* Selection Notice */}
//         {activeTemplate && hasChanges && (
//           <motion.div
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="flex items-start gap-3 rounded-md border border-[#EAD7F2] bg-[#F9F0FC] p-3"
//           >
//             <Sparkles size={17} className="mt-0.5 shrink-0 text-[#913BA5]" />
//             <div>
//               <p className="text-xs font-bold text-[#813A9E]">
//                 {activeTemplate.name} selected
//               </p>
//               <p className="mt-1 text-[11px] text-[#85758D]">
//                 Your selection has not been saved yet. Use the button below to
//                 apply this design to your store.
//               </p>
//             </div>
//           </motion.div>
//         )}

//         {/* Mobile / Desktop Save Bar */}
//         <div className="relative inset-x-0 bottom-0 z-40 border-t border-[#d8d8d8] bg-white/95 p-3 shadow-[0_-8px_30px_rgba(56,43,70,0.08)] backdrop-blur-lg sm:sticky sm:bottom-0 sm:rounded-md sm:border sm:p-2">
//           <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-3">
//             <div className="min-w-0">
//               <p className="text-[10px] font-semibold text-[#96869D]">
//                 {templateAdded ? "Current saved design" : "Selected design"}
//               </p>
//               <p className="truncate text-xs font-extrabold text-[#382B46] sm:text-sm">
//                 {activeTemplate?.name ||
//                   (savedTemplate
//                     ? `Template ${savedTemplate}`
//                     : "No template selected")}
//               </p>
//             </div>

//             {templateAdded ? (
//               <button
//                 type="button"
//                 onClick={handleTemplateUpdate}
//                 disabled={
//                   submitting || loading || !SelectedTemplate || !hasChanges
//                 }
//                 className="
//                   inline-flex h-11 shrink-0 items-center justify-center gap-2
//                   rounded-sm bg-gradient-to-r from-[#E7489B] to-[#913BA5]
//                   px-4 text-xs font-bold text-white shadow-md
//                   transition hover:-translate-y-0.5
//                   disabled:cursor-not-allowed disabled:opacity-45
//                   sm:px-6
//                 "
//               >
//                 {submitting ? (
//                   <RefreshCw size={15} className="animate-spin" />
//                 ) : (
//                   <RxUpdate size={16} />
//                 )}
//                 {submitting ? "Updating..." : "Update Design"}
//               </button>
//             ) : (
//               <button
//                 type="button"
//                 onClick={formik.handleSubmit}
//                 disabled={submitting || loading || !SelectedTemplate}
//                 className="
//                   inline-flex h-11 shrink-0 items-center justify-center gap-2
//                   rounded-xl bg-gradient-to-r from-[#E7489B] to-[#913BA5]
//                   px-4 text-xs font-bold text-white shadow-md
//                   transition hover:-translate-y-0.5
//                   disabled:cursor-not-allowed disabled:opacity-45
//                   sm:px-6
//                 "
//               >
//                 {submitting ? (
//                   <RefreshCw size={15} className="animate-spin" />
//                 ) : (
//                   <FaRegSave size={15} />
//                 )}
//                 {submitting ? "Saving..." : "Save Design"}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Preview Modal */}
//       <AnimatePresence>
//         {previewTemplate && (
//           <motion.div
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-[#24152F]/70 p-3 backdrop-blur-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setPreviewTemplate(null)}
//           >
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95, y: 15 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.95 }}
//               onClick={(e) => e.stopPropagation()}
//               className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl sm:p-5"
//             >
//               <div className="mb-3 flex items-center justify-between">
//                 <div>
//                   <h3 className="text-sm font-extrabold text-[#382B46]">
//                     {previewTemplate.name} Preview
//                   </h3>
//                   <p className="text-[10px] text-[#96869D]">
//                     Storefront design preview
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setPreviewTemplate(null)}
//                   className="rounded-lg bg-[#F8EFFB] px-3 py-2 text-xs font-bold text-[#813A9E]"
//                 >
//                   Close
//                 </button>
//               </div>

//               <img
//                 src={previewTemplate.image}
//                 alt={`${previewTemplate.name} full preview`}
//                 className="max-h-[72vh] w-full rounded-xl border border-[#F0DFE9] object-contain"
//               />

//               <button
//                 type="button"
//                 onClick={() => {
//                   handleTemplateSelection(previewTemplate.id);
//                   setPreviewTemplate(null);
//                 }}
//                 className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E7489B] to-[#913BA5] text-xs font-bold text-white"
//               >
//                 <Check size={15} />
//                 Select This Design
//               </button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default Template;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  LayoutTemplate,
  Monitor,
  Palette,
  RefreshCw,
  Smartphone,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { RxUpdate } from "react-icons/rx";
import { FaRegSave } from "react-icons/fa";
import Lottie from "lottie-react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../Context/Global_Context";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import { createPortal } from "react-dom";
// Add the two supplied screenshots to this folder with these names.
// Keep the import paths aligned with your actual project structure.
import GroceryDesktop from "../../../assets/Template_Image/grocery-desktop.png";
import GroceryMobile from "../../../assets/Template_Image/grocery-mobile.png";
import WomenFasionDesktop from "../../../assets/Template_Image/fashion-desktop.png";
import WomenFasionMobile from "../../../assets/Template_Image/fashion-mobile.png";
import FootwearDesktop from "../../../assets/Template_Image/footwear_desktop.png";
import FootwearMobile from "../../../assets/Template_Image/footwear_mobile.png";
const TEMPLATES = [
  {
    id: 1, // Keep this ID aligned with the template ID stored by your backend.
    name: "Fresh Market",
    category: "Grocery & Essentials",
    image: GroceryDesktop,
    desktopImage: GroceryDesktop,
    mobileImage: GroceryMobile,
    tag: "Grocery bestseller",
    description:
      "A fresh, produce-first storefront designed to make everyday grocery shopping feel simple, fast and trustworthy.",
    features: [
      "Fresh produce-led hero section",
      "Desktop and mobile storefront layouts",
      "Quick access to shop, categories and offers",
      "Responsive shopping navigation",
    ],
    palette: ["#477D08", "#EAF6D9", "#173B2B"],
  },

  {
    id: 2, // Keep aligned with the backend template ID.
    name: "Women Fashion",
    category: "Apparel",
    image: WomenFasionDesktop,
    desktopImage: WomenFasionDesktop,
    mobileImage: WomenFasionMobile,
    tag: "Elegant fashion boutique",
    description:
      "A refined women's fashion storefront featuring elegant collections, stylish product displays and a seamless shopping experience across desktop and mobile.",
    features: [
      "Elegant fashion-focused hero section",
      "Desktop and mobile storefront layouts",
      "Fashion categories and new arrivals",
      "Wishlist, cart and responsive navigation",
      "Soft blush pink and rose color palette",
      "Premium boutique-inspired product cards",
    ],
    palette: ["#B84C68", "#FFF5F7", "#272126"],
  },

  {
    id: 3, // Must match backend template ID.
    name: "Footwear",
    category: "Footwear",

    // Footwear-specific preview images
    image: FootwearDesktop,
    desktopImage: FootwearDesktop,
    mobileImage: FootwearMobile,

    tag: "Step Into Your Style",

    description:
      "A modern footwear storefront designed to showcase sneakers, casual shoes, formal footwear and premium collections with stylish product displays and a seamless shopping experience across desktop and mobile.",

    features: [
      "Premium footwear-focused hero section",
      "Dedicated desktop and mobile storefront layouts",
      "Sneakers, casual, formal and sports categories",
      "New arrivals and trending footwear collections",
      "Wishlist, cart and responsive navigation",
      "Advanced footwear product cards",
      "Size and color variant selection",
      "Modern product filtering and sorting",
    ],

    // Premium footwear color palette
    palette: ["#242424", "#F5F3EF", "#C58B52"],
  },
];

const pageVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut", staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const Template = () => {
  const navigate = useNavigate();
  const { SelectedTemplate, setSelectedTemplate, backendUrl, shop } =
    useContext(AppContext);

  const shopUsername = shop?.[0]?.shopUsername;

  const [savedTemplate, setSavedTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [previewDevice, setPreviewDevice] = useState("desktop");

  const activeTemplate = useMemo(
    () => TEMPLATES.find((item) => item.id === SelectedTemplate) || null,
    [SelectedTemplate],
  );

  const hasChanges = SelectedTemplate !== savedTemplate;
  const hasSavedTemplate = savedTemplate !== null;

  const fetchCurrentTemplate = useCallback(async () => {
    if (!shopUsername || !backendUrl) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(
        `${backendUrl}/api/menu_template/${shopUsername}`,
        { withCredentials: true },
      );

      const current = res.data?.data?.SelectedTemplate ?? null;
      setSavedTemplate(current);
      setSelectedTemplate(current);
    } catch (error) {
      console.error("Template fetch error:", error);
      toast.error(
        error.response?.data?.message || "Unable to load your store design.",
      );
    } finally {
      setLoading(false);
    }
  }, [backendUrl, shopUsername, setSelectedTemplate]);

  useEffect(() => {
    fetchCurrentTemplate();
  }, [fetchCurrentTemplate]);

  useEffect(() => {
    if (!previewTemplate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setPreviewTemplate(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewTemplate]);

  const handleTemplateSelection = (id) => {
    setSelectedTemplate((current) => (current === id ? null : id));
  };

  const persistTemplate = async (method) => {
    if (!shopUsername) {
      toast.error("Please select a store first.");
      return;
    }

    if (!SelectedTemplate) {
      toast.error("Choose a storefront design before continuing.");
      return;
    }

    if (method === "update" && SelectedTemplate === savedTemplate) {
      toast.error("This design is already active.");
      return;
    }

    const toastId = toast.loading(
      method === "update"
        ? "Updating your storefront..."
        : "Saving your storefront...",
    );
    setSubmitting(true);

    try {
      const payload = {
        shopUsername,
        SelectedTemplate,
      };

      let response;

      if (method === "update") {
        response = await axios.put(
          `${backendUrl}/api/menu_template/update_with_URL/${shopUsername}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );
      } else {
        response = await axios.post(
          `${backendUrl}/api/menu_template/${shopUsername}`,
          payload,
          { withCredentials: true },
        );
      }

      toast.dismiss(toastId);
      toast.success(
        response.data?.message ||
          (method === "update"
            ? "Design updated successfully."
            : "Design saved successfully."),
      );
      setSavedTemplate(SelectedTemplate);

      if (method === "save") navigate("/client/My-Orders");
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(
        error.response?.data?.message ||
          (method === "update"
            ? "Failed to update design."
            : "Failed to save design."),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openPreview = (template) => {
    setPreviewDevice("desktop");
    setPreviewTemplate(template);
  };

  if (!shop?.length) {
    return (
      <div className="min-h-[75vh] bg-[#f6f8f3] px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-[#e5eadf] bg-white px-6 py-10 text-center shadow-sm"
        >
          <Lottie animationData={nodataAnime} loop className="w-44 sm:w-52" />
          <h2 className="mt-3 text-xl font-black tracking-tight text-slate-900">
            Create your store first
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Your storefront design is connected to a store. Create or select a
            store before choosing its grocery theme.
          </p>
          <Link
            to="/client/My-Shop"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#477d08] px-5 text-sm font-bold text-white shadow-lg shadow-[#477d08]/15 transition hover:-translate-y-0.5 hover:bg-[#386506]"
          >
            Create your store <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f8f3] pb-28 text-slate-800">
      <div className="mx-auto w-full max-w-[1500px] space-y-5 px-1 py-1 sm:px-0 sm:py-0 lg:px-0">
        {/* Header */}
        <motion.header
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          className="relative isolate overflow-hidden rounded-md border border-[#e3eadb] bg-[#e0e4ee] p-4 shadow-[0_8px_30px_rgba(31,55,22,0.05)] sm:p-6"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-[#e8f4d9] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/3 -z-10 h-52 w-52 rounded-full bg-[#f1f7e8] blur-3xl" />

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <motion.div
              variants={itemVariants}
              className="flex min-w-0 items-start gap-3"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf6e3] text-[#477d08]">
                <LayoutTemplate size={23} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                    Storefront Studio
                  </h1>
                  <span className="rounded-full border border-[#dcebcf] bg-[#f3f9ed] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#477d08]">
                    Template selection
                  </span>
                </div>
                <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
                  Preview your grocery storefront on desktop and mobile, then
                  apply the design to your store.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600">
                    <Store size={13} className="shrink-0 text-[#477d08]" />
                    <span className="truncate">{shopUsername}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#f0f8e9] px-2.5 py-1.5 text-[11px] font-semibold text-[#477d08]">
                    <CheckCircle2 size={13} /> Store connected
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.button
              variants={itemVariants}
              type="button"
              onClick={fetchCurrentTemplate}
              disabled={loading || submitting}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-md border border-[#bec9b5] bg-white px-4 text-xs font-bold text-slate-700 transition hover:border-[#9fbe81] hover:bg-[#f7fbf3] disabled:cursor-not-allowed disabled:opacity-50 md:self-center"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Refresh status
            </motion.button>
          </div>
        </motion.header>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              label: "Available templates",
              value: String(TEMPLATES.length).padStart(2, "0"),
              helper: "Grocery storefront designs",
              icon: Palette,
            },
            {
              label: "Currently active",
              value: savedTemplate
                ? TEMPLATES.find((item) => item.id === savedTemplate)?.name ||
                  `Template ${savedTemplate}`
                : "Not set",
              helper: "Your published store design",
              icon: CheckCircle2,
            },
            {
              label: "Your selection",
              value: activeTemplate?.name || "Choose a design",
              helper: hasChanges
                ? "Unsaved changes"
                : "Selection is up to date",
              icon: Sparkles,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="min-w-0 rounded-md border border-[#d8d8d8] bg-white p-2 shadow-sm"
              >
                <div className="flex items-center gap-2 text-[#477d08]">
                  <Icon size={16} />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
                    {stat.label}
                  </span>
                </div>
                <p className="mt-2 truncate text-lg font-black text-slate-900">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {stat.helper}
                </p>
              </motion.div>
            );
          })}
        </section>

        {/* Template selection */}
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#6b963e]">
                Choose your experience
              </p>
              <h2 className="mt-1 text-lg font-black tracking-tight text-slate-950 sm:text-xl">
                Grocery storefront template
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                One cohesive design, carefully adapted for large and small
                screens.
              </p>
            </div>
            <span className="mt-2 w-fit rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-slate-500 ring-1 ring-slate-200 sm:mt-0">
              {TEMPLATES.length} template available
            </span>
          </div>

          {loading ? (
            <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
              <div className="aspect-[16/9] animate-pulse rounded-3xl bg-[#e7eddf]" />
              <div className="space-y-3 rounded-3xl bg-white p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-[#e7eddf]" />
                <div className="h-3 w-full animate-pulse rounded bg-[#eef2e9]" />
                <div className="h-3 w-4/5 animate-pulse rounded bg-[#eef2e9]" />
                <div className="h-10 w-full animate-pulse rounded-xl bg-[#e7eddf]" />
              </div>
            </div>
          ) : (
            TEMPLATES.map((template) => {
              const isSelected = SelectedTemplate === template.id;
              const isSaved = savedTemplate === template.id;

              return (
                <motion.article
                  key={template.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`overflow-hidden rounded-md p-2 border bg-white shadow-[0_10px_35px_rgba(31,55,22,0.06)] transition ${
                    isSelected
                      ? "border-[#78a94b] ring-2 ring-[#78a94b]/15"
                      : "border-[#e4eadf] hover:border-[#c5d8b5]"
                  }`}
                >
                  <div className="grid min-w-0 lg:grid-cols-[1fr_0.9fr]">
                    {/* Large storefront preview */}
                    <div className="group relative min-w-0 overflow-hidden bg-[#eaf3df]">
                      <div className="relative aspect-[16/10] min-h-[220px] sm:min-h-[300px] lg:aspect-auto lg:min-h-[440px]">
                        <img
                          src={template.desktopImage}
                          alt={`${template.name} grocery storefront desktop preview`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[0.95] p-2"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/5" />
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-extrabold text-[#477d08] shadow-sm backdrop-blur sm:left-5 sm:top-5">
                          <Sparkles size={12} /> {template.tag}
                        </span>
                        {isSaved && (
                          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#177245] px-3 py-1.5 text-[10px] font-extrabold text-white shadow sm:right-5 sm:top-5">
                            <Check size={12} strokeWidth={3} /> Active design
                          </span>
                        )}
                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                          <div className="min-w-0 text-white">
                            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-white/80">
                              Storefront preview
                            </p>
                            <h3 className="mt-1 truncate text-lg font-black sm:text-2xl">
                              {template.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => openPreview(template)}
                            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-white/50 bg-white/95 px-3 text-xs font-extrabold text-slate-800 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
                          >
                            <Eye size={15} /> Full preview
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Template information */}
                    <div className="flex min-w-0 flex-col p-4 sm:p-6 lg:p-7">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="inline-flex rounded-full bg-[#f0f7e9] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.13em] text-[#477d08]">
                            {template.category}
                          </span>
                          <h3 className="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                            {template.name}
                          </h3>
                        </div>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#eff6e8] text-[#477d08]">
                          <ShoppingBagIcon />
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-6 text-slate-500 sm:text-sm">
                        {template.description}
                      </p>

                      <div className="mt-5">
                        <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">
                          Included experience
                        </p>
                        <ul className="mt-3 space-y-3">
                          {template.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-xs font-semibold leading-5 text-slate-600"
                            >
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#edf6e4] text-[#477d08]">
                                <Check size={10} strokeWidth={3} />
                              </span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 rounded-2xl border border-[#e8eee2] bg-[#fafcf8] p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold text-slate-500">
                            Theme palette
                          </span>
                          <span className="text-[9px] font-semibold text-slate-400">
                            Fresh · Natural · Clean
                          </span>
                        </div>
                        <div className="mt-2 flex gap-2">
                          {template.palette.map((color) => (
                            <span
                              key={color}
                              className="h-6 w-6 flex-1 rounded-md border border-black/5"
                              style={{ backgroundColor: color }}
                              title={color}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                        <button
                          type="button"
                          onClick={() => openPreview(template)}
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#dce7d2] bg-white px-3 text-xs font-extrabold text-slate-700 transition hover:bg-[#f7fbf3]"
                        >
                          <Eye size={15} /> Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTemplateSelection(template.id)}
                          className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-3 text-xs font-extrabold transition ${
                            isSelected
                              ? "bg-[#edf6e5] text-[#477d08] ring-1 ring-[#cfe2bd]"
                              : "bg-[#477d08] text-white shadow-lg shadow-[#477d08]/15 hover:-translate-y-0.5 hover:bg-[#386506]"
                          }`}
                        >
                          {isSelected ? (
                            <Check size={15} />
                          ) : (
                            <Palette size={15} />
                          )}
                          {isSelected ? "Selected" : "Choose design"}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </section>

        {activeTemplate && hasChanges && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 rounded-2xl border border-[#dce9cf] bg-[#f1f8e9] p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#477d08]">
              <Sparkles size={17} />
            </span>
            <div>
              <p className="text-xs font-black text-[#355d16]">
                {activeTemplate.name} is ready to apply
              </p>
              <p className="mt-1 text-[11px] leading-5 text-[#688153]">
                This is a preview selection only. Save or update the design to
                apply it to your live storefront.
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e3e9dc] bg-white/95 px-3 py-3 shadow-[0_-10px_35px_rgba(26,46,16,0.09)] backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
              {hasSavedTemplate
                ? "Active storefront design"
                : "Selected design"}
            </p>
            <p className="truncate text-xs font-black text-slate-900 sm:text-sm">
              {activeTemplate?.name ||
                (savedTemplate
                  ? `Template ${savedTemplate}`
                  : "No design selected")}
            </p>
            <p className="hidden text-[10px] text-slate-400 sm:block">
              {hasChanges ? "You have unsaved changes" : "No pending changes"}
            </p>
          </div>

          {hasSavedTemplate ? (
            <button
              type="button"
              onClick={() => persistTemplate("update")}
              disabled={
                submitting || loading || !SelectedTemplate || !hasChanges
              }
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#477d08] px-4 text-xs font-extrabold text-white shadow-lg shadow-[#477d08]/15 transition hover:bg-[#386506] disabled:cursor-not-allowed disabled:opacity-40 sm:px-6"
            >
              {submitting ? (
                <RefreshCw size={15} className="animate-spin" />
              ) : (
                <RxUpdate size={15} />
              )}
              {submitting ? "Updating..." : "Update design"}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => persistTemplate("save")}
              disabled={submitting || loading || !SelectedTemplate}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#477d08] px-4 text-xs font-extrabold text-white shadow-lg shadow-[#477d08]/15 transition hover:bg-[#386506] disabled:cursor-not-allowed disabled:opacity-40 sm:px-6"
            >
              {submitting ? (
                <RefreshCw size={15} className="animate-spin" />
              ) : (
                <FaRegSave size={14} />
              )}
              {submitting ? "Saving..." : "Save design"}
            </button>
          )}
        </div>
      </div>

      {/* Desktop / Mobile Preview Modal */}

      {/* Desktop / Mobile Preview Modal */}
      {createPortal(
        <AnimatePresence>
          {previewTemplate && (
            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/50 p-0 backdrop-blur-md sm:p-4 lg:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setPreviewTemplate(null);
                }
              }}
            >
              {/* Main Modal */}
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Storefront preview"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex h-[100dvh] max-h-[900px] min-h-0 w-full max-w-6xl flex-col overflow-hidden rounded-md border border-white/20 bg-[#f8faf6] shadow-2xl sm:h-[94dvh] sm:rounded-md"
              >
                {/* HEADER */}
                <div className="flex w-full shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-3 sm:gap-4 sm:px-5 sm:py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf6e5] text-[#477d08] sm:flex">
                      <LayoutTemplate size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#6b963e]">
                        Storefront Preview
                      </p>
                      <h3 className="truncate text-sm font-black text-slate-950 sm:text-base">
                        {previewTemplate.name}
                      </h3>
                    </div>
                  </div>

                  {/* DEVICE SWITCH */}
                  <div className="flex shrink-0 items-center gap-2">
                    <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1">
                      <button
                        type="button"
                        onClick={() => setPreviewDevice("desktop")}
                        aria-pressed={previewDevice === "desktop"}
                        className={`flex h-9 items-center justify-center gap-2 rounded-lg px-2.5 text-[11px] font-bold transition-all sm:px-4 ${
                          previewDevice === "desktop"
                            ? "bg-white text-[#477d08] shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        <Monitor size={15} />
                        <span className="hidden sm:inline">Desktop</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewDevice("mobile")}
                        aria-pressed={previewDevice === "mobile"}
                        className={`flex h-9 items-center justify-center gap-2 rounded-lg px-2.5 text-[11px] font-bold transition-all sm:px-4 ${
                          previewDevice === "mobile"
                            ? "bg-white text-[#477d08] shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        <Smartphone size={15} />
                        <span className="hidden sm:inline">Mobile</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(null)}
                      aria-label="Close preview"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <X size={17} />
                    </button>
                  </div>
                </div>

                {/* PREVIEW WORKSPACE */}
                <div className="relative flex w-full min-h-0 flex-1 items-center justify-center overflow-auto  p-3 sm:p-5 lg:p-7">
                  {/* Background Decoration */}
                  {/* <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute left-[15%] top-[15%] h-48 w-48 rounded-full bg-white/70 blur-3xl" />
                    <div className="absolute bottom-[10%] right-[15%] h-56 w-56 rounded-full bg-[#d5e7c5]/70 blur-3xl" />
                  </div> */}

                  <AnimatePresence mode="wait">
                    {/* DESKTOP PREVIEW */}
                    {previewDevice === "desktop" ? (
                      <motion.div
                        key="desktop-preview"
                        initial={{ opacity: 0, scale: 0.97, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.25 }}
                        className="relative z-10 flex w-full flex-col items-center justify-center"
                      >
                        {/* Desktop Frame */}
                        <div className="w-full max-w-[1100px] overflow-hidden   sm:p-2">
                          <div className="overflow-hidden rounded-md">
                            <img
                              src={previewTemplate.desktopImage}
                              alt={`${previewTemplate.name} desktop preview`}
                              className="mx-auto block h-auto max-h-[calc(92dvh-180px)] w-full object-contain object-top"
                            />
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2 shadow-sm">
                          <Monitor size={14} className="text-[#477d08]" />
                          <span className="text-[10px] font-bold text-slate-500">
                            Desktop Storefront Preview
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      /* MOBILE PREVIEW */
                      <motion.div
                        key="mobile-preview"
                        initial={{ opacity: 0, scale: 0.95, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="relative z-10 flex w-full flex-col items-center justify-center"
                      >
                        {/* Phone Frame */}
                        <div className="relative mx-auto w-[min(100%,290px)] overflow-hidden  sm:w-[min(100%,330px)]">
                          <div className="overflow-hidden rounded-[2rem] bg-white">
                            <img
                              src={previewTemplate.mobileImage}
                              alt={`${previewTemplate.name} mobile preview`}
                              className="mx-auto block h-auto max-h-[calc(92dvh-190px)] w-full object-contain object-top"
                            />
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2 shadow-sm">
                          <Smartphone size={14} className="text-[#477d08]" />
                          <span className="text-[10px] font-bold text-slate-500">
                            Mobile Storefront Preview
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* FOOTER */}
                <div className="flex w-full shrink-0 flex-col-reverse gap-2 border-t border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3">
                  <p className="text-center text-[10px] text-slate-400 sm:text-left">
                    Preview your storefront across different devices.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTemplate(previewTemplate.id);
                      setPreviewTemplate(null);
                    }}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-sm bg-[#477d08] px-6 text-xs font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#386506]"
                  >
                    <Check size={15} strokeWidth={3} />
                    Select This Design
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
};

const ShoppingBagIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 8h14l1 13H4L5 8Z" />
    <path d="M9 9V6a3 3 0 0 1 6 0v3" />
  </svg>
);

export default Template;
