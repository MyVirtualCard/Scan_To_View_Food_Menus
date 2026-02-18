import { motion } from "framer-motion";
import { FaLock, FaShoppingCart } from "react-icons/fa";
import { Loader, Loader2 } from "lucide-react";
import { useState } from "react";
import { SiRazorpay, SiSecurityscorecard } from "react-icons/si";
import { MdWifiProtectedSetup } from "react-icons/md";
import { IoShieldCheckmark } from "react-icons/io5";

export default function PayNowButton({
  isSubmitting,
  isPlacingOrder,
  finalGrandTotal,
}) {
  const isLoading = isSubmitting || isPlacingOrder;
  const [rupaySrc, setRupaySrc] = useState(
    "https://upload.wikimedia.org/wikipedia/commons/3/30/Rupay-Logo.png",
  );

  return (
    <div className="w-full">
      <motion.button
        type="submit"
        disabled={isLoading}
        whileTap={{ scale: 0.97 }}
        className={`
  w-full mx-auto flex items-center justify-center gap-3
  py-3 mt-0
  rounded-none
  text-base font-semibold
  transition-all duration-300
  ${
    isLoading
      ? "bg-gray-300 text-white cursor-not-allowed"
      : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-300/40"
  }
`}
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin w-5 h-5" />
            Processing Secure Payment...
          </>
        ) : (
          <>
            <FaLock className="w-4 h-4" />
            Pay ₹{finalGrandTotal.toFixed(2)}
          </>
        )}
      </motion.button>

      <div className="text-xs text-gray-500 text-center mt-0 space-y-0">
        <p className="text-xs text-gray-500 text-center mt-2 flex place-items-center gap-1 justify-center">
          🔒 100% Secure Payments powered by Razorpay
          <SiRazorpay />
        </p>

        <p className="flex place-items-center gap-1 justify-center">
          All transactions are encrypted & secure
          <IoShieldCheckmark />
        </p>
      </div>
    </div>
  );
}
