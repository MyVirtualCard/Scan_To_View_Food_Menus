import React, { useEffect, useState, useRef } from "react";
import Lottie from "lottie-react";
import loaderAnime from "../../../../../assets/Lottie_Animation/Shopping Cart Loader.json";
import { motion, AnimatePresence } from "framer-motion";
import "./TemplateLoader.scss";

const messages = [
  "Loading products",
  "Syncing prices & offers",
  "Checking delivery availability",
  "Securing payment options",
  "Finalizing your storefront",
];

const statusSteps = [
  { label: "Products", doneAt: 20 },
  { label: "Pricing", doneAt: 40 },
  { label: "Delivery", doneAt: 60 },
  { label: "Payments", doneAt: 80 },
  { label: "Ready", doneAt: 100 },
];

const TemplateLoader = ({ templateLoading, externalProgress = 0 }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const timerRef = useRef(null);
  const progressRef = useRef(0);

  /* ---------------- Message rotation ---------------- */
  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2200);

    return () => clearInterval(msgInterval);
  }, []);

  /* ---------------- Progress logic ---------------- */
  useEffect(() => {
    clearInterval(timerRef.current);

    if (!templateLoading) {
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

    timerRef.current = setInterval(() => {
      const target = Math.max(externalProgress, 90);
      const diff = target - progressRef.current;
      const inc = Math.min(diff, Math.random() * 0.6 + 0.6);

      progressRef.current = Math.min(progressRef.current + inc, target);
      setProgress(progressRef.current);
    }, 45);

    return () => clearInterval(timerRef.current);
  }, [templateLoading, externalProgress]);

  /* ---------------- Render ---------------- */
  return (
    <AnimatePresence>
      {progress <= 100 && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center
                     bg-gradient-to-br from-gray-50 via-white to-gray-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* CARD */}
          <motion.div
            className="flex flex-col items-center w-[90%] max-w-lg
                       p-6 sm:p-8 rounded-2xl bg-white "
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            {/* LOTTIE */}
            <Lottie
              animationData={loaderAnime}
              loop
              autoplay
              className="w-56 sm:w-64"
            />

            {/* MESSAGE */}
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                className="mt-2 text-gray-800 font-semibold text-sm sm:text-base"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                {messages[messageIndex]}
              </motion.p>
            </AnimatePresence>

            {/* STATUS CHIPS */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {statusSteps.map((step) => {
                const active = progress >= step.doneAt;
                return (
                  <span
                    key={step.label}
                    className={`px-3 py-1 text-xs rounded-full font-medium
                      ${
                        active
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-400"
                      }`}
                  >
                    {step.label}
                  </span>
                );
              })}
            </div>

            {/* PROGRESS BAR */}
<div className="flex gap-2 mt-5 w-full">
  {statusSteps.map((step) => {
    const active = progress >= step.doneAt;
    return (
      <motion.div
        key={step.label}
        className={`flex-1 h-2 rounded-full
          ${active ? "bg-indigo-600" : "bg-gray-200"}`}
        initial={false}
        animate={{ opacity: active ? 1 : 0.4 }}
        transition={{ duration: 0.3 }}
      />
    );
  })}
</div>


            {/* PERCENT */}
            <small className="mt-3 text-xs text-gray-500 font-medium">
              Preparing store · {Math.floor(progress)}%
            </small>

            {/* TRUST */}
            <p className="mt-4 text-[11px] text-gray-400 text-center">
              Secure payments • Verified sellers • Fast delivery
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TemplateLoader;
