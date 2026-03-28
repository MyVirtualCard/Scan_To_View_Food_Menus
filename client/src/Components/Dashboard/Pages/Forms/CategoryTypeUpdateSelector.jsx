// import { motion, AnimatePresence } from "framer-motion";
// import { CheckCircle } from "lucide-react";
// import { useState } from "react";

// const CategoryTypeUpdateSelector = ({ formik }) => {
//   const [hasInteracted, setHasInteracted] = useState(false);

//   const categoryOptions = [
//     {
//       type: "Grocery",
//       label: "Grocery",
//       icon: "🛒",
//       desc: "Products sold by weight, quantity (kg, litre, pack)",
//       example: "Rice, Oil, Vegetables",
//       color: "green",
//     },
//     {
//       type: "Clothing",
//       label: "Clothing",
//       icon: "👕",
//       desc: "Products with size & color options",
//       example: "T-Shirts, Shirts, Jeans",
//       color: "indigo",
//     },
//     {
//       type: "Footwear",
//       label: "Footwear",
//       icon: "👟",
//       desc: "Size-based products with variants",
//       example: "Shoes, Sandals",
//       color: "violet",
//     },
//     {
//       type: "Electronics",
//       label: "Electronics",
//       icon: "💻",
//       desc: "Products with specs & no size variants",
//       example: "Mobile, Laptop, TV",
//       color: "red",
//     },
//   ];

//   const handleSelect = (type) => {
//     setHasInteracted(true);
//     formik.setFieldValue("categoryType", type);
//     formik.setFieldTouched("categoryType", true, false);
//   };

//   const selected = categoryOptions.find(
//     (opt) => opt.type === formik.values.categoryType
//   );

//   const showError =
//     formik.touched.categoryType && !formik.values.categoryType;

//   return (
//     <div className="mt-2 space-y-4">
      
//       {/* Header */}
//       <div>
//         <label className="block text-base font-semibold text-gray-800">
//           What type of products will this category contain?
//           <span className="text-red-600"> *</span>
//         </label>
//         <p className="text-sm text-gray-500">
//           This helps us show the correct fields (size, quantity, variants)
//         </p>
//       </div>

//       {/* Options */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         {categoryOptions.map((opt) => {
//           const isActive = formik.values.categoryType === opt.type;

//           return (
//             <motion.button
//               key={opt.type}
//               type="button"
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={() => handleSelect(opt.type)}
//               className={`
//                 relative rounded-xl border p-4 text-left transition-all duration-300
//                 ${
//                   isActive
//                     ? `bg-${opt.color}-50 border-${opt.color}-400  shadow-md`
//                     : "bg-white border-gray-300 hover:border-gray-400"
//                 }
//               `}
//             >
//               {/* Selected badge */}
//               <AnimatePresence>
//                 {isActive && (
//                   <motion.div
//                     initial={{ scale: 0.6, opacity: 0 }}
//                     animate={{ scale: 1, opacity: 1 }}
//                     exit={{ scale: 0.6, opacity: 0 }}
//                     className="absolute top-2 right-2 text-green-600"
//                   >
//                     <CheckCircle size={18} />
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Content */}
//               <div className="flex items-center gap-2 font-semibold text-sm">
//                 <span className="text-2xl">{opt.icon}</span>
//                 <span
//                   className={`${
//                     isActive ? `text-${opt.color}-700` : "text-gray-800"
//                   }`}
//                 >
//                   {opt.label}
//                 </span>
//               </div>

//               <p className="text-xs text-gray-600 mt-1">{opt.desc}</p>

//               <p className="text-[11px] text-gray-400 mt-1">
//                 Eg: {opt.example}
//               </p>
//             </motion.button>
//           );
//         })}
//       </div>

//       {/* Selected Info (important UX improvement) */}
//       {selected && (
//         <div className="p-3 rounded-md bg-green-50 border border-green-200 text-sm text-green-800">
//           ✅ You selected <b>{selected.label}</b> category.  
//           This will enable the correct product options for this type.
//         </div>
//       )}

//       {/* Error */}
//       <AnimatePresence>
//         {showError && (
//           <motion.p
//             initial={{ opacity: 0, y: -4 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="text-sm text-red-600"
//           >
//             Please select a category type to continue
//           </motion.p>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default CategoryTypeUpdateSelector;


import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useState } from "react";

const CategoryTypeUpdateSelector = ({ formik, items = [] }) => {
  const [hasInteracted, setHasInteracted] = useState(false);

  const categoryOptions = [
    {
      type: "Grocery",
      label: "Grocery",
      icon: "🛒",
      desc: "Products sold by weight, quantity (kg, litre, pack)",
      example: "Rice, Oil, Vegetables",
      color: "green",
    },
    {
      type: "Clothing",
      label: "Clothing",
      icon: "👕",
      desc: "Products with size & color options",
      example: "T-Shirts, Shirts, Jeans",
      color: "indigo",
    },
    {
      type: "Footwear",
      label: "Footwear",
      icon: "👟",
      desc: "Size-based products with variants",
      example: "Shoes, Sandals",
      color: "violet",
    },
    {
      type: "Electronics",
      label: "Electronics",
      icon: "💻",
      desc: "Products with specs & no size variants",
      example: "Mobile, Laptop, TV",
      color: "red",
    },
  ];

  const handleSelect = (type) => {
    setHasInteracted(true);
    formik.setFieldValue("categoryType", type);
    formik.setFieldTouched("categoryType", true, false);
  };

  // ✅ SAFE TYPE DETECTION (ALL ITEMS)


  const selected = categoryOptions.find(
    (opt) => opt.type === formik.values.categoryType
  );
const relatedProducts = items?.filter(
  (item) =>
    String(item.parentCategory) === String(formik.values._id) ||
   String(item.subCategory) === String(formik.values._id)
);
const hasProducts = relatedProducts.length > 0;
  const showError =
    formik.touched.categoryType && !formik.values.categoryType;
console.log(formik.values)
  // ✅ STATIC COLOR MAP (Tailwind safe)
  const colorMap = {
    green: "bg-green-50 border-green-400 text-green-700",
    indigo: "bg-indigo-50 border-indigo-400 text-indigo-700",
    violet: "bg-violet-50 border-violet-400 text-violet-700",
    red: "bg-red-50 border-red-400 text-red-700",
  };
  const productType = [
  ...new Set(items?.map(i => i?.productType).filter(Boolean))
];
const productTypes = [
  ...new Set(relatedProducts.map((i) => i.productType).filter(Boolean)),
];

const lockedType =
  productTypes.length === 1 ? productTypes[0] : null;


  return (
    <div className="mt-2 space-y-4">

      {/* HEADER */}
      <div>
        <label className="block text-base font-semibold text-gray-800">
          What type of products will this category contain?
          <span className="text-red-600"> *</span>
        </label>
        <p className="text-sm text-gray-500">
          This helps us show correct fields (size, variants, etc.)
        </p>
      </div>

      {/* ⚠️ LOCK MESSAGE */}
 {hasProducts && lockedType && (
  <div className="p-2 text-sm bg-orange-50 border border-orange-200 text-orange-700 rounded">
    ⚠️ This category contains <b>{lockedType}</b> products.  
    Only this type is allowed.
  </div>
)}

      {/* OPTIONS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
{categoryOptions.map((opt) => {
  const isActive = formik.values.categoryType === opt.type;

const isLocked =
  hasProducts && lockedType && lockedType !== opt.type;
  return (
    <motion.button
      key={opt.type}
      type="button"
      whileHover={!isLocked ? { scale: 1.03 } : {}}
      whileTap={!isLocked ? { scale: 0.96 } : {}}
      onClick={() => !isLocked && handleSelect(opt.type)}
      disabled={isLocked}
      className={`
        relative rounded-xl border p-4 text-left transition-all duration-300
        ${
          isActive
            ? colorMap[opt.color]
            : "bg-white border-gray-300"
        }
        ${
          isLocked
            ? "opacity-40 cursor-not-allowed"
            : "hover:border-gray-400"
        }
      `}
    >
              {/* CHECK ICON */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="absolute top-2 right-2 text-green-600"
                  >
                    <CheckCircle size={18} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CONTENT */}
              <div className="flex items-center gap-2 font-semibold text-sm">
                <span className="text-2xl">{opt.icon}</span>
                <span>{opt.label}</span>
              </div>

              <p className="text-xs text-gray-600 mt-1">{opt.desc}</p>

              <p className="text-[11px] text-gray-400 mt-1">
                Eg: {opt.example}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* SELECTED INFO */}
      {selected && (
        <div className="p-3 rounded-md bg-green-50 border border-green-200 text-sm text-green-800">
          ✅ You selected <b>{selected.label}</b> category.
        </div>
      )}
  

      {/* ERROR */}
      <AnimatePresence>
        {showError && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-red-600"
          >
            Please select a category type
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryTypeUpdateSelector;