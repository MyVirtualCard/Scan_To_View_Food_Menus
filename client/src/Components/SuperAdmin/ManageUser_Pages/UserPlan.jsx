// import { CheckCircle, Info, Sparkles } from "lucide-react";
// import { motion } from "framer-motion";
// import { Dialog } from "@headlessui/react";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const PLAN_MAP = {
//   "Welcome Plan": {
//     monthly: { price: 999, duration: "1M" },
//     yearly: { price: 4999, duration: "1Y" },
//   },
//   "Starter Plan": {
//     monthly: { price: 1999, duration: "1M" },
//     yearly: { price: 7999, duration: "1Y" },
//   },
//   "Business Plan": {
//     monthly: { price: 3999, duration: "1M" },
//     yearly: { price: 14999, duration: "1Y" },
//   },
//   "Premium Plan": {
//     monthly: { price: 4999, duration: "1M" },
//     yearly: { price: 24999, duration: "1Y" },
//   },
//  "Free Plan": {
//     monthly: { price: 0, duration: "UNLIMITED" },
//     yearly: { price: 0, duration: "UNLIMITED" },
//   },
// };

// const BASE_PLANS = [
//     {
//     name: "Free Plan",
//     color: "bg-cyan-100",
//     textColor: "text-cyan-700",
//     btnColor: "bg-cyan-500",
//     label: "LIMITED",
//     features: ["Custom Domain", "1 Online Store", "300 Products", "25 Categories", "Full Product Management", "WhatsApp Integration", "Advanced Custom Template", "Payment Gateway (T&C)"],
//     note: "* Built for Scaling Businesses",
//   },
//   {
//     name: "Welcome Plan",
//     color: "bg-orange-100",
//     textColor: "text-orange-700",
//     btnColor: "bg-orange-500",
//     features: ["Sub Domain", "1 Online Store", "30 Products", "5 Categories", "Email / WhatsApp Enquiry", "Full Product Management", "Fixed Templates"],
//     note: "* Great for Growing Brands",
//   },
//   {
//     name: "Starter Plan",
//     color: "bg-violet-100",
//     textColor: "text-violet-700",
//     btnColor: "bg-violet-500",
//     features: ["Sub Domain", "1 Online Store", "75 Products", "10 Categories", "Email / WhatsApp Enquiry", "Full Product Management", "Fixed Templates"],
//     note: "* Great for Startups",
//   },
//   {
//     name: "Business Plan",
//     color: "bg-lime-100",
//     textColor: "text-lime-700",
//     btnColor: "bg-lime-500",
//     label: "POPULAR",
//     features: ["Custom Domain", "1 Online Store", "150 Products", "15 Categories", "Full Product Management", "WhatsApp Integration", "Advanced Custom Template", "Payment Gateway (T&C)"],
//     note: "* Best for Small Businesses",
//   },
//   {
//     name: "Premium Plan",
//     color: "bg-cyan-100",
//     textColor: "text-cyan-700",
//     btnColor: "bg-cyan-500",
//     label: "LIMITED",
//     features: ["Custom Domain", "1 Online Store", "300 Products", "25 Categories", "Full Product Management", "WhatsApp Integration", "Advanced Custom Template", "Payment Gateway (T&C)"],
//     note: "* Built for Scaling Businesses",
//   },
// ];

// export default function UserPlan({userDetails}) {
//   const [billingMode, setBillingMode] = useState("yearly");
//   const [compareModal, setCompareModal] = useState(false);
//   const navigate = useNavigate();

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

//   navigate(`/super-admin/manage/checkout/${userDetails?.username}`);
// };

//   return (
//     <section className="px-4 pb-10 pt-5 lg:px-20 ">
//       {/* Header */}
//       <div className="text-center mb-6">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 flex justify-center items-center gap-2">
//           <Sparkles className="w-6 h-6 text-yellow-500" />
//           Choose the Right Plan
//         </h2>
//         <p className="text-gray-500 mt-2">Start, grow, or scale your business with the perfect subscription.</p>

//         {/* Billing toggle */}
//         <div className="flex items-center justify-center gap-3 mt-5">
//           <span className={`text-sm ${billingMode === "monthly" ? "font-bold text-indigo-600" : "text-gray-500"}`}>Monthly</span>
//           <label className="relative inline-flex items-center cursor-pointer">
//             <input
//               type="checkbox"
//               className="sr-only peer"
//               checked={billingMode === "yearly"}
//               onChange={() => setBillingMode(billingMode === "yearly" ? "monthly" : "yearly")}
//             />
//             <div className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-indigo-600
//               after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-6 after:w-6 after:rounded-full after:transition-all
//               peer-checked:after:translate-x-7"></div>
//           </label>
//           <span className={`text-sm ${billingMode === "yearly" ? "font-bold text-indigo-600" : "text-gray-500"}`}>Yearly</span>
//         </div>
//         {billingMode === "yearly" && <p className="text-xs text-green-600 mt-1">Save more with annual billing!</p>}

//         {/* Compare link */}
//         {/* <button onClick={() => setCompareModal(true)} className="mt-4 text-sm text-blue-600 underline hover:text-blue-800">
//           Compare Plans
//         </button> */}
//       </div>

//       {/* Plans */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {BASE_PLANS.map((plan, i) => {
//           const { price } = priceFor(plan.name);
//           return (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.03 }}
//               className={`${plan.color} rounded-xl shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl border border-gray-300 transition`}
//             >
//               {plan.label && (
//                 <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">{plan.label}</div>
//               )}
//               <div>
//                 <h3 className={`text-xl font-bold mb-1 ${plan.textColor}`}>{plan.name}</h3>
//                 <p className="text-sm text-gray-600 mb-3">{plan.note}</p>
//                 <div className="text-2xl font-bold mb-1">₹{price}</div>
//                 <div className="text-sm text-gray-600 mb-4">
//                   {billingMode === "yearly" ? "1 YEAR" : "1 MONTH (billed monthly)"}
//                 </div>
//                 <ul className="space-y-2 mb-4">
//                   {plan.features.map((feature, index) => (
//                     <li key={index} className="flex items-center text-sm text-gray-700">
//                       <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
//                       {feature}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//               <div className="mt-auto">
//                 <button
//                   onClick={() => handleSelectPlan(plan)}
//                   className={`w-full ${plan.btnColor} text-white py-2 rounded-md font-semibold hover:opacity-90 transition`}
//                 >
//                   Get Started
//                 </button>
//                 <p className="text-xs text-center mt-2 text-gray-600">{plan.note}</p>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>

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





import { CheckCircle, Info, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PLAN_MAP = {
  "Welcome Plan": {
    monthly: { price: 999, duration: "1M" },
    yearly: { price: 4999, duration: "1Y" },
  },
  "Starter Plan": {
    monthly: { price: 1999, duration: "1M" },
    yearly: { price: 7999, duration: "1Y" },
  },
  "Business Plan": {
    monthly: { price: 3999, duration: "1M" },
    yearly: { price: 14999, duration: "1Y" },
  },
  "Premium Plan": {
    monthly: { price: 4999, duration: "1M" },
    yearly: { price: 24999, duration: "1Y" },
  },
  "Free Plan": {
    free: { price: 0, duration: "UNLIMITED" },
  },
};

const BASE_PLANS = [
  {
    name: "Free Plan",
    color: "bg-cyan-100",
    textColor: "text-cyan-700",
    btnColor: "bg-cyan-500",
    label: "LIMITED USER",
    features: [
      "Custom Domain",
      "1 Online Store",
      "300 Products",
      "25 Categories",
      "Full Product Management",
      "WhatsApp Integration",
      "Advanced Custom Template",
      "Payment Gateway (T&C)",
    ],
    note: "* Built for Scaling Businesses",
  },
  {
    name: "Welcome Plan",
    color: "bg-orange-100",
    textColor: "text-orange-700",
    btnColor: "bg-orange-500",
    features: [
      "Sub Domain",
      "1 Online Store",
      "30 Products",
      "5 Categories",
      "Email / WhatsApp Enquiry",
      "Full Product Management",
      "Fixed Templates",
    ],
    note: "* Great for Growing Brands",
  },
  {
    name: "Starter Plan",
    color: "bg-violet-100",
    textColor: "text-violet-700",
    btnColor: "bg-violet-500",
    features: [
      "Sub Domain",
      "1 Online Store",
      "75 Products",
      "10 Categories",
      "Email / WhatsApp Enquiry",
      "Full Product Management",
      "Fixed Templates",
    ],
    note: "* Great for Startups",
  },
  {
    name: "Business Plan",
    color: "bg-lime-100",
    textColor: "text-lime-700",
    btnColor: "bg-lime-500",
    label: "POPULAR",
    features: [
      "Custom Domain",
      "1 Online Store",
      "150 Products",
      "15 Categories",
      "Full Product Management",
      "WhatsApp Integration",
      "Advanced Custom Template",
      "Payment Gateway (T&C)",
    ],
    note: "* Best for Small Businesses",
  },
  {
    name: "Premium Plan",
    color: "bg-cyan-100",
    textColor: "text-cyan-700",
    btnColor: "bg-cyan-500",
    label: "LIMITED",
    features: [
      "Custom Domain",
      "1 Online Store",
      "300 Products",
      "25 Categories",
      "Full Product Management",
      "WhatsApp Integration",
      "Advanced Custom Template",
      "Payment Gateway (T&C)",
    ],
    note: "* Built for Scaling Businesses",
  },
];

export default function UserPlan({ userDetails }) {
  const [billingMode, setBillingMode] = useState("yearly");
  const [compareModal, setCompareModal] = useState(false);
  const navigate = useNavigate();

  const priceFor = (planName, mode = billingMode) => {
    const plan = PLAN_MAP[planName];
    if (!plan) return null;
    if (planName === "Free Plan") return plan.free;
    return plan[mode] || null;
  };

  const handleSelectPlan = (plan) => {
    const priceData = priceFor(plan.name);
    if (!priceData) return;
    const { price, duration } = priceData;

    if (plan.name === "Free Plan") {
      localStorage.setItem(
        "checkoutPlan",
        JSON.stringify({
          planName: plan.name,
          basePrice: 0,
          gst: 0,
          total: 0,
          duration: "UNLIMITED",
          billingMode: "LifeTime",
        })
      );
      navigate(`/super-admin/manage/checkout/${userDetails?.username}`);
      return;
    }

    const gst = Math.round(price * 0.18);
    const total = price + gst;

    localStorage.setItem(
      "checkoutPlan",
      JSON.stringify({
        planName: plan.name,
        basePrice: price,
        gst,
        total,
        duration,
        billingMode,
      })
    );

    navigate(`/super-admin/manage/checkout/${userDetails?.username}`);
  };

  return (
    <section className="px-4 pb-10 pt-5 lg:px-2 ">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 flex justify-center items-center gap-2">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          Choose the Right Plan
        </h2>
        <p className="text-gray-500 mt-2">
          Start, grow, or scale your business with the perfect subscription.
        </p>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3 mt-5">
          {["free", "monthly", "yearly"].map((mode) => (
            <button
              key={mode}
              onClick={() => setBillingMode(mode)}
              className={`px-4 py-1 text-sm rounded-full transition ${
                billingMode === mode
                  ? "bg-indigo-600 text-white font-bold"
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              {mode === "free"
                ? "Free"
                : mode === "monthly"
                ? "Monthly"
                : "Yearly"}
            </button>
          ))}
        </div>

        {billingMode === "yearly" && (
          <p className="text-xs text-green-600 mt-1">
            Save more with annual billing!
          </p>
        )}
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 margin-auto items-start content-center min-h-[300px]">
        {BASE_PLANS.filter((plan) => {
          if (billingMode === "free") return plan.name === "Free Plan";
          return plan.name !== "Free Plan";
        }).map((plan, i) => {
          const priceData = priceFor(plan.name);
          if (!priceData) return null;
          const { price } = priceData;

          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className={`${plan.color} rounded-xl shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl border border-gray-300 transition h-full`}
            >
              {plan.label && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  {plan.label}
                </div>
              )}
              <div>
                <h3 className={`text-xl font-bold mb-1 ${plan.textColor}`}>
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{plan.note}</p>
                <div className="text-2xl font-bold mb-1">₹{price}</div>
                <div className="text-sm text-gray-600 mb-4">
                  {plan.name === "Free Plan"
                    ? "Lifetime Free"
                    : billingMode === "yearly"
                    ? "1 YEAR"
                    : "1 MONTH (billed monthly)"}
                </div>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center text-sm text-gray-700"
                    >
                      <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full ${plan.btnColor} text-white py-2 rounded-md font-semibold hover:opacity-90 transition`}
                >
                  {plan.name === "Free Plan"
                    ? "Activate Free Plan"
                    : "Get Started"}
                </button>
                <p className="text-xs text-center mt-2 text-gray-600">
                  {plan.note}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Compare Plans Modal */}
      <Dialog open={compareModal} onClose={() => setCompareModal(false)}>
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" /> Compare All Plans
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 text-left">Features</th>
                    {BASE_PLANS.map((p, i) => (
                      <th key={i} className="p-2 text-center">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    "Custom Domain",
                    "Products",
                    "Categories",
                    "WhatsApp Integration",
                    "Payment Gateway",
                  ].map((feature, i) => (
                    <tr key={i} className="border-t">
                      <td className="p-2">{feature}</td>
                      {BASE_PLANS.map((p, j) => (
                        <td key={j} className="p-2 text-center">
                          {p.features.some((f) =>
                            f.toLowerCase().includes(feature.toLowerCase())
                          ) ? (
                            <CheckCircle className="w-4 h-4 text-green-600 mx-auto" />
                          ) : (
                            "-"
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-right">
              <button
                onClick={() => setCompareModal(false)}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
