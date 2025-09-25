import { motion } from "framer-motion";
import { Truck } from "lucide-react"; // 🚚 clean truck icon

const FREE_LIMIT = 250; // example

export default function ShippingProgress({ totalAmount, progress }) {
  return (
    <div className="mb-6">
      {/* Heading */}
      <h3 className="text-lg font-semibold mb-2">Shipping Method</h3>

      {/* Note */}
      <p className="text-sm text-gray-500 mb-3">
        Spend <b>₹{FREE_LIMIT}</b> or more to unlock{" "}
        <span className="text-green-600 font-medium">Free Delivery</span> 🚚
      </p>

      {/* Message + Progress % */}
      <div className="flex justify-between items-center mb-2 text-xs sm:text-sm">
        {totalAmount >= FREE_LIMIT ? (
          <span className="text-green-600 font-medium">
            🎉 Yay! You’ve unlocked <b>FREE Delivery</b>. Enjoy the savings!
          </span>
        ) : (
          <span className="text-gray-700">
            You’re only{" "}
            <b className="text-green-600">₹{FREE_LIMIT - totalAmount}</b> away
            from <b>Free Delivery</b> 🚀
          </span>
        )}
        <span className="text-gray-500">{progress.toFixed(0)}%</span>
      </div>

      {/* Progress Bar with Moving Truck */}
      <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        {/* Progress fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6 }}
          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
        />

        {/* 🚚 Truck icon that moves with progress */}
        <motion.div
          initial={{ left: 0 }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 0.6 }}
          className="absolute -top-2 z-30"
        >
          <Truck className="w-6 h-6 text-green-600 drop-shadow-md" />
        </motion.div>
      </div>
    </div>
  );
}
