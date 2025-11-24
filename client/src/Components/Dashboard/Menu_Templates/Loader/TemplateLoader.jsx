import React, { useEffect, useState, useRef } from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../../assets/Lottie_Animation/Shopping cart.json";
import { motion, AnimatePresence } from "framer-motion";
import "./TemplateLoader.scss";

const messages = [
  "Preparing your shop",
  "Fetching the best deals",
  "Almost ready for you!",
  "Get ready for shopping 🛒",
];

const TemplateLoader = ({ templateLoading, externalProgress = 0 }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const timerRef = useRef(null);
  const progressRef = useRef(0);

  // Rotate messages every 2.2 seconds
  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2200);
    return () => clearInterval(msgInterval);
  }, []);

  // Ultra-smooth progress mechanism
  useEffect(() => {
    if (!templateLoading) {
      // When loading ends → smooth finish to 100
      timerRef.current = setInterval(() => {
        progressRef.current += 1.2;
        if (progressRef.current >= 100) {
          progressRef.current = 100;
          clearInterval(timerRef.current);
        }
        setProgress(progressRef.current);
      }, 25);
      return () => clearInterval(timerRef.current);
    }

    // Smooth controlled increment
    timerRef.current = setInterval(() => {
      const target = Math.max(externalProgress, 90); // Never stuck < 90
      const diff = target - progressRef.current;

      // Smooth 0.6% - 1.2% increment
      const inc = Math.min(diff, Math.random() * 0.6 + 0.6);

      progressRef.current = Math.min(progressRef.current + inc, target);
      setProgress(progressRef.current);
    }, 45);

    return () => clearInterval(timerRef.current);
  }, [templateLoading, externalProgress]);

  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          className="template_loader fixed inset-0 z-50 flex items-center justify-center bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Card */}
          <motion.div
            className="loader_card flex flex-col items-center w-4/5 max-w-md p-6"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Lottie */}
            <div>
              <Lottie animationData={loaderAnime} loop autoplay className="w-[100%] h-[70%] sm:w-100 sm:h-100" />
            </div>

            {/* Message */}
            <AnimatePresence mode="wait">
              <motion.small
                key={messageIndex}
                className="loader-text text-gray-700 font-medium mt-0 sm:text-lg text-sm"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                {messages[messageIndex]} <span className="dots">...</span>
              </motion.small>
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="progress-container w-[70%] mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="progress-bar h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </div>

            <small className="mt-3 text-sm text-gray-500 font-medium">
              {Math.floor(progress)}%
            </small>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TemplateLoader;
