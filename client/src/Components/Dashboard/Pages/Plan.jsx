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
      plan: plan.name, // Using plan.id instead of plan.name for enum consistency
      amount: plan.amount,
      currency: "INR", // Explicitly setting currency
      userId: user.id
    };

    // Make the API call to initiate payment
    const response = await axios.post(
      `${backendUrl}/api/payment/ccavenue/initiate`, // Updated endpoint
      paymentRequest,
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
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
    sessionStorage.setItem("currentPayment", JSON.stringify({ // Changed to sessionStorage
      orderId,
      paymentId,
      plan: plan.name,
      amount: plan.amount,
      currency: "INR",
      timestamp: Date.now(),
    }));

    // Open payment in new tab and start polling
    const paymentWindow = window.open(paymentUrl, '_blank', 'noopener,noreferrer');
    
    if (!paymentWindow) {
      throw new Error("Popup blocked. Please allow popups for this site.");
    }

    // Start polling for payment status
    await pollPaymentStatus(paymentId);

  } catch (error) {
    console.error("Payment initiation error:", error);
    
    let errorMessage = "Payment initialization failed";
    if (error.response) {
      errorMessage = error.response.data?.message || 
                    `Payment error (${error.response.status})`;
    } else {
      errorMessage = error.message || "Error setting up payment request";
    }

    toast.error(errorMessage);
    
    if (import.meta.env.NODE_ENV === "development") {
      console.error("Error details:", {
        error,
        config: error.config,
        response: error.response
      });
    }
  } finally {
    setLoadingPlan(null);
  }
};

// Add this polling function outside handleSubscribe
const pollPaymentStatus = async (paymentId) => {
  const maxAttempts = 30; // 5 minutes (10s interval)
  let attempts = 0;
  
  return new Promise((resolve, reject) => {
    const interval = setInterval(async () => {
      try {
        attempts++;
        const response = await axios.get(
          `${backendUrl}/api/payment/ccavenue/verify/${paymentId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        const payment = response.data.payment;
        
        if (payment.status !== 'Pending') {
          clearInterval(interval);
          sessionStorage.removeItem("currentPayment");
          
          if (payment.status === 'Success') {
            toast.success("Payment successful!");
            // Redirect to success page or update UI
            window.location.href = `/payment/success?paymentId=${paymentId}`;
          } else {
            toast.error(payment.paymentData?.failure_message || "Payment failed");
            // Redirect to failed page
            window.location.href = `/payment/failed?paymentId=${paymentId}`;
          }
          resolve(payment);
        }

        if (attempts >= maxAttempts) {
          clearInterval(interval);
          toast.warning("Payment status check timed out");
          window.location.href = `/payment/status?paymentId=${paymentId}`;
          reject(new Error("Polling timeout"));
        }
      } catch (error) {
        clearInterval(interval);
        console.error("Polling error:", error);
        toast.error("Error checking payment status");
        reject(error);
      }
    }, 10000); // Check every 10 seconds
  });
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
