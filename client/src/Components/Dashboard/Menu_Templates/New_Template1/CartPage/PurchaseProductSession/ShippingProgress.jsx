import { motion } from "framer-motion";
import { Truck, Gift, Star } from "lucide-react";



export default function ShippingProgress({ totalAmount ,Shop}) {
   const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
  const remaining = FREE_LIMIT - totalAmount;

  return (
    <div className="mb-6">
      {/* Heading */}
      <h3 className="text-lg font-semibold mb-2">🚚 Delivery Rewards</h3>

      {/* Message */}
      <p className="text-sm mb-3">
        {totalAmount >= FREE_LIMIT ? (
          <span className="text-green-600 font-medium flex items-center gap-1">
            <Gift className="w-4 h-4" /> Yay! Free Delivery Unlocked 🎉
          </span>
        ) : (
          <>
            Add <b className="text-green-600">₹{remaining}</b> more to unlock{" "}
            <span className="font-medium text-green-600">Free Delivery</span> 🎯
          </>
        )}
      </p>

      {/* Progress Bar */}
      <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
        {/* Progress fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6 }}
          className="h-full bg-gradient-to-r from-yellow-400 via-green-400 to-green-600 rounded-full"
        />

        {/* Truck inside the bar (bottom aligned) */}
        <motion.div
          initial={{ left: 0 }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-0 -translate-x-1/7"
        >
          <Truck className={`w-4 h-4  ${remaining == 250 ? 'text-white opacity-0' : 'text-gray-700'} drop-shadow-md`} />
        </motion.div>

        {/* Milestone Marker */}
        <div className="absolute top-1/2 -translate-y-1/2 right-1 flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500" />
          <span className={`text-xs font-medium ${remaining == 250 ? 'text-white' : 'text-gray-700'} `}>
            ₹{FREE_LIMIT}
          </span>
        </div>
      </div>
    </div>
  );
}
