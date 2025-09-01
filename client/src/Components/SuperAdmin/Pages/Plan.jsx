import { CheckCircle, Info, Sparkles } from "lucide-react";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../../../assets/logo/shop4ufav.png";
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
};

const BASE_PLANS = [
  {
    name: "Welcome Plan",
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

export default function PlanComponent({ hasActivePlan, setHasActivePlan }) {
  const navigate = useNavigate();
  const location = useLocation(); // you already have this
  const { backendUrl, user, plan, setPlan, shop } = useContext(AppContext);
  const [billingMode, setBillingMode] = useState("yearly"); // 'monthly' | 'yearly'
  const [loadingPlan, setLoadingPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ✅ ensure Razorpay script loaded
  useEffect(() => {
    if (!window.Razorpay) {
      toast.error("Razorpay SDK not loaded. Check index.html script tag.");
    }
  }, []);
  const [subs, setSubs] = useState([]);

  // 🔹 Extract fetchSubs into a reusable function
  const fetchSubs = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/subscription/check`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setHasActivePlan(data?.hasActivePlan);
      setPlan(data || []);
    } catch (err) {
      console.error("❌ Failed to fetch subscription:", err);
    }
  };

  useEffect(() => {
    fetchSubs();
  }, [location.pathname]);

  const downloadInvoice = async (id) => {
    const response = await fetch(
      `${backendUrl}/api/subscription/download-invoice/${id}`,
      {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      }
    );
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice_${id}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // ✅ price object { price, duration }
  const priceFor = (planName) => PLAN_MAP[planName][billingMode];

  // const handleSubscribe = async (plan) => {
  //   try {
  //     if (!user?.id && !user?._id) {
  //       toast.error("Please login first.");
  //       return;
  //     }
  //     if (!user?.email || !user?.mobilenumber) {
  //       toast.error("Please update your profile with email & mobile number.");
  //       return;
  //     }

  //     setLoadingPlan(plan.name);

  //     // 1) Create order
  //     const { price, duration } = priceFor(plan.name);
  //     const { data } = await axios.post(
  //       `${backendUrl}/api/subscription/create-order`,
  //       { planName: plan.name, amount: price, duration,username:user?.username},
  //       {
  //         withCredentials: true,
  //         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  //       }
  //     );

  //     if (!data?.success) throw new Error("Order creation failed");
  //     const { order } = data;

  //     // 2) Open Razorpay
  //     const options = {
  //       key: import.meta.env.VITE_RAZORPAY_KEY_ID,
  //       amount: order.amount,
  //       currency: "INR",
  //       username:user?.username,
  //       name: `${shop[0].shopName}` || `${user?.firstname}`,
  //       // 👇 Show plan name in the price summary section
  //       description: `${plan?.name} Subscription`,
  //       // 👇 Add your shop logo (must be a valid image URL)
  //       image: shop[0]?.logo?.url || { logo },
  //       order_id: order.id,
  //       receipt: `${plan?.name}-${Date.now()}`, // 👈 inject plan name here
  //       notes: { plan: plan?.name, billingMode },
  //       prefill: {
  //         name: user?.firstname || "",
  //         email: user?.email || "",
  //         contact: user?.mobilenumber || "",
  //       },
  //       handler: async (response) => {
  //         console.log("🔔 Razorpay handler fired:", response); // ✅ Check if Razorpay calls handler

  //         try {
  //           console.log("📤 Sending verification request...");

  //           const verify = await axios.post(
  //             `${backendUrl}/api/subscription/verify-payment`,
  //             {
  //               ...response,
  //               planName: plan.name,
  //               amount: price,
  //               duration,
  //               username:user?.username,
  //             },
  //             {
  //               withCredentials: true,
  //               headers: {
  //                 Authorization: `Bearer ${localStorage.getItem("token")}`,
  //               },
  //             }
  //           );

  //           if (verify.data.success) {
  //             toast.success("Payment successful! 🎉");
  //             await fetchSubs(); // 🔄 instantly fetch updated subscription
  //           } else {
  //             toast.error("Payment verification failed ❌");
  //           }
  //         } catch (e) {
  //           console.error(
  //             "❌ Verification error:",
  //             e.response?.data || e.message
  //           );
  //           toast.error("Verification error, check console.");
  //         }
  //       },

  //       theme: { color: "#4f46e5" },
  //       modal: { ondismiss: () => setLoadingPlan(null) },
  //     };

  //     const rz = new window.Razorpay(options);
  //     rz.open();
  //   } catch (err) {
  //     console.error(err);
  //     toast.error(
  //       err?.response?.data?.message || err.message || "Payment failed"
  //     );
  //   } finally {
  //     setLoadingPlan(null);
  //   }
  // };
  const handleSubscribe = async (plan) => {
    try {
      if (!user?.id && !user?._id) {
        toast.error("Please login first.");
        return;
      }
      if (!user?.email || !user?.mobilenumber) {
        toast.error("Please update your profile with email & mobile number.");
        return;
      }

      setLoadingPlan(plan.name);

      // 1) Create order
      const { price, duration } = priceFor(plan.name);
      const { data } = await axios.post(
        `${backendUrl}/api/subscription/create-order`,
        {
          planName: plan.name,
          amount: price,
          duration,
          username: user?.username,
        },
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      if (!data?.success) throw new Error("Order creation failed");
      const { order } = data;

      // 2) Open Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        username: user?.username,
        name: `${shop[0]?.shopName}` || `${user?.firstname}`,
        description: `${plan?.name} Subscription`,
        image: shop[0]?.logo?.url || logo, // ✅ fixed logo reference
        order_id: order.id,
        receipt: `${plan?.name}-${Date.now()}`,
        notes: { plan: plan?.name, billingMode },
        prefill: {
          name: user?.firstname || "",
          email: user?.email || "",
          contact: user?.mobilenumber || "",
        },
    handler: async (response) => {
  try {
    let toastId = toast.loading("Verifying payment...");

    const verify = await axios.post(
      `${backendUrl}/api/subscription/verify-payment`,
      {
        ...response,
        planName: plan.name,
        amount: price,
        duration,
        username: user?.username,
      },
      {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    toast.dismiss(toastId);

    if (verify.data.success) {
      toast.success("Payment successful! 🎉 Redirecting...");

      // 🚀 Navigate IMMEDIATELY
      navigate("/My-Shop");

      // 🔄 Refresh subscription in background (no need to block redirect)
      fetchSubs();

      setLoadingPlan(null);
    } else {
      toast.error("Payment verification failed ❌");
    }
  } catch (e) {
    console.error("❌ Verification error:", e.response?.data || e.message);
    toast.error("Verification error, check console.");
  }
}


        theme: { color: "#4f46e5" },
        modal: { ondismiss: () => setLoadingPlan(null) },
      };

      const rz = new window.Razorpay(options);
      rz.open();
    } catch (err) {
      console.error(err);
      toast.error(
        err?.response?.data?.message || err.message || "Payment failed"
      );
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section className="px-4 pb-10 pt-5 lg:px-20 scroll-auto">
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
          <span
            className={`text-sm ${
              billingMode === "monthly"
                ? "font-bold text-indigo-600"
                : "text-gray-500"
            }`}
          >
            Monthly
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={billingMode === "yearly"}
              onChange={() =>
                setBillingMode(billingMode === "yearly" ? "monthly" : "yearly")
              }
            />
            <div
              className="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-indigo-600
              after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-6 after:w-6 after:rounded-full after:transition-all
              peer-checked:after:translate-x-7"
            ></div>
          </label>
          <span
            className={`text-sm ${
              billingMode === "yearly"
                ? "font-bold text-indigo-600"
                : "text-gray-500"
            }`}
          >
            Yearly
          </span>
        </div>
        {billingMode === "yearly" && (
          <p className="text-xs text-green-600 mt-1">
            Save more with annual billing!
          </p>
        )}

        {/* Compare link */}
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 text-sm text-blue-600 underline hover:text-blue-800"
        >
          Compare Plans
        </button>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {BASE_PLANS.map((plan, i) => {
          const { price, duration } = priceFor(plan.name);
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className={`${plan.color} rounded-xl shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl border border-gray-300 transition`}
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
                  {billingMode === "yearly"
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
                  onClick={() => handleSubscribe(plan)}
                  disabled={loadingPlan === plan.name}
                  className={`w-full ${
                    loadingPlan === plan.name ? "bg-gray-400" : plan.btnColor
                  } text-white py-2 rounded-md font-semibold hover:opacity-90 transition`}
                >
                  {loadingPlan === plan.name ? "Processing..." : "Get Started"}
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
      <Dialog open={showModal} onClose={() => setShowModal(false)}>
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              Compare All Plans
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
                onClick={() => setShowModal(false)}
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

//Phonepe Configuration
// import { CheckCircle, Info, Sparkles } from "lucide-react";
// import axios from "axios";
// import { useContext, useState } from "react";
// import { AppContext } from "../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { motion } from "framer-motion";
// import { Dialog } from "@headlessui/react";

// const PLAN_MAP = {
//   "Welcome Plan": { monthly: { price: 499, duration: "1M" }, yearly: { price: 4999, duration: "1Y" } },
//   "Starter Plan": { monthly: { price: 799, duration: "1M" }, yearly: { price: 7999, duration: "1Y" } },
//   "Business":     { monthly: { price: 1499, duration: "1M" }, yearly: { price: 14999, duration: "1Y" } },
//   "Premium":      { monthly: { price: 2499, duration: "1M" }, yearly: { price: 24999, duration: "1Y" } },
// };

// const BASE_PLANS = [
//   {
//     name: "Welcome Plan",
//     color: "bg-orange-100", textColor: "text-orange-700", btnColor: "bg-orange-500",
//     label: null,
//     features: ["Sub Domain","1 Online Store","30 Products","5 Categories","Email / WhatsApp Enquiry","Full Product Management","Fixed Templates"],
//     note: "* Great for Growing Brands",
//   },
//   {
//     name: "Starter Plan",
//     color: "bg-violet-100", textColor: "text-violet-700", btnColor: "bg-violet-500",
//     label: null,
//     features: ["Sub Domain","1 Online Store","75 Products","10 Categories","Email / WhatsApp Enquiry","Full Product Management","Fixed Templates"],
//     note: "* Great for Startups",
//   },
//   {
//     name: "Business",
//     color: "bg-lime-100", textColor: "text-lime-700", btnColor: "bg-lime-500",
//     label: "POPULAR",
//     features: ["Custom Domain","1 Online Store","150 Products","15 Categories","Full Product Management","WhatsApp Integration","Advanced Custom Template","Payment Gateway (T&C)"],
//     note: "* Best for Small Businesses",
//   },
//   {
//     name: "Premium",
//     color: "bg-cyan-100", textColor: "text-cyan-700", btnColor: "bg-cyan-500",
//     label: "LIMITED",
//     features: ["Custom Domain","1 Online Store","300 Products","25 Categories","Full Product Management","WhatsApp Integration","Advanced Custom Template","Payment Gateway (T&C)"],
//     note: "* Built for Scaling Businesses",
//   },
// ];

// export default function PlanComponent() {
//   const { backendUrl, user } = useContext(AppContext);
//   const [billingMode, setBillingMode] = useState("yearly");
//   const [loadingPlan, setLoadingPlan] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   const priceFor = (planName) =>
//     billingMode === "yearly"
//       ? PLAN_MAP[planName].yearly.price
//       : PLAN_MAP[planName].monthly.price;

//   const durationFor = (planName) =>
//     billingMode === "yearly"
//       ? PLAN_MAP[planName].yearly.duration
//       : PLAN_MAP[planName].monthly.duration;

// const handleSubscribe = async (plan) => {
//   try {
//     if (!user?.id) {
//       toast.error("Please login first.");
//       return;
//     }
//     if (!user?.email || !user?.mobilenumber) {
//       toast.error("Please update your profile with email & mobile number.");
//       return;
//     }

//     setLoadingPlan(plan.name);

//     const amount = priceFor(plan.name);
//     const duration = durationFor(plan.name);

//     // ✅ Call backend
//     const { data } = await axios.post(
//       `${backendUrl}/api/subscriptions/create`,   // ✅ corrected route
//       {
//         userId: user.id,
//         planName: plan.name,
//         amount,
//         duration,
//         mobile: user.mobilenumber
//       },
//       { withCredentials: true, headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
//     );

//     // ✅ Handle PhonePe redirect
//     const redirectUrl = data?.phonepe?.data?.instrumentResponse?.redirectInfo?.url;
//     if (redirectUrl) {
//       window.location.href = redirectUrl;
//     } else {
//       toast.error(data.error || "Unable to create payment order");
//     }

//   } catch (err) {
//     console.error("handleSubscribe error:", err);
//     toast.error(err?.response?.data?.error || err.message || "Payment failed");
//   } finally {
//     setLoadingPlan(null);
//   }
// };

//   return (
//     <section className="px-4 pb-10 pt-5 lg:px-20">
//       {/* Header */}
//       <div className="text-center mb-6">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 flex justify-center items-center gap-2">
//           <Sparkles className="w-6 h-6 text-yellow-500" />
//           Choose the Right Plan
//         </h2>
//         <p className="text-gray-500 mt-2">
//           Start, grow, or scale your business with the perfect subscription.
//         </p>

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
//         {billingMode === "yearly" && (
//           <p className="text-xs text-green-600 mt-1">Save more with annual billing!</p>
//         )}

//         {/* Compare link */}
//         <button onClick={() => setShowModal(true)} className="mt-4 text-sm text-blue-600 underline hover:text-blue-800">
//           Compare Plans
//         </button>
//       </div>

//       {/* Plans */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {BASE_PLANS.map((plan, i) => {
//           const amount = priceFor(plan.name);
//           return (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.03 }}
//               className={`${plan.color} rounded-xl shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl border border-gray-300 transition`}
//             >
//               {plan.label && (
//                 <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
//                   {plan.label}
//                 </div>
//               )}
//               <div>
//                 <h3 className={`text-xl font-bold mb-1 ${plan.textColor}`}>{plan.name}</h3>
//                 <p className="text-sm text-gray-600 mb-3">{plan.note}</p>
//                 <div className="text-2xl font-bold mb-1">₹{amount}</div>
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
//                   onClick={() => handleSubscribe(plan)}
//                   disabled={loadingPlan === plan.name}
//                   className={`w-full ${loadingPlan === plan.name ? "bg-gray-400" : plan.btnColor} text-white py-2 rounded-md font-semibold hover:opacity-90 transition`}
//                 >
//                   {loadingPlan === plan.name ? "Processing..." : "Get Started"}
//                 </button>
//                 <p className="text-xs text-center mt-2 text-gray-600">{plan.note}</p>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Compare Plans Modal */}
//       <Dialog open={showModal} onClose={() => setShowModal(false)}>
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full">
//             <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
//               <Info className="w-5 h-5 text-blue-500" />
//               Compare All Plans
//             </h3>
//             <div className="overflow-x-auto">
//               <table className="min-w-full border text-sm">
//                 <thead>
//                   <tr className="bg-gray-100">
//                     <th className="p-2 text-left">Features</th>
//                     {BASE_PLANS.map((p, i) => (<th key={i} className="p-2 text-center">{p.name}</th>))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {["Custom Domain","Products","Categories","WhatsApp Integration","Payment Gateway"].map((feature, i) => (
//                     <tr key={i} className="border-t">
//                       <td className="p-2">{feature}</td>
//                       {BASE_PLANS.map((p, j) => (
//                         <td key={j} className="p-2 text-center">
//                           {p.features.some((f)=>f.toLowerCase().includes(feature.toLowerCase()))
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
//               <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       </Dialog>
//     </section>
//   );
// }
