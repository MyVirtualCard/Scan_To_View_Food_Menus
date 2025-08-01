// import React from "react";
// import { motion } from "framer-motion";
// import { FaCheckCircle } from "react-icons/fa";

// const plans = [
//   {
//     name: "Welcome Plan",
//     price: "₹4,999/-",
//     duration: "1 YEAR",
//     label: "",
//     subheading: "Start your dream online store for just ₹199/month.",
//     color: "bg-orange-100",
//     textColor: "text-orange-800",
//     buttonColor: "bg-orange-400",
//     features: [
//       "Sub Domain",
//       "1 Online Store",
//       "30 Products",
//       "5 Categories",
//       "Email / WhatsApp Enquiry",
//       "Full Product Management",
//       "Fixed Templates",
//     ],
//     note: "Great for Growing Brands",
//   },
//   {
//     name: "Starter Plan",
//     price: "₹7,999/-",
//     duration: "1 YEAR",
//     label: "",
//     subheading: "Start Your E-commerce with this Starter Plan.",
//     color: "bg-purple-100",
//     textColor: "text-purple-800",
//     buttonColor: "bg-purple-500",
//     features: [
//       "Sub Domain",
//       "1 Online Store",
//       "75 Products",
//       "10 Categories",
//       "Email / WhatsApp Enquiry",
//       "Full Product Management",
//       "Fixed Templates",
//     ],
//     note: "Great for Startups",
//   },
//   {
//     name: "Business",
//     price: "₹14,999/-",
//     duration: "1 YEAR",
//     label: "POPULAR",
//     subheading: "Best for Small Business Owners.",
//     color: "bg-lime-100",
//     textColor: "text-lime-800",
//     buttonColor: "bg-lime-500",
//     features: [
//       "Custom Domain",
//       "1 Online Store",
//       "150 Products",
//       "15 Categories",
//       "Full Product Management",
//       "WhatsApp Integration",
//       "Advanced Custom Template",
//       "Payment Gateway (T&C)",
//     ],
//     note: "Best for Small Businesses",
//   },
//   {
//     name: "Premium",
//     price: "₹24,999/-",
//     duration: "1 YEAR",
//     label: "LIMITED",
//     subheading: "Kickstart Your E-commerce Business..",
//     color: "bg-cyan-100",
//     textColor: "text-cyan-800",
//     buttonColor: "bg-cyan-400",
//     features: [
//       "Custom Domain",
//       "1 Online Store",
//       "300 Products",
//       "25 Categories",
//       "Full Product Management",
//       "WhatsApp Integration",
//       "Advanced Custom Template",
//       "Payment Gateway (T&C)",
//     ],
//     note: "Built for Scaling Businesses",
//   },
// ];

// const PlanCard = ({ plan }) => {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className={`relative rounded-2xl shadow-xl p-6 w-full max-w-sm flex flex-col justify-between ${plan.color} ${plan.textColor}`}
//     >
//       {/* Top label ribbon */}
//       {plan.label && (
//         <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-bl-lg">
//           {plan.label}
//         </div>
//       )}

//       {/* Header */}
//       <div className="mb-6">
//         <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
//         <p className="text-sm italic">{plan.subheading}</p>
//       </div>

//       {/* Pricing */}
//       <div className="mb-6">
//         <p className="text-3xl font-bold">{plan.price}</p>
//         <p className="text-sm">{plan.duration}</p>
//       </div>

//       {/* Features */}
//       <ul className="space-y-2 mb-6">
//         {plan.features.map((feature, i) => (
//           <li key={i} className="flex items-center gap-2">
//             <FaCheckCircle className="text-green-500" />
//             <span>{feature}</span>
//           </li>
//         ))}
//       </ul>

//       <div className="mt-auto">
//         <button
//           className={`text-white w-full py-2 rounded-lg font-medium hover:brightness-110 transition ${plan.buttonColor}`}
//         >
//           Get Started
//         </button>
//         <p className="text-xs mt-2 text-center italic">* {plan.note}</p>
//       </div>
//     </motion.div>
//   );
// };

// const PlanComponent = () => {
//   return (
//     <section className="bg-gray-50 min-h-screen py-10 px-4">
//       <div className="max-w-7xl mx-auto text-center mb-10">
//         <h2 className="text-3xl font-bold text-gray-800 mb-2">
//           Choose the Right Plan for You
//         </h2>
//         <p className="text-gray-500">Start, grow, or scale your online business with the perfect fit.</p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
//         {plans.map((plan, index) => (
//           <PlanCard key={index} plan={plan} className="shadow"/>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default PlanComponent;
import { CheckCircle } from "lucide-react";

const plans = [
  {
    name: "Welcome Plan",
    price: "₹4,999/-",
    tag: "1 YEAR",
    color: "bg-orange-100",
    textColor: "text-orange-700",
    btnColor: "bg-orange-500",
    label: null,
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
    price: "₹7,999/-",
    tag: "1 YEAR",
    color: "bg-violet-100",
    textColor: "text-violet-700",
    btnColor: "bg-violet-500",
    label: null,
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
    name: "Business",
    price: "₹14,999/-",
    tag: "1 YEAR",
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
    name: "Premium",
    price: "₹24,999/-",
    tag: "1 YEAR",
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

export default function PlanComponent() {
  return (
    <section className="px-4 pb-2 pt-5 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-gray-800">
        Choose the Right Plan for You
      </h2>
      <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto">
        Start, grow, or scale your online business with the perfect fit.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`${plan.color} rounded-sm shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl transition-shadow border border-gray-300`}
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
              <p className="text-sm text-gray-600 mb-4">
                {plan.name === "Welcome Plan"
                  ? "Start your dream online store for just ₹199/month."
                  : plan.name === "Starter Plan"
                  ? "Start Your E-commerce with this Starter Plan."
                  : plan.name === "Business"
                  ? "Best for Small Business Owners."
                  : "Kickstart Your E-commerce Business.."}
              </p>
              <div className="text-2xl font-bold mb-1">{plan.price}</div>
              <div className="text-sm text-gray-600 mb-4">{plan.tag}</div>
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto">
              <button
                className={`w-full ${plan.btnColor} text-white py-2 rounded-sm font-semibold hover:opacity-90 transition`}
              >
                Get Started
              </button>
              <p className="text-xs text-center mt-2 text-gray-600">
                {plan.note}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
