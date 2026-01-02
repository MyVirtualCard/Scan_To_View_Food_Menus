// import axios from "axios";
// import { motion, AnimatePresence, Reorder } from "framer-motion";
// import { X, Plus, GripVertical } from "lucide-react";
// import { useContext, useState } from "react";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../../../Context/Global_Context";

// const MAX_IMAGES = 5;

// export default function FootwearFieldsUpdate({ formik,Id }) {
//     let{backendUrl}=useContext(AppContext)
//   const variants = formik.values.footwearVariants || [];


//   /* ---------------- HELPERS ---------------- */

//   const update = (path, value) => formik.setFieldValue(path, value);

//   const emptyColor = {
//     colorName: "",
//     colorCode: "#000000",
//     price: "",
//     offerPrice: "",
//     discount: 0,
//     stock: "",
//     gst: 0,
//     gstType: "exclusive",
//     sku: "",
//     barcode: "",
//     productLabel: "none",
//     ImageType: "Upload_Image",
//     ImageAddress: [],
//     images: [],
//     _tempImageUrl: "",
//   };

//   /* ---------------- SIZE ---------------- */

//   const addSize = () => {
//     update("footwearVariants", [
//       ...variants,
//       { size: "", colors: [{ ...emptyColor }] },
//     ]);
//   };

//   const removeSize = (i) => {
//     const copy = [...variants];
//     copy.splice(i, 1);
//     update("footwearVariants", copy);
//   };
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const handleFootwearImageUpload = async (sizeIndex, colorIndex, files) => {
//     if (!files?.length) return;

//     const variants = [...formik.values.footwearVariants];
//     const color = variants[sizeIndex].colors[colorIndex];

//     const existing = color.images || [];

//     if (existing.length >= MAX_IMAGES) {
//       toast.error(`Maximum ${MAX_IMAGES} images allowed`);
//       return;
//     }

//     const remaining = MAX_IMAGES - existing.length;
//     const toUpload = Array.from(files).slice(0, remaining);

//     setUploading(true);
//     setUploadProgress(0);

//     const MAX_SIZE = 2 * 1024 * 1024; // 2MB
//     const progressMap = new Map();

//     const totalBytes = toUpload.reduce((s, f) => s + f.size, 0);

//     const uploads = toUpload
//       .map((file) => {
//         if (file.size > MAX_SIZE) {
//           toast.error(`${file.name} exceeds 2MB`);
//           return null;
//         }

//         const formData = new FormData();
//         const uploadedAt = Date.now();

//         formData.append("file", file);
//         formData.append("upload_preset", "zap_dine");

//         // 🔥 TEMP footwear folder (important)
//         formData.append("folder", "temp/items/footwear");
//         formData.append("context", `temp=true|uploadedAt=${uploadedAt}`);
//         formData.append("tags", "temp");

//         return axios.post(
//           "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
//           formData,
//           {
//             onUploadProgress: (e) => {
//               progressMap.set(file.name, e.loaded);
//               const loaded = [...progressMap.values()].reduce(
//                 (a, b) => a + b,
//                 0
//               );
//               setUploadProgress(Math.round((loaded / totalBytes) * 100));
//             },
//           }
//         );
//       })
//       .filter(Boolean);

//     const results = await Promise.allSettled(uploads);

//     const uploaded = results
//       .filter((r) => r.status === "fulfilled")
//       .map((r) => ({
//         url: r.value.data.secure_url,
//         public_id: r.value.data.public_id,
//       }));

//     if (uploaded.length) {
//       variants[sizeIndex].colors[colorIndex].images = [
//         ...existing,
//         ...uploaded,
//       ];

//       formik.setFieldValue("footwearVariants", variants);
//       toast.success("Images uploaded");
//     }

//     setUploading(false);
//     setUploadProgress(100);
//   };

//   /* ---------------- COLOR ---------------- */

//   const addColor = (i) => {
//     const copy = [...variants];
//     copy[i].colors.push({ ...emptyColor });
//     update("footwearVariants", copy);
//   };

//   const removeColor = (i, j) => {
//     const copy = [...variants];
//     copy[i].colors.splice(j, 1);
//     update("footwearVariants", copy);
//   };
// const deleteFootwearImage = async ({
//   itemId,
//   sizeIndex,
//   colorIndex,
//   imageIndex,
// }) => {
//   const size = formik.values.footwearVariants?.[sizeIndex];
//   if (!size || !Array.isArray(size.colors)) return;

//   const color = size.colors[colorIndex];
//   if (!color || !Array.isArray(color.images)) return;

//   const image = color.images[imageIndex];
//   if (!image) return;

//   // 🟢 CASE 1: ITEM NOT SAVED YET → UI ONLY
//   if (!itemId) {
//     formik.setFieldValue(
//       `footwearVariants[${sizeIndex}].colors[${colorIndex}].images`,
//       color.images.filter((_, i) => i !== imageIndex)
//     );
//     return;
//   }

//   // 🟢 CASE 2: Saved item, but image missing identifiers
//   if (!size._id || !color._id || !image.public_id) {
//     formik.setFieldValue(
//       `footwearVariants[${sizeIndex}].colors[${colorIndex}].images`,
//       color.images.filter((_, i) => i !== imageIndex)
//     );
//     return;
//   }

//   // 🔴 CASE 3: FULLY SAVED → BACKEND DELETE
//   const toastId = toast.loading("Deleting image...");

//   try {
//     await axios.delete(
//       `${backendUrl}/api/item/deleteImage/${itemId}/footwear/color-image`,
//       {
//         data: {
//           sizeId: size._id,
//           colorId: color._id,
//           public_id: image.public_id,
//         },
//         withCredentials: true,
//       }
//     );

//     formik.setFieldValue(
//       `footwearVariants[${sizeIndex}].colors[${colorIndex}].images`,
//       color.images.filter((_, i) => i !== imageIndex)
//     );

//     toast.success("Image deleted");
//   } catch (err) {
//     toast.error(
//       err?.response?.data?.message || "Failed to delete image"
//     );
//   } finally {
//     toast.dismiss(toastId);
//   }
// };





//   const isProbablyUrl = (value) => {
//     try {
//       new URL(value);
//       return true;
//     } catch {
//       return false;
//     }
//   };
//   const getColorError = (i, j, field) =>
//     formik.touched.footwearVariants?.[i]?.colors?.[j]?.[field] &&
//     formik.errors.footwearVariants?.[i]?.colors?.[j]?.[field];

//   /* ---------------- UI ---------------- */

//   return (
//     <div className="mt-6 space-y-6">
//       {/* HEADER */}
//       <motion.div
//         initial={{ opacity: 0, y: -8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3, ease: "easeOut" }}
//         className="
//     flex flex-col sm:flex-row sm:items-center sm:justify-between
//     gap-4
//     bg-gradient-to-r from-slate-50 to-white
//     border border-gray-200
//     rounded-xl
//     px-0 py-0
//   "
//       >
//         {/* LEFT */}
//         <div className="flex items-start gap-3">
//           <div
//             className="
//         w-10 h-10 rounded-lg
//         bg-blue-100 text-blue-600
//         flex items-center justify-center
//         text-lg
//       "
//           >
//             👟
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">
//               Footwear Variants
//             </h3>
//             <p className="text-xs text-gray-500 mt-0.5">
//               Manage sizes, colors, pricing, stock and images
//             </p>
//           </div>
//         </div>

//         {/* RIGHT */}
//         <motion.button
//           type="button"
//           onClick={addSize}
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
//         >
//           <Plus size={16} />
//           Add Size
//         </motion.button>
//       </motion.div>

//       {/* NOTE */}
//       <div className="text-xs text-gray-600 bg-blue-50 border border-blue-200 rounded-sm p-3">
//         <b>Note:</b> Footwear works as <b>Size → Color</b>. Each color has its
//         own stock, images, SKU and highlight badge.
//       </div>

//       <AnimatePresence>
//         {variants.map((sizeBlock, i) => (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="bg-white rounded-lg border border-gray-200 p-4 space-y-4"
//           >
//             {/* SIZE HEADER */}
//             <motion.div
//               layout
//               initial={{ opacity: 0, y: -6 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.25, ease: "easeOut" }}
//               className="flex justify-between items-center gap-4
//              bg-gray-50 border border-gray-200 rounded-sm
//              px-0 py-1"
//             >
//               {/* LEFT: SIZE SELECT */}
//               <div className="flex items-center gap-5 w-full max-w-xs">
//                 <span className="text-lg font-semibold text-gray-700 flex items-center gap-1">
//                   👟 Size
//                 </span>

//                 <motion.select
//                   whileFocus={{ scale: 1.02 }}
//                   whileHover={{ scale: 1.02 }}
//                   value={sizeBlock.size}
//                   onChange={(e) =>
//                     update(`footwearVariants[${i}].size`, e.target.value)
//                   }
//                   className={`flex-1 px-3 py-2 text-sm rounded-md outline-none
//         bg-white transition
//         ${
//           getColorError(i)
//             ? "border border-red-400 focus:ring-1 focus:ring-red-200"
//             : "border border-gray-300 focus:ring-1 focus:ring-blue-200"
//         }`}
//                 >
//                   <option value="">Select size</option>
//                   {[5, 6, 7, 8, 9, 10, 11].map((s) => (
//                     <option key={s} value={s}>
//                       {s} UK
//                     </option>
//                   ))}
//                 </motion.select>
//               </div>

//               {/* RIGHT: REMOVE SIZE */}
//               {variants.length > 1 && (
//                 <motion.button
//                   type="button"
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={() => removeSize(i)}
//                   className="text-red-500 hover:text-red-600
//                  bg-red-50 hover:bg-red-100
//                  p-2 rounded-full transition"
//                   title="Remove size"
//                 >
//                   <X size={16} />
//                 </motion.button>
//               )}
//             </motion.div>

//             {/* ERROR TEXT */}
//             {getColorError(i) && (
//               <motion.p
//                 initial={{ opacity: 0, y: -4 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="text-xs text-red-500 mt-1 ml-1"
//               >
//                 Size is required
//               </motion.p>
//             )}

//             {/* COLORS */}
//             {sizeBlock?.colors?.map((c, j) => (
//               <div
//                 key={j}
//                 className="border border-gray-100 rounded-md p-0 bg-gray-50 space-y-3"
//               >
//                 {/* COLOR HEADER */}
//                 <div className="flex justify-between items-center">
//                   <div className="flex gap-2 items-center">
//                     <input
//                       type="color"
//                       value={c.colorCode}
//                       onChange={(e) =>
//                         update(
//                           `footwearVariants[${i}].colors[${j}].colorCode`,
//                           e.target.value
//                         )
//                       }
//                     />
//                     <input
//                       placeholder="Color name"
//                       value={c.colorName}
//                       onChange={(e) =>
//                         update(
//                           `footwearVariants[${i}].colors[${j}].colorName`,
//                           e.target.value
//                         )
//                       }
//                       className={`w-full border rounded-md px-3 py-2 text-sm outline-none
//         ${
//           getColorError(i, j)
//             ? "border-red-400 focus:ring-red-200"
//             : "border-gray-300 focus:ring-blue-200"
//         }`}
//                     />
//                   </div>

//                   {sizeBlock.colors.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={() => removeColor(i, j)}
//                       className="text-red-500"
//                     >
//                       <X size={14} />
//                     </button>
//                   )}
//                 </div>

//                 {/* PRICE / STOCK */}
//                 <div className="grid grid-cols-3 gap-4">
//                   {[
//                     { key: "price", label: "Price (₹)", icon: "💰" },
//                     { key: "offerPrice", label: "Offer Price (₹)", icon: "🏷️" },
//                     { key: "stock", label: "Stock", icon: "📦" },
//                   ].map(({ key, label, icon }) => (
//                     <div key={key}>
//                       <label className="block text-xs font-medium text-gray-700 mb-1">
//                         {icon} {label}
//                       </label>
//                       <input
//                         type="number"
//                         value={c[key]}
//                         onChange={(e) =>
//                           update(
//                             `footwearVariants[${i}].colors[${j}].${key}`,
//                             e.target.value
//                           )
//                         }
//                         className={`w-full border rounded-md px-3 py-2 text-sm outline-none
//         ${
//           getColorError(i, j, key)
//             ? "border-red-400 focus:ring-red-200"
//             : "border-gray-300 focus:ring-blue-200"
//         }`}
//                       />
//                       {getColorError(i, j, key) && (
//                         <p className="text-xs text-red-500 mt-1">
//                           {formik.errors.footwearVariants[i].colors[j][key]}
//                         </p>
//                       )}
//                     </div>
//                   ))}
//                 </div>

//                 {/* SKU */}
//                 <div className="mt-3">
//                   <label className="block text-xs font-medium text-gray-700 mb-1">
//                     🔖 SKU
//                   </label>
//                   <input
//                     value={c.sku}
//                     onChange={(e) =>
//                       update(
//                         `footwearVariants[${i}].colors[${j}].sku`,
//                         e.target.value.toUpperCase()
//                       )
//                     }
//                     className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
//                   />
//                 </div>

//                 {/* 🖼️ COLOR IMAGES */}
//                 <div className="">
//                   <label className="block text-sm font-semibold text-gray-800 mb-2">
//                     🖼️ Images for {c.colorName || "This Color"}
//                   </label>

//                   {/* Image Type */}
//                   <select
//                     value={c.ImageType}
//                     onChange={(e) =>
//                       update(
//                         `footwearVariants[${i}].colors[${j}].ImageType`,
//                         e.target.value
//                       )
//                     }
//                     className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-4 outline-none"
//                   >
//                     <option value="Upload_Image">Upload Images</option>
//                     <option value="Paste_Image_Address">
//                       Paste Image Links
//                     </option>
//                   </select>

//                   {/* ---------- UPLOAD MODE ---------- */}
//                   {c.ImageType === "Upload_Image" && (
//                     <>
//                       {c.images.length < MAX_IMAGES && (
//                         <label
//                           className="flex flex-col items-center justify-center gap-2
//           border-2 border-dashed border-gray-300 rounded-lg p-6
//           cursor-pointer hover:border-green-400 hover:bg-green-50 transition"
//                         >
//                           <span className="text-3xl">📤</span>
//                           <span className="text-sm font-semibold">
//                             Upload images
//                           </span>
//                           <span className="text-xs text-gray-500">
//                             Max {MAX_IMAGES} images
//                           </span>

//                           <input
//                             type="file"
//                             accept="image/*"
//                             multiple
//                             className="hidden"
//                             disabled={uploading}
//                             onChange={(e) =>
//                               handleFootwearImageUpload(i, j, e.target.files)
//                             }
//                           />
//                         </label>
//                       )}

                     
//                       <div className="my-4">
//                         {c.images?.length > 0 && (
//                           <Reorder.Group
//                             axis="x"
//                             values={c.images}
//                             onReorder={(order) =>
//                               update(
//                                 `footwearVariants[${i}].colors[${j}].images`,
//                                 order
//                               )
//                             }
//                             className="grid grid-cols-3 sm:grid-cols-7 gap-3"
//                           >
//                             {c.images.map((img, imageIndex) => {
                              
//                             return(
                                    
//                               <Reorder.Item
//                                 key={img.public_id || img.url}
//                                 value={img}
//                                 whileHover={{ scale: 1.03 }}
//                                 className="group relative rounded-md overflow-hidden border border-gray-300 bg-white shadow-sm hover:border-green-500"
//                               >
//                                 {/* IMAGE */}
//                                 <img
//                                   src={img.url}
//                                   className="w-auto h-24 object-cover mx-auto"
//                                 />
//                                 <div className="count absolute -top-1 font-semibold left-0">
//                                   <small className="text-[0.7rem] text-gray-700 p-1 font-bold">
//                                     #{imageIndex + 1}
//                                   </small>
//                                 </div>
//                                 {/* DRAG HANDLE */}
//                                 {!uploading && (
//                                   <div
//                                     className="absolute inset-0 flex items-center justify-center
//           bg-black/0 group-hover:bg-black/10
//           opacity-0 group-hover:opacity-100
//           transition cursor-grab"
//                                   >
//                                     <div className="bg-blue-500 text-white p-1 rounded-sm">
//                                       <GripVertical size={16} />
//                                     </div>
//                                   </div>
//                                 )}
// {!uploading && (
// <button
//   type="button"
//   disabled={uploading}
//   onClick={() => {
//     const current =
//       formik.values.footwearVariants[i]
//         .colors[j]
//         .images[imageIndex];

//     // 🟢 UI-only (new image)
//     if (!current?.public_id) {
//       const updated =
//         formik.values.footwearVariants[i]
//           .colors[j]
//           .images.filter((_, idx) => idx !== imageIndex);

//       formik.setFieldValue(
//         `footwearVariants[${i}].colors[${j}].images`,
//         updated
//       );
//       return;
//     }

//     // 🔴 Saved image → backend delete
//  deleteFootwearImage({
//   itemId: Id,
//   sizeId: formik.values.footwearVariants[i]._id,   // ✅ REQUIRED
//   colorId: formik.values.footwearVariants[i].colors[j]._id,
//   imageIndex,
//   sizeIndex: i,
//   colorIndex: j,
// });

//   }}
//   className="absolute top-1 right-1 bg-red-500 text-white
//     p-1 rounded-full opacity-0 group-hover:opacity-100
//     hover:bg-red-600 transition"
// >
//   <X size={14} />
// </button>

// )}



//                                 {/* COVER BADGE */}
//                                 {imageIndex === 0 && (
//                                   <span
//                                     className="absolute bottom-0 left-0 bg-green-600 text-white
//                 text-[10px] px-2 py-0.5 rounded-sm"
//                                   >
//                                     Cover Image
//                                   </span>
//                                 )}
//                               </Reorder.Item>
//                             )
// })}
//                           </Reorder.Group>
//                         )}
//                       </div>
//                     </>
//                   )}

//                   {/* ---------- PASTE MODE ---------- */}
//                   {c.ImageType === "Paste_Image_Address" && (
//                     <>
//                       <div className="flex gap-2">
//                         <input
//                           value={c._tempImageUrl}
//                           onChange={(e) =>
//                             update(
//                               `footwearVariants[${i}].colors[${j}]._tempImageUrl`,
//                               e.target.value
//                             )
//                           }
//                           placeholder="https://example.com/image.jpg"
//                           className="flex-1 border rounded-md px-3 py-2 text-sm outline-none"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => {
//                             const url = c._tempImageUrl?.trim();
//                             if (!isProbablyUrl(url)) {
//                               toast.error("Invalid image URL");
//                               return;
//                             }
//                             update(
//                               `footwearVariants[${i}].colors[${j}].ImageAddress`,
//                               [...c.ImageAddress, url]
//                             );
//                             update(
//                               `footwearVariants[${i}].colors[${j}]._tempImageUrl`,
//                               ""
//                             );
//                           }}
//                           className="px-4 py-2 bg-green-600 text-white rounded-md text-sm"
//                         >
//                           Add
//                         </button>
//                       </div>

//                       {c.ImageAddress.length === 0 && (
//                         <p className="text-xs text-red-500 mt-2">
//                           At least one image is required
//                         </p>
//                       )}
//                     </>
//                   )}
//                 </div>

//                 {/* PRODUCT HIGHLIGHT */}
//                 <div className="mt-6">
//                   <label className="block text-gray-700 font-medium mb-2 text-sm">
//                     Product Highlight
//                   </label>

//                   <div
//                     className="
//       grid grid-cols-2 gap-3
//       sm:grid-cols-3
//       md:grid-cols-4
//       lg:grid-cols-5
//     "
//                   >
//                     {[
//                       {
//                         value: "none",
//                         label: "None",
//                         icon: "",
//                         tooltip: "No highlight badge will be shown",
//                         active: "border-gray-400 bg-gray-100",
//                         text: "text-gray-700",
//                         dot: "bg-gray-400",
//                       },
//                       {
//                         value: "limited-time",
//                         label: "Limited Time",
//                         icon: "⏳",
//                         tooltip: "Available only for a short period",
//                         active: "border-blue-500 bg-blue-50",
//                         text: "text-blue-700",
//                         dot: "bg-blue-500",
//                       },
//                       {
//                         value: "limited-stock",
//                         label: "Limited Stock",
//                         icon: "📦",
//                         tooltip: "Hurry! Only a few left in stock",
//                         active: "border-red-500 bg-red-50",
//                         text: "text-red-700",
//                         dot: "bg-red-500",
//                       },
//                       {
//                         value: "new-arrival",
//                         label: "New Arrival",
//                         icon: "🆕",
//                         tooltip: "Recently added to the store",
//                         active: "border-green-500 bg-green-50",
//                         text: "text-green-700",
//                         dot: "bg-green-500",
//                       },
//                       {
//                         value: "best-seller",
//                         label: "Best Seller",
//                         icon: "🔥",
//                         tooltip: "Customer favorite product",
//                         active: "border-orange-500 bg-orange-50",
//                         text: "text-orange-700",
//                         dot: "bg-orange-500",
//                       },
//                     ].map((item) => {
//                       const isSelected = c.productLabel === item.value;

//                       return (
//                         <label
//                           key={item.value}
//                           className={`
//             group relative flex items-center justify-center
//             cursor-pointer rounded-md px-3 py-2 min-w-[90px]
//             border transition-all duration-200
//             ${
//               isSelected
//                 ? `${item.active} shadow-sm`
//                 : "border-gray-300 bg-white hover:border-gray-400"
//             }
//             hover:scale-[1.03]
//           `}
//                         >
//                           <input
//                             type="radio"
//                             name={`highlight-${i}-${j}`}
//                             className="hidden"
//                             checked={isSelected}
//                             onChange={() =>
//                               update(
//                                 `footwearVariants[${i}].colors[${j}].productLabel`,
//                                 item.value
//                               )
//                             }
//                           />

//                           {/* Content */}
//                           <div
//                             className={`flex items-center gap-1 ${item.text}`}
//                           >
//                             {item.icon && (
//                               <span className="text-sm">{item.icon}</span>
//                             )}
//                             <span className="font-semibold text-xs truncate">
//                               {item.label}
//                             </span>
//                           </div>

//                           {/* Tooltip */}
//                           <span
//                             className="
//               absolute -top-7 left-1/2 -translate-x-1/2
//               bg-black text-white text-[10px]
//               rounded px-2 py-1 whitespace-nowrap
//               opacity-0 group-hover:opacity-100
//               transition-opacity z-10
//             "
//                           >
//                             {item.tooltip}
//                           </span>

//                           {/* Active Dot */}
//                           {isSelected && (
//                             <span
//                               className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${item.dot} animate-pulse`}
//                             />
//                           )}
//                         </label>
//                       );
//                     })}
//                   </div>

//                   <small className="block text-gray-500 mt-2 italic text-xs">
//                     Pick one highlight (optional). This badge will be shown on
//                     the product card.
//                   </small>
//                 </div>
//               </div>
//             ))}

//             <button
//               type="button"
//               onClick={() => addColor(i)}
//               className="text-sm text-blue-600 hover:underline"
//             >
//               ➕ Add Color
//             </button>
//           </motion.div>
//         ))}
//       </AnimatePresence>
//     </div>
//   );
// }




import axios from "axios";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { X, Plus, GripVertical } from "lucide-react";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AppContext } from "../../../../../Context/Global_Context";

const MAX_IMAGES = 5;

export default function FootwearFieldsUpdate({ formik,Id }) {
    let{backendUrl}=useContext(AppContext)
  const variants = formik.values.footwearVariants || [];
  const [editingSizeIndex, setEditingSizeIndex] = useState(null);
const [activeSizeIndex, setActiveSizeIndex] = useState(null);
const [activeColorIndex, setActiveColorIndex] = useState(null);

  /* ---------------- HELPERS ---------------- */

  const update = (path, value) => formik.setFieldValue(path, value);

  const emptyColor = {
    colorName: "",
    colorCode: "#000000",
    price: "",
    offerPrice: "",
    discount: 0,
    stock: "",
    gst: 0,
    gstType: "exclusive",
    sku: "",
    barcode: "",
    productLabel: "none",
    ImageType: "Upload_Image",
    ImageAddress: [],
    images: [],
    _tempImageUrl: "",
  };

  /* ---------------- SIZE ---------------- */

  const addSize = () => {
    update("footwearVariants", [
      ...variants,
      { size: "", colors: [{ ...emptyColor }] },
    ]);
  };

  const removeSize = (i) => {
    const copy = [...variants];
    copy.splice(i, 1);
    update("footwearVariants", copy);
  };
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const handleFootwearImageUpload = async (sizeIndex, colorIndex, files) => {
    if (!files?.length) return;

    const variants = [...formik.values.footwearVariants];
    const color = variants[sizeIndex].colors[colorIndex];

    const existing = color.images || [];

    if (existing.length >= MAX_IMAGES) {
      toast.error(`Maximum ${MAX_IMAGES} images allowed`);
      return;
    }

    const remaining = MAX_IMAGES - existing.length;
    const toUpload = Array.from(files).slice(0, remaining);

    setUploading(true);
    setUploadProgress(0);

    const MAX_SIZE = 2 * 1024 * 1024; // 2MB
    const progressMap = new Map();

    const totalBytes = toUpload.reduce((s, f) => s + f.size, 0);

    const uploads = toUpload
      .map((file) => {
        if (file.size > MAX_SIZE) {
          toast.error(`${file.name} exceeds 2MB`);
          return null;
        }

        const formData = new FormData();
        const uploadedAt = Date.now();

        formData.append("file", file);
        formData.append("upload_preset", "zap_dine");

        // 🔥 TEMP footwear folder (important)
        formData.append("folder", "temp/items/footwear");
        formData.append("context", `temp=true|uploadedAt=${uploadedAt}`);
        formData.append("tags", "temp");

        return axios.post(
          "https://api.cloudinary.com/v1_1/dzhpz3jok/image/upload",
          formData,
          {
            onUploadProgress: (e) => {
              progressMap.set(file.name, e.loaded);
              const loaded = [...progressMap.values()].reduce(
                (a, b) => a + b,
                0
              );
              setUploadProgress(Math.round((loaded / totalBytes) * 100));
            },
          }
        );
      })
      .filter(Boolean);

    const results = await Promise.allSettled(uploads);

    const uploaded = results
      .filter((r) => r.status === "fulfilled")
      .map((r) => ({
        url: r.value.data.secure_url,
        public_id: r.value.data.public_id,
      }));

    if (uploaded.length) {
      variants[sizeIndex].colors[colorIndex].images = [
        ...existing,
        ...uploaded,
      ];

      formik.setFieldValue("footwearVariants", variants);
      toast.success("Images uploaded");
    }

    setUploading(false);
    setUploadProgress(100);
  };

  /* ---------------- COLOR ---------------- */

  const addColor = (i) => {
    const copy = [...variants];
    copy[i].colors.push({ ...emptyColor });
    update("footwearVariants", copy);
  };

  const removeColor = (i, j) => {
    const copy = [...variants];
    copy[i].colors.splice(j, 1);
    update("footwearVariants", copy);
  };
const deleteFootwearImage = async ({
  itemId,
  sizeIndex,
  colorIndex,
  imageIndex,
}) => {
  const size = formik.values.footwearVariants?.[sizeIndex];
  if (!size || !Array.isArray(size.colors)) return;

  const color = size.colors[colorIndex];
  if (!color || !Array.isArray(color.images)) return;

  const image = color.images[imageIndex];
  if (!image) return;

  // 🟢 CASE 1: ITEM NOT SAVED YET → UI ONLY
  if (!itemId) {
    formik.setFieldValue(
      `footwearVariants[${sizeIndex}].colors[${colorIndex}].images`,
      color.images.filter((_, i) => i !== imageIndex)
    );
    return;
  }

  // 🟢 CASE 2: Saved item, but image missing identifiers
  if (!size._id || !color._id || !image.public_id) {
    formik.setFieldValue(
      `footwearVariants[${sizeIndex}].colors[${colorIndex}].images`,
      color.images.filter((_, i) => i !== imageIndex)
    );
    return;
  }

  // 🔴 CASE 3: FULLY SAVED → BACKEND DELETE
  const toastId = toast.loading("Deleting image...");

  try {
    await axios.delete(
      `${backendUrl}/api/item/deleteImage/${itemId}/footwear/color-image`,
      {
        data: {
          sizeId: size._id,
          colorId: color._id,
          public_id: image.public_id,
        },
        withCredentials: true,
      }
    );

    formik.setFieldValue(
      `footwearVariants[${sizeIndex}].colors[${colorIndex}].images`,
      color.images.filter((_, i) => i !== imageIndex)
    );

    toast.success("Image deleted");
  } catch (err) {
    toast.error(
      err?.response?.data?.message || "Failed to delete image"
    );
  } finally {
    toast.dismiss(toastId);
  }
};





  const isProbablyUrl = (value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };
  const getColorError = (i, j, field) =>
    formik.touched.footwearVariants?.[i]?.colors?.[j]?.[field] &&
    formik.errors.footwearVariants?.[i]?.colors?.[j]?.[field];
function SizeCard({ size, index, onEdit }) {
  const prices = size.colors
    .map(c => Number(c.offerPrice || c.price))
    .filter(Boolean);

  const stock = size.colors.reduce(
    (sum, c) => sum + Number(c.stock || 0),
    0
  );

  return (
    <motion.div
      layout
      className="flex justify-between items-center
      border rounded-lg p-4 bg-white shadow-sm"
    >
      <div>
        <p className="font-semibold">UK {size.size || "--"}</p>
        <p className="text-xs text-gray-500">
          {size.colors.length} colors · Stock {stock}
        </p>
        {prices.length > 0 && (
          <p className="text-sm font-semibold text-green-600">
            ₹{Math.min(...prices)} – ₹{Math.max(...prices)}
          </p>
        )}
      </div>

      <button
        onClick={onEdit}
        className="px-4 py-1.5 text-xs bg-blue-600 text-white rounded"
      >
        Edit
      </button>
    </motion.div>
  );
}

function SizeEditor({
  formik,
  size,
  sizeIndex,
  setActiveSizeIndex,
  setActiveColorIndex,
  addColor
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="border border-blue-300 bg-blue-50 rounded-lg p-4 space-y-4"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <h4 className="font-semibold text-blue-800">
          Editing Size {size.size || "(not selected)"}
        </h4>

        <button
          onClick={() => {
            setActiveSizeIndex(null);
            setActiveColorIndex(null);
          }}
          className="text-xs text-gray-600"
        >
          ✕ Close
        </button>
      </div>

      {/* Size selector */}
      <select
        value={size.size || ""}
        onChange={(e) =>
          formik.setFieldValue(
            `footwearVariants[${sizeIndex}].size`,
            e.target.value
          )
        }
        className="border rounded-md p-2 text-sm"
      >
        <option value="">Unselect size</option>
        {[5,6,7,8,9,10,11].map(s => (
          <option key={s} value={s}>{s} UK</option>
        ))}
      </select>

      {/* Color list */}
      <div className="space-y-3">
        {size.colors.map((color, colorIndex) =>
          activeColorIndex === colorIndex ? (
            <ColorEditor
              key={colorIndex}
              formik={formik}
              sizeIndex={sizeIndex}
              colorIndex={colorIndex}
              color={color}
              setActiveColorIndex={setActiveColorIndex}
            />
          ) : (
            <ColorCard
              key={colorIndex}
              color={color}
              onEdit={() => setActiveColorIndex(colorIndex)}
            />
          )
        )}
      </div>

      <button
        onClick={() => addColor(sizeIndex)}
        className="text-sm text-blue-600"
      >
        ➕ Add Color
      </button>
    </motion.div>
  );
}

function ColorCard({ color, onEdit }) {
  return (
    <div className="flex justify-between items-center border rounded-md p-3 bg-white">
      <div className="flex items-center gap-2">
        <span
          className="w-4 h-4 rounded-full"
          style={{ background: color.colorCode }}
        />
        <span className="text-sm font-medium">
          {color.colorName || "Unnamed"}
        </span>
      </div>

      <button
        onClick={onEdit}
        className="text-xs bg-blue-600 text-white px-3 py-1 rounded"
      >
        Edit
      </button>
    </div>
  );
}


 function ColorEditor({
  formik,
  sizeIndex,
  colorIndex,
  color,
  uploading,
  handleFootwearImageUpload,
  deleteFootwearImage,
  closeEditor,
  itemId,
}) {
  const update = (field, value) =>
    formik.setFieldValue(
      `footwearVariants[${sizeIndex}].colors[${colorIndex}].${field}`,
      value
    );

  const isProbablyUrl = (v) => {
    try {
      new URL(v);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25 }}
      className="border border-blue-300 bg-blue-50 rounded-lg p-4 space-y-5"
    >
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h4 className="font-semibold text-blue-800">
          Editing Color: {color.colorName || "Unnamed"}
        </h4>

        <button
          type="button"
          onClick={closeEditor}
          className="text-xs text-gray-600 hover:text-black"
        >
          ✕ Close
        </button>
      </div>

      {/* COLOR NAME + CODE */}
      <div className="flex gap-3">
        <input
          type="color"
          value={color.colorCode}
          onChange={(e) => update("colorCode", e.target.value)}
        />

        <input
          placeholder="Color name"
          value={color.colorName}
          onChange={(e) => update("colorName", e.target.value)}
          className="flex-1 border rounded-md px-3 py-2 text-sm outline-none"
        />
      </div>

      {/* PRICE / OFFER / STOCK */}
      <div className="grid grid-cols-3 gap-4">
        {[
          ["price", "Price (₹)"],
          ["offerPrice", "Offer Price (₹)"],
          ["stock", "Stock"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="text-xs font-medium text-gray-700">{label}</label>
            <input
              type="number"
              value={color[key]}
              onChange={(e) => update(key, e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      {/* SKU */}
      <div>
        <label className="text-xs font-medium text-gray-700">SKU</label>
        <input
          value={color.sku}
          onChange={(e) => update("sku", e.target.value.toUpperCase())}
          className="w-full border rounded-md px-3 py-2 text-sm"
        />
      </div>

      {/* IMAGE TYPE */}
      <select
        value={color.ImageType}
        onChange={(e) => update("ImageType", e.target.value)}
        className="w-full border rounded-md px-3 py-2 text-sm"
      >
        <option value="Upload_Image">Upload Images</option>
        <option value="Paste_Image_Address">Paste Image Links</option>
      </select>

      {/* UPLOAD MODE */}
      {color.ImageType === "Upload_Image" && (
        <>
          {color.images.length < MAX_IMAGES && (
            <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-lg p-6 cursor-pointer hover:border-green-400">
              <span className="text-3xl">📤</span>
              <span className="text-sm font-semibold">Upload images</span>

              <input
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) =>
                  handleFootwearImageUpload(
                    sizeIndex,
                    colorIndex,
                    e.target.files
                  )
                }
              />
            </label>
          )}

          {color.images.length > 0 && (
            <Reorder.Group
              axis="x"
              values={color.images}
              onReorder={(order) => update("images", order)}
              className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4"
            >
              {color.images.map((img, i) => (
                <Reorder.Item
                  key={img.public_id || img.url}
                  value={img}
                  className="relative border rounded-md bg-white"
                >
                  <img
                    src={img.url}
                    className="h-24 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      deleteFootwearImage({
                        itemId,
                        sizeIndex,
                        colorIndex,
                        imageIndex: i,
                      })
                    }
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full"
                  >
                    <X size={14} />
                  </button>

                  {i === 0 && (
                    <span className="absolute bottom-1 left-1 bg-green-600 text-white text-[10px] px-2 py-0.5 rounded">
                      Cover
                    </span>
                  )}
                </Reorder.Item>
              ))}
            </Reorder.Group>
          )}
        </>
      )}

      {/* PASTE MODE */}
      {color.ImageType === "Paste_Image_Address" && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              value={color._tempImageUrl}
              onChange={(e) => update("_tempImageUrl", e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 border rounded-md px-3 py-2 text-sm"
            />

            <button
              type="button"
              onClick={() => {
                const url = color._tempImageUrl?.trim();
                if (!isProbablyUrl(url)) {
                  toast.error("Invalid URL");
                  return;
                }

                update("ImageAddress", [...color.ImageAddress, url]);
                update("_tempImageUrl", "");
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-md text-sm"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}


  /* ---------------- UI ---------------- */

  return (
    <div className="mt-6 space-y-6">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="
    flex flex-col sm:flex-row sm:items-center sm:justify-between
    gap-4
    bg-gradient-to-r from-slate-50 to-white
    border border-gray-200
    rounded-xl
    px-0 py-0
  "
      >
        {/* LEFT */}
        <div className="flex items-start gap-3">
          <div
            className="
        w-10 h-10 rounded-lg
        bg-blue-100 text-blue-600
        flex items-center justify-center
        text-lg
      "
          >
            👟
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Footwear Variants
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage sizes, colors, pricing, stock and images
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <motion.button
          type="button"
          onClick={addSize}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <Plus size={16} />
          Add Size
        </motion.button>
      </motion.div>

      {/* NOTE */}
      <div className="text-xs text-gray-600 bg-blue-50 border border-blue-200 rounded-sm p-3">
        <b>Note:</b> Footwear works as <b>Size → Color</b>. Each color has its
        own stock, images, SKU and highlight badge.
      </div>

     <AnimatePresence initial={false}>
  {variants.map((size, i) => (
    <motion.div key={i} layout>
      {activeSizeIndex === i ? (
        <SizeEditor
          formik={formik}
          size={size}
          sizeIndex={i}
          setActiveSizeIndex={setActiveSizeIndex}
          setActiveColorIndex={setActiveColorIndex}
          addColor={addColor}
        />
      ) : (
        <SizeCard
          size={size}
          index={i}
          onEdit={() => setActiveSizeIndex(i)}
        />
      )}
    </motion.div>
  ))}
</AnimatePresence>

      
    </div>
  );
}
