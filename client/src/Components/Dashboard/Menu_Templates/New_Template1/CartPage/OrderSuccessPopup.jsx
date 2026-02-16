import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaBoxOpen, FaArrowRight } from "react-icons/fa";
import { useEffect } from "react";

const OrderSuccessPopup = ({
  Shop,
  showSuccess,
  setShowSuccess,
  orderId,
  amountPaid,
}) => {
  const navigate = useNavigate();
const hostname = window.location.hostname
  .replace(/^www\./, "")
  .toLowerCase();

const isPlatformDomain =
  hostname.includes("onlineshop4u.in") ||
  hostname.includes("localhost");

const isCustomDomain = !isPlatformDomain;

const handleGoToOrders = () => {
  setShowSuccess(false);

  const hostname = window.location.hostname
    .replace(/^www\./, "")
    .toLowerCase();

  const isPlatformDomain =
    hostname.includes("onlineshop4u.in") ||
    hostname.includes("localhost");

  if (isPlatformDomain) {
    navigate(`/${Shop?.shopUsername}/orders`);
  } else {
    // Custom domain → no username in URL
    navigate(`/orders`);
  }
};

const handleContinueShopping = () => {
  setShowSuccess(false);

  const hostname = window.location.hostname
    .replace(/^www\./, "")
    .toLowerCase();

  const isPlatformDomain =
    hostname.includes("onlineshop4u.in") ||
    hostname.includes("localhost");

  if (isPlatformDomain) {
    navigate(`/${Shop?.shopUsername}`);
  } else {
    navigate(`/`);
  }
};
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  return (
    <AnimatePresence>
      {showSuccess && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl p-6 w-[95%] max-w-md text-center shadow-2xl"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            {/* Success Icon */}
            <div className="relative flex justify-center mb-4">
              <FaCheckCircle className="text-green-500 text-6xl drop-shadow-lg" />
              <span className="absolute inset-0 rounded-full animate-ping bg-green-400 opacity-20"></span>
            </div>

            {/* Heading */}
            <h2 className="text-xl font-bold text-gray-800">
              🎉 Order Confirmed!
            </h2>

            <p className="text-gray-600 text-sm mt-2">
              Thank you for shopping with{" "}
              <span className="font-semibold">
                {Shop?.shopName || "us"}
              </span>
              .
            </p>

            {/* Order Info Card */}
            <div className="bg-gray-50 rounded-lg p-4 mt-4 text-left space-y-2 text-sm border border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-500">Order ID</span>
                <span className="font-medium text-gray-800">
                  #{orderId || "N/A"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Amount Paid</span>
                <span className="font-medium text-green-700">
                  ₹{amountPaid?.toFixed(2) || "0.00"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className="text-blue-600 font-medium">
                  Processing
                </span>
              </div>
            </div>

            {/* Delivery Message */}
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-600">
              <FaBoxOpen />
              <span>Estimated delivery in 3-5 days</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 mt-6">
              <button
                onClick={handleGoToOrders}
                className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition"
              >
                View My Orders <FaArrowRight />
              </button>

              <button
                onClick={handleContinueShopping}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-medium transition"
              >
                Continue Shopping
              </button>
            </div>

            {/* Footer Note */}
            <p className="text-xs text-gray-400 mt-4">
              A confirmation email has been sent to you.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OrderSuccessPopup;
