

// import { useRef, useEffect } from "react";

// const ProductTypeSelector = ({ formik }) => {
//   const groceryRef = useRef(null);
//   const clothingRef = useRef(null);
//   const electronicsRef = useRef(null);
//   const footwearRef = useRef(null); // ✅ NEW

//   // Auto scroll when productType changes
//   useEffect(() => {
//     if (formik.values.productType === "Grocery" && groceryRef.current) {
//       groceryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Clothing" && clothingRef.current) {
//       clothingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Electronics" && electronicsRef.current) {
//       electronicsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Footwear" && footwearRef.current) {
//       footwearRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   }, [formik.values.productType]);

//   const productOptions = [
//     {
//       type: "Grocery",
//       icon: "🛒",
//       desc: "Daily essentials, food, Stationery, Pharmacy (OTC items) and household items.",
//       hint: "You’ll be able to add weight/quantity, price, and GST details.",
//     },
//     {
//       type: "Clothing",
//       icon: "👕",
//       desc: "Fashion wear, apparel, and accessories.",
//       hint: "You’ll be able to add multiple sizes, stock, price & discounts.",
//     },
//     {
//       type: "Electronics",
//       icon: "💻",
//       desc: "Gadgets, devices, and appliances.",
//       hint: "You’ll be able to add warranty, specifications & GST.",
//     },
//     {
//       type: "Footwear",   // ✅ NEW TYPE
//       icon: "👟",
//       desc: "Shoes, sandals, slippers, sports footwear.",
//       hint: "You’ll be able to add multiple sizes, material type, stock & price.",
//     },
//   ];

//   return (
//     <div className="form_group">
//       <label className="text-gray-700 text-lg font-medium mb-0 block">
//         Select Type of Product <small className="text-red-600">*</small>
//       </label>

//       <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-0">
//         {productOptions.map(({ type, icon, desc, hint }) => (
//           <button
//             key={type}
//             type="button"
//             onClick={() => formik.setFieldValue("productType", type)}
//             className={`flex flex-col items-start p-3 rounded-lg border shadow-sm transition cursor-pointer text-left
//               ${
//                 formik.values.productType === type
//                   ? "border-green-600 bg-green-50 shadow-md"
//                   : "border-gray-300 hover:border-green-400 hover:shadow"
//               }`}
//           >
//             <div className="flex items-center gap-2 text-lg font-semibold">
//               <span>{icon}</span> {type}
//             </div>
//             <p className="text-sm text-gray-500 mt-1">{desc}</p>

//             {formik.values.productType === type && (
//               <p className="mt-2 text-xs text-green-700 bg-green-100 px-2 py-1 rounded">
//                 ✅ {hint}
//               </p>
//             )}
//           </button>
//         ))}
//       </div>

//       {/* ---------- Scroll sections ---------- */}

//       <div ref={clothingRef} className="mt-2">
//         {formik.values.productType === "Clothing" && (
//           <div className="bg-gray-50">
//             <h3 className="font-semibold mb-0">👕 Clothing Fields</h3>
//           </div>
//         )}
//       </div>

//       <div ref={electronicsRef} className="mt-2">
//         {formik.values.productType === "Electronics" && (
//           <div className="bg-gray-50">
//             <h3 className="font-semibold mb-0">💻 Electronics Fields</h3>
//           </div>
//         )}
//       </div>

//       <div ref={footwearRef} className="mt-0">
//         {/* {formik.values.productType === "Footwear" && (
//           <div className="bg-gray-50">
//             <h3 className="font-semibold mb-0">👟 Footwear Fields</h3>
//           </div>
//         )} */}
//       </div>
//     </div>
//   );
// };

// export default ProductTypeSelector;


import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const ProductTypeSelector = ({ formik }) => {
  const sectionRefs = {
    Grocery: useRef(null),
    Clothing: useRef(null),
    Electronics: useRef(null),
    Footwear: useRef(null),
  };

  const [hasInteracted, setHasInteracted] = useState(false);

  const productOptions = [
    {
      type: "Grocery",
      icon: "🛒",
      desc: "Daily essentials & food items.",
      bg: "from-amber-50 to-orange-200",
      ring: "ring-amber-500",
      accent: "text-amber-600",
    },
    {
      type: "Clothing",
      icon: "👕",
      desc: "Apparel, fashion & accessories.",
      bg: "from-blue-50 to-indigo-200",
      ring: "ring-indigo-500",
      accent: "text-indigo-600",
    },
    {
      type: "Footwear",
      icon: "👟",
      desc: "Shoes, sandals & sports wear.",
      bg: "from-rose-50 to-pink-200",
      ring: "ring-rose-500",
      accent: "text-rose-600",
    },
    {
      type: "Electronics",
      icon: "💻",
      desc: "Devices, gadgets & appliances.",
      bg: "from-emerald-50 to-green-200",
      ring: "ring-emerald-500",
      accent: "text-emerald-600",
    },
  ];

  // ✅ Scroll only after user selects (not on mount)
  useEffect(() => {
    if (!hasInteracted) return;
    const ref = sectionRefs[formik.values.productType];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [formik.values.productType, hasInteracted]);

  const handleSelect = (type) => {
    setHasInteracted(true);
    formik.setFieldValue("productType", type);
  };

  return (
    <div className="form_group w-full">
      <label className="text-gray-800 text-base font-semibold mb-2 block">
        Select Product Type <span className="text-red-600">*</span>
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {productOptions.map(({ type, icon, desc, bg, ring, accent }) => {
          const isActive = formik.values.productType === type;
          return (
            <motion.button
              key={type}
              type="button"
              onClick={() => handleSelect(type)}
              whileTap={{ scale: 0.96 }}
              whileHover={{
                scale: 1.01,
                boxShadow: "0 0 8px rgba(0,0,0,0.08)",
              }}
              transition={{ duration: 0.2 }}
              className={`relative w-full text-left p-4 rounded-md border overflow-hidden 
              flex flex-col items-start gap-1 transition-all duration-300 group 
              ${
                isActive
                  ? `border-transparent bg-gradient-to-br ${bg}  shadow-md`
                  : "border-gray-300 bg-white hover:bg-gray-200"
              }`}
            >
              {/* Animated background glow (when active) */}
              {isActive && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${bg} opacity-60 rounded-md blur-md`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.9 }}
                  transition={{ duration: 0.4 }}
                />
              )}

              {/* Icon + Title */}
              <div className="flex items-center gap-2 font-semibold text-gray-800 text-sm sm:text-base relative z-10">
                <span className="text-2xl">{icon}</span>
                <span
                  className={`transition-colors duration-300 ${
                    isActive ? `${accent}` : "text-gray-800"
                  }`}
                >
                  {type}
                </span>
              </div>

              {/* Description */}
              <p
                className={`text-xs relative z-10 transition-colors ${
                  isActive ? "text-gray-700" : "text-gray-500"
                }`}
              >
                {desc}
              </p>

              {/* Animated ring outline */}
              {isActive && (
                <motion.span
                  layoutId="selectedRing"
                  className={`absolute inset-0 rounded-md border border-green-500`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Scroll targets (for smooth view) */}
      <div ref={sectionRefs.Grocery} />
      <div ref={sectionRefs.Clothing} />
      <div ref={sectionRefs.Electronics} />
      <div ref={sectionRefs.Footwear} />
    </div>
  );
};

export default ProductTypeSelector;
