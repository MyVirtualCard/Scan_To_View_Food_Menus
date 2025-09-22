import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { FaRunning } from "react-icons/fa";
import { useEffect } from "react";

const OrderSuccessPopup = ({ Shop, showSuccess, setShowSuccess }) => {
  const navigate = useNavigate();

  const handleGoToOrders = () => {
    setShowSuccess(false);
    navigate(`/${Shop?.shopUsername}/orders`); // Adjust to your orders page route
  };

useEffect(() => {
  if (showSuccess) {
    const timer = setTimeout(() => {
      setShowSuccess(false);
    }, 5000);

    return () => clearTimeout(timer); // cleanup if popup closes early
  }
}, [showSuccess]);

  return (
    <AnimatePresence>
      {showSuccess && (
        <motion.div
          className="fixed inset-0 z-1000 flex items-center justify-center bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-xl p-8 w-96 max-w-[90%] text-center shadow-xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
          >
            <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4 animate-bounce" />
            <h2 className="text-2xl font-bold mb-2">
              Order Placed Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for your order. You can view your order details in your
              Orders page.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleGoToOrders}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-sm text-sm font-medium flex justify-center place-items-center gap-2"
              >
                Go to Orders <FaRunning />
              </button>
              <button
                onClick={() => setShowSuccess(!showSuccess)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-sm font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OrderSuccessPopup;
