// import { motion } from "framer-motion";
// import { FaLock, FaShoppingCart } from "react-icons/fa";
// import { Loader, Loader2 } from "lucide-react";
// import { useState } from "react";
// import { SiRazorpay, SiSecurityscorecard } from "react-icons/si";
// import { MdWifiProtectedSetup } from "react-icons/md";
// import { IoShieldCheckmark } from "react-icons/io5";

// export default function PayNowButton({
//   isSubmitting,
//   isPlacingOrder,
//   finalGrandTotal,
// }) {
//   const isLoading =isPlacingOrder;

//   return (
//     <div className="w-full">
//       <motion.button
//         type="submit"
//         disabled={isLoading}
//         whileTap={{ scale: 0.97 }}
//         className={`
//   w-full mx-auto flex items-center justify-center gap-3
//   py-3 mt-0
//   rounded-none
//   text-base font-semibold
//   transition-all duration-300
//   ${
//     isLoading
//       ? "bg-gray-300 text-white cursor-not-allowed"
//       : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-300/40"
//   }
// `}
//       >
//         {isLoading ? (
//           <>
//             <Loader2 className="animate-spin w-5 h-5" />
//             Processing Secure Payment...
//           </>
//         ) : (
//           <>
//             <FaLock className="w-4 h-4" />
//             Pay ₹{finalGrandTotal.toFixed(2)}
//           </>
//         )}
//       </motion.button>

//       <div className="text-xs text-gray-500 text-center mt-0 space-y-0">
//         <p className="text-xs text-gray-500 text-center mt-2 flex place-items-center gap-1 justify-center">
//           🔒 100% Secure Payments powered by Razorpay
//           <SiRazorpay />
//         </p>

//         <p className="flex place-items-center gap-1 justify-center">
//           All transactions are encrypted & secure
//           <IoShieldCheckmark />
//         </p>
//       </div>
//     </div>
//   );
// }

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiRazorpay } from "react-icons/si";

export default function PayNowButton({
  isSubmitting,
  isPlacingOrder,
  finalGrandTotal,
}) {
  const isLoading = Boolean(isSubmitting || isPlacingOrder);

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(finalGrandTotal) || 0);

  return (
    <div className="w-full relative">
      {/* Main payment button */}
      <motion.button
        type="submit"
        disabled={isLoading || Number(finalGrandTotal) <= 0}
        whileHover={!isLoading ? { y: -2 } : undefined}
        whileTap={!isLoading ? { scale: 0.985 } : undefined}
        className={`group relative flex min-h-[54px] w-full items-center justify-between gap-3 overflow-hidden rounded-xl px-4 py-3.5 text-white shadow-lg transition-all duration-300 sm:min-h-[60px] sm:px-6 ${
          isLoading
            ? "cursor-not-allowed bg-slate-400 shadow-none"
            : "bg-gradient-to-r from-[#63854a] via-[#557b40] to-[#3f6535] shadow-[#63854a]/20 hover:shadow-xl hover:shadow-[#63854a]/30"
        }`}
      >
        {/* Animated background shine */}
        {!isLoading && (
          <motion.span
            aria-hidden="true"
            initial={{ x: "-120%" }}
            animate={{ x: "220%" }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
        )}

        {/* Button content */}
        <span className="relative z-10 flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/15">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <LoaderCircle size={19} className="animate-spin" />
                </motion.span>
              ) : (
                <motion.span
                  key="lock"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <LockKeyhole size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </span>

          <span className="flex min-w-0 flex-col items-start text-left">
            <span className="text-sm font-extrabold tracking-wide sm:text-base">
              {isLoading ? "Processing payment..." : "Pay securely now"}
            </span>

            <span className="mt-0.5 text-[10px] font-medium text-white/75 sm:text-[11px]">
              {isLoading
                ? "Please don't refresh or close this page"
                : "Encrypted and protected checkout"}
            </span>
          </span>
        </span>

        {/* Amount and arrow */}
        <span className="relative z-10 flex shrink-0 items-center gap-2">
          <span className="text-right">
            <span className="block text-[9px] font-semibold uppercase tracking-wider text-white/70">
              Total
            </span>
            <span className="block text-sm font-black tabular-nums sm:text-lg">
              ₹{formattedAmount}
            </span>
          </span>

          {!isLoading && (
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden sm:block"
            >
              <ArrowRight size={19} />
            </motion.span>
          )}
        </span>
      </motion.button>

      {/* Payment security information */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-2 py-2.5">
          <ShieldCheck size={15} className="shrink-0 text-[#63854a]" />
          <span className="text-[10px] font-semibold text-slate-600 sm:text-[11px]">
            Secure payment
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-2 py-2.5">
          <SiRazorpay className="shrink-0 text-base text-[#2563eb]" />
          <span className="text-[10px] font-semibold text-slate-600 sm:text-[11px]">
            Powered by Razorpay
          </span>
        </div>
      </div>

      {/* Trust message */}
      <div className="mt-3 flex items-center justify-center gap-1.5 text-center">
        <CheckCircle2 size={12} className="shrink-0 text-emerald-600" />
        <p className="text-[10px] leading-relaxed text-slate-400">
          Your payment details are securely handled by Razorpay.
        </p>
      </div>
    </div>
  );
}
