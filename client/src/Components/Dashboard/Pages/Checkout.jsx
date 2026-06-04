import { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import { RiSecurePaymentLine } from "react-icons/ri";
import { FaArrowLeft } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
// import { SiGooglepay, SiPhonepe, SiPaytm, SiAmazonpay } from "react-icons/si";
// import {
//   SiGooglepay,
//   SiPhonepe,
//   SiPaytm,
//   SiAmazon
// } from "react-icons/si";
// const icons = [
//   <SiGooglepay key="gpay" className="text-blue-700" size={35} />,
//   <SiPhonepe key="phonepe" className="text-green-800" size={25} />,
//   <SiPaytm key="paytm" className="text-purple-800" size={35} />,
//   <SiAmazon key="amazonpay" className="text-orange-600" size={25} />,
// ];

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

  // ✅ Handle Razorpay Payment
  // const handlePayment = async () => {
  //   try {
  //     setLoading(true);

  //     // If coupon applied, subtract discount, else use original total
  //     const finalAmount = appliedCoupon ? total - discount : total;

  //     const { data } = await axios.post(
  //       `${backendUrl}/api/subscription/create-order`,
  //       { planName, basePrice, gst, amount: finalAmount, duration },
  //       { withCredentials: true }
  //     );

  //     const { order } = data;

  //     const options = {
  //       key: import.meta.env.VITE_RAZORPAY_KEY_ID,
  //       image: "https://onlineshop4u.in/shop4ufav.png",
  //       amount: order.amount,
  //       currency: "INR",
  //       name: `${user?.firstname}`,
  //       description: `${planName} Subscription`,
  //       order_id: order.id,
  //       handler: async (response) => {
  //         try {
  //           setVerifying(true); // 🔹 show overlay

  //           const verify = await axios.post(
  //             `${backendUrl}/api/subscription/verify-payment`,
  //             {
  //               ...response,
  //               planName,
  //               basePrice,
  //               gst,
  //               amount: finalAmount,
  //               duration,
  //               coupon: appliedCoupon || null,
  //             },
  //             { withCredentials: true }
  //           );
  //           setProgress(100);
  //           setTimeout(() => setVerifying(false), 500); // allow bar to finish animation before closing
  //           if (verify.data.success) {
  //             toast.success("🎉 Payment verified! Redirecting…");
  //             navigate("/client/My-Shop"); // ✅ redirect immediately
  //           } else {
  //             toast.error("❌ Payment verification failed!");
  //           }
  //         } catch (error) {
  //           toast.error("❌ Server error while verifying payment!");
  //           console.error(error);
  //         } finally {
  //           setVerifying(false); // 🔹 hide overlay
  //         }
  //       },

  //       prefill: {
  //         name: `${user?.firstname}`,
  //         email: `${user?.email}`,
  //         contact: `${user?.mobilenumber}`,
  //       },
  //       theme: { color: "#600697" },
  //     };

  //     new window.Razorpay(options).open();
  //   } catch (err) {
  //     toast.error("❌ Payment failed, try again!");
  //     console.error(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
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
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-50 to-white py-10 px-2 sm:px-4">
      <NavLink
        to={"/client/My-Shop"}
        className={`flex gap-3 items-center text-blue-600 font-medium mb-6 hover:underline ${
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
            <textarea id="address"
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
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>₹{basePrice}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (18%)</span>
              <span>₹{gst}</span>
            </div>

            {discount > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="flex justify-between text-green-600 font-medium"
              >
                <span>Coupon Discount</span>
                <span>-₹{discount}</span>
              </motion.div>
            )}

            <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-xl text-gray-800">
              <span>Total</span>
              <motion.span
                key={animatedTotal}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                ₹{animatedTotal}
              </motion.span>
            </div>
          </div>

          {/* Coupon Code Input */}
          <div className="mt-5">
            {appliedCoupon ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between bg-green-100 border border-green-300 text-green-700 px-3 py-2 rounded-lg"
              >
                <span className="font-medium">
                  ✅ Coupon <b>{appliedCoupon}</b> applied — You saved ₹
                  {discount}
                </span>
                <button
                  onClick={() => {
                    setAppliedCoupon(null);
                    setDiscount(0);
                    animateTotal(total);
                    setCoupon("");
                  }}
                  className="text-red-500 font-semibold ml-3 hover:underline"
                >
                  Remove
                </button>
              </motion.div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className={`flex-1 input-style ${
                    couponError ? "border-red-500 focus:border-red-500" : ""
                  }`}
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleApplyCoupon}
                  disabled={applying}
                  className={`px-4 py-2 rounded-lg font-semibold shadow-md text-white transition ${
                    applying
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {applying ? "Applying..." : "Apply"}
                </motion.button>
              </div>
            )}

            {/* Inline error */}
            {couponError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 text-sm text-red-600 font-medium"
              >
                {couponError}
              </motion.p>
            )}
          </div>

          {/* Sliding Icons */}
          {/* <motion.div
            className="relative right-0 flex gap-8 justify-center items-center opacity-100 mx-5 mt-6"
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            {[...icons, ...icons].map((icon, i) => (
              <div key={i}>{icon}</div>
            ))}
          </motion.div> */}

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
              onClick={handlePayment}
              disabled={loading}
              className={`w-full flex items-center justify-center gap-3 py-3 rounded-lg font-semibold shadow-md text-white transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              <RiSecurePaymentLine className="text-2xl" />
              {loading ? "Processing..." : "Pay Now"}
            </motion.button>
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
