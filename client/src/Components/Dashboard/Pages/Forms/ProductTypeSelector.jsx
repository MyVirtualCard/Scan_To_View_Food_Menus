


import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useRef, useEffect, useState } from "react";

// const ProductTypeSelector = ({ formik }) => {
//   const [hasInteracted, setHasInteracted] = useState(false);

//   const productOptions = [
//     {
//       type: "Grocery",
//       icon: "🛒",
//       desc: "Daily essentials & food items",
//       bg: "from-amber-50 to-orange-200",
//       accent: "text-amber-700",
//       ring: "ring-amber-400",
//     },
//     {
//       type: "Clothing",
//       icon: "👕",
//       desc: "Apparel, fashion & accessories",
//       bg: "from-indigo-50 to-indigo-200",
//       accent: "text-indigo-700",
//       ring: "ring-indigo-400",
//     },
//     {
//       type: "Footwear",
//       icon: "👟",
//       desc: "Shoes, sandals & sports wear",
//       bg: "from-rose-50 to-pink-200",
//       accent: "text-rose-700",
//       ring: "ring-rose-400",
//     },
//     {
//       type: "Electronics",
//       icon: "💻",
//       desc: "Devices, gadgets & appliances",
//       bg: "from-emerald-50 to-green-200",
//       accent: "text-emerald-700",
//       ring: "ring-emerald-400",
//     },
//   ];

//   const handleSelect = (type) => {
//     setHasInteracted(true);
//     formik.setFieldValue("productType", type);
//     formik.setFieldTouched("productType", true, false);
//   };

//   const showError =
//     formik.touched.productType && !formik.values.productType;


//   return (
//     <div className="mt-6 space-y-3">
//       {/* Header */}
//       <div>
//         <label className="block text-base font-semibold text-gray-800">
//           Select Product Type <span className="text-red-600">*</span>
//         </label>
//         <p className="text-sm text-gray-500">
//           Choose the type that best matches this product
//         </p>
//       </div>

//       {/* Options */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         {productOptions.map((opt) => {
//           const isActive = formik.values.productType === opt.type;

//           return (
//             <motion.button
//               key={opt.type}
//               type="button"
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.96 }}
//               onClick={() => handleSelect(opt.type)}
//               className={`
//                 relative rounded-lg border p-4 text-left
//                 transition-all duration-300
//                 ${
//                   isActive
//                     ? `bg-gradient-to-br ${opt.bg} border-transparent ring-2 ${opt.ring} shadow-md`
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
//                     <CheckCircle size={20} />
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Content */}
//               <div className="flex items-center gap-2 font-semibold text-sm">
//                 <span className="text-2xl">{opt.icon}</span>
//                 <span
//                   className={`${
//                     isActive ? opt.accent : "text-gray-800"
//                   }`}
//                 >
//                   {opt.type}
//                 </span>
//               </div>

//               <p className="text-xs text-gray-600 mt-1">
//                 {opt.desc}
//               </p>

//               {/* Active glow */}
//               {/* {isActive && (
//                 <motion.div
//                   layoutId="activeGlow"
//                   className={`absolute inset-0 rounded-lg bg-gradient-to-br ${opt.bg} opacity-10 blur-md`}
//                 />
//               )} */}
//             </motion.button>
//           );
//         })}
//       </div>

//       {/* Error */}
//       <AnimatePresence>
//         {showError && (
//           <motion.p
//             initial={{ opacity: 0, y: -4 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             className="text-sm text-red-600"
//           >
//             Please select one product type to continue!☝️
//           </motion.p>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };
const ProductTypeSelector = ({ formik, productTypeAvailability}) => {

  const productOptions = [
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
  // ✅ filter available types
  const availableTypes = productOptions.filter(
    (opt) => productTypeAvailability[opt.type]
  );

  // 🔥 AUTO SELECT (only one available)
  useEffect(() => {
    if (availableTypes.length === 1) {
      const onlyType = availableTypes[0].type;

      if (formik.values.productType !== onlyType) {
        formik.setFieldValue("productType", onlyType);
      }
    }
  }, [availableTypes]);

  // ❗ reset if invalid selected
  useEffect(() => {
    if (
      formik.values.productType &&
      !productTypeAvailability[formik.values.productType]
    ) {
      formik.setFieldValue("productType", "");
    }
  }, [productTypeAvailability,formik.values.productType]);



  const showError =
    formik.touched.productType && !formik.values.productType;

  const handleSelect = (type) => {
    formik.setFieldValue("productType", type);
    formik.setFieldTouched("productType", true, false);
  };

  const selected = productOptions.find(
    (opt) => opt.type === formik.values.productType
  );


  return (
    <div className="mt-6 space-y-3">
      {/* Header */}
      <div>
        <label className="block text-base font-semibold text-gray-800">
          Select Product Type <span className="text-red-600">*</span>
        </label>
        <p className="text-sm text-gray-500">
          Only available types are selectable
        </p>
      </div>

      {/* Options */}
      {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {productOptions.map((opt) => {
          const isActive = formik.values.productType === opt.type;
          const isDisabled = !productTypeAvailability[opt.type];

          return (
            <motion.button
              key={opt.type}
              type="button"
              whileHover={!isDisabled ? { scale: 1.03 } : {}}
              whileTap={!isDisabled ? { scale: 0.96 } : {}}
              onClick={() => handleSelect(opt.type, isDisabled)}
              className={`
                relative rounded-lg border p-4 text-left transition-all duration-300
                ${
                  isActive
                    ? "bg-green-50 border-green-400 ring-2 ring-green-300 shadow-md"
                    : "bg-white border-gray-300"
                }
                ${
                  isDisabled
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:border-gray-400 cursor-pointer"
                }
              `}
            >
        
              <AnimatePresence>
                {isActive && !isDisabled && (
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="absolute top-2 right-2 text-green-600"
                  >
                    <CheckCircle size={20} />
                  </motion.div>
                )}
              </AnimatePresence>

       
              <div className="flex items-center gap-2 font-semibold text-sm">
                <span className="text-2xl">{opt.icon}</span>
                <span className={isActive ? "text-green-700" : "text-gray-800"}>
                  {opt.label}
                </span>
              </div>

              <p className="text-xs text-gray-600 mt-1">{opt.desc}</p>

           
              {isDisabled && (
                <p className="text-[10px] text-red-400 mt-1">
                  No categories available
                </p>
              )}
            </motion.button>
          );
        })}
      </div> */}

      {/* Error */}
      {/* <AnimatePresence>
        {showError && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-red-600"
          >
            Please select one product type to continue
          </motion.p>
        )}
      </AnimatePresence> */}


      
      {/* Options */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative">
        {productOptions.map((opt) => {
          const isActive = formik.values.productType === opt.type;
          const isDisabled = !productTypeAvailability[opt.type];

          return (
            <motion.button
              key={opt.type}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleSelect(opt.type)}
              className={`
                relative rounded-xl border p-4 text-left transition-all duration-300
                ${
                  isActive
                    ? `bg-${opt.color}-50 border-${opt.color}-400  shadow-md`
                    : "bg-white border-gray-300 hover:border-gray-400"
                }
                   ${
                  isDisabled
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:border-gray-400 cursor-pointer"
                }
              `}
            >
              {/* Selected badge */}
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

              {/* Content */}
              <div className="flex items-center gap-2 font-semibold text-sm">
                <span className="text-2xl">{opt.icon}</span>
                <span
                  className={`${
                    isActive ? `text-${opt.color}-700` : "text-gray-800"
                  }`}
                >
                  {opt.label}
                </span>
              </div>

              <p className="text-xs text-gray-600 mt-1">{opt.desc}</p>

              <p className="text-[11px] text-gray-400 mt-1">
                Eg: {opt.example}
              </p>
              
              {/* Disabled hint */}
              {isDisabled && (
                <p className="text-[10px] text-red-400 mt-1">
                  No categories available
                </p>
              )}
            </motion.button>
          );
        })}
        
      </div>

      {/* Selected Info (important UX improvement) */}
      {selected && (
        <div className="p-3 rounded-md bg-green-50 border border-green-200 text-sm text-green-800">
          ✅ You selected <b>{selected.label}</b> category.  
          This will enable the correct product options for this type.
        </div>
      )}

      {/* Error */}
      <AnimatePresence>
        {showError && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-red-600"
          >
            Please select a category type to continue
          </motion.p>
        )}
        </AnimatePresence>
    </div>
  );
};
export default ProductTypeSelector;
