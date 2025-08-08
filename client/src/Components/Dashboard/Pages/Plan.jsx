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
  // ... other plans
];

export default function PlanComponent() {
  const { backendUrl } = useContext(AppContext);
  const [loadingPlan, setLoadingPlan] = useState(null);

  const user = {
    id: "68884c658eba87fb7fa6da47", // TODO: Replace with real user session
    name: "Kodiyarasu",
    email: "akodi92@gmail.com",
    phone: "8825457794",
  };

  const handleSubscribe = async (plan) => {
    setLoadingPlan(plan.name);

    try {
      // 1️⃣ Request encRequest & access_code from backend
      const res = await axios.post(
        `${backendUrl}/api/payment/ccavenue/initiate`,
        {
          plan: plan.name,
          amount: plan.amount,
          user: user,
        },
        { withCredentials: true }
      );

      const { encRequest, access_code, payment_url } = res.data;

      if (!encRequest || !access_code || !payment_url) {
        throw new Error("Invalid payment initiation response.");
      }

      // 2️⃣ Remove old form
      const oldForm = document.getElementById("ccavenue-payment-form");
      if (oldForm) oldForm.remove();

      // 3️⃣ Create form
      const form = document.createElement("form");
      form.method = "POST";
      form.action = payment_url;
      form.id = "ccavenue-payment-form";

      const encInput = document.createElement("input");
      encInput.type = "hidden";
      encInput.name = "encRequest";
      encInput.value = encRequest;

      const accessInput = document.createElement("input");
      accessInput.type = "hidden";
      accessInput.name = "access_code";
      accessInput.value = access_code;

      form.appendChild(encInput);
      form.appendChild(accessInput);

      document.body.appendChild(form);

      // 4️⃣ Submit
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
