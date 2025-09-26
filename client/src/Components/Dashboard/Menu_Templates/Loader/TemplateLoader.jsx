import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import loaderAnime1 from "../../../../assets/Lottie_Animation/TempLoader2.json";
import loaderAnime2 from "../../../../assets/Lottie_Animation/TempLoader1.json";
import loaderAnime3 from "../../../../assets/Lottie_Animation/TempLoader4.json";
import { motion, AnimatePresence } from "framer-motion";
import "./TemplateLoader.scss";

const animations = [loaderAnime1, loaderAnime3, loaderAnime2];
const messages = [
  "Preparing your shop",
  "Fetching the best deals",
  "Almost ready for you!",
  "Get ready for shopping 🛒",
];

const TemplateLoader = ({ templateLoading }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [animeIndex, setAnimeIndex] = useState(0);
  const [lottieSpeed, setLottieSpeed] = useState(1); // Speed state

  // Cycle messages
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Cycle Lottie animations and control speed
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimeIndex((prev) => (prev + 1) % animations.length);
      // Optional: Randomize speed each time animation changes
      setLottieSpeed(Math.random() * 1.5 + 0.5); // 0.5x - 2x
    }, 3000); // change every 3s
    return () => clearInterval(interval);
  }, []);

  // Fake progress
  useEffect(() => {
    let interval;
    if (templateLoading) {
      interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + Math.floor(Math.random() * 5 + 1), 90));
      }, 400);
    } else {
      const step = () => {
        setProgress((prev) => Math.min(prev + 2, 100));
      };
      interval = setInterval(() => {
        step();
        if (progress >= 100) clearInterval(interval);
      }, 30);
    }
    return () => clearInterval(interval);
  }, [templateLoading, progress]);

  return (
    <motion.div
      className="template_loader fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-white to-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="status"
      aria-busy="true"
    >
      <div className="loader_anime flex flex-col items-center w-4/5 max-w-md">
        {/* Lottie Animation */}
        <Lottie
          animationData={animations[animeIndex]}
          background="transparent"
          speed={lottieSpeed} // controlled speed
          className="w-64 sm:w-72 md:w-80"
          loop
          autoplay
        />

        {/* Messages */}
        <AnimatePresence mode="wait">
          <motion.small
            key={messageIndex}
            className="loader-text text-gray-700 font-medium mt-4 text-lg flex items-center"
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
            transition={{ ease: "easeInOut", duration: 0.3 }}
          />
        </div>

        <small className="mt-2 text-sm text-gray-500">{progress}%</small>
      </div>
    </motion.div>
  );
};

export default TemplateLoader;
