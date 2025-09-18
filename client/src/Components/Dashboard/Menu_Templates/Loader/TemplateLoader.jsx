import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../../assets/Lottie_Animation/Cute Bird Flapping Animation.json";
import "./TemplateLoader.scss";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "Preparing your shop",
  "Fetching the best deals",
  "Almost ready for you!",
  "Get ready for shopping 🛒",
];

const TemplateLoader = ({ templateLoading }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Cycle messages
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Fake progress (until API done)
  useEffect(() => {
    if (!templateLoading) {
      // Once fetch done, animate to 100
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 90) {
          return prev + Math.floor(Math.random() * 5 + 1); // 1–5% boost
        }
        return prev;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [templateLoading]);

  return (
    <motion.div
      className="template_loader z-50 fixed inset-0 flex items-center justify-center bg-gradient-to-br from-white to-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="loader_anime flex flex-col items-center w-4/5 max-w-md">
        {/* Bird Animation */}
        <Lottie
          animationData={loaderAnime}
          background="transparent"
          speed="1"
          style={window.innerWidth > 776 ? { width: "280px" } : { width: "65%" }}
          loop
          autoplay
        />

        {/* Messages */}
        <AnimatePresence mode="wait">
          <motion.small
            key={messageIndex}
            className="loader-text text-gray-700 font-medium mt-4 text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {messages[messageIndex]}
            <span className="dots ml-1"></span>
          </motion.small>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="progress-container w-full mt-5 h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="progress-bar h-full bg-gradient-to-r from-blue-400 to-blue-600"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut", duration: 0.5 }}
          />
        </div>

        <small className="mt-2 text-sm text-gray-500">{progress}%</small>
      </div>
    </motion.div>
  );
};

export default TemplateLoader;
