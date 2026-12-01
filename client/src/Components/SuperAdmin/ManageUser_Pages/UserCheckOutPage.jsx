import { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import { RiSecurePaymentLine } from "react-icons/ri";
import { FaArrowLeft } from "react-icons/fa6";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaRegCreditCard, FaRegMoneyBillAlt } from "react-icons/fa"; // New icons
export default function UserCheckoutPage({ userDetails }) {
  let navigate = useNavigate();
  let { username } = useParams();
  const [checkoutData, setCheckoutData] = useState(null);
  const [loading, setLoading] = useState(false);
  let { backendUrl } = useContext(AppContext);
  let [user, setUser] = useState();

  const [animatedTotal, setAnimatedTotal] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const [applying, setApplying] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("checkoutPlan");
    if (saved) {
      const parsed = JSON.parse(saved);
      setCheckoutData(parsed);
      animateTotal(parsed.total);
    }
  }, []);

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

  useEffect(() => {
    const storedUser = localStorage.getItem("impersonateUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!checkoutData) {
    return <p className="text-center mt-20 text-gray-500">No plan selected.</p>;
  }

  const { planName, basePrice, gst, total, duration } = checkoutData;

  // ✅ Apply Coupon (skip for Free Plan)
  const handleApplyCoupon = async () => {
    if (planName === "Free Plan") {
      toast.error("Coupons are not applicable for Free Plan.");
      return;
    }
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
        { withCredentials: true },
      );

      if (data.success) {
        setDiscount(data.discount);
        setAppliedCoupon(coupon.toUpperCase());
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

  // ✅ Handle Free Plan Activation
  const handleFreePlanActivation = async () => {
    try {
      setLoading(true);

      await axios.post(
        `${backendUrl}/api/subscription/free`,
        {
          userId: user?._id,
          planName,
          username: user?.username,
          basePrice: 0,
          gst: 0,
          amount: 0,
          duration,
          paymentMode: "FREE",
        },
        { withCredentials: true },
      );

      navigate("/super-admin/users");
      toast.success("✅ Free Plan activated successfully!");
    } catch (err) {
      toast.error("❌ Failed to activate Free Plan!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle Offline Payment (Paid Plans)
  const handleOfflinePayment = async () => {
    try {
      setLoading(true);

      await axios.post(
        `${backendUrl}/api/subscription/offline`,
        {
          userId: user?._id,
          planName,
          username: user?.username,
          basePrice,
          gst,
          amount: animatedTotal,
          duration,
          paymentMode: "OFFLINE",
          coupon: couponApplied ? coupon : null,
          discount,
        },
        { withCredentials: true },
      );

      navigate("/super-admin/users");
      toast.success("✅ Plan assigned successfully (Offline)!");
    } catch (err) {
      toast.error("❌ Failed to assign plan!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white py-10 px-2 sm:px-4 relative">
      <NavLink
        to={`/super-admin/users`}
        className="flex gap-3 items-center text-blue-600 font-medium mb-6 hover:underline fixed t-0"
      >
        <FaArrowLeft /> Back
      </NavLink>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Billing Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Billing Information
          </h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={`${user?.firstname}`}
              className="input-style"
              readOnly
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={user?.mobilenumber}
              className="input-style"
              readOnly
            />
            <input
              type="email"
              placeholder="Email Address"
              value={user?.email}
              className="input-style"
              readOnly
            />
            <input
              type="text"
              placeholder="State"
              value={"TamilNadu"}
              className="input-style"
              readOnly
            />
            <textarea
              id="address"
              placeholder="Address (optional)"
              rows={3}
              className="input-style sm:col-span-2"
            ></textarea>
          </form>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-fit overflow-hidden"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Summary</h2>
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span>Plan</span>
              <span className="font-medium">{planName}</span>
            </div>

            {planName !== "Free Plan" && (
              <>
                <div className="flex justify-between">
                  <span>Sub Total</span>
                  <span>₹{basePrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%)</span>
                  <span>₹{gst}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
              </>
            )}

            <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-xl text-gray-800">
              <span>Total</span>
              <motion.span
                key={animatedTotal}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {planName === "Free Plan" ? "₹0" : `₹${animatedTotal}`}
              </motion.span>
            </div>
          </div>

          {/* Coupon Input - hide for Free Plan */}
          {planName !== "Free Plan" && (
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                disabled={couponApplied}
                className="flex-1 input-style"
              />
              <button
                onClick={handleApplyCoupon}
                type="button"
                disabled={couponApplied}
                className={`px-4 py-2 rounded-lg font-semibold text-white transition ${
                  couponApplied
                    ? "bg-green-500 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {couponApplied ? "Applied" : "Apply"}
              </button>
            </div>
          )}

          {/* Payment Button */}
          <div className="mt-4 relative">
            {loading && (
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className="absolute top-0 left-0 h-1 bg-indigo-500 rounded-t-lg"
              />
            )}

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={
                planName === "Free Plan"
                  ? handleFreePlanActivation
                  : handleOfflinePayment
              }
              disabled={loading}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold shadow-xl text-white text-lg transition-all duration-300 transform ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : planName === "Free Plan"
                    ? "bg-green-600 hover:bg-green-700 hover:scale-105"
                    : "bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 hover:scale-105 hover:shadow-2xl"
              }`}
            >
              {planName === "Free Plan" ? (
                <FaRegCreditCard className="text-3xl" />
              ) : (
                <FaRegMoneyBillAlt className="text-3xl animate-bounce" />
              )}
              {loading
                ? "Processing..."
                : planName === "Free Plan"
                  ? "Activate Free Plan"
                  : "Offline Payment"}
            </motion.button>
          </div>
        </motion.div>
      </div>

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
