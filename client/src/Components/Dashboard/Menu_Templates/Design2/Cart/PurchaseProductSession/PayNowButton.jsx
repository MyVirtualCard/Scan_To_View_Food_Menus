import { motion } from "framer-motion";
import { FaShoppingCart } from "react-icons/fa";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { SiRazorpay } from "react-icons/si";
export default function PayNowButton({ isSubmitting, isPlacingOrder }) {
  const isLoading = isSubmitting || isPlacingOrder;
  const [rupaySrc, setRupaySrc] = useState(
    "https://upload.wikimedia.org/wikipedia/commons/3/30/Rupay-Logo.png"
  );

  return (
    <div className="w-full">
      <motion.button
        type="submit"
        disabled={isLoading}
        whileTap={{ scale: 0.95 }}
        className={`w-full flex items-center justify-center gap-3 py-3 mt-2 font-semibold rounded-sm transition-all duration-300 
        ${
          isLoading
            ? "bg-gray-400 text-white cursor-not-allowed"
            : " bg-gradient-to-r from-[#7e9440] to-[#75832a] hover:from-[#405f99] hover:to-[#4466c4]  text-white "
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin w-5 h-5" />
            Processing...
          </>
        ) : (
          <>
            <FaShoppingCart className="w-5 h-5" />
            Place Order
            {/* <span className="flex items-center gap-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
                alt="Visa"
                className="h-4"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
                alt="Mastercard"
                className="h-4"
              />
              <img
                src={rupaySrc}
                alt="RuPay"
                className="h-4"
                onError={() =>
                  setRupaySrc(
                    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/RuPay.svg/2560px-RuPay.svg.png"
                  )
                }
              />
            </span> */}
          </>
        )}
      </motion.button>

      <div className="flex sm:flex-col flex-col items-center justify-between text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-md mt-2 px-3 py-2">
        <span>All payment modes and COD available</span>
        <span className="flex items-center gap-1 italic text-gray-500">
          Secured by
          Razorpay<SiRazorpay/>
        </span>
      </div>
    </div>
  );
}
