// import { useRef, useEffect } from "react";

// const ProductTypeUpdateSelector = ({ formik }) => {
//   const groceryRef = useRef(null);
//   const clothingRef = useRef(null);
//   const electronicsRef = useRef(null);
//   const footwearRef=useRef(null)

//   // Auto scroll when productType changes
//   useEffect(() => {
//     if (formik.values.productType === "Grocery" && groceryRef.current) {
//       groceryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Clothing" && clothingRef.current) {
//       clothingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Electronics" && electronicsRef.current) {
//       electronicsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//     else if (formik.values.productType === "Footwear" && footwearRef.current) {
//       footwearRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   }, [formik.values.productType]);

//   const productOptions = [
//     {
//       type: "Grocery",
//       icon: "🛒",
//       desc: "Daily essentials, food, and household items.",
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
//      {
//       type: "Footwear",   // ✅ NEW TYPE
//       icon: "👟",
//       desc: "Shoes, sandals, slippers, sports footwear.",
//       hint: "You’ll be able to add multiple sizes, material type, stock & price.",
//     },
//   ];

//   const selectedType = formik.values.productType;

//   return (
//     <div className="form_group">
//       <label className="text-gray-700 text-lg font-medium mb-0 block">
//         Selected {selectedType} Type of Product <small className="text-red-600">*</small>
//       </label>

//       {/* If no type selected, show all options */}
//       {!selectedType && (
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-0">
//           {productOptions.map(({ type, icon, desc }) => (
//             <button
//               key={type}
//               type="button"
//               onClick={() => formik.setFieldValue("productType", type)}
//               className="flex flex-col items-start rounded-lg border shadow-sm transition cursor-pointer text-left border-gray-300 hover:border-green-400 hover:shadow"
//             >
//               <div className="flex items-center gap-2 text-lg font-semibold">
//                 <span>{icon}</span> {type}
//               </div>
//               <p className="text-sm text-gray-500 mt-1">{desc}</p>
//             </button>
//           ))}
//         </div>
//       )}

//       {/* If type selected, show only that option + its fields */}
//       {selectedType && (
//         <div className="mt-0">
//           {productOptions
//             .filter(({ type }) => type === selectedType)
//             .map(({ type, icon, desc, hint }) => (
//               <div
//                 key={type}
//                 className="p-0 rounded-lg  bg-green-50 "
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="flex items-center gap-2 text-lg font-semibold">
//                       <span>{icon}</span> {type}
//                     </div>
//                     <p className="text-sm text-gray-500 mt-1">{desc}</p>
//                     <p className="mt-2 text-xs text-green-700 bg-green-100 px-2 py-1 rounded">
//                       ✅ {hint}
//                     </p>
//                   </div>
//                   {/* <button
//                     type="button"
//                     onClick={() => formik.setFieldValue("productType", "")}
//                     className="text-sm text-red-600 hover:underline"
//                   >
//                     Change
//                   </button> */}
//                 </div>

            
            
//               </div>
//             ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductTypeUpdateSelector;

import { motion, AnimatePresence } from "framer-motion";
import { Lock, CheckCircle } from "lucide-react";
import { useRef, useEffect } from "react";

const ProductTypeUpdateSelector = ({ formik }) => {
  const refs = {
    Grocery: useRef(null),
    Clothing: useRef(null),
    Electronics: useRef(null),
    Footwear: useRef(null),
  };

  useEffect(() => {
    const ref = refs[formik.values.productType];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [formik.values.productType]);

  const productOptions = [
    {
      type: "Grocery",
      icon: "🛒",
      desc: "Daily essentials, food & household items",
      hint: "Weight, quantity, GST & expiry supported",
      bg: "from-amber-50 to-orange-100",
      accent: "text-amber-700",
    },
    {
      type: "Clothing",
      icon: "👕",
      desc: "Fashion wear, apparel & accessories",
      hint: "Multiple sizes, stock & discounts supported",
      bg: "from-indigo-50 to-indigo-100",
      accent: "text-indigo-700",
    },
    {
      type: "Footwear",
      icon: "👟",
      desc: "Shoes, sandals & sports footwear",
      hint: "Size → Color, images & stock supported",
      bg: "from-rose-50 to-pink-100",
      accent: "text-rose-700",
    },
    {
      type: "Electronics",
      icon: "💻",
      desc: "Devices, gadgets & appliances",
      hint: "Warranty, specs & GST supported",
      bg: "from-emerald-50 to-green-100",
      accent: "text-emerald-700",
    },
  ];

  const selected = productOptions.find(
    (p) => p.type === formik.values.productType
  );

  return (
    <div className="space-y-4 mt-6">
      {/* HEADER */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Product Type
        </h3>
        <p className="text-sm text-gray-500">
          This product’s type is fixed for consistency
        </p>
      </div>

      {/* SELECTED CARD */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key={selected.type}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
              relative rounded-xl border p-4
              bg-gradient-to-br ${selected.bg}
              shadow-sm overflow-hidden
            `}
            ref={refs[selected.type]}
          >
            {/* LOCK ICON */}
            <div className="absolute top-3 right-3 text-gray-500">
              <Lock size={16} />
            </div>

            {/* CONTENT */}
            <div className="flex items-start gap-3">
              <div className="text-3xl">{selected.icon}</div>

              <div>
                <div
                  className={`flex items-center gap-2 font-semibold ${selected.accent}`}
                >
                  {selected.type}
                  <CheckCircle size={16} className="text-green-600" />
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {selected.desc}
                </p>

                <p className="inline-block mt-3 text-xs text-green-700 bg-green-100 px-2 py-1 rounded">
                  ✅ {selected.hint}
                </p>
              </div>
            </div>

            {/* SOFT GLOW */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${selected.bg} opacity-40 blur-lg pointer-events-none`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* NOTE */}
      <p className="text-xs text-gray-500 italic">
        Product type cannot be changed after creation to avoid data mismatch.
      </p>
    </div>
  );
};

export default ProductTypeUpdateSelector;
