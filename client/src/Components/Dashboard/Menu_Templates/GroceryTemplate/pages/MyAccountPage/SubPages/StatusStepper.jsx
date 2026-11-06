import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaClipboardCheck,
  FaTruck,
  FaShippingFast,
  FaCheckCircle,
} from "react-icons/fa";

const StatusStepper = ({ status }) => {

  const steps = [
    { key: "pending", label: "Pending", icon: <FaClipboardList /> },
    { key: "confirmed", label: "Confirmed", icon: <FaClipboardCheck /> },
    { key: "shipped", label: "Shipped", icon: <FaTruck /> },
    { key: "out_for_delivery", label: "Out for Delivery", icon: <FaShippingFast /> },
    { key: "delivered", label: "Delivered", icon: <FaCheckCircle /> },
  ];

  const currentStep = steps.findIndex(
    (step) => step.key === status?.toLowerCase()
  );

  const progressPercentage =
    currentStep <= 0
      ? 0
      : (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="w-full sm:px-4 py-3 sm:py-6">

      {/* Progress Line */}
      <div className="relative mb-10">

        <div className="h-2 bg-gray-200 rounded-full">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
          />
        </div>

        {/* Steps */}
        <div className="absolute top-[-18px] left-0 w-full flex justify-between">

          {steps.map((step, index) => {

            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const isActive = index <= currentStep;

            const iconAnimation = isCurrent
              ? {
                  animate: { scale: [1, 1.2, 1] },
                  transition: { repeat: Infinity, duration: 1.5 },
                }
              : { animate: { scale: 1 } };

            return (
              <div key={step.key} className="flex flex-col items-center relative">

                <motion.div
                  {...iconAnimation}
                  className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border-2 text-lg z-2
                    ${
                      isActive
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-200 text-gray-400 border-gray-300"
                    }
                  `}
                >
                  {step.icon}
                </motion.div>

                <p
                  className={`mt-1 text-xs font-semibold
                    ${
                      isCompleted
                        ? "text-green-600"
                        : isCurrent
                        ? "text-blue-600"
                        : "text-gray-400"
                    }
                  `}
                >
                  {step.label}
                </p>

              </div>
            );
          })}
        </div>
      </div>

      {/* Status Description */}

      <div className="text-center pt-4">

        <p className="text-sm font-semibold text-gray-700">
          Current Status:
          <span className="text-blue-600 ml-1">
            {steps[currentStep]?.label || "Pending"}
          </span>
        </p>

        <p className="text-xs text-gray-500 mt-1">

          {status === "pending" &&
            "We received your order and are processing it."}

          {status === "confirmed" &&
            "Your order has been confirmed and is being prepared."}

          {status === "shipped" &&
            "Your order has been shipped from the warehouse."}

          {status === "out_for_delivery" &&
            "Your order is out for delivery. Please keep your OTP ready."}

          {status === "delivered" &&
            "Order delivered successfully. Thank you for shopping with us."}

        </p>

      </div>
    </div>
  );
};

export default StatusStepper;