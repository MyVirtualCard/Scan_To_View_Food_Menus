import { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import { RiSecurePaymentLine } from "react-icons/ri";
import { FaArrowLeft } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUser,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdEmail, MdLocationCity } from "react-icons/md";
import { HiShieldCheck } from "react-icons/hi";
import {
  FaCheckCircle,
  FaTag,
  FaLock,
  FaShieldAlt,
} from "react-icons/fa";

import {
  HiOutlineTicket,
} from "react-icons/hi";

import {
  BsCreditCard2Front,
} from "react-icons/bs";
export default function CheckoutPage() {
  let navigate = useNavigate();
  const [checkoutData, setCheckoutData] = useState(null);
  const [loading, setLoading] = useState(false);
  let { user, backendUrl } = useContext(AppContext);
  const [verifying, setVerifying] = useState(false);
  // ✅ Animate total count
  const [animatedTotal, setAnimatedTotal] = useState(0);
  const [progress, setProgress] = useState(0);
  // ✅ Coupon state
  const [coupon, setCoupon] = useState("");
  const [applying, setApplying] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState(null); // ✅ stores applied code
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("checkoutPlan");
    if (saved) {
      const parsed = JSON.parse(saved);
      setCheckoutData(parsed);
      animateTotal(parsed.total);
    }
  }, []);
  useEffect(() => {
    let timer;
    if (verifying) {
      setProgress(0);
      timer = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 2 : prev));
        // cap at 90% until backend resolves
      }, 200);
    }
    return () => clearInterval(timer);
  }, [verifying]);
  const animateTotal = (end) => {
    let start = 0;
    const duration = 1000;
    const stepTime = 20;
    let increment = (end - start) / (duration / stepTime);

    let current = start;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      setAnimatedTotal(Math.floor(current));
    }, stepTime);
  };

  if (!checkoutData) {
    return <p className="text-center mt-20 text-gray-500">No plan selected.</p>;
  }

  const { planName, basePrice, gst, total, duration } = checkoutData;

  // ✅ Apply Coupon
  const handleApplyCoupon = async () => {
    if (!coupon.trim()) {
      setCouponError("Enter a coupon code!");
      toast.error("Enter a coupon code!");
      return;
    }
    try {
      setApplying(true);
      setCouponError("");

      const { data } = await axios.post(
        `${backendUrl}/api/subscription/apply-coupon`,
        { code: String(coupon), totalAmount: total, userId: user.id },
        { withCredentials: true }
      );

      if (data.success) {
        setDiscount(data.discount);
        setAppliedCoupon(coupon.toUpperCase()); // ✅ mark applied
        animateTotal(total - data.discount);

        toast.success(`🎉 Coupon applied! You saved ₹${data.discount}`);
      } else {
        setDiscount(0);
        setAppliedCoupon(null);
        animateTotal(total);
        setCouponError(data.message || "Invalid coupon");
        toast.error(data.message || "Invalid coupon");
      }
    } catch (err) {
      setDiscount(0);
      setAppliedCoupon(null);
      animateTotal(total);
      setCouponError(err?.response?.data?.message || "Something went wrong.");
      toast.error(err?.response?.data?.message || "Something went wrong.");
      console.error(err);
    } finally {
      setApplying(false);
    }
  };


  const handlePayment = async () => {
    try {
      setLoading(true);

      // If coupon applied, subtract discount, else use original total
      const finalAmount = appliedCoupon ? total - discount : total;

      const { data } = await axios.post(
        `${backendUrl}/api/subscription/create-order`,
        { planName, basePrice, gst, amount: finalAmount, duration },
        { withCredentials: true }
      );

      const { order } = data;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        image: "https://onlineshop4u.in/shop4ufav.png",
        amount: order.amount,
        currency: "INR",
        name: `${user?.firstname}`,
        description: `${planName} Subscription`,
        order_id: order.id,

        handler: async (response) => {
          try {
            setVerifying(true); // show overlay
            setProgress(0); // reset progress

            const verify = await axios.post(
              `${backendUrl}/api/subscription/verify-payment`,
              {
                ...response,
                planName,
                basePrice,
                gst,
                amount: finalAmount,
                duration,
                coupon: appliedCoupon || null,
              },
              { withCredentials: true }
            );

            // finish the progress bar
            setProgress(100);

            if (verify.data.success) {
              toast.success("🎉 Payment verified! Redirecting…");
              setTimeout(() => {
                setVerifying(false);
                navigate("/client/My-Shop"); // redirect AFTER bar finishes
              }, 600);
            } else {
              toast.error("❌ Payment verification failed!");
              setTimeout(() => setVerifying(false), 600);
            }
          } catch (error) {
            toast.error("❌ Server error while verifying payment!");
            console.error(error);
            setTimeout(() => setVerifying(false), 600);
          }
        },

        prefill: {
          name: `${user?.firstname}`,
          email: `${user?.email}`,
          contact: `${user?.mobilenumber}`,
        },
        theme: { color: "#600697" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      toast.error("❌ Payment failed, try again!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-50 to-white py-2 px-2 sm:px-4">
      <NavLink
        to={"/client/My-Shop"}
        className={`flex gap-3 items-center text-gray-600 font-medium mb-6 hover:underline ${
          verifying ? "opacity-30 bg-lime-50" : ""
        }`}
      >
        <FaArrowLeft /> Back
      </NavLink>

      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 ${
          verifying ? "opacity-30 bg-lime-50" : ""
        }`}
      >

       {/* Billing Information */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="lg:col-span-2 rounded-md bg-white border border-gray-200 shadow-xl overflow-hidden"
>
  {/* Header */}
  <div className="from-[#469e5e] to-[#64ce80]  bg-gradient-to-r px-8 py-6 text-white">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-bold">Billing Information</h2>

        <p className="text-indigo-100 mt-1 text-sm">
          Please verify your billing details before proceeding to payment.
        </p>
      </div>

      <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur">
        <HiShieldCheck className="text-xl" />
        <span className="text-sm font-medium">Secure Checkout</span>
      </div>
    </div>
  </div>

  {/* Form */}
  <div className="p-8">
    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Full Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Full Name
        </label>

        <div className="relative">
          <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={user?.firstname || ""}
            readOnly
            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pl-12 pr-4 text-gray-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </div>

      {/* Mobile */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Mobile Number
        </label>

        <div className="relative">
          <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={user?.mobilenumber || ""}
            readOnly
            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pl-12 pr-4 text-gray-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address
        </label>

        <div className="relative">
          <MdEmail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pl-12 pr-4 text-gray-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </div>

      {/* State */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          State
        </label>

        <div className="relative">
          <MdLocationCity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

          <input
            type="text"
            value="Tamil Nadu"
            readOnly
            className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pl-12 pr-4 text-gray-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </div>

      {/* Address */}
      <div className="md:col-span-2">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Billing Address
        </label>

        <div className="relative">
          <FaMapMarkerAlt className="absolute left-4 top-5 text-gray-400" />

          <textarea
            id="address"
            rows={4}
            placeholder="Enter your billing address (optional)"
            className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-12 pr-4 text-gray-700 resize-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </div>
    </form>

    {/* Bottom Notice */}
    <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5 flex items-start gap-4">
      <div className="rounded-full bg-indigo-600 p-2">
        <HiShieldCheck className="text-white text-lg" />
      </div>

      <div>
        <h4 className="font-semibold text-gray-800">
          Your information is secure
        </h4>

        <p className="text-sm text-gray-600 mt-1">
          We use SSL encryption to protect your personal information. Your
          billing details are used only for payment verification and invoice
          generation.
        </p>
      </div>
    </div>
  </div>
</motion.div>

    
  {/* Order Summary */}
<motion.div
  initial={{ opacity: 0, x: 30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  className="lg:sticky lg:top-6 h-fit mb-15 sm:mb-0"
>
  <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-xl">

    {/* Header */}
    <div className="to-[#469e5e] from-[#64ce80]  bg-gradient-to-r p-6 text-white">
      <h2 className="text-2xl font-bold">
        Order Summary
      </h2>

      <p className="text-indigo-100 mt-1 text-sm">
        Review your subscription before payment.
      </p>
    </div>

    <div className="p-2">

      {/* Plan Card */}

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-2 mb-6">

        <div className="flex justify-between items-start">

          <div>

            <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">
              Selected Plan
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-1">
              {planName}
            </h3>

          </div>

          <FaCheckCircle className="text-2xl text-green-500" />

        </div>

      </div>

      {/* Price Details */}

      <div className="space-y-4">

        <div className="flex justify-between text-gray-600">

          <span>Subscription</span>

          <span className="font-semibold">
            ₹{basePrice}
          </span>

        </div>

        <div className="flex justify-between text-gray-600">

          <span>GST (18%)</span>

          <span>
            ₹{gst}
          </span>

        </div>

        {discount > 0 && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-between text-green-600 font-semibold"
          >

            <span>Coupon Discount</span>

            <span>-₹{discount}</span>

          </motion.div>

        )}

        <div className="border-t pt-4 flex justify-between">

          <span className="text-lg font-bold text-gray-900">
            Total
          </span>

          <motion.span
            key={animatedTotal}
            initial={{ scale: .8 }}
            animate={{ scale: 1 }}
            className="text-2xl font-extrabold text-indigo-600"
          >
            ₹{animatedTotal}
          </motion.span>

        </div>

      </div>

      {/* Coupon */}

      <div className="mt-8">

        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-3">

          <HiOutlineTicket />

          Coupon Code

        </label>

        {appliedCoupon ? (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-sm border border-green-300 bg-green-50 p-4"
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="font-semibold text-green-700">

                  Coupon Applied

                </p>

                <p className="text-sm text-green-600">

                  {appliedCoupon}

                </p>

                <p className="text-sm mt-1">

                  Saved ₹{discount}

                </p>

              </div>

              <button
                onClick={() => {
                  setAppliedCoupon(null);
                  setDiscount(0);
                  animateTotal(total);
                  setCoupon("");
                }}
                className="text-red-500 hover:text-red-600 font-semibold"
              >
                Remove
              </button>

            </div>

          </motion.div>

        ) : (

          <>

            <div className="flex gap-3">

              <div className="relative flex-1">

                <FaTag className="absolute left-4 top-4 text-gray-400" />

                <input
                  value={coupon}
                  onChange={(e)=>setCoupon(e.target.value)}
                  placeholder="Enter coupon"
                  className="w-full rounded-sm border border-gray-300 pl-11 pr-4 py-3 outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
                />

              </div>

              <button
                disabled={applying}
                onClick={handleApplyCoupon}
                className="rounded-sm bg-green-600 hover:bg-green-700 px-5 text-white font-semibold transition"
              >

                {applying ? "Applying..." : "Apply"}

              </button>

            </div>

            {couponError && (

              <p className="text-red-500 text-sm mt-2">

                {couponError}

              </p>

            )}

          </>

        )}

      </div>

      {/* Security */}

      <div className="mt-8 rounded-sm bg-gray-50 border border-gray-400 p-3">

        <div className="flex items-start gap-3">

          <FaShieldAlt className="text-indigo-600 mt-1" />

          <div>

            <h4 className="font-semibold">

              Secure Payment

            </h4>

            <p className="text-sm text-gray-600 mt-1">

              SSL encrypted payment with instant subscription activation after successful verification.

            </p>

          </div>

        </div>

      </div>

      {/* Pay Button */}

      <div className="mt-8">

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: .98 }}
          disabled={loading}
          onClick={handlePayment}
          className={`w-full rounded-sm py-4 font-bold text-lg shadow-lg flex justify-center items-center gap-3 transition

          ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-indigo-300 text-white"
          }

          `}
        >

          <FaLock />

          {loading
            ? "Processing Payment..."
            : `Pay ₹${animatedTotal}`}

        </motion.button>

      </div>

      {/* Payment Methods */}

      <div className="mt-6 text-center">

        <div className="flex justify-center gap-3 text-gray-500 text-2xl">

          <BsCreditCard2Front />

          <FaLock />

          <FaShieldAlt />

        </div>

        <p className="text-xs text-gray-500 mt-2">

          UPI • Credit Card • Debit Card • Net Banking • Wallets

        </p>

      </div>

    </div>

  </div>
</motion.div>
      </div>
      {verifying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed left-0 top-0 inset-0 bg-transparent bg-opacity-100 flex flex-col items-center justify-center z-[9999] h-full w-full"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-gray-300 p-8 rounded-2xl shadow-md flex flex-col items-center gap-5 max-w-sm w-full text-center"
          >
            {/* Spinner */}
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>

            {/* Main Message */}
            <p className="text-xl font-semibold text-gray-800">
              Verifying your payment…
            </p>

            {/* Apology / Waiting Note */}
            <p className="text-sm text-gray-500">
              Thanks for your patience 🙏 This may take a few seconds while we
              confirm your transaction securely.
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
                className="h-2 bg-indigo-600 rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}

      <style>{`
        .input-style {
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          color: #374151;
          transition: all 0.2s ease;
        }
        .input-style:focus {
          outline: none;
          border-color: #a78bfa;
          box-shadow: 0 0 0 2px #ddd6fe;
        }
      `}</style>
    </div>
  );
}
