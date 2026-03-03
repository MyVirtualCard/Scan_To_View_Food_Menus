import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaClipboardCheck,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";

const StatusStepper = ({ status }) => {
  const steps = [
    { label: "Pending", icon: <FaClipboardList /> },
    { label: "Confirmed", icon: <FaClipboardCheck /> },
    { label: "Shipped", icon: <FaTruck /> },
    { label: "Delivered", icon: <FaCheckCircle /> },
  ];

  const normalizeStatus = (status) => {
    const map = {
      paid: "Confirmed",
      pending: "Pending",
      confirmed: "Confirmed",
      shipped: "Shipped",
      delivered: "Delivered",
    };

    return map[status?.toLowerCase()] || "Pending";
  };

  const currentStep = steps.findIndex(
    (s) => s.label === normalizeStatus(status)
  );

  const progressPercentage =
    currentStep <= 0
      ? 0
      : (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="w-full sm:px-4 py-1 sm:py-6">

      {/* Progress Line */}
      <div className="relative mb-10">
        <div className="h-2 bg-gray-200 rounded-full">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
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
              animate: { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] },
              transition: { repeat: Infinity, duration: 2 },
            }
          : { animate: { scale: 1 }, transition: { duration: 0.5 } };

        const bgColor = isActive ? "bg-blue-600" : "bg-gray-200";
        const textColor = isActive ? "text-white" : "text-gray-400";
        const borderColor = isActive ? "border-blue-600" : "border-gray-300";
            return (
              <div key={index} className="flex flex-col items-center relative">

                {/* Icon */}
          
     <motion.div
              {...iconAnimation}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border-2 text-lg z-10 ${bgColor} ${textColor} ${borderColor}`}
            >
              {step.icon}
            </motion.div>
        

                {/* Label */}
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

      {/* Status Note */}
      <div className="text-center pt-6">
        <p className="text-sm font-semibold text-gray-700">
          Current Status:{" "}
          <span className="text-blue-600">
            {normalizeStatus(status)}
          </span>
        </p>

        <p className="text-xs text-gray-500 mt-1">
          {currentStep === 0 && "We have received your order and are verifying it."}
          {currentStep === 1 && "Your order has been confirmed and is being prepared."}
          {currentStep === 2 && "Your package is on the way."}
          {currentStep === 3 && "Order delivered successfully. Enjoy!"}
        </p>
      </div>
    </div>
  );
};

export default StatusStepper;