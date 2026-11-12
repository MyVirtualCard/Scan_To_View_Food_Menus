// import { Check, CheckCircle, Info, Sparkles } from "lucide-react";
// import { motion } from "framer-motion";
// import { Dialog } from "@headlessui/react";
// import { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Gift,
//   Clock3,
//   CheckCircle2,
//   Rocket,
//   Store,
//   ShieldCheck,
//   ArrowRight,
// } from "lucide-react";
// import { AppContext } from "../../../../Context/Global_Context";
// const PLAN_MAP = {
//   "Welcome Plan": {
//     monthly: { price: 999, duration: "1M" },
//     yearly: { price: 6999, duration: "1Y" },
//   },
//   "Starter Plan": {
//     monthly: { price: 1999, duration: "1M" },
//     yearly: { price: 9999, duration: "1Y" },
//   },
//   "Business Plan": {
//     monthly: { price: 3999, duration: "1M" },
//     yearly: { price: 14999, duration: "1Y" },
//   },
//   "Premium Plan": {
//     monthly: { price: 4999, duration: "1M" },
//     yearly: { price: 24999, duration: "1Y" },
//   },
// };

// const BASE_PLANS = [

//   {
//     name: "Welcome Plan",
//     color: "bg-orange-100",
//     textColor: "text-orange-700",
//     btnColor: "bg-orange-500",
//     features: [
//         "Sub Domain",
//         "1 Online Store",
//         "30 Products",
//         "5 Categories",
//         "Email / WhatsApp Enquiry",
//         "Product Management",
//         "Categories & Filters",
//         "Shopping Cart",
//         "Customer Registration & Login",
//         "Wishlist",
//         "SEO Features",
//         "Analytics & Reports",
//         "Mobile Responsive Design",
//         "Pre-built templates",
//         "Seller panel",
//         "WhatsApp chat integration",

//       ],
//     note: "* Great for Growing Brands",
//   },
//   {
//     name: "Starter Plan",
//     color: "bg-violet-100",
//     textColor: "text-violet-700",
//     btnColor: "bg-violet-500",
//         features: [
//         "Custom Domain",
//         "1 Online Store",
//         "75 Products",
//         "10 Categories",
//         "Product Management",
//         "Categories & Filters",
//         "Shopping Cart",
//         "Customer Registration & Login",
//         "Wishlist",
//         "Coupon Management",
//         "Payment Gateway Integration",
//         "Order Management & Tracking",
//         "SEO Features",
//         "Analytics & Reports",
//         "Mobile Responsive Design",
//         "Pre-built templates",
//         "With Android app",
//         "Seller panel",
//         "WhatsApp chat integration",
//         "App publishing support",
//         "Dynamic Theme setup",
//         "Custom Domain & Sub-Domain Management",
//              "Easy to handle Orders",
//         "Secure deliver With OTP for Out Of Delivery",
//         "Razorpay Payment Gateway",
//         "Android App Integration",
//       ],
//     note: "* Great for Startups",
//   },
//   {
//     name: "Business Plan",
//     color: "bg-lime-100",
//     textColor: "text-lime-700",
//     btnColor: "bg-lime-500",
//     label: "POPULAR",
//     features: [
//         "Custom Domain",
//         "1 Online Store",
//         "150 Products",
//         "15 Categories",
//         "Product Management",
//         "Categories & Filters",
//         "Shopping Cart",
//         "Customer Registration & Login",
//         "Wishlist",
//         "Coupon Management",
//         "Payment Gateway Integration",
//         "Order Management & Tracking",
//         "SEO Features",
//         "Analytics & Reports",
//         "Mobile Responsive Design",
//         "Pre-built templates",
//         "With Android app",
//         "Seller panel",
//         "WhatsApp chat integration",
//         "App publishing support",
//         "Dynamic Theme setup",
//         "Custom Domain & Sub-Domain Management",
//         "Easy to handle Orders",
//         "Secure deliver With OTP for Out Of Delivery",
//         "Razorpay Payment Gateway",
//         "Android App Integration",
//       ],
//     note: "* Best for Small Businesses",
//   },
//   {
//     name: "Premium Plan",
//     color: "bg-cyan-100",
//     textColor: "text-cyan-700",
//     btnColor: "bg-cyan-500",
//     label: "LIMITED",
//    features: [
//         "Custom Domain",
//         "1 Online Store",
//         "300 Products",
//         "25 Categories",
//         "Product Management",
//         "Categories & Filters",
//         "Shopping Cart",
//         "Customer Registration & Login",
//         "Wishlist",
//         "Coupon Management",
//         "Payment Gateway Integration",
//         "Order Management & Tracking",
//         "SEO Features",
//         "Analytics & Reports",
//         "Mobile Responsive Design",
//         "Pre-built templates",
//         "With Android app",
//         "Seller panel",
//         "WhatsApp chat integration",
//         "App publishing support",
//         "Dynamic Theme setup",
//         "Custom Domain & Sub-Domain Management",
//         "Easy to handle Orders",
//         "Secure deliver With OTP for Out Of Delivery",
//         "Razorpay Payment Gateway",
//         "Android App Integration",
//       ],
//     note: "* Built for Scaling Businesses",
//   },
// ];

// export default function PlanComponent() {
//   let{Shop}=useContext(AppContext)
//   const [billingMode, setBillingMode] = useState("yearly");
//   const [compareModal, setCompareModal] = useState(false);
//   const navigate = useNavigate();
// const isMobile = window.innerWidth < 640;
// // or use a media query hook if you already have one.
//   const priceFor = (planName) => PLAN_MAP[planName][billingMode];

// const handleSelectPlan = (plan) => {
//   const { price: basePrice, duration } = priceFor(plan.name);
//   const gst = Math.round(basePrice * 0.18);
//   const total = basePrice + gst;

//   // Save checkout details for the checkout page
//   localStorage.setItem("checkoutPlan", JSON.stringify({
//     planName: plan.name,
//     basePrice,
//     gst,
//     total,
//     duration,   // ✅ Save duration properly
//     billingMode, // (optional: keep track of monthly/yearly for later)
//   }));

//   navigate("/client/checkout");
// };
// // Example: Demo expires after July 4, 2026 11:59 PM
// // Demo valid for 30 days from now
// const DEMO_END_DATE = new Date();
// DEMO_END_DATE.setDate(DEMO_END_DATE.getDate() + 30);

// const isDemoActive = new Date() < DEMO_END_DATE;

// const handleFreeDemo = () => {
//   if (!isDemoActive) return;

//   // Navigate to demo signup page or open modal
//   navigate("/client/free-demo");

//   // or
//   // setDemoModal(true);
// };
// const [freeTrial, setFreeTrial] = useState(false);

//   const path = location.pathname;

//   // normalize
//   const shopBasePath = `/${Shop?.shopUsername}`;

//   const isHome = path === "/" || path === shopBasePath;

//   const isAllowedPage =
//     path.includes("/client/pricing")
//   return (
//     <section className="px-2 pb-10 pt-5 lg:px-2 relative">

// {/* Header */}
// <motion.div
//   initial={{ opacity: 0, y: 20 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.4 }}
//   className="text-center mb-10"
// >

//   {/* Title */}
//   <div className="flex justify-center items-center gap-2">

//     <Sparkles
//       className="
//         w-5 h-5
//         text-[#35A853]
//       "
//     />

//     <h2
//       className="
//         text-2xl
//         md:text-4xl
//         font-extrabold
//         text-gray-900
//       "
//     >
//       Choose Your Store Plan
//     </h2>

//   </div>

//   <p
//     className="
//       mt-3
//       text-gray-500
//       text-sm
//       md:text-base
//     "
//   >
//     Start free today. Upgrade when your online business grows.
//   </p>

// {/* Plan Options */}

// <div
//   className="
//     mt-6
//     flex
//     justify-center
//     items-center
//     gap-6
//     flex-wrap
//   "
// >

//   {/* Billing Toggle */}

//   <div className="flex items-center gap-3">

//     <span
//       className={`
//         text-sm font-semibold
//         ${
//           billingMode === "monthly"
//           ? "text-gray-900"
//           :"text-gray-400"
//         }
//       `}
//     >
//       Monthly
//     </span>

//     <label className="relative inline-flex cursor-pointer">

//       <input
//         type="checkbox"
//         className="sr-only peer"

//         checked={billingMode === "yearly"}

//         onChange={() =>
//           setBillingMode(
//             billingMode === "yearly"
//             ?"monthly"
//             :"yearly"
//           )
//         }
//       />

//       <div
//         className="
//           w-14
//           h-7
//           bg-gray-300
//           rounded-full

//           peer-checked:bg-[#35A853]

//           after:absolute
//           after:top-[3px]
//           after:left-[3px]

//           after:w-5
//           after:h-5

//           after:bg-white
//           after:rounded-full

//           after:transition-all

//           peer-checked:after:translate-x-7
//         "
//       />

//     </label>

//     <span
//       className={`
//         text-sm font-semibold
//         ${
//           billingMode==="yearly"
//           ?"text-[#35A853]"
//           :"text-gray-400"
//         }
//       `}
//     >
//       Yearly
//     </span>

//   </div>

// {/* {!isAllowedPage && <>

//   <div className="hidden sm:block h-6 w-px bg-gray-300"/>

//   <div className="flex items-center gap-3">

//     <span
//       className={`
//         text-sm
//         font-bold

//         ${
//           freeTrial
//           ?"text-[#35A853]"
//           :"text-gray-500"
//         }
//       `}
//     >
//       🎁 Free Trial
//     </span>

//     <label className="relative inline-flex cursor-pointer">

//       <input
//         type="checkbox"
//         className="sr-only peer"

//         checked={freeTrial}

//         onChange={(e)=>{

//           setFreeTrial(e.target.checked)

//           if(e.target.checked){

//             handleFreeDemo()

//           }

//         }}

//       />

//       <div
//         className="
//           w-14
//           h-7

//           bg-gray-300

//           rounded-full

//           peer-checked:bg-[#35A853]

//           after:absolute
//           after:top-[3px]
//           after:left-[3px]

//           after:w-5
//           after:h-5

//           after:bg-white

//           after:rounded-full

//           after:transition-all

//           peer-checked:after:translate-x-7

//         "
//       />

//     </label>

//   </div>

// </>} */}

// </div>

// {!isAllowedPage && (
//   <div className="absolute top-5 right-5 z-50 hidden sm:block">
//     <button
//       onClick={handleFreeDemo}
//       disabled={freeTrial}
//       className={`group relative overflow-hidden rounded-lg transition-all duration-300
//       ${
//         freeTrial
//           ? "bg-emerald-600 px-6 py-3 cursor-default shadow-lg"
//           : "bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500 px-7 py-3.5 shadow-[0_10px_35px_rgba(34,197,94,.45)] hover:scale-105 hover:shadow-[0_18px_45px_rgba(34,197,94,.6)] active:scale-95 floating-btn"
//       }`}
//     >
//       {/* Animated Glow */}
//       {!freeTrial && (
//         <span className="absolute inset-0 rounded-lg bg-emerald-400/40 blur-2xl animate-glow" />
//       )}

//       {/* Animated Ring */}
//       {!freeTrial && (
//         <span className="absolute inset-0 rounded-lg border border-white/40 animate-ring" />
//       )}

//       {/* Shine */}
//       {!freeTrial && (
//         <span className="absolute -left-16 top-0 h-full w-10 rotate-12 bg-white/40 blur-md group-hover:left-[140%] transition-all duration-1000" />
//       )}

//       {/* Content */}
//       <span className="relative flex items-center gap-3">
//         <span className="text-2xl">🎁</span>

//         <div className="text-left leading-tight">
//           <p className="text-white font-bold text-[15px]">
//             Start FREE Demo
//           </p>

//           <p className="text-green-100 text-xs">
//             No Card Required
//           </p>
//         </div>
//       </span>

//       {!freeTrial && (
//         <span className="absolute -top-1 -right-0 rounded-bl-md bg-white px-2.5 py-1 text-[8px] font-black text-green-600 shadow-lg">
//           FREE
//         </span>
//       )}
//     </button>
//   </div>
// )}
// <div className="mt-3 text-center">

// {
// billingMode==="yearly" && (

// <p
// className="
// text-xs
// font-semibold
// text-green-600
// "
// >
// 🎉 Best value for growing sellers
// </p>

// )
// }

// {
// freeTrial && (

// <p
// className="
// mt-1
// text-xs
// font-semibold
// text-[#35A853]
// "
// >

// 🚀 Your free store activation is ready

// </p>

// )
// }

// </div>

// </motion.div>

// {/* Plans */}
// <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ">

//   {/* Mobile Free Demo Card */}
//   {isMobile && (
//     <motion.div
//       whileHover={{ y: -4 }}
//       className="relative overflow-hidden rounded-2xl border-2 border-[#4DA966] bg-gradient-to-br from-green-50 via-white to-green-100 shadow-xl"
//     >
//       {/* Badge */}
//       <div className="absolute top-4 right-4 rounded-full bg-[#4DA966] px-3 py-1 text-xs font-bold text-white animate-pulse">
//         FREE
//       </div>

//       {/* Glow */}
//       <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-green-400/20 blur-3xl" />

//       <div className="relative flex h-full flex-col p-6">

//         <div className="text-center">

//           <div className="mb-3 text-5xl">🎁</div>

//           <h3 className="text-3xl font-bold text-[#4DA966]">
//             FREE Demo
//           </h3>

//           <p className="mt-2 text-gray-600">
//             Experience your online store before purchasing.
//           </p>

//           <div className="mt-6">
//             <span className="text-5xl font-extrabold text-[#4DA966]">
//               ₹0
//             </span>

//             <p className="mt-1 font-semibold text-green-700">
//               30 Days Access
//             </p>
//           </div>
//         </div>

//         <button
//           onClick={handleFreeDemo}
//           className="group relative mt-8 overflow-hidden rounded-full bg-gradient-to-r from-[#4DA966] to-[#5eca7b] py-4 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-green-300"
//         >
//           <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

//           <span className="relative">
//             🚀 Activate FREE Demo
//           </span>
//         </button>

//         <ul className="mt-8 space-y-3">

//           {[
//            "Custom Domain",
//         "1 Online Store",
//         "75 Products",
//         "10 Categories",
//         "Product Management",
//         "Categories & Filters",
//         "Shopping Cart",
//         "Customer Registration & Login",
//         "Wishlist",
//         "Coupon Management",
//         "Payment Gateway Integration",
//         "Order Management & Tracking",
//         "SEO Features",
//         "Analytics & Reports",
//         "Mobile Responsive Design",
//         "Pre-built templates",
//         "With Android app",
//         "Seller panel",
//         "WhatsApp chat integration",
//         "App publishing support",
//         "Dynamic Theme setup",
//         "Custom Domain & Sub-Domain Management",
//         "Easy to handle Orders",
//         "Secure deliver With OTP for Out Of Delivery",
//         "Razorpay Payment Gateway",
//           ].map((item) => (
//             <li key={item} className="flex items-center gap-2">
//               <Check className="h-5 w-5 text-[#4DA966]" />
//               <span>{item}</span>
//             </li>
//           ))}

//         </ul>
//       </div>
//     </motion.div>
//   )}

//   {BASE_PLANS.map((plan, i) => {
//     const { price } = priceFor(plan.name);

//     const isRecommended = plan.label;

//     return (
//       <motion.div
//         key={i}
//         whileHover={{ y: -4 }}
//         className={`
//           relative bg-white rounded-2xl
//           border
//           ${
//             isRecommended
//               ? "border-1 border-[#45995c]"
//               : "border-gray-300"
//           }
//           shadow-[0_8px_30px_rgb(0,0,0,0.08)]
//           hover:shadow-2xl
//           transition-all duration-300
//           px-4 py-10
//           flex flex-col
//           min-h-[650px]
//         `}
//       >

// {/* Recommended Badge */}
// {isRecommended && (
//   <div
//     className="
//       absolute
//       -top-5
//       left-1/2
//       -translate-x-1/2
//       z-20
//     "
//   >
//     <div
//       className="
//         relative
//         flex
//         items-center
//         gap-1.5
//         bg-gradient-to-r
//         from-[#579969]
//         via-[#579969]
//         to-[#73ca8a]
//         text-white
//         text-xs
//         font-bold
//         px-4
//         py-2
//         rounded-full
//         shadow-lg
//         shadow-green-300/50
//         border-1
//         border-white
//       "
//     >

//       <span className="text-sm">
//         ⭐
//       </span>

//       Recommended

//       {/* bottom arrow */}
//       <span
//         className="
//           absolute
//           left-1/2
//           -bottom-1.5
//           -translate-x-1/2
//           w-3
//           h-3
//           bg-[#257437]
//           rotate-45
//           -z-10
//         "
//       />

//     </div>
//   </div>
// )}

//         {/* Header */}
//         <div className="text-center">

//           <h3
//             className="
//               text-3xl
//               font-semibold
//               text-blue-900
//               mb-2
//             "
//           >
//             {plan.name}
//           </h3>

//           <p className="text-gray-500 text-sm mb-3">
//             {plan.note}
//           </p>

//           {/* Price */}
//           <div className="flex justify-center items-end">

//             <span className="text-xl font-bold mr-1 text-green-800">
//               ₹
//             </span>

//             <span
//               className="
//                 text-4xl
//                 font-bold
//                 text-green-800
//               "
//             >
//               {price}/
//             </span>
//       <p
//             className="
//               mt-0
//               font-bold
//               text-xl
//               text-green-800
//             "
//           >
//             {billingMode === "yearly"
//               ? "Yearly"
//               : "Monthly"}
//           </p>
//           </div>

//         </div>

// {/* Button */}
// <button
//   onClick={() => handleSelectPlan(plan)}
//   className="
//     group
//     relative
//     mt-6
//     overflow-hidden

//     flex
//     items-center
//     justify-center
//     gap-2

//     w-full

//     bg-gradient-to-r
//     from-[#579969]
//     via-[#579969]
//     to-[#73ca8a]

//     hover:from-[#73ca8a]
//     hover:to-[#579969]

//     text-white
//     py-4

//     rounded-full

//     font-bold
//     text-md

//     shadow-xl
//     shadow-green-200

//     hover:shadow-green-300
//     hover:-translate-y-1

//     active:scale-95

//     transition-all
//     duration-300
//   "
// >

//   {/* Shine animation */}
//   <span
//     className="
//       absolute
//       inset-0
//       -translate-x-full
//       bg-gradient-to-r
//       from-transparent
//       via-white/30
//       to-transparent

//       group-hover:translate-x-full
//       transition-transform
//       duration-700
//     "
//   />

//   <span className="relative">
//     Pay & Activate
//   </span>

//   <span
//     className="
//       relative
//       transition-transform
//       group-hover:translate-x-1
//     "
//   >
//     🚀
//   </span>

// </button>

//         {/* Features */}
//         {/* <ul className="space-y-2 mt-5 flex-grow">

//           {plan.features.map((feature, index) => (

//             <li
//               key={index}
//               className="
//                 flex
//                 items-start
//                 gap-2
//                 text-[14px]
//                 text-gray-900
//               "
//             >

//               <Check
//                 className="
//                   w-4 h-4
//                   text-emerald-600
//                   flex-shrink-0
//                   mt-1
//                 "
//               />

//               <span>
//                 {feature}
//               </span>

//             </li>

//           ))}

//         </ul> */}
// {/* Features */}
// <ul className="mt-6 space-y-2 flex-grow">

//   {plan.features.map((feature, index) => (

//     <motion.li
//       key={index}

//       whileHover={{
//         x: 6,
//       }}

//       transition={{
//         duration: 0.2,
//       }}

//       className="
//         group
//         flex
//         items-center
//         gap-3

//         rounded-xl

//         bg-green-50/50
//         hover:bg-green-50

//         border
//         border-green-100/70

//         px-0
//         py-0

//         text-[14px]
//         text-gray-700

//         transition-all
//         duration-300
//       "
//     >

//       {/* Icon */}
//       <div
//         className="
//           flex
//           items-center
//           justify-center

//           w-6
//           h-6

//           rounded-full

//           bg-green-100

//           group-hover:bg-[#35A853]

//           transition
//         "
//       >

//         <Check
//           className="
//             w-4
//             h-4

//             text-[#35A853]
//             group-hover:text-white

//             transition
//           "
//         />

//       </div>

//       {/* Text */}
//       <span
//         className="
//           font-medium
//           leading-relaxed
//           group-hover:text-black
//         "
//       >

//         {feature}

//       </span>

//     </motion.li>

//   ))}

// </ul>

//       </motion.div>
//     );
//   })}

// </div>
//       {/* Compare Plans Modal */}
//       <Dialog open={compareModal} onClose={() => setCompareModal(false)}>
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full">
//             <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
//               <Info className="w-5 h-5 text-blue-500" /> Compare All Plans
//             </h3>
//             <div className="overflow-x-auto">
//               <table className="min-w-full border text-sm">
//                 <thead>
//                   <tr className="bg-gray-100">
//                     <th className="p-2 text-left">Features</th>
//                     {BASE_PLANS.map((p, i) => (
//                       <th key={i} className="p-2 text-center">{p.name}</th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {["Custom Domain", "Products", "Categories", "WhatsApp Integration", "Payment Gateway"].map((feature, i) => (
//                     <tr key={i} className="border-t">
//                       <td className="p-2">{feature}</td>
//                       {BASE_PLANS.map((p, j) => (
//                         <td key={j} className="p-2 text-center">
//                           {p.features.some((f) => f.toLowerCase().includes(feature.toLowerCase()))
//                             ? <CheckCircle className="w-4 h-4 text-green-600 mx-auto" />
//                             : "-"}
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//             <div className="mt-4 text-right">
//               <button onClick={() => setCompareModal(false)} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       </Dialog>
//     </section>
//   );
// }

import { useContext, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Gift,
  Info,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../../../../Context/Global_Context";

const PLAN_MAP = {
  "Welcome Plan": {
    monthly: { price: 999, duration: "1M" },
    yearly: { price: 6999, duration: "1Y" },
  },
  "Starter Plan": {
    monthly: { price: 1999, duration: "1M" },
    yearly: { price: 9999, duration: "1Y" },
  },
  "Business Plan": {
    monthly: { price: 3999, duration: "1M" },
    yearly: { price: 14999, duration: "1Y" },
  },
  "Premium Plan": {
    monthly: { price: 4999, duration: "1M" },
    yearly: { price: 24999, duration: "1Y" },
  },
};

const BASE_PLANS = [
  {
    name: "Welcome Plan",
    description: "A simple start for your online store.",
    note: "Great for growing brands",
    accent: "orange",
    features: [
      "Sub Domain",
      "1 Online Store",
      "30 Products",
      "5 Categories",
      "Email / WhatsApp Enquiry",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "Seller panel",
      "WhatsApp chat integration",
    ],
  },
  {
    name: "Starter Plan",
    description: "Everything you need to launch and sell.",
    note: "Great for startups",
    accent: "violet",
    features: [
      "Custom Domain",
      "1 Online Store",
      "75 Products",
      "10 Categories",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "With Android app",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
      "Custom Domain & Sub-Domain Management",
      "Easy to handle Orders",
      "Secure delivery with OTP for Out Of Delivery",
      "Razorpay Payment Gateway",
      "Android App Integration",
    ],
  },
  {
    name: "Business Plan",
    description: "More tools to grow your business faster.",
    note: "Best for small businesses",
    accent: "emerald",
    label: "MOST POPULAR",
    features: [
      "Custom Domain",
      "1 Online Store",
      "150 Products",
      "15 Categories",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "With Android app",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
      "Custom Domain & Sub-Domain Management",
      "Easy to handle Orders",
      "Secure delivery with OTP for Out Of Delivery",
      "Razorpay Payment Gateway",
      "Android App Integration",
    ],
  },
  {
    name: "Premium Plan",
    description: "Maximum capacity for scaling businesses.",
    note: "Built for scaling businesses",
    accent: "blue",
    label: "ADVANCED",
    features: [
      "Custom Domain",
      "1 Online Store",
      "300 Products",
      "25 Categories",
      "Product Management",
      "Categories & Filters",
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "SEO Features",
      "Analytics & Reports",
      "Mobile Responsive Design",
      "Pre-built templates",
      "With Android app",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
      "Custom Domain & Sub-Domain Management",
      "Easy to handle Orders",
      "Secure delivery with OTP for Out Of Delivery",
      "Razorpay Payment Gateway",
      "Android App Integration",
    ],
  },
];

const ACCENTS = {
  orange: {
    icon: "bg-orange-50 text-orange-600",
    border: "border-orange-200",
    button: "bg-orange-600 hover:bg-orange-700",
    check: "bg-orange-50 text-orange-600",
    price: "text-orange-700",
  },
  violet: {
    icon: "bg-violet-50 text-violet-600",
    border: "border-violet-200",
    button: "bg-violet-600 hover:bg-violet-700",
    check: "bg-violet-50 text-violet-600",
    price: "text-violet-700",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700",
    border: "border-emerald-300",
    button: "bg-emerald-600 hover:bg-emerald-700",
    check: "bg-emerald-50 text-emerald-600",
    price: "text-emerald-700",
  },
  blue: {
    icon: "bg-blue-50 text-blue-600",
    border: "border-blue-200",
    button: "bg-blue-600 hover:bg-blue-700",
    check: "bg-blue-50 text-blue-600",
    price: "text-blue-700",
  },
};

const COMPARISON_FEATURES = [
  {
    label: "Store",
    features: [
      "1 Online Store",
      "Sub Domain",
      "Custom Domain",
      "Custom Domain & Sub-Domain Management",
    ],
  },
  {
    label: "Product management",
    features: [
      "30 Products",
      "75 Products",
      "150 Products",
      "300 Products",
      "5 Categories",
      "10 Categories",
      "15 Categories",
      "25 Categories",
      "Product Management",
      "Categories & Filters",
    ],
  },
  {
    label: "Shopping experience",
    features: [
      "Shopping Cart",
      "Customer Registration & Login",
      "Wishlist",
      "Mobile Responsive Design",
      "Pre-built templates",
    ],
  },
  {
    label: "Sales & payments",
    features: [
      "Email / WhatsApp Enquiry",
      "Coupon Management",
      "Payment Gateway Integration",
      "Order Management & Tracking",
      "Razorpay Payment Gateway",
      "Secure delivery with OTP for Out Of Delivery",
    ],
  },
  {
    label: "Growth & integrations",
    features: [
      "SEO Features",
      "Analytics & Reports",
      "With Android app",
      "Android App Integration",
      "Seller panel",
      "WhatsApp chat integration",
      "App publishing support",
      "Dynamic Theme setup",
    ],
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(price);

export default function PlanComponent() {
  const { Shop } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [billingMode, setBillingMode] = useState("yearly");
  const [compareModal, setCompareModal] = useState(false);

  const isPricingPage = location.pathname.includes("/client/pricing");

  const plans = useMemo(
    () =>
      BASE_PLANS.map((plan) => ({
        ...plan,
        pricing: PLAN_MAP[plan.name][billingMode],
      })),
    [billingMode],
  );

  const handleSelectPlan = (plan) => {
    const { price: basePrice, duration } = PLAN_MAP[plan.name][billingMode];

    const gst = Math.round(basePrice * 0.18);
    const total = basePrice + gst;

    localStorage.setItem(
      "checkoutPlan",
      JSON.stringify({
        planName: plan.name,
        basePrice,
        gst,
        total,
        duration,
        billingMode,
      }),
    );

    navigate("/client/checkout");
  };

  const handleFreeDemo = () => {
    navigate("/client/free-demo");
  };

  const getFeatureValue = (plan, feature) => {
    return plan.features.some(
      (item) => item.toLowerCase() === feature.toLowerCase(),
    );
  };

  return (
    <section className="relative w-full overflow-hidden bg-slate-50 px-2 py-1 sm:px-2 sm:py-1 lg:px-2">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-96 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Compact Pricing Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-5 rounded-sm border border-slate-200 bg-white p-1 shadow-sm sm:p-2"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Title and description */}
            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-[9px] font-extrabold tracking-wider text-violet-700">
                <Sparkles size={12} />
                SIMPLE & TRANSPARENT PRICING
              </div>

              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Choose Your Store Plan
              </h2>

              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Start your online business with the right tools. Upgrade as your
                business grows.
              </p>
            </div>

            {/* Billing and demo actions */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
              {/* Billing toggle */}
              <div className="inline-flex w-full sm:w-auto  justify-center place-items-center shrink-0 items-center rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setBillingMode("monthly")}
                  className={`rounded-md sm:w-auto w-[50%] px-3 py-2 text-xs font-bold transition-all ${
                    billingMode === "monthly"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Monthly
                </button>

                <button
                  type="button"
                  onClick={() => setBillingMode("yearly")}
                  className={`flex items-center  sm:w-auto w-[50%]  justify-center place-items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold transition-all ${
                    billingMode === "yearly"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Yearly
                  <span
                    className={`rounded px-1.5 py-0.5 text-[8px] font-extrabold ${
                      billingMode === "yearly"
                        ? "bg-white/20 text-white"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    SAVE
                  </span>
                </button>
              </div>

              {/* Free demo */}
              {!isPricingPage && (
                <button
                  type="button"
                  onClick={handleFreeDemo}
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800 transition-all hover:border-emerald-400 hover:bg-emerald-100 active:scale-95"
                >
                  <Gift size={15} />
                  <span>30-Day Free Demo</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              )}
            </div>
          </div>

          {/* Billing information */}
          <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-3">
            {billingMode === "yearly" ? (
              <>
                <CheckCircle2 size={13} className="shrink-0 text-emerald-600" />
                <p className="text-[10px] font-medium text-emerald-700 sm:text-xs">
                  Yearly billing selected — better value for long-term growth.
                </p>
              </>
            ) : (
              <>
                <Info size={13} className="shrink-0 text-slate-400" />
                <p className="text-[10px] font-medium text-slate-500 sm:text-xs">
                  Monthly billing selected — pay month by month.
                </p>
              </>
            )}
          </div>
        </motion.div>

        {/* Compact Pricing Cards */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {plans.map((plan, index) => {
            const accent = ACCENTS[plan.accent];
            const isPopular = plan.name === "Business Plan";

            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className={`group relative flex h-[490px] min-w-0 flex-col overflow-hidden rounded-xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isPopular
                    ? "border-emerald-400 shadow-md shadow-emerald-100/60"
                    : "border-slate-300 shadow-sm hover:border-violet-200"
                }`}
              >
                {/* Top accent */}
                <div
                  className={`h-1 w-full ${
                    plan.accent === "orange"
                      ? "bg-orange-400"
                      : plan.accent === "violet"
                        ? "bg-violet-500"
                        : plan.accent === "emerald"
                          ? "bg-emerald-500"
                          : "bg-blue-500"
                  }`}
                />

                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute right-3 top-3 z-10">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-extrabold tracking-wide text-emerald-700 ring-1 ring-emerald-200">
                      <Sparkles size={10} />
                      POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="shrink-0 px-4 pb-3 pt-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${accent.icon}`}
                    >
                      {isPopular ? (
                        <Zap size={16} />
                      ) : (
                        <CheckCircle2 size={16} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-slate-800">
                        {plan.name}
                      </h3>
                      <p className="mt-0.5 truncate text-[10px] text-slate-400">
                        {plan.note?.replace(/\*/g, "")}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-1">
                        <span className={`text-sm font-bold ${accent.price}`}>
                          ₹
                        </span>
                        <span
                          className={`text-3xl font-extrabold tracking-tight ${accent.price}`}
                        >
                          {formatPrice(plan.pricing.price)}
                        </span>
                      </div>

                      <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                        / {billingMode === "yearly" ? "year" : "month"}
                      </p>
                    </div>

                    <span className="mb-1 rounded-md bg-slate-50 px-2 py-1 text-[9px] font-semibold text-slate-500">
                      +18% GST
                    </span>
                  </div>
                </div>

                {/* Choose Plan */}
                <div className="shrink-0 px-4 pb-3">
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    className={`group/btn flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:shadow-md active:scale-[0.98] ${accent.button}`}
                  >
                    Choose Plan
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>

                {/* Feature Header */}
                <div className="mx-4 flex shrink-0 items-center justify-between border-t border-slate-100 py-2.5">
                  <span className="text-[11px] font-extrabold text-slate-700">
                    Included features
                  </span>

                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-500">
                    {plan.features.length}
                  </span>
                </div>

                {/* Scrollable Features Only */}
                <div className="pricing-feature-scroll mx-3 mb-3 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-lg bg-slate-50/70 px-2.5 py-2">
                  <ul className="space-y-1.5">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={`${plan.name}-${featureIndex}`}
                        className="flex items-start gap-2 rounded-md px-1 py-1 text-[11px] leading-4 text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
                      >
                        <span
                          className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${accent.check}`}
                        >
                          <Check size={9} strokeWidth={3} />
                        </span>

                        <span className="min-w-0 break-words">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom note */}
                <div className="shrink-0 border-t border-slate-100 bg-white px-3 py-2 text-center">
                  <p className="text-[9px] font-semibold text-slate-400">
                    {plan.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Free demo banner */}
        {!isPricingPage && (
          <div className="mt-7 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-green-50 p-4 sm:p-5">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Gift size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                    Not ready to purchase?
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Explore your online store with 30 days of free demo access.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleFreeDemo}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 sm:w-auto"
              >
                Activate Free Demo
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Compare plans */}
        <div className="mt-7 flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Still deciding which plan is right for you?
          </p>

          <button
            type="button"
            onClick={() => setCompareModal(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm transition hover:border-violet-300 hover:bg-violet-50"
          >
            <Info size={15} />
            Compare all plans
          </button>
        </div>
      </div>

      {/* Compare modal */}

      {/* Premium Responsive Compare Modal */}
      <Dialog
        open={compareModal}
        onClose={() => setCompareModal(false)}
        className="relative z-50"
      >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity" />

        {/* Modal wrapper */}
        <div className="fixed inset-0 flex items-center justify-center p-2 sm:p-4">
          <Dialog.Panel className="flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <Info size={18} />
                </div>

                <div className="min-w-0">
                  <Dialog.Title className="truncate text-sm font-extrabold text-slate-900 sm:text-base">
                    Compare Pricing Plans
                  </Dialog.Title>
                  <p className="mt-0.5 text-[10px] text-slate-500 sm:text-xs">
                    Find the right features for your business.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCompareModal(false)}
                aria-label="Close comparison"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
              >
                <X size={16} />
              </button>
            </div>

            {/* Table info */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-2 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-semibold text-slate-600 sm:text-xs">
                  Feature comparison
                </span>
              </div>

              <div className="flex items-center gap-3 text-[9px] font-medium text-slate-500 sm:text-[10px]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  Included
                </span>
                <span className="flex items-center gap-1">
                  <X size={11} className="text-slate-300" />
                  Not included
                </span>
              </div>
            </div>

            {/* Scrollable comparison */}
            <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
              <table className="w-full min-w-[650px] border-collapse text-[11px] sm:text-xs">
                {/* Sticky plan header */}
                <thead className="sticky top-0 z-20">
                  <tr className="bg-white shadow-sm">
                    <th className="sticky left-0 z-30 w-[30%] min-w-[175px] border-b border-r border-slate-200 bg-slate-50 px-3 py-3 text-left sm:px-5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        Features
                      </span>
                    </th>

                    {BASE_PLANS.map((plan) => {
                      const isPopular = plan.name === "Business Plan";

                      return (
                        <th
                          key={plan.name}
                          className={`min-w-[115px] border-b border-slate-200 px-2 py-3 text-center sm:px-3 ${
                            isPopular
                              ? "bg-emerald-50 text-emerald-800"
                              : "bg-white text-slate-700"
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <span className="font-extrabold leading-tight">
                              {plan.name}
                            </span>

                            {isPopular ? (
                              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[8px] font-extrabold text-white">
                                POPULAR
                              </span>
                            ) : (
                              <span className="h-[17px]" />
                            )}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody>
                  {COMPARISON_FEATURES.map((group) => (
                    <>
                      {/* Category heading */}
                      <tr key={`${group.label}-heading`}>
                        <td
                          colSpan={5}
                          className="border-y border-slate-100 bg-slate-100/80 px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 sm:px-5"
                        >
                          {group.label}
                        </td>
                      </tr>

                      {/* Feature rows */}
                      {group.features.map((feature) => (
                        <tr
                          key={`${group.label}-${feature}`}
                          className="group border-b border-slate-100 transition-colors hover:bg-violet-50/40"
                        >
                          <td className="sticky left-0 z-10 border-r border-slate-100 bg-white px-3 py-2.5 text-left font-medium text-slate-600 group-hover:bg-violet-50/40 sm:px-5">
                            {feature}
                          </td>

                          {BASE_PLANS.map((plan) => {
                            const included = getFeatureValue(plan, feature);
                            const isPopular = plan.name === "Business Plan";

                            return (
                              <td
                                key={plan.name}
                                className={`px-2 py-2.5 text-center ${
                                  isPopular ? "bg-emerald-50/50" : ""
                                }`}
                              >
                                <span
                                  className={`mx-auto flex h-5 w-5 items-center justify-center rounded-full ${
                                    included
                                      ? "bg-emerald-50 text-emerald-600"
                                      : "bg-slate-50 text-slate-300"
                                  }`}
                                >
                                  {included ? (
                                    <Check size={12} strokeWidth={3} />
                                  ) : (
                                    <X size={11} />
                                  )}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-5">
              <p className="hidden text-[10px] text-slate-400 sm:block">
                Choose a plan based on your business requirements.
              </p>

              <button
                type="button"
                onClick={() => setCompareModal(false)}
                className="ml-auto inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-700 active:scale-95"
              >
                Done
                <Check size={14} />
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </section>
  );
}
