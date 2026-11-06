import { color, motion } from "framer-motion";
import { Truck, Gift, TruckElectric, TruckElectricIcon } from "lucide-react";

export default function ShippingProgress({ totalAmount = 0, Shop }) {
  const FREE_LIMIT = Number(Shop?.freeDeliveryLimit || 0);

  if (!FREE_LIMIT) return null; // no free delivery configured

  const remaining = Math.max(FREE_LIMIT - totalAmount, 0);
  const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
  const unlocked = totalAmount >= FREE_LIMIT;

  return (
    <div className="bg-white rounded-sm p-0 shadow-sm border border-gray-100 mb-0">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <Truck className="w-4 h-4"/>
          Free Delivery Progress
        </h3>

        {unlocked && (
          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
            Unlocked 🎉
          </span>
        )}
      </div>

      {/* Dynamic Message */}
      <p className="text-xs text-gray-600 mb-3">
        {unlocked ? (
          <span className="text-green-600 font-medium flex items-center gap-1">
            <Gift className="w-4 h-4" />
            You’ve unlocked FREE delivery!
          </span>
        ) : (
          <>
            Add{" "}
            <span className="font-semibold text-green-600">
              ₹{remaining.toFixed(2)}
            </span>{" "}
            more to get <span className="font-semibold">Free Delivery</span>
          </>
        )}
      </p>

      {/* Progress Bar */}
      <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        
        {/* Fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
        />

        {/* Truck */}
        <motion.div
          initial={{ left: 0 }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: 0.6 }}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${progress}%` }}
        >
          <Truck className="w-4 h-4 text-blue-600 drop-shadow-sm" />
        </motion.div>
      </div>

      {/* Milestone Text */}
      <div className="flex justify-between mt-2 text-[10px] text-gray-500">
        <span>₹0</span>
        <span className="font-medium">₹{FREE_LIMIT}</span>
      </div>
    </div>
  );
}
