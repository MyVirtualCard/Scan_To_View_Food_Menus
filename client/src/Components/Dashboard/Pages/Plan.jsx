import { CheckCircle } from "lucide-react";
import axios from "axios";
import { useContext, useState } from "react";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";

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
  const { backendUrl, user } = useContext(AppContext);
  const [loadingPlan, setLoadingPlan] = useState(null);

const handleSubscribe = async (plan) => {
  setLoadingPlan(plan.name);
  try {
    // Validate user data before proceeding
    if (!user?.id) {
      throw new Error("User not authenticated");
    }
    if (!user?.email) {
      throw new Error("Email address is required");
    }
    if (!user?.mobilenumber) {
      throw new Error("Mobile number is required");
    }

    // Prepare the payment request data
    const paymentRequest = {
      plan: plan.name,
      amount: plan.amount, // Changed from plan.amount to plan.price for consistency
      userId: user.id,
      user: {
        id: user.id,
        firstname: user.firstname,
        lastname: user.lastname || "",
        email: user.email,
        mobilenumber: user.mobilenumber,
      },
    };

    // Make the API call to initiate payment
    const response = await axios.post(
      `${backendUrl}/api/payment/ccavenue/initiate`,
      paymentRequest,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // Added auth token
        },
      }
    );

    // Validate the response structure
    if (!response.data || !response.data.success) {
      throw new Error(response.data?.message || "Invalid response from server");
    }

    const { paymentUrl, orderId, paymentId } = response.data;

    // Validate response data
    if (!paymentUrl || !orderId || !paymentId) {
      throw new Error("Incomplete payment initiation data received");
    }

    // Store payment details for later verification
    localStorage.setItem("currentPayment", JSON.stringify({
      orderId,
      paymentId,
      plan: plan.name,
      amount: plan.price,
      timestamp: Date.now(),
    }));

    // Redirect to CCAvenue payment page
    window.location.href = paymentUrl;

  } catch (error) {
    console.error("Payment initiation error:", error);
    
    // Enhanced error handling
    let errorMessage = "Payment initialization failed";
    if (error.response) {
      // Server responded with error status
      errorMessage = error.response.data?.message || 
                    error.response.statusText || 
                    `Server error (${error.response.status})`;
    } else if (error.request) {
      // Request was made but no response received
      errorMessage = "No response from server. Please check your connection.";
    } else {
      // Something happened in setting up the request
      errorMessage = error.message || "Error setting up payment request";
    }

    toast.error(errorMessage);
    
    // Log the error for debugging
    if (process.env.NODE_ENV === "development") {
      console.error("Full error details:", error);
    }
  } finally {
    setLoadingPlan(null);
  }
};

// Alternative version using form submission if needed
const submitToCCAvenueViaForm = (paymentData) => {
  try {
    // Clean up any existing forms
    const existingForm = document.getElementById("ccavenue-payment-form");
    if (existingForm) {
      document.body.removeChild(existingForm);
    }

    // Create new form
    const form = document.createElement("form");
    form.id = "ccavenue-payment-form";
    form.method = "POST";
    form.action = paymentData.paymentUrl;
    form.style.display = "none";

    // Add hidden fields (in the exact order CCAvenue expects)
    const addHiddenField = (name, value) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    };

    // Add required fields
    addHiddenField("encRequest", paymentData.encRequest);
    addHiddenField("access_code", paymentData.access_code);
    addHiddenField("merchant_id", paymentData.merchant_id);
    addHiddenField("order_id", paymentData.order_id);

    // Append and submit the form
    document.body.appendChild(form);
    form.submit();

  } catch (error) {
    console.error("Form submission error:", error);
    toast.error("Failed to redirect to payment gateway");
    throw error;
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
