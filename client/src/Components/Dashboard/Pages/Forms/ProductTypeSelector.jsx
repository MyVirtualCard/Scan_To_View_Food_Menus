// import { useRef, useEffect } from "react";

// const ProductTypeSelector = ({ formik }) => {
//   const groceryRef = useRef(null);
//   const clothingRef = useRef(null);
//   const electronicsRef = useRef(null);

//   // Auto scroll when productType changes
//   useEffect(() => {
//     if (formik.values.productType === "Grocery" && groceryRef.current) {
//       groceryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Clothing" && clothingRef.current) {
//       clothingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     } else if (formik.values.productType === "Electronics" && electronicsRef.current) {
//       electronicsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   }, [formik.values.productType]);

//   const productOptions = [
//     {
//       type: "Grocery",
//       icon: "🛒",
//       desc: "Daily essentials, food, Stationery,Pharmacy (OTC items) and household items.",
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
//   ];

//   return (
//     <div className="form_group">
//       <label className="text-gray-700 text-lg font-medium mb-0 block">
//         Select Type of Product <small className="text-red-600">*</small>
//       </label>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-0">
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

//       {/* Sections to scroll into */}

//       <div ref={clothingRef} className="mt-2">
//         {formik.values.productType === "Clothing" && (
//           <div className="  bg-gray-50">
//             <h3 className="font-semibold mb-0">👕 Clothing Fields</h3>
    
//           </div>
//         )}
//       </div>

//       <div ref={electronicsRef} className="mt-2">
//         {formik.values.productType === "Electronics" && (
//           <div className=" bg-gray-50">
//             <h3 className="font-semibold mb-0">💻 Electronics Fields</h3>
        
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductTypeSelector;


import { useRef, useEffect } from "react";

const ProductTypeSelector = ({ formik }) => {
  const groceryRef = useRef(null);
  const clothingRef = useRef(null);
  const electronicsRef = useRef(null);
  const footwearRef = useRef(null); // ✅ NEW

  // Auto scroll when productType changes
  useEffect(() => {
    if (formik.values.productType === "Grocery" && groceryRef.current) {
      groceryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (formik.values.productType === "Clothing" && clothingRef.current) {
      clothingRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (formik.values.productType === "Electronics" && electronicsRef.current) {
      electronicsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (formik.values.productType === "Footwear" && footwearRef.current) {
      footwearRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [formik.values.productType]);

  const productOptions = [
    {
      type: "Grocery",
      icon: "🛒",
      desc: "Daily essentials, food, Stationery, Pharmacy (OTC items) and household items.",
      hint: "You’ll be able to add weight/quantity, price, and GST details.",
    },
    {
      type: "Clothing",
      icon: "👕",
      desc: "Fashion wear, apparel, and accessories.",
      hint: "You’ll be able to add multiple sizes, stock, price & discounts.",
    },
    {
      type: "Electronics",
      icon: "💻",
      desc: "Gadgets, devices, and appliances.",
      hint: "You’ll be able to add warranty, specifications & GST.",
    },
    {
      type: "Footwear",   // ✅ NEW TYPE
      icon: "👟",
      desc: "Shoes, sandals, slippers, sports footwear.",
      hint: "You’ll be able to add multiple sizes, material type, stock & price.",
    },
  ];

  return (
    <div className="form_group">
      <label className="text-gray-700 text-lg font-medium mb-0 block">
        Select Type of Product <small className="text-red-600">*</small>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-0">
        {productOptions.map(({ type, icon, desc, hint }) => (
          <button
            key={type}
            type="button"
            onClick={() => formik.setFieldValue("productType", type)}
            className={`flex flex-col items-start p-3 rounded-lg border shadow-sm transition cursor-pointer text-left
              ${
                formik.values.productType === type
                  ? "border-green-600 bg-green-50 shadow-md"
                  : "border-gray-300 hover:border-green-400 hover:shadow"
              }`}
          >
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span>{icon}</span> {type}
            </div>
            <p className="text-sm text-gray-500 mt-1">{desc}</p>

            {formik.values.productType === type && (
              <p className="mt-2 text-xs text-green-700 bg-green-100 px-2 py-1 rounded">
                ✅ {hint}
              </p>
            )}
          </button>
        ))}
      </div>

      {/* ---------- Scroll sections ---------- */}

      <div ref={clothingRef} className="mt-2">
        {formik.values.productType === "Clothing" && (
          <div className="bg-gray-50">
            <h3 className="font-semibold mb-0">👕 Clothing Fields</h3>
          </div>
        )}
      </div>

      <div ref={electronicsRef} className="mt-2">
        {formik.values.productType === "Electronics" && (
          <div className="bg-gray-50">
            <h3 className="font-semibold mb-0">💻 Electronics Fields</h3>
          </div>
        )}
      </div>

      <div ref={footwearRef} className="mt-0">
        {/* {formik.values.productType === "Footwear" && (
          <div className="bg-gray-50">
            <h3 className="font-semibold mb-0">👟 Footwear Fields</h3>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default ProductTypeSelector;
