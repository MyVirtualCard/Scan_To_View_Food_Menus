import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import { useContext } from "react";
import { RiSecurePaymentLine } from "react-icons/ri";
import { FaArrowLeft } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../../assets/logo/shop4ufav.png";
export default function CheckoutPage() {
  let navigate = useNavigate();
  const [checkoutData, setCheckoutData] = useState(null);
  const [loading, setLoading] = useState(false);
  let { user, backendUrl, shop } = useContext(AppContext);
  useEffect(() => {
    const saved = localStorage.getItem("checkoutPlan");
    if (saved) setCheckoutData(JSON.parse(saved));
  }, []);

  if (!checkoutData) {
    return <p className="text-center mt-20 text-gray-500">No plan selected.</p>;
  }

  const { planName, basePrice, gst, total, duration } = checkoutData; // ✅ include duration

  // ✅ Handle Razorpay Payment
  const handlePayment = async () => {
    try {
      setLoading(true);

      // 1️⃣ Create order from backend
      const { data } = await axios.post(
        `${backendUrl}/api/subscription/create-order`,
        { planName, basePrice, gst, amount: total, duration }, // ✅ send duration
        { withCredentials: true }
      );

      const { order } = data;

      // 2️⃣ Setup Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    image: "https://onlineshop4u.in/shop4ufav.png",  // replace with your actual logo URL
        amount: order.amount,
        currency: "INR",
        name: `${user?.firstname} ${user?.lastname}`,
        description: `${planName} Subscription`,
        order_id: order.id,

        handler: async (response) => {
          // 3️⃣ Verify payment
          await axios.post(
            `${backendUrl}/api/subscription/verify-payment`,
            { ...response, planName, basePrice, gst, amount: total, duration }, // ✅ include duration
            { withCredentials: true }
          );
          toast.success("✅ Payment successful!");
          navigate("/admin/My-Shop");
        },
        prefill: {
          name: `${user?.firstname}`,
          email: `${user?.email}`,
          contact: `${user?.mobilenumber}`,
        },
        theme: { color: "#600697" },
      };

      new window.Razorpay(options).open();
      navigate("/admin/My-Shop");
    } catch (err) {
      toast.error("❌ Payment failed, try again!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white py-10 px-1 sm:px-1 lg:px-3">
      <NavLink
        to={"/admin/My-Shop"}
        className="back flex gap-3 place-items-center justify-start text-blue-600 cursor-pointer"
      >
        <FaArrowLeft />
        Back
      </NavLink>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Billing Info */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Billing Information
          </h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={`${user?.firstname} ${user?.lastname}`}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={user?.mobilenumber}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={user?.email}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
            ></input>
            <input
              type="text"
              placeholder="State"
              value={"TamilNadu"}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
            />
            <textarea
              placeholder="Address (optional)"
              rows={3}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400 grid-cols-1/2"
            ></textarea>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-md shadow-xl px-3 py-1 h-fit border border-gray-300">
          {/* Discount Input */}
          {/* <div className="mt-5 flex gap-2">
            <input
              type="text"
              placeholder="Discount Code"
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg">
              Redeem
            </button>
          </div> */}
          <h2 className="text-2xl font-bold text-gray-800 my-3">Summary</h2>
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span>Plan</span>
              <span className="font-medium">{planName}</span>
            </div>

            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>₹{basePrice}</span>
            </div>

            <div className="flex justify-between">
              <span>GST (18%)</span>
              <span>₹{gst}</span>
            </div>
            {/* <div className="flex justify-between">
              <span>Discount</span>
              <span>₹0</span>
            </div> */}
            <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-xl text-gray-700">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          {/* Payment Button */}
          <div className="mt-6">
            <button
              onClick={handlePayment}
              disabled={loading}
              className={`w-full flex place-items-center justify-center gap-3 py-3 rounded-lg font-semibold shadow-md text-white transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              <RiSecurePaymentLine className="text-2xl" />
              {loading ? "Processing..." : "Pay Now"}
            </button>
          </div>
        </div>
      </div>

      {/* Tailwind custom input style */}
      <style>{`
        .input {
          @apply border rounded-lg p-3 w-full text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition;
        }
      `}</style>
    </div>
  );
}
