
// import { motion, AnimatePresence } from "framer-motion";
// import { useRef, useEffect } from "react";
// import { CiSquarePlus } from "react-icons/ci";

// export default function GroceryVariants({ formik, units }) {
//   const variantRefs = useRef([]);

//   // Focus on the new variant input when added
//   useEffect(() => {
//     const lastIndex = formik.values.groceryVariants.length - 1;
//     if (variantRefs.current[lastIndex]) {
//       // variantRefs.current[lastIndex].focus();
//     }
//   }, [formik.values.groceryVariants.length]);

//   const handleAddVariant = () => {
//     const newVariant = {
//       label: "",
//       qty: "",
//       unit: "",
//       price: "",
//       offerPrice: "",
//       discount: 0,
//       gst: "",
//       gstType: "exclusive",
//       stock: "",
//     };

//     // Add new variant to the TOP
//     formik.setFieldValue("groceryVariants", [
//       newVariant,
//       ...formik.values.groceryVariants,
//     ]);
//   };

//   const handleRemove = (index) => {
//     const updated = [...formik.values.groceryVariants];
//     updated.splice(index, 1);
//     formik.setFieldValue("groceryVariants", updated);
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
//         <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
//           🧺 Grocery Variants
//         </h3>
//         <motion.button
//           whileHover={{ scale: 1.01 }}
//           whileTap={{ scale: 0.95 }}
//           type="button"
//           onClick={handleAddVariant}
//           className="flex items-center gap-2 from-purple-500 to-indigo-500  bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
//         >
//           <CiSquarePlus className="text-white text-2xl"/> Add Variant
//         </motion.button>
//       </div>

//       {/* Variant Cards */}
//       <div className="grid w-full lg:grid-cols-3 gap-5">
//         {/* ✅ VARIANT FORM LIST */}
//         <div className="col-span-full lg:col-span-2 space-y-4 relative">
//           <AnimatePresence initial={false}>
//             {formik.values.groceryVariants.map((variant, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: -10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 10 }}
//                 transition={{ duration: 0.3 }}
//                 className="relative bg-white border border-gray-200 rounded-lg p-4  hover:shadow-md transition-all duration-300"
//               >
//                 {/* Remove Button */}
//                 {formik.values.groceryVariants.length > 1 && (
//                   <motion.button
//                     whileHover={{ scale: 1.2 }}
//                     type="button"
//                     onClick={() => handleRemove(index)}
//                     className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-xs font-bold"
//                   >
//                     ✕
//                   </motion.button>
//                 )}

//                 {/* Input Fields */}
//                 <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
//                   {/* Quantity */}
//                   <div className="col-span-2 sm:col-span-1">
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       Pack Size <sup className="text-red-500">*</sup>
//                     </label>
//                     <input
//                       type="number"
//                       ref={(el) => (variantRefs.current[index] = el)}
//                       value={variant.qty}
//                       onChange={(e) => {
//                         const qty = e.target.value;
//                         formik.setFieldValue(`groceryVariants[${index}].qty`, qty);
//                         formik.setFieldValue(
//                           `groceryVariants[${index}].label`,
//                           `${qty}${variant.unit || ""}`
//                         );
//                       }}
//                       placeholder="e.g. 500"
//                       className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
//                     />
//                   </div>

//                   {/* Unit */}
//                   <div className="col-span-1 sm:col-span-1">
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       Unit <sup className="text-red-500">*</sup>
//                     </label>
//                     <select
//                       value={variant.unit}
//                       onChange={(e) => {
//                         const unit = e.target.value;
//                         formik.setFieldValue(`groceryVariants[${index}].unit`, unit);
//                         formik.setFieldValue(
//                           `groceryVariants[${index}].label`,
//                           `${variant.qty || ""}${unit}`
//                         );
//                       }}
//                       className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
//                     >
//                       <option value="">Select Unit</option>
//                       {units.map((u) => (
//                         <option key={u} value={u}>
//                           {u}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Stock */}
//                   <div className="sm:col-span-1 col-span-full">
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       Stock <sup className="text-red-500">*</sup>
//                     </label>
//                     <input
//                       type="number"
//                       value={variant.stock}
//                       onChange={formik.handleChange}
//                       name={`groceryVariants[${index}].stock`}
//                       placeholder="Qty"
//                       className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
//                     />
//                   </div>
//                 </div>

//                 {/* Price + Offer Price */}
//                 <div className="grid grid-cols-2 gap-4 mt-3">
//                   <div>
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       MRP (₹) <sup className="text-red-500">*</sup>
//                     </label>
//                     <input
//                       type="number"
//                       value={variant.price}
//                       onChange={(e) => {
//                         const price = Number(e.target.value);
//                         formik.setFieldValue(`groceryVariants[${index}].price`, price);
//                         if (variant.offerPrice) {
//                           const discount = price
//                             ? Math.round(((price - variant.offerPrice) / price) * 100)
//                             : 0;
//                           formik.setFieldValue(
//                             `groceryVariants[${index}].discount`,
//                             discount
//                           );
//                         }
//                       }}
//                       placeholder="e.g. 100"
//                       className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
//                     />
//                   </div>

//                   <div className="relative">
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       Offer Price (₹)
//                     </label>
//                     <input
//                       type="number"
//                       value={variant.offerPrice}
//                       onChange={(e) => {
//                         const offerPrice = Number(e.target.value);
//                         formik.setFieldValue(
//                           `groceryVariants[${index}].offerPrice`,
//                           offerPrice
//                         );
//                         if (variant.price) {
//                           const discount = variant.price
//                             ? Math.round(
//                                 ((variant.price - offerPrice) / variant.price) * 100
//                               )
//                             : 0;
//                           formik.setFieldValue(
//                             `groceryVariants[${index}].discount`,
//                             discount
//                           );
//                         }
//                       }}
//                       placeholder="e.g. 80"
//                       className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
//                     />
//                     {variant.discount > 0 && (
//                       <motion.span
//                         initial={{ opacity: 0, scale: 0.8 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         className="absolute right-2 top-[34px] text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full"
//                       >
//                         {variant.discount}% OFF
//                       </motion.span>
//                     )}
//                   </div>
//                 </div>

//                 {/* GST Settings */}
//                 <div className="grid grid-cols-2 gap-4 mt-3">
//                   <div>
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       GST (%)
//                     </label>
//                     <select
//                       value={variant.gst}
//                       onChange={(e) =>
//                         formik.setFieldValue(
//                           `groceryVariants[${index}].gst`,
//                           Number(e.target.value)
//                         )
//                       }
//                       className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
//                     >
//                       <option value="">Select</option>
//                       {[0, 2, 5, 12, 18, 28].map((g) => (
//                         <option key={g} value={g}>
//                           {g}%
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-medium text-gray-600 mb-1">
//                       GST Type
//                     </label>
//                     <select
//                       value={variant.gstType}
//                       onChange={formik.handleChange}
//                       name={`groceryVariants[${index}].gstType`}
//                       className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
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

//         {/* ✅ PREVIEW SECTION */}
//         <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-sm sm:p-4 p-2 shadow-inner max-h-[500px] overflow-y-auto">
//           <h4 className="text-base font-semibold text-gray-800 mb-2 flex items-center gap-2">
//             🧾 Live Preview
//           </h4>

//           {formik.values.groceryVariants.length === 0 ? (
//             <p className="text-gray-500 italic text-sm text-center py-6">
//               No variants added yet.
//             </p>
//           ) : (
//             <div className="grid grid-cols-2 gap-3">
//               {formik.values.groceryVariants.map((v, i) => {
//                 const displayLabel =
//                   v.label || `${v.qty || ""}${v.unit ? ` ${v.unit}` : ""}`;
//                 const base = Number(v.offerPrice || v.price || 0);
//                 const gstPercent = Number(v.gst || 0);
//                 let gstValue = 0;
//                 let finalPrice = base;

//                 if (v.gstType === "exclusive") {
//                   gstValue = (base * gstPercent) / 100;
//                   finalPrice = base + gstValue;
//                 } else {
//                   gstValue = (base * gstPercent) / (100 + gstPercent);
//                 }

//                 return (
//                   <motion.div
//                     key={i}
//                     initial={{ opacity: 0, y: 5 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     whileHover={{ scale: 1.05 }}
//                     className="bg-white border border-green-200 rounded-md p-3 shadow-sm cursor-pointer hover:shadow-md transition-all"
//                   >
//                     <p className="font-semibold text-gray-800 text-sm mb-1">
//                       {displayLabel}
//                     </p>
//                     <p className="text-xs text-gray-600 mb-1">
//                       ₹{finalPrice.toFixed(2)}{" "}
//                       {v.discount > 0 && (
//                         <span className="text-red-500 font-medium">
//                           ({v.discount}% OFF)
//                         </span>
//                       )}
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       Stock: {v.stock || 0} | GST: {v.gst}% {v.gstType}
//                     </p>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   );
// }


import { motion, AnimatePresence } from "framer-motion";
import { useRef, useEffect } from "react";
import { CiSquarePlus } from "react-icons/ci";

export default function GroceryVariants({ formik, units }) {
  const variantRefs = useRef([]);

  // Focus on new variant
  useEffect(() => {
    const lastIndex = formik.values.groceryVariants.length - 1;
    if (variantRefs.current[lastIndex]) {
      // variantRefs.current[lastIndex].focus();
    }
  }, [formik.values.groceryVariants.length]);

  const handleAddVariant = () => {
    const newVariant = {
      label: "",
      qty: "",
      unit: "",
      price: "",
      offerPrice: "",
      discount: 0,
      gst: "",
      gstType: "exclusive",
      stock: "",
    };

    formik.setFieldValue("groceryVariants", [
      newVariant,
      ...formik.values.groceryVariants,
    ]);
  };

  const handleRemove = (index) => {
    const updated = [...formik.values.groceryVariants];
    updated.splice(index, 1);
    formik.setFieldValue("groceryVariants", updated);
  };

  return (
    <motion.div
      layout
      className="form_group mt-0 space-y-6 border-t border-gray-200 pt-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between w-full flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          🧺 Grocery Variants
        </h3>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={handleAddVariant}
          className="flex items-center gap-2 from-purple-500 to-indigo-500 bg-gradient-to-r hover:bg-gradient-to-l text-white px-4 py-2 rounded-sm text-sm shadow-md"
        >
          <CiSquarePlus className="text-white text-2xl" /> Add Variant
        </motion.button>
      </div>

      {/* Show top-level error */}
      {typeof formik.errors.groceryVariants === "string" && (
        <p className="text-red-500 text-sm">{formik.errors.groceryVariants}</p>
      )}

      {/* Variant Cards */}
      <div className="grid w-full lg:grid-cols-3 gap-5">
        {/* ✅ VARIANT FORM LIST */}
        <div className="col-span-full lg:col-span-2 space-y-4 relative">
          <AnimatePresence initial={false}>
            {formik.values.groceryVariants.map((variant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300"
              >
                {/* Remove Button */}
                {formik.values.groceryVariants.length > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-xs font-bold"
                  >
                    ✕
                  </motion.button>
                )}

                {/* Quantity + Unit + Stock */}
                <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
                  {/* Quantity */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Pack Size <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].qty`}
                      value={variant.qty}
                      onChange={(e) => {
                        const qty = e.target.value;
                        formik.setFieldValue(`groceryVariants[${index}].qty`, qty);
                        formik.setFieldValue(
                          `groceryVariants[${index}].label`,
                          `${qty}${variant.unit || ""}`
                        );
                      }}
                      placeholder={`e.g. 500${variant.unit}`}
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {formik.touched.groceryVariants?.[index]?.qty &&
                      formik.errors.groceryVariants?.[index]?.qty && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].qty}
                        </p>
                      )}
                  </div>

                  {/* Unit */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Unit <sup className="text-red-500">*</sup>
                    </label>
                    <select
                      name={`groceryVariants[${index}].unit`}
                      value={variant.unit}
                      onChange={(e) => {
                        const unit = e.target.value;
                        formik.setFieldValue(`groceryVariants[${index}].unit`, unit);
                        formik.setFieldValue(
                          `groceryVariants[${index}].label`,
                          `${variant.qty || ""}${unit}`
                        );
                      }}
                      className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                    >
                      <option value="">Select Unit</option>
                      {units.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                    {formik.touched.groceryVariants?.[index]?.unit &&
                      formik.errors.groceryVariants?.[index]?.unit && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].unit}
                        </p>
                      )}
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Stock <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].stock`}
                      value={variant.stock}
                      onChange={formik.handleChange}
                      placeholder="Qty"
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {formik.touched.groceryVariants?.[index]?.stock &&
                      formik.errors.groceryVariants?.[index]?.stock && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].stock}
                        </p>
                      )}
                  </div>
                </div>

                {/* Price + Offer Price */}
                <div className="grid grid-cols-2 gap-4 mt-3">
                  {/* MRP */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      MRP (₹) <sup className="text-red-500">*</sup>
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].price`}
                      value={variant.price}
                      onChange={(e) => {
                        const price = Number(e.target.value);
                        formik.setFieldValue(`groceryVariants[${index}].price`, price);
                        if (variant.offerPrice) {
                          const discount = price
                            ? Math.round(((price - variant.offerPrice) / price) * 100)
                            : 0;
                          formik.setFieldValue(
                            `groceryVariants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      placeholder="e.g. 100"
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {formik.touched.groceryVariants?.[index]?.price &&
                      formik.errors.groceryVariants?.[index]?.price && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].price}
                        </p>
                      )}
                  </div>

                  {/* Offer Price */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Offer Price (₹)
                    </label>
                    <input
                      type="number"
                      name={`groceryVariants[${index}].offerPrice`}
                      value={variant.offerPrice}
                      onChange={(e) => {
                        const offerPrice = Number(e.target.value);
                        formik.setFieldValue(
                          `groceryVariants[${index}].offerPrice`,
                          offerPrice
                        );
                        if (variant.price) {
                          const discount = variant.price
                            ? Math.round(
                                ((variant.price - offerPrice) / variant.price) * 100
                              )
                            : 0;
                          formik.setFieldValue(
                            `groceryVariants[${index}].discount`,
                            discount
                          );
                        }
                      }}
                      placeholder="e.g. 80"
                      className="border rounded-md p-2 w-full text-sm focus:ring-2 focus:ring-green-400 outline-none"
                    />
                    {variant.discount > 0 && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute right-2 top-[34px] text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full"
                      >
                        {variant.discount}% OFF
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* GST Settings */}
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      GST (%)
                    </label>
                    <select
                      name={`groceryVariants[${index}].gst`}
                      value={variant.gst}
                      onChange={(e) =>
                        formik.setFieldValue(
                          `groceryVariants[${index}].gst`,
                          Number(e.target.value)
                        )
                      }
                      className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                    >
                      <option value="">Select</option>
                      {[0, 2, 5, 12, 18, 28].map((g) => (
                        <option key={g} value={g}>
                          {g}%
                        </option>
                      ))}
                    </select>
                    {formik.touched.groceryVariants?.[index]?.gst &&
                      formik.errors.groceryVariants?.[index]?.gst && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].gst}
                        </p>
                      )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      GST Type
                    </label>
                    <select
                      name={`groceryVariants[${index}].gstType`}
                      value={variant.gstType}
                      onChange={formik.handleChange}
                      className="border rounded-md p-2 w-full text-sm bg-white focus:ring-2 focus:ring-green-400 outline-none"
                    >
                      <option value="exclusive">Exclusive</option>
                      <option value="inclusive">Inclusive</option>
                    </select>
                    {formik.touched.groceryVariants?.[index]?.gstType &&
                      formik.errors.groceryVariants?.[index]?.gstType && (
                        <p className="text-red-500 text-xs mt-1">
                          {formik.errors.groceryVariants[index].gstType}
                        </p>
                      )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ✅ PREVIEW SECTION */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-sm sm:p-4 p-2 shadow-inner max-h-[500px] overflow-y-auto">
          <h4 className="text-base font-semibold text-gray-800 mb-2 flex items-center gap-2">
            🧾 Live Preview
          </h4>

          {formik.values.groceryVariants.length === 0 ? (
            <p className="text-gray-500 italic text-sm text-center py-6">
              No variants added yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {formik.values.groceryVariants.map((v, i) => {
                const displayLabel =
                  v.label || `${v.qty || ""}${v.unit ? ` ${v.unit}` : ""}`;
                const base = Number(v.offerPrice || v.price || 0);
                const gstPercent = Number(v.gst || 0);
                let gstValue = 0;
                let finalPrice = base;

                if (v.gstType === "exclusive") {
                  gstValue = (base * gstPercent) / 100;
                  finalPrice = base + gstValue;
                } else {
                  gstValue = (base * gstPercent) / (100 + gstPercent);
                }

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border border-green-200 rounded-md p-3 shadow-sm cursor-pointer hover:shadow-md transition-all"
                  >
                    <p className="font-semibold text-gray-800 text-sm mb-1">
                      {displayLabel}
                    </p>
                    <p className="text-xs text-gray-600 mb-1">
                      ₹{finalPrice.toFixed(2)}{" "}
                      {v.discount > 0 && (
                        <span className="text-red-500 font-medium">
                          ({v.discount}% OFF)
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500">
                      Stock: {v.stock || 0} | GST: {v.gst}% {v.gstType}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
