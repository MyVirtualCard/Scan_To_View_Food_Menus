
// import { useState, useEffect } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-hot-toast"; // ensure toastify is set up globally

// function CategoryGenerate({ backendUrl, formik }) {
//   const [loading, setLoading] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);
//   const [tooltipText, setTooltipText] = useState("Generate with AI");

//   // auto-hide tooltip after 3s (only when not generating)
//   useEffect(() => {
//     if (showTooltip && !loading) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip, loading]);

//   const handleGenerate = async () => {
//     if (!formik.values.categoryName?.trim()) {
//       toast.error("⚠️ Please enter a category name before generating!");
//       return;
//     }

//     try {
//       setLoading(true);
//       setShowTooltip(true);
//       setTooltipText("Generating... ✨");

//       const res = await axios.post(
//         `${backendUrl}/api/ai/generate-description`,
//         { categoryName: formik.values.categoryName }
//       );

//       //   formik.setFieldValue(
//       //     "description",
//       //     (formik.values.description || "") + "\n" + res.data.description
//       //   );
//       formik.setFieldValue("description", res.data.description.trim());

//       // hide tooltip once description is added
//       setShowTooltip(false);
//       setTooltipText("Generate with AI");
//     } catch (err) {
//       console.error("AI Description Error:", err);
//       toast.error("❌ Failed to generate description. Try again.");
//       setTooltipText("Generate with AI");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center"
//       onMouseEnter={() => !loading && setShowTooltip(true)}
//       onMouseLeave={() => !loading && setShowTooltip(false)}
//     >
//       <motion.button
//         type="button"
//         onClick={handleGenerate}
//         disabled={loading}
//         className={`p-2 rounded-full text-white shadow-md ${
//           loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//         animate={
//           !loading
//             ? {
//                 boxShadow: [
//                   "0 0 6px #3b82f6",
//                   "0 0 18px #3b82f6",
//                   "0 0 6px #3b82f6",
//                 ],
//               }
//             : {}
//         }
//         transition={
//           !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
//         }
//       >
//         {!loading ? (
//           <motion.span
//             className="inline-flex"
//             animate={{ y: [0, -2, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <motion.span
//               animate={{ scaleY: [1, 0.7, 1] }}
//               transition={{
//                 duration: 2.2,
//                 repeat: Infinity,
//                 times: [0, 0.05, 0.1],
//               }}
//               style={{ display: "inline-block", transformOrigin: "center" }}
//             >
//               🤖
//             </motion.span>
//           </motion.span>
//         ) : (
//           <motion.span
//             animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
//             transition={{ repeat: Infinity, duration: 0.9 }}
//           >
//             ✨
//           </motion.span>
//         )}
//       </motion.button>

//       {/* Tooltip */}
//       <AnimatePresence>
//         {showTooltip && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #3b82f6",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             {tooltipText}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
// function UpdateCategoryGenerate({ backendUrl, Updateformik }) {
//   const [loading, setLoading] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);

//   // auto-hide tooltip after 3s
//   useEffect(() => {
//     if (showTooltip) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip]);

//   const handleGenerate = async () => {
//     if (!Updateformik.values.categoryName?.trim()) {
//       toast.error("⚠️ Please enter a category name before generating!");
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await axios.post(
//         `${backendUrl}/api/ai/generate-description`,
//         { categoryName: Updateformik.values.categoryName }
//       );
//       Updateformik.setFieldValue("description", res.data.description.trim());

//       //   Updateformik.setFieldValue(
//       //     "description",
//       //     (Updateformik.values.description.trim() || "") + "\n" + res.data.description.trim()
//       //   );
//       // hide tooltip once description is added
//       setShowTooltip(false);
//     } catch (err) {
//       console.error("AI Description Error:", err);
//       toast.error("❌ Failed to generate description. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center"
//       onMouseEnter={() => setShowTooltip(true)}
//       onMouseLeave={() => setShowTooltip(false)}
//     >
//       <motion.button
//         type="button"
//         onClick={handleGenerate}
//         disabled={loading}
//         className={`p-2 rounded-full text-white shadow-md ${
//           loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//         animate={
//           !loading
//             ? {
//                 boxShadow: [
//                   "0 0 6px #3b82f6",
//                   "0 0 18px #3b82f6",
//                   "0 0 6px #3b82f6",
//                 ],
//               }
//             : {}
//         }
//         transition={
//           !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
//         }
//       >
//         {/* CONTENT SWITCH: idle = 🤖 bot animation; loading = ✨ star animation */}
//         {!loading ? (
//           <motion.span
//             className="inline-flex"
//             animate={{ y: [0, -2, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <motion.span
//               animate={{ scaleY: [1, 0.7, 1] }}
//               transition={{
//                 duration: 2.2,
//                 repeat: Infinity,
//                 times: [0, 0.05, 0.1],
//               }}
//               style={{ display: "inline-block", transformOrigin: "center" }}
//             >
//               🤖
//             </motion.span>
//           </motion.span>
//         ) : (
//           <motion.span
//             animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
//             transition={{ repeat: Infinity, duration: 0.9 }}
//           >
//             ✨
//           </motion.span>
//         )}
//       </motion.button>

//       {/* tooltip */}
//       <AnimatePresence>
//         {showTooltip && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #3b82f6",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             Generate with AI
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }


// //item
// function ItemGenerate({ backendUrl, formik }) {
//   const [loading, setLoading] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);
//   const [tooltipText, setTooltipText] = useState("Generate with AI");

//   // auto-hide tooltip after 3s (only when not generating)
//   useEffect(() => {
//     if (showTooltip && !loading) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip, loading]);

//   const handleGenerate = async () => {
//     if (!formik.values.itemName?.trim()) {
//       toast.error("⚠️ Please enter a Product Name before generating!");
//       return;
//     }

//     try {
//       setLoading(true);
//       setShowTooltip(true);
//       setTooltipText("Generating... ✨");

//       const res = await axios.post(
//         `${backendUrl}/api/ai/generate-item-description`,
//         { itemName: formik.values.itemName }
//       );

//       //   formik.setFieldValue(
//       //     "description",
//       //     (formik.values.description || "") + "\n" + res.data.description
//       //   );
//       formik.setFieldValue("description", res.data.description.trim());

//       // hide tooltip once description is added
//       setShowTooltip(false);
//       setTooltipText("Generate with AI");
//     } catch (err) {
//       console.error("AI Description Error:", err);
//       toast.error("❌ Failed to generate description. Try again.");
//       setTooltipText("Generate with AI");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center"
//       onMouseEnter={() => !loading && setShowTooltip(true)}
//       onMouseLeave={() => !loading && setShowTooltip(false)}
//     >
//       <motion.button
//         type="button"
//         onClick={handleGenerate}
//         disabled={loading}
//         className={`p-2 rounded-full text-white shadow-md ${
//           loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//         animate={
//           !loading
//             ? {
//                 boxShadow: [
//                   "0 0 6px #3b82f6",
//                   "0 0 18px #3b82f6",
//                   "0 0 6px #3b82f6",
//                 ],
//               }
//             : {}
//         }
//         transition={
//           !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
//         }
//       >
//         {!loading ? (
//           <motion.span
//             className="inline-flex"
//             animate={{ y: [0, -2, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <motion.span
//               animate={{ scaleY: [1, 0.7, 1] }}
//               transition={{
//                 duration: 2.2,
//                 repeat: Infinity,
//                 times: [0, 0.05, 0.1],
//               }}
//               style={{ display: "inline-block", transformOrigin: "center" }}
//             >
//               🤖
//             </motion.span>
//           </motion.span>
//         ) : (
//           <motion.span
//             animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
//             transition={{ repeat: Infinity, duration: 0.9 }}
//           >
//             ✨
//           </motion.span>
//         )}
//       </motion.button>

//       {/* Tooltip */}
//       <AnimatePresence>
//         {showTooltip && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #3b82f6",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             {tooltipText}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
// function UpdateItemGenerate({ backendUrl, Updateformik }) {
//   const [loading, setLoading] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);

//   // auto-hide tooltip after 3s
//   useEffect(() => {
//     if (showTooltip) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip]);

//   const handleGenerate = async () => {
//     if (!Updateformik.values.itemName?.trim()) {
//       toast.error("⚠️ Please enter a ItemName before generating!");
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await axios.post(
//         `${backendUrl}/api/ai/generate-item-description`,
//         { itemName: Updateformik.values.itemName }
//       );
//       Updateformik.setFieldValue("description", res.data.description.trim());

//       //   Updateformik.setFieldValue(
//       //     "description",
//       //     (Updateformik.values.description.trim() || "") + "\n" + res.data.description.trim()
//       //   );
//       // hide tooltip once description is added
//       setShowTooltip(false);
//     } catch (err) {
//       console.error("AI Description Error:", err);
//       toast.error("❌ Failed to generate description. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center"
//       onMouseEnter={() => setShowTooltip(true)}
//       onMouseLeave={() => setShowTooltip(false)}
//     >
//       <motion.button
//         type="button"
//         onClick={handleGenerate}
//         disabled={loading}
//         className={`p-2 rounded-full text-white shadow-md ${
//           loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//         animate={
//           !loading
//             ? {
//                 boxShadow: [
//                   "0 0 6px #3b82f6",
//                   "0 0 18px #3b82f6",
//                   "0 0 6px #3b82f6",
//                 ],
//               }
//             : {}
//         }
//         transition={
//           !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
//         }
//       >
//         {/* CONTENT SWITCH: idle = 🤖 bot animation; loading = ✨ star animation */}
//         {!loading ? (
//           <motion.span
//             className="inline-flex"
//             animate={{ y: [0, -2, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <motion.span
//               animate={{ scaleY: [1, 0.7, 1] }}
//               transition={{
//                 duration: 2.2,
//                 repeat: Infinity,
//                 times: [0, 0.05, 0.1],
//               }}
//               style={{ display: "inline-block", transformOrigin: "center" }}
//             >
//               🤖
//             </motion.span>
//           </motion.span>
//         ) : (
//           <motion.span
//             animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
//             transition={{ repeat: Infinity, duration: 0.9 }}
//           >
//             ✨
//           </motion.span>
//         )}
//       </motion.button>

//       {/* tooltip */}
//       <AnimatePresence>
//         {showTooltip && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #3b82f6",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             Generate with AI
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// function ShopGenerate({ backendUrl, formik }) {
//   const [loading, setLoading] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);
//   const [tooltipText, setTooltipText] = useState("Generate with AI");

//   // auto-hide tooltip after 3s (only when not generating)
//   useEffect(() => {
//     if (showTooltip && !loading) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip, loading]);

//   const handleGenerate = async () => {
//     if (!formik.values.type?.trim()) {
//       toast.error("⚠️ Please enter a Type before generating!");
//       return;
//     }

//     try {
//       setLoading(true);
//       setShowTooltip(true);
//       setTooltipText("Generating... ✨");

//       const res = await axios.post(
//         `${backendUrl}/api/ai/generate-shop-description`,
//         { type: formik.values.type }
//       );

//       //   formik.setFieldValue(
//       //     "description",
//       //     (formik.values.description || "") + "\n" + res.data.description
//       //   );
//       formik.setFieldValue("description", res.data.description.trim());

//       // hide tooltip once description is added
//       setShowTooltip(false);
//       setTooltipText("Generate with AI");
//     } catch (err) {
//       console.error("AI Description Error:", err);
//       toast.error("❌ Failed to generate description. Try again." + err);
//       setTooltipText("Generate with AI");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center"
//       onMouseEnter={() => !loading && setShowTooltip(true)}
//       onMouseLeave={() => !loading && setShowTooltip(false)}
//     >
//       <motion.button
//         type="button"
//         onClick={handleGenerate}
//         disabled={loading}
//         className={`p-2 rounded-full text-white shadow-md ${
//           loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//         animate={
//           !loading
//             ? {
//                 boxShadow: [
//                   "0 0 6px #3b82f6",
//                   "0 0 18px #3b82f6",
//                   "0 0 6px #3b82f6",
//                 ],
//               }
//             : {}
//         }
//         transition={
//           !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
//         }
//       >
//         {!loading ? (
//           <motion.span
//             className="inline-flex"
//             animate={{ y: [0, -2, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <motion.span
//               animate={{ scaleY: [1, 0.7, 1] }}
//               transition={{
//                 duration: 2.2,
//                 repeat: Infinity,
//                 times: [0, 0.05, 0.1],
//               }}
//               style={{ display: "inline-block", transformOrigin: "center" }}
//             >
//               🤖
//             </motion.span>
//           </motion.span>
//         ) : (
//           <motion.span
//             animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
//             transition={{ repeat: Infinity, duration: 0.9 }}
//           >
//             ✨
//           </motion.span>
//         )}
//       </motion.button>

//       {/* Tooltip */}
//       <AnimatePresence>
//         {showTooltip && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #3b82f6",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             {tooltipText}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
// function UpdateShopGenerate({ backendUrl, Updateformik }) {
//   const [loading, setLoading] = useState(false);
//   const [showTooltip, setShowTooltip] = useState(false);

//   // auto-hide tooltip after 3s
//   useEffect(() => {
//     if (showTooltip) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip]);

//   const handleGenerate = async () => {
//     if (!Updateformik.values.type?.trim()) {
//       toast.error("⚠️ Please enter a Type before generating!");
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await axios.post(
//         `${backendUrl}/api/ai/generate-shop-description`,
//         { type: Updateformik.values.type }
//       );
//       Updateformik.setFieldValue("description", res.data.description.trim());

//       //   Updateformik.setFieldValue(
//       //     "description",
//       //     (Updateformik.values.description.trim() || "") + "\n" + res.data.description.trim()
//       //   );
//       // hide tooltip once description is added
//       setShowTooltip(false);
//     } catch (err) {
//       console.error("AI Description Error:", err);
//       toast.error("❌ Failed to generate description. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center"
//       onMouseEnter={() => setShowTooltip(true)}
//       onMouseLeave={() => setShowTooltip(false)}
//     >
//       <motion.button
//         type="button"
//         onClick={handleGenerate}
//         disabled={loading}
//         className={`p-2 rounded-full text-white shadow-md ${
//           loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
//         }`}
//         animate={
//           !loading
//             ? {
//                 boxShadow: [
//                   "0 0 6px #3b82f6",
//                   "0 0 18px #3b82f6",
//                   "0 0 6px #3b82f6",
//                 ],
//               }
//             : {}
//         }
//         transition={
//           !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
//         }
//       >
//         {/* CONTENT SWITCH: idle = 🤖 bot animation; loading = ✨ star animation */}
//         {!loading ? (
//           <motion.span
//             className="inline-flex"
//             animate={{ y: [0, -2, 0] }}
//             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <motion.span
//               animate={{ scaleY: [1, 0.7, 1] }}
//               transition={{
//                 duration: 2.2,
//                 repeat: Infinity,
//                 times: [0, 0.05, 0.1],
//               }}
//               style={{ display: "inline-block", transformOrigin: "center" }}
//             >
//               🤖
//             </motion.span>
//           </motion.span>
//         ) : (
//           <motion.span
//             animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
//             transition={{ repeat: Infinity, duration: 0.9 }}
//           >
//             ✨
//           </motion.span>
//         )}
//       </motion.button>

//       {/* tooltip */}
//       <AnimatePresence>
//         {showTooltip && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #3b82f6",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             Generate with AI
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
// export { CategoryGenerate, UpdateCategoryGenerate,ItemGenerate,UpdateItemGenerate,ShopGenerate,UpdateShopGenerate };


import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

export default function AIGenerateButton({ 
  backendUrl, 
  formik, 
  fieldName,      // "categoryName", "itemName", "type"
  descriptionField = "description", 
  apiEndpoint      // "generate-description", "generate-item-description", "generate-shop-description"
}) {
  const [loading, setLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState("Generate with AI");

  useEffect(() => {
    if (showTooltip && !loading) {
      const timer = setTimeout(() => setShowTooltip(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip, loading]);

  const handleGenerate = async () => {
    if (!formik.values[fieldName]?.trim()) {
      toast.error(`⚠️ Please enter a value for ${fieldName} before generating!`);
      return;
    }

    try {
      setLoading(true);
      setShowTooltip(true);
      setTooltipText("Generating... ✨");

      const res = await axios.post(
        `${backendUrl}/api/ai/${apiEndpoint}`,
        { [fieldName]: formik.values[fieldName] }
      );

      formik.setFieldValue(descriptionField, res.data.description.trim());
      setShowTooltip(false);
      setTooltipText("Generate with AI");
    } catch (err) {
      console.error("AI Description Error:", err);
      toast.error("❌ Failed to generate description. Try again.");
      setTooltipText("Generate with AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => !loading && setShowTooltip(true)}
      onMouseLeave={() => !loading && setShowTooltip(false)}
    >
      <motion.button
        type="button"
        onClick={handleGenerate}
        disabled={loading}
        className={`p-2 rounded-full text-white shadow-md ${
          loading ? "bg-blue-400 cursor-wait" : "bg-blue-500 hover:bg-blue-600"
        }`}
        animate={
          !loading
            ? {
                boxShadow: ["0 0 6px #3b82f6", "0 0 18px #3b82f6", "0 0 6px #3b82f6"],
              }
            : {}
        }
        transition={!loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}}
      >
        {!loading ? (
          <motion.span
            className="inline-flex"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              animate={{ scaleY: [1, 0.7, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, times: [0, 0.05, 0.1] }}
              style={{ display: "inline-block", transformOrigin: "center" }}
            >
              🤖
            </motion.span>
          </motion.span>
        ) : (
          <motion.span
            animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          >
            ✨
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, boxShadow: "0 0 10px #3b82f6" }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
