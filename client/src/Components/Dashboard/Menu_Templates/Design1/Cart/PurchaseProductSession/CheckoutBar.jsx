import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";

const CheckoutBar = ({ setshowBillModal }) => {
  const { cart } = useContext(AppContext);
  const [showBar, setShowBar] = useState(false);
  const [animateBtn, setAnimateBtn] = useState(false);

  // calculate total price
  const total = cart.reduce(
    (sum, item) =>
      sum +
      (item.productType === "Clothing"
        ? Number(item.selectedSize?.offerPrice ?? item.selectedSize?.price ?? 0)
        : Number(item.offerPrice ?? item.price ?? 0)) *
        item.quantity,
    0
  );

  // check scroll position
  useEffect(() => {
    if (cart.length === 0) {
      setShowBar(false);
      return;
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollTop < 100) {
        setShowBar(false);
        return;
      }

      if (scrollTop + winHeight >= docHeight - 100) {
        setShowBar(false);
        return;
      }

      setShowBar(true);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [cart]);

  // trigger button animation when cart updates
  useEffect(() => {
    if (cart.length > 0) {
      setAnimateBtn(true);
      const timer = setTimeout(() => setAnimateBtn(false), 800);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  return (
    <AnimatePresence>
      {showBar && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="fixed bottom-0 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-500 w-full mx-auto justify-center flex place-items-center max-w-[500px]"
        >
          <div
            className="sm:rounded-full rounded-t-4xl shadow-2xl flex items-center justify-between px-6 py-3 sm:px-6 text-white border border-white/20 backdrop-blur-md"
            style={{
              backgroundColor: "rgba(128, 171, 94, 0.85)",
              width: window.innerWidth > 767 ? "420px" : "100%",
            }}
          >
            <div className="flex flex-col">
              <span className="font-semibold">{cart.length} item(s)</span>
              <span className="text-sm opacity-90">
                Total: ₹{total.toFixed(2)}
              </span>
            </div>

            <motion.button
              className="bg-white text-[#80AB5E] px-5 py-2 rounded-full font-semibold shadow hover:bg-gray-100 transition"
              animate={animateBtn ? { scale: [1, 1.1, 0.95, 1] } : { scale: 1 }}
              transition={{ duration: 0.6 }}
              onClick={() => setshowBillModal(true)}
            >
              Checkout →
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutBar;
