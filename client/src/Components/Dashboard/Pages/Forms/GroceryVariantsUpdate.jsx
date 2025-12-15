// import { motion, AnimatePresence } from "framer-motion";
// import { useRef, useEffect } from "react";
// import { CiSquarePlus } from "react-icons/ci";

// export default function GroceryVariantsUpdate({ formik, units }) {
//   const variantRefs = useRef([]);

//   // Focus newly added variant
//   useEffect(() => {
//     const lastIndex = formik.values.variants?.length - 1;
//     if (variantRefs.current[lastIndex]) {
//       // variantRefs.current[lastIndex].focus();
//     }
//   }, [formik.values.variants?.length]);

//   const handleAddVariant = () => {
//     const newVariant = {
//       label: "",
//       qty: "",
//       unit: "Kg",
//       price: "",
//       offerPrice: "",
//       discount: 0,
//       gst: 0,
//       gstType: "exclusive",
//       stock: "",
//       sku: "",
//       barcode: "",
//     };
//     formik.setFieldValue("variants", [
//       newVariant,
//       ...(formik.values.variants || []),
//     ]);
//   };

//   const handleRemove = (index) => {
//     const updated = formik.values.variants.filter((_, i) => i !== index);
//     formik.setFieldValue("variants", updated);
//   };

//   return (
//     <motion.div
//       layout
//       className="form_group mt-0 space-y-6 border-t border-gray-200 pt-4"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//     >
//       {/* Header */}
//       <div className="flex items-center justify-between w-full flex-wrap gap-3">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
//             🧺 Grocery Variants
//           </h3>
//           <p className="text-sm text-gray-500">
//             Add or edit quantity / pack size options for this product.
//           </p>
//         </div>
//         <motion.button
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.95 }}
//           type="button"
//           onClick={handleAddVariant}
//           className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
//         >
//           <CiSquarePlus className="text-white text-xl" /> Add Variant
//         </motion.button>
//       </div>

//       {/* Variant Form + Preview Grid */}
//       <div className="grid w-full lg:grid-cols-2 gap-6">
//         {/* LEFT: Variants Form */}
//         <div className="space-y-5">
//           <AnimatePresence>
//             {formik.values.variants?.map((v, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: -10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 transition={{ duration: 0.25 }}
//                 className="relative bg-white border border-gray-200 rounded-md p-4 shadow-sm hover:shadow-md transition-all"
//               >
//                 {/* Remove Variant */}
//                 {formik.values.variants.length > 1 && (
//                   <motion.button
//                     whileHover={{ rotate: 90, scale: 1.1 }}
//                     onClick={() => handleRemove(index)}
//                     className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition text-xs font-bold"
//                     title="Remove variant"
//                   >
//                     ✕
//                   </motion.button>
//                 )}

//                 {/* Row 1: Qty / Unit / Stock */}
//                 <div className="grid grid-cols-3 gap-4">
//                   {/* Pack Size */}
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-1">
//                       Pack Size <sup className="text-red-500">*</sup>
//                     </label>
//                     <input
//                       type="number"
//                       name={`variants[${index}].qty`}
//                       placeholder="500"
//                       value={v.qty}
//                       onChange={(e) => {
//                         const qty = e.target.value;
//                         formik.setFieldValue(`variants[${index}].qty`, qty);
//                         formik.setFieldValue(
//                           `variants[${index}].label`,
//                           `${qty}${v.unit || ""}`
//                         );
//                       }}
//                       className="w-full border rounded-md p-2 focus:ring-2 focus:ring-green-300 outline-none"
//                     />
//                     <span className="absolute right-3 top-1/2 text-gray-400 text-sm font-bold">
//                       {v.unit || "unit"}
//                     </span>
//                     {formik.touched.variants?.[index]?.qty &&
//                       formik.errors.variants?.[index]?.qty && (
//                         <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
//                           {formik.errors.variants[index].qty}
//                         </p>
//                       )}
//                   </div>

//                   {/* Unit */}
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-1">
//                       Unit <sup className="text-red-500">*</sup>
//                     </label>
//                     <select
//                       name={`variants[${index}].unit`}
//                       value={v.unit}
//                       onChange={(e) => {
//                         const unit = e.target.value;
//                         formik.setFieldValue(`variants[${index}].unit`, unit);
//                         formik.setFieldValue(
//                           `variants[${index}].label`,
//                           `${v.qty || ""}${unit}`
//                         );
//                       }}
//                       className="w-full border rounded-md p-2 bg-white focus:ring-2 focus:ring-green-300 outline-none"
//                     >
//                       <option value="">Select Unit</option>
//                       {units.map((u) => (
//                         <option key={u} value={u}>
//                           {u}
//                         </option>
//                       ))}
//                     </select>
//                     {formik.touched.variants?.[index]?.unit &&
//                       formik.errors.variants?.[index]?.unit && (
//                         <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
//                           {formik.errors.variants[index].unit}
//                         </p>
//                       )}
//                   </div>

//                   {/* Stock */}
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-1">
//                       Stock <sup className="text-red-500">*</sup>
//                     </label>
//                     <input
//                       type="number"
//                       name={`variants[${index}].stock`}
//                       placeholder="Qty"
//                       value={v.stock}
//                       onChange={formik.handleChange}
//                       className="w-full border rounded-md p-2 focus:ring-2 focus:ring-green-300 outline-none"
//                     />
//                     {formik.touched.variants?.[index]?.stock &&
//                       formik.errors.variants?.[index]?.stock && (
//                         <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
//                           {formik.errors.variants[index].stock}
//                         </p>
//                       )}
//                   </div>
//                 </div>

//                 {/* Row 2: Price / Offer Price */}
//                 <div className="grid grid-cols-2 gap-4 mt-4">
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-1">
//                       MRP (₹) <sup className="text-red-500">*</sup>
//                     </label>
//                     <input
//                       type="number"
//                       name={`variants[${index}].price`}
//                       value={v.price}
//                       onChange={(e) => {
//                         const price = Number(e.target.value);
//                         formik.setFieldValue(`variants[${index}].price`, price);
//                         if (v.offerPrice) {
//                           const discount = price
//                             ? Math.round(((price - v.offerPrice) / price) * 100)
//                             : 0;
//                           formik.setFieldValue(
//                             `variants[${index}].discount`,
//                             discount
//                           );
//                         }
//                       }}
//                       className="w-full border rounded-md p-2 focus:ring-2 focus:ring-green-300 outline-none"
//                     />
//                     {formik.touched.variants?.[index]?.price &&
//                       formik.errors.variants?.[index]?.price && (
//                         <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
//                           {formik.errors.variants[index].price}
//                         </p>
//                       )}
//                   </div>

//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-1">
//                       Offer Price (₹)
//                     </label>
//                     <input
//                       type="number"
//                       name={`variants[${index}].offerPrice`}
//                       value={v.offerPrice}
//                       onChange={(e) => {
//                         const offerPrice = Number(e.target.value);
//                         formik.setFieldValue(
//                           `variants[${index}].offerPrice`,
//                           offerPrice
//                         );
//                         if (v.price) {
//                           const discount = v.price
//                             ? Math.round(
//                                 ((v.price - offerPrice) / v.price) * 100
//                               )
//                             : 0;
//                           formik.setFieldValue(
//                             `variants[${index}].discount`,
//                             discount
//                           );
//                         }
//                       }}
//                       className="w-full border rounded-md p-2 focus:ring-2 focus:ring-green-300 outline-none"
//                     />
//                     {v.discount > 0 && (
//                       <motion.span
//                         initial={{ opacity: 0, scale: 0.8 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         className="absolute right-2 top-[34px] text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full"
//                       >
//                         {v.discount}% OFF
//                       </motion.span>
//                     )}
//                   </div>
//                 </div>

//                 {/* Row 3: GST Settings */}
//                 <div className="grid grid-cols-2 gap-4 mt-4">
//                   <div className="relative">
//                     <label className="block text-gray-700 font-medium mb-1">
//                       GST (%)
//                     </label>
//                     <select
//                       name={`variants[${index}].gst`}
//                       value={v.gst}
//                       onChange={(e) =>
//                         formik.setFieldValue(
//                           `variants[${index}].gst`,
//                           Number(e.target.value)
//                         )
//                       }
//                       className="w-full border rounded-md p-2 bg-white focus:ring-2 focus:ring-green-300 outline-none"
//                     >
//                       {[0, 2, 5, 12, 18, 28].map((g) => (
//                         <option key={g} value={g}>
//                           {g}%
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-gray-700 font-medium mb-1">
//                       GST Type
//                     </label>
//                     <select
//                       name={`variants[${index}].gstType`}
//                       value={v.gstType}
//                       onChange={formik.handleChange}
//                       className="w-full border rounded-md p-2 bg-white focus:ring-2 focus:ring-green-300 outline-none"
//                     >
//                       <option value="exclusive">Exclusive</option>
//                       <option value="inclusive">Inclusive</option>
//                     </select>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

   
//        {/* ✅ RIGHT: Live Preview */}
// <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-md p-4 shadow-inner max-h-[500px] overflow-y-auto">
//   <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
//     🧾 Grocery Variants Preview
//   </h4>

//   {(!formik.values.variants || formik.values.variants.length === 0) && (
//     <p className="text-gray-500 text-sm text-center italic py-10">
//       No variants added yet.
//     </p>
//   )}

//   <AnimatePresence>
//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//       {formik.values.variants?.map((v, i) => {
//         const displayLabel = v.label || `${v.qty || ""}${v.unit || ""}`;
//         const base = Number(v.offerPrice || v.price || 0);
//         const gstPercent = Number(v.gst || 0);
//         let gstValue = 0;
//         let finalPrice = base;

//         if (v.gstType === "exclusive") {
//           gstValue = (base * gstPercent) / 100;
//           finalPrice = base + gstValue;
//         } else if (v.gstType === "inclusive") {
//           gstValue = (base * gstPercent) / (100 + gstPercent);
//         }

//         return (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             whileHover={{ scale: 1.03 }}
//             transition={{ duration: 0.25 }}
//             className="bg-white border border-green-200 rounded-md p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[110px]"
//           >
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <h5 className="font-semibold text-gray-800 text-sm flex items-center gap-2 truncate">
//                   🏷️ {displayLabel || "Unnamed Variant"}
//                 </h5>
//                 {v.discount > 0 && (
//                   <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap">
//                     {v.discount}% OFF
//                   </span>
//                 )}
//               </div>

//               <p className="text-xs text-gray-600 mb-1">
//                 ₹{finalPrice.toFixed(2)}{" "}
//                 <span className="text-gray-400">
//                   (GST {v.gst || 0}% {v.gstType})
//                 </span>
//               </p>
//               <p className="text-xs text-gray-500">
//                 Stock: {v.stock || 0} | Base ₹{v.price || "-"}
//               </p>
//             </div>

//             {/* Divider line for clean bottom spacing */}
//             <div className="mt-2 border-t border-green-100 pt-1 text-[10px] text-gray-400 text-right">
//               #{i + 1}
//             </div>
//           </motion.div>
//         );
//       })}
//     </div>
//   </AnimatePresence>
// </div>

//       </div>
//     </motion.div>
//   );
// }
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useEffect } from "react";
import { CiSquarePlus } from "react-icons/ci";

export default function GroceryVariantsUpdate({ formik, units }) {
  const variantRefs = useRef([]);

  // Auto-focus new variant
  useEffect(() => {
    const lastIndex = formik.values.variants?.length - 1;
    if (variantRefs.current[lastIndex]) {
      // variantRefs.current[lastIndex].focus();
    }
  }, [formik.values.variants?.length]);

  const handleAddVariant = () => {
    const newVariant = {
      label: "",
      qty: "",
      unit: "Kg",
      price: "",
      offerPrice: "",
      discount: 0,
      gst: 0,
      gstType: "exclusive",
      stock: "",
      sku: "",
      barcode: "",
    };
    formik.setFieldValue("variants", [
      newVariant,
      ...(formik.values.variants || []),
    ]);
  };

  const handleRemove = (index) => {
    const updated = formik.values.variants.filter((_, i) => i !== index);
    formik.setFieldValue("variants", updated);
  };

  const getFieldError = (index, field) =>
    formik.touched.variants?.[index]?.[field] &&
    formik.errors.variants?.[index]?.[field];

  return (
    <motion.div
      layout
      className="form_group mt-0 space-y-6 border-t border-gray-200 pt-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between w-full flex-wrap gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            🧺 Grocery Variants
          </h3>
          <p className="text-sm text-gray-500">
            Add or edit quantity / pack size options for this product.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={handleAddVariant}
          className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <CiSquarePlus className="text-white text-xl" /> Add Variant
        </motion.button>
      </div>

      {/* Top-level validation message */}
      {typeof formik.errors.variants === "string" && (
        <p className="text-red-500 text-sm">{formik.errors.variants}</p>
      )}

      {/* Variant Form + Preview Grid */}
      <div className="grid w-full lg:grid-cols-2 gap-6">
        {/* LEFT: Variants Form */}
        <div className="space-y-5">
          <AnimatePresence>
            {formik.values.variants?.map((v, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="relative bg-white border border-gray-200 rounded-md p-4 shadow-sm hover:shadow-md transition-all"
              >
                {/* Remove Variant */}
                {formik.values.variants.length > 1 && (
                  <motion.button
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    onClick={() => handleRemove(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition text-xs font-bold"
                    title="Remove variant"
                  >
                    ✕
                  </motion.button>
                )}

                {/* Row 1: Qty / Unit / Stock */}
                <div className="grid grid-cols-3 gap-4">
                  {/* Pack Size */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      Pack Size <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].qty`}
                      placeholder="500"
                      value={v.qty}
                      onChange={(e) => {
                        const qty = e.target.value;
                        formik.setFieldValue(`variants[${index}].qty`, qty);
                        formik.setFieldValue(
                          `variants[${index}].label`,
                          `${qty}${v.unit || ""}`
                        );
                      }}
                      className={`w-full border rounded-md p-2 focus:ring-2 outline-none ${
                        getFieldError(index, "qty")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-green-300"
                      }`}
                    />
                    <span className="absolute right-3 top-1/2 text-gray-400 text-sm font-bold">
                      {v.unit || "unit"}
                    </span>
                    {getFieldError(index, "qty") && (
                      <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
                        {formik.errors.variants[index].qty}
                      </p>
                    )}
                  </div>

                  {/* Unit */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      Unit <sup className="text-red-500">*</sup>
                    </label>
                    <select
                      name={`variants[${index}].unit`}
                      value={v.unit}
                      onChange={(e) => {
                        const unit = e.target.value;
                        formik.setFieldValue(`variants[${index}].unit`, unit);
                        formik.setFieldValue(
                          `variants[${index}].label`,
                          `${v.qty || ""}${unit}`
                        );
                      }}
                      className={`w-full border rounded-md p-2 bg-white outline-none ${
                        getFieldError(index, "unit")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-green-300"
                      }`}
                    >
                      <option value="">Select Unit</option>
                      {units.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                    {getFieldError(index, "unit") && (
                      <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
                        {formik.errors.variants[index].unit}
                      </p>
                    )}
                  </div>

                  {/* Stock */}
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      Stock <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].stock`}
                      placeholder="Qty"
                      value={v.stock}
                      onChange={formik.handleChange}
                      className={`w-full border rounded-md p-2 outline-none ${
                        getFieldError(index, "stock")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-green-300"
                      }`}
                    />
                    {getFieldError(index, "stock") && (
                      <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
                        {formik.errors.variants[index].stock}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Price / Offer Price */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      MRP (₹) <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].price`}
                      value={v.price}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue(`variants[${index}].price`, price);
                        if (v.offerPrice) {
                          const discount = price
                            ? Math.round(((price - v.offerPrice) / price) * 100)
                            : 0;
                          formik.setFieldValue(
                            `variants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      className={`w-full border rounded-md p-2 outline-none ${
                        getFieldError(index, "price")
                          ? "border-red-400 focus:ring-red-200"
                          : "focus:ring-green-300"
                      }`}
                    />
                    {getFieldError(index, "price") && (
                      <p className="text-red-500 text-xs mt-1 absolute right-0 -bottom-4">
                        {formik.errors.variants[index].price}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      Offer Price (₹)
                    </label>
                    <input
                      type="number"
                      name={`variants[${index}].offerPrice`}
                      value={v.offerPrice}
                      onChange={(e) => {
                        const offerPrice = Number(e.target.value);
                        formik.setFieldValue(
                          `variants[${index}].offerPrice`,
                          offerPrice
                        );
                        if (v.price) {
                          const discount = v.price
                            ? Math.round(
                                ((v.price - offerPrice) / v.price) * 100
                              )
                            : 0;
                          formik.setFieldValue(
                            `variants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      className="w-full border rounded-md p-2 focus:ring-2 focus:ring-green-300 outline-none"
                    />
                    {v.discount > 0 && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute right-2 top-[34px] text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full"
                      >
                        {v.discount}% OFF
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* Row 3: GST Settings */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="relative">
                    <label className="block text-gray-700 font-medium mb-1">
                      GST (%)
                    </label>
                    <select
                      name={`variants[${index}].gst`}
                      value={v.gst}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `variants[${index}].gst`,
                          Number(e.target.value)
                        )
                      }
                      className="w-full border rounded-md p-2 bg-white focus:ring-2 focus:ring-green-300 outline-none"
                    >
                      {[0, 2, 5, 12, 18, 28].map((g) => (
                        <option key={g} value={g}>
                          {g}%
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                      GST Type
                    </label>
                    <select
                      name={`variants[${index}].gstType`}
                      value={v.gstType}
                      onChange={formik.handleChange}
                      className="w-full border rounded-md p-2 bg-white focus:ring-2 focus:ring-green-300 outline-none"
                    >
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ✅ RIGHT: Live Preview */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-md p-4 shadow-inner max-h-[500px] overflow-y-auto">
          <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            🧾 Grocery Variants Preview
          </h4>

          {(!formik.values.variants || formik.values.variants.length === 0) && (
            <p className="text-gray-500 text-sm text-center italic py-10">
              No variants added yet.
            </p>
          )}

          <AnimatePresence>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {formik.values.variants?.map((v, i) => {
                const displayLabel = v.label || `${v.qty || ""}${v.unit || ""}`;
                const base = Number(v.offerPrice || v.price || 0);
                const gstPercent = Number(v.gst || 0);
                let gstValue = 0;
                let finalPrice = base;

                if (v.gstType === "exclusive") {
                  gstValue = (base * gstPercent) / 100;
                  finalPrice = base + gstValue;
                } else if (v.gstType === "inclusive") {
                  gstValue = (base * gstPercent) / (100 + gstPercent);
                }

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white border border-green-200 rounded-md p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[110px]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-semibold text-gray-800 text-sm flex items-center gap-2 truncate">
                          🏷️ {displayLabel || "Unnamed Variant"}
                        </h5>
                        {v.discount > 0 && (
                          <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap">
                            {v.discount}% OFF
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-600 mb-1">
                        ₹{finalPrice.toFixed(2)}{" "}
                        <span className="text-gray-400">
                          (GST {v.gst || 0}% {v.gstType})
                        </span>
                      </p>
                      <p className="text-xs text-gray-500">
                        Stock: {v.stock || 0} | Base ₹{v.price || "-"}
                      </p>
                    </div>
                    <div className="mt-2 border-t border-green-100 pt-1 text-[10px] text-gray-400 text-right">
                      #{i + 1}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
