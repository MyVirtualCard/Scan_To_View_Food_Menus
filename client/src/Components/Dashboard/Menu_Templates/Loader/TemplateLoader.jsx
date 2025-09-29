import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../../assets/Lottie_Animation/TempLoader2.json"; 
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

  // Cycle messages
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Sync progress with external fetching
  useEffect(() => {
    if (templateLoading) {
      setProgress((prev) =>
        Math.min(prev + Math.floor(Math.random() * 5 + 1), externalProgress || 90)
      );
    } else {
      // Push progress smoothly to 100
      const finish = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(finish);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(finish);
    }
  }, [templateLoading, externalProgress]);

  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          className="template_loader fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-gray-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          role="status"
          aria-busy="true"
        >
          <div className="loader_card flex flex-col items-center w-4/5 max-w-md p-6 bg-white">
            {/* Lottie Animation */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Lottie
                animationData={loaderAnime}
                loop
                autoplay
                className="w-64 sm:w-72 md:w-80"
              />
            </motion.div>

            {/* Messages */}
            <AnimatePresence mode="wait">
              <motion.small
                key={messageIndex}
                className="loader-text text-gray-700 font-medium mt-4 text-lg flex items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                aria-live="polite"
              >
                {messages[messageIndex]}
                <span className="dots ml-1">...</span>
              </motion.small>
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="progress-container w-full mt-6 h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="progress-bar h-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut", duration: 0.3 }}
              />
            </div>

            <small className="mt-3 text-sm text-gray-500 font-medium">
              {progress}%
            </small>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TemplateLoader;
