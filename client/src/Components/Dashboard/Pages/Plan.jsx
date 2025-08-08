// import { CheckCircle } from "lucide-react";
// import axios from "axios";
// import { useContext } from "react";
// import { AppContext } from "../../../../Context/Global_Context";

// const plans = [
//   {
//     name: "Welcome Plan",
//     price: "₹4,999/-",
//     amount: 4999,
//     tag: "1 YEAR",
//     color: "bg-orange-100",
//     textColor: "text-orange-700",
//     btnColor: "bg-orange-500",
//     label: null,
//     features: [
//       "Sub Domain",
//       "1 Online Store",
//       "30 Products",
//       "5 Categories",
//       "Email / WhatsApp Enquiry",
//       "Full Product Management",
//       "Fixed Templates",
//     ],
//     note: "* Great for Growing Brands",
//   },
//   {
//     name: "Starter Plan",
//     price: "₹7,999/-",
//     amount: 7999,
//     tag: "1 YEAR",
//     color: "bg-violet-100",
//     textColor: "text-violet-700",
//     btnColor: "bg-violet-500",
//     label: null,
//     features: [
//       "Sub Domain",
//       "1 Online Store",
//       "75 Products",
//       "10 Categories",
//       "Email / WhatsApp Enquiry",
//       "Full Product Management",
//       "Fixed Templates",
//     ],
//     note: "* Great for Startups",
//   },
//   {
//     name: "Business",
//     price: "₹14,999/-",
//     amount: 14999,
//     tag: "1 YEAR",
//     color: "bg-lime-100",
//     textColor: "text-lime-700",
//     btnColor: "bg-lime-500",
//     label: "POPULAR",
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
//     note: "* Best for Small Businesses",
//   },
//   {
//     name: "Premium",
//     price: "₹24,999/-",
//     amount: 24999,
//     tag: "1 YEAR",
//     color: "bg-cyan-100",
//     textColor: "text-cyan-700",
//     btnColor: "bg-cyan-500",
//     label: "LIMITED",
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
//     note: "* Built for Scaling Businesses",
//   },
// ];

// export default function PlanComponent() {
//   let { backendUrl } = useContext(AppContext);
//   const user = {
//     id: "686c6d4774086e1d3f5c294a", // Replace with actual logged-in user ID
//     name: "John Doe",
//     email: "john@kodiyarasu01@gmail.com",
//     phone: "8825457794",
//   };

//   const handleSubscribe = async (plan) => {
//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/payment/ccavenue/initiate`,
//         {
//           plan: plan.name,
//           amount: plan.amount,
//           user: user,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         }
//       );

//       const { encRequest, access_code, payment_url } = res.data;

//       // Dynamically create & submit form to CCAvenue
//       const form = document.createElement("form");
//       form.method = "POST";
//       form.action = payment_url;

//       const encInput = document.createElement("input");
//       encInput.type = "hidden";
//       encInput.name = "encRequest";
//       encInput.value = encRequest;
//       form.appendChild(encInput);

//       const accessInput = document.createElement("input");
//       accessInput.type = "hidden";
//       accessInput.name = "access_code";
//       accessInput.value = access_code;
//       form.appendChild(accessInput);

//       document.body.appendChild(form);
//       form.submit();
//     } catch (error) {
//       console.error("Payment Error:", error);
//       alert("Failed to initiate payment. Try again.");
//     }
//   };

//   return (
//     <section className="px-4 pb-2 pt-5 lg:px-20">
//       <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-gray-800">
//         Choose the Right Plan for You
//       </h2>
//       <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto">
//         Start, grow, or scale your online business with the perfect fit.
//       </p>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
//         {plans.map((plan, i) => (
//           <div
//             key={i}
//             className={`${plan.color} rounded-sm shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl transition-shadow border border-gray-300`}
//           >
//             {plan.label && (
//               <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
//                 {plan.label}
//               </div>
//             )}
//             <div>
//               <h3 className={`text-xl font-bold mb-1 ${plan.textColor}`}>
//                 {plan.name}
//               </h3>
//               <p className="text-sm text-gray-600 mb-4">
//                 {plan.name === "Welcome Plan"
//                   ? "Start your dream online store for just ₹199/month."
//                   : plan.name === "Starter Plan"
//                   ? "Start Your E-commerce with this Starter Plan."
//                   : plan.name === "Business"
//                   ? "Best for Small Business Owners."
//                   : "Kickstart Your E-commerce Business.."}
//               </p>
//               <div className="text-2xl font-bold mb-1">{plan.price}</div>
//               <div className="text-sm text-gray-600 mb-4">{plan.tag}</div>
//               <ul className="space-y-2 mb-4">
//                 {plan.features.map((feature, index) => (
//                   <li key={index} className="flex items-center text-sm">
//                     <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
//                     {feature}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="mt-auto">
//               <button
//                 onClick={() => handleSubscribe(plan)}
//                 className={`w-full ${plan.btnColor} text-white py-2 rounded-sm font-semibold hover:opacity-90 transition`}
//               >
//                 Get Started
//               </button>
//               <p className="text-xs text-center mt-2 text-gray-600">
//                 {plan.note}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
import { CheckCircle } from "lucide-react";
import axios from "axios";
import { useContext, useState } from "react";
import { AppContext } from "../../../../Context/Global_Context";

const plans = [
  {
    name: "Welcome Plan",
    price: "₹4,999/-",
    amount: 4999,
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
    amount: 7999,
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
    amount: 14999,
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
    amount: 24999,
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
  const { backendUrl } = useContext(AppContext);
  const [loadingPlan, setLoadingPlan] = useState(null);

  const user = {
    id: "68884c658eba87fb7fa6da47", // Replace with real user data
    name: "Kodiyarasu",
    email: "akodi92@gmail.com",
    phone: "8825457794",
  };

  const handleSubscribe = async (plan) => {
    setLoadingPlan(plan.name);
    try {
      // Call your backend to get the encrypted request
      const res = await axios.post(
        `${backendUrl}/api/payment/ccavenue/initiate`,
        {
          plan: plan.name,
          amount: plan.amount,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
          },
        },
        {
          withCredentials: true,
        }
      );

      const { encRequest, access_code, payment_url } = res.data;

      if (!encRequest || !access_code || !payment_url) {
        throw new Error("Invalid payment initiation response.");
      }

      // Remove any old form if needed
      const oldForm = document.getElementById("ccavenue-payment-form");
      if (oldForm) oldForm.remove();

      // Create a form dynamically
      const form = document.createElement("form");
      form.setAttribute("method", "POST");
      form.setAttribute("action", payment_url);
      form.setAttribute("id", "ccavenue-payment-form");

      // encRequest field
      const encInput = document.createElement("input");
      encInput.setAttribute("type", "hidden");
      encInput.setAttribute("name", "encRequest");
      encInput.setAttribute("value", encRequest);
      form.appendChild(encInput);

      // access_code field
      const accessInput = document.createElement("input");
      accessInput.setAttribute("type", "hidden");
      accessInput.setAttribute("name", "access_code");
      accessInput.setAttribute("value", access_code);
      form.appendChild(accessInput);

      // Append to body and submit
      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      console.error("Payment initiation error:", error);
      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to initiate payment. Please try again."
      );
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section className="px-4 pb-2 pt-5 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-gray-800">
        Choose the Right Plan for You
      </h2>
      <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto">
        Start, grow, or scale your online business with the perfect fit.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
              <p className="text-sm text-gray-600 mb-4">{plan.note}</p>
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
                onClick={() => handleSubscribe(plan)}
                disabled={loadingPlan === plan.name}
                className={`w-full ${
                  loadingPlan === plan.name ? "bg-gray-400" : plan.btnColor
                } text-white py-2 rounded-sm font-semibold hover:opacity-90 transition`}
              >
                {loadingPlan === plan.name ? "Processing..." : "Get Started"}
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
