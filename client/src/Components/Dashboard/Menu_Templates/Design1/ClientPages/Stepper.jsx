import {
  FaClipboardList,
  FaClipboardCheck,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";
import { motion } from "framer-motion";

export const StatusStepper = ({ status }) => {
  const steps = [
    { label: "Pending", icon: <FaClipboardList /> },
    { label: "Confirmed", icon: <FaClipboardCheck /> },
    { label: "Shipped", icon: <FaTruck /> },
    { label: "Delivered", icon: <FaCheckCircle /> },
  ];

  const currentStep = steps.findIndex((s) => s.label === status);

  return (
    <div className="flex items-center justify-between mt-4 relative px-4">
      {steps.map((step, index) => {
        const isActive = index <= currentStep;
        const isCurrent = index === currentStep;

        // Icon animation: subtle scale & rotation for current step
        const iconAnimation = isCurrent
          ? {
              animate: { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] },
              transition: { repeat: Infinity, duration: 2 },
            }
          : { animate: { scale: 1 }, transition: { duration: 0.5 } };

        const bgColor = isActive ? "bg-blue-600" : "bg-gray-200";
        const textColor = isActive ? "text-white" : "text-gray-400";
        const borderColor = isActive ? "border-blue-600" : "border-gray-300";

        // Determine if progress line should move
        const shouldAnimateLine =
          index < currentStep && ["Confirmed", "Shipped", "Delivered"].includes(status);

        return (
          <div key={index} className="flex-1 flex flex-col items-center relative">
            <motion.div
              {...iconAnimation}
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2 text-lg z-10 ${bgColor} ${textColor} ${borderColor}`}
            >
              {step.icon}
            </motion.div>

            <p
              className={`mt-1 text-xs font-medium ${
                isActive ? "text-blue-600" : "text-gray-400"
              }`}
            >
              {step.label}
            </p>

            {/* Animated Progress Line */}
            {index < steps.length - 1 && (
              <div className="absolute top-5 right-[-50%] w-full h-1 overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: shouldAnimateLine ? "0%" : "-100%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className={`h-1 w-full rounded-full bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400`}
                >
                  {/* Pulse glow effect */}
                  {shouldAnimateLine && (
                    <motion.div
                      className="absolute top-0 left-0 h-1 w-full bg-blue-400 rounded-full blur-md opacity-50"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    />
                  )}
                </motion.div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
