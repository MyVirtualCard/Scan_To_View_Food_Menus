import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { FaTruck, FaRupeeSign, FaInfoCircle } from "react-icons/fa";

export default function DeliveryOptions({ formik }) {
  const deliveryType = formik.values.deliveryType;
  const [showSpark, setShowSpark] = useState(false);

  const triggerSpark = () => {
    setShowSpark(true);
    setTimeout(() => setShowSpark(false), 700);
  };
  const [truckKey, setTruckKey] = useState(0);

  useEffect(() => {
    // trigger new animation on deliveryType change
    setTruckKey((k) => k + 1);
  }, [deliveryType]);

  const isFree = deliveryType === "free";
  return (
    <div className="relative w-full bg-gradient-to-br from-white to-gray-50  rounded-md border border-gray-300 overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-green-400 px-4 py-3 rounded-t-sm flex items-center gap-2">
      <h2 className="text-white font-semibold text-lg flex items-center gap-2">
        <FaTruck className="text-white text-xl drop-shadow-md" />
        Delivery Options
      </h2>

      {/* Truck Drive Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          key={truckKey}
          className="absolute bottom-1 right-[900px] flex items-center"
          initial={{ x: 900, opacity: 0 }}
          animate={{
            x: ["900px", "105%"],
            opacity: [0, 1, 1, 0],
            rotate: [0, isFree ? 0 : -2, 0],
          }}
          transition={{
            duration: isFree ? 15 : 10,
            ease: "easeInOut",
            times: [0, 0.2, 0.9, 1],
          }}
        >
          <motion.div
            className={`flex items-center justify-center text-2xl ${
              isFree ? "text-yellow-300" : "text-blue-200"
            }`}
            animate={{
              rotate: [0, -2, 0, 2, 0],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            🚚
          </motion.div>

          {/* Dust Trail */}
          <motion.div
            className="ml-2 text-white/40 text-sm select-none"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.9, 0],
              x: [0, -5],
              scale: [1, 1.3, 0.8],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
          >
            💨
          </motion.div>
        </motion.div>
      </div>

      {/* Spark or Highlight Based on Mode */}
      <AnimatePresence>
        {isFree && (
          <motion.div
            className="absolute top-4 right-5 text-yellow-300 text-2xl pointer-events-none"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.8],
              y: [-10, -20],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            ✨
          </motion.div>
        )}
      </AnimatePresence>
    </div>

      <div className="sm:p-5 p-2 space-y-5">
        {/* Toggle Buttons */}
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              key: "free",
              label: "Free Delivery",
              icon: <FaTruck />,
              gradient: "from-emerald-500 to-green-500",
              desc: "Include cost in item price",
            },
            {
              key: "custom",
              label: "Custom Price",
              icon: <FaRupeeSign />,
              gradient: "from-blue-500 to-indigo-500",
              desc: "Charge delivery fee separately",
            },
          ].map((opt) => {
            const isActive = deliveryType === opt.key;
            return (
              <motion.button
                key={opt.key}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  formik.setFieldValue("deliveryType", opt.key);
                  formik.setFieldValue("deliveryPrice", opt.key === "free" ? 0 : "");
                  if (opt.key === "free") triggerSpark();
                }}
                className={`relative flex flex-col items-center justify-center p-4 rounded-sm border-2 font-semibold transition-all duration-200 ${
                  isActive
                    ? `text-white bg-gradient-to-r ${opt.gradient} border-transparent shadow-xl`
                    : `bg-white border-gray-300 text-gray-700 hover:bg-gray-50`
                }`}
              >
                <motion.div
                  animate={{
                    scale: isActive ? [1, 1.15, 1] : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className="text-xl flex place-items-center justify-center"
                >
{opt.key === "free" ? opt.icon : (<div className="flex place-items-center justify-center">{opt.icon} <span className="text-3xl">{formik.values.deliveryPrice}</span></div>)}


                </motion.div>
                <span className="text-base">{opt.label}</span>
                <span
                  className={`text-xs mt-1 ${
                    isActive ? "text-gray-100" : "text-gray-500"
                  }`}
                >
                  {opt.desc}
                </span>

                {/* Active Glow Border */}
                {isActive && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute sm:block hidden inset-0 rounded-sm border-4 border-white/30 pointer-events-none"
                    initial={false}
                    animate={{ opacity: [0, 1, 0.5] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
{/* ⚠️ Delivery Type Error Message */}
{formik.errors.deliveryType && (
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="text-red-500 text-sm font-medium mt-2 text-start"
  >
    {formik.errors.deliveryType.charAt(0).toUpperCase()}{formik.errors.deliveryType.slice(1,50)}!
  </motion.p>
)}

        {/* Info Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-start gap-2 text-gray-600 text-sm bg-gray-50 border border-gray-200 rounded-lg py-3"
        >
          <FaInfoCircle className="text-blue-500 mt-0.5" />
          <p>
            <strong>Free Delivery</strong> if included in price, or{" "}
            <strong>Custom Price</strong> to charge per order.
          </p>
        </motion.div>

        {/* Animated Custom Fields */}
        <AnimatePresence>
          {deliveryType === "custom" && (
  <motion.div
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -10 }}
  transition={{ duration: 0.3 }}
  className="space-y-6 border-t border-gray-200 pt-4"
>
  {/* Delivery Price */}
  <div className="relative">
    <label className="block text-gray-800 font-medium mb-1">
      Delivery Price <span className="text-gray-500 text-sm">(₹ per order)</span>
    </label>
    <div className="flex items-center gap-2">
      <FaRupeeSign className="text-gray-600" />
      <input
        type="number"
        min={0}
        placeholder="Enter delivery price"
        className={`flex-1 border rounded-sm p-3 focus:outline-none focus:ring-1 ${
          formik.touched.deliveryPrice && formik.errors.deliveryPrice
            ? "border-red-300 focus:ring-red-400"
            : "border-gray-300 focus:ring-blue-400"
        }`}
        value={formik.values.deliveryPrice || ""}
        onChange={(e) => formik.setFieldValue("deliveryPrice", e.target.value)}
        onBlur={formik.handleBlur}
      />
    </div>
    {/* ✅ Error Display */}
    {formik.touched.deliveryPrice && formik.errors.deliveryPrice && (
      <p className="text-red-500 text-[0.8rem] absolute right-1 top-19 mt-1 font-small">
        {formik.errors.deliveryPrice}
      </p>
    )}
  </div>

  {/* Free Delivery Limit */}
  <div className="relative">
    <label className="block text-gray-800 font-medium mb-1">
      Free Delivery Limit <span className="text-gray-500 text-sm">(optional)</span>
    </label>
    <div className="flex items-center gap-2 relative">
      <FaRupeeSign className="text-gray-600" />
      <input
        type="number"
        min={0}
        placeholder="Minimum cart value for free delivery"
        className={`flex-1 border relative rounded-sm p-3 focus:outline-none focus:ring-1 ${
          formik.touched.freeDeliveryLimit && formik.errors.freeDeliveryLimit
            ? "border-red-300 focus:ring-red-400"
            : "border-gray-300 focus:ring-green-400"
        }`}
        value={formik.values.freeDeliveryLimit || ""}
        onChange={(e) =>
          formik.setFieldValue("freeDeliveryLimit", e.target.value)
        }
        onBlur={formik.handleBlur}
      />
    </div>
    {/* ✅ Error Display */}
    {formik.touched.freeDeliveryLimit && formik.errors.freeDeliveryLimit && (
      <p className="text-red-500 text-sm mt-1 absolute right-5 top-10 font-small">
        {formik.errors.freeDeliveryLimit}
      </p>
    )}

    {/* Info Block */}
    {formik.values.freeDeliveryLimit > 0 && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-2 mt-2 text-sm text-gray-600 bg-green-50 border border-green-100 p-2 rounded-lg"
      >
        <FaInfoCircle className="mt-0.5 text-green-600" />
        <p>
          Customers will see:{" "}
          <em>
            “Add ₹
            {Math.max(
              0,
              formik.values.freeDeliveryLimit -
                (formik.values.cartSubTotal || 0)
            )}{" "}
            more to unlock Free Delivery”
          </em>
        </p>
      </motion.div>
    )}
  </div>
</motion.div>

          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
