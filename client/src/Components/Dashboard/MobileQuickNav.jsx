import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";

const MobileQuickNav = ({ menuItems, paths, visible, setVisible }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lastY = useRef(window.scrollY); // ✅ keep scroll position stable across renders
  const [activeIndex, setActiveIndex] = React.useState(0);

  // 🔹 Sync menuIndex when URL changes
  useEffect(() => {
    const currentPath = location.pathname.toLowerCase();
    const foundIndex = paths.findIndex((p) => currentPath.includes(p.toLowerCase()));
    if (foundIndex !== -1) setActiveIndex(foundIndex);
  }, [location.pathname]);

  // 🔹 Scroll hide/show logic (with stable ref)
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Hide when scrolling down past threshold
      if (currentY > lastY.current && currentY > 100) {
        if (visible) setVisible(false);
      }
      // Show when scrolling up
      else if (currentY < lastY.current - 10) {
        if (!visible) setVisible(true);
      }

      // Hide at bottom
      if (window.innerHeight + currentY >= document.body.scrollHeight - 5) {
        if (visible) setVisible(false);
      }

      lastY.current = currentY;
    };

    // ✅ Use passive listener for better scroll performance
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visible, setVisible]);

  // 🔹 Navigation logic
  const handleMenuChange = (direction) => {
    setActiveIndex((prev) => {
      const newIndex =
        direction === "next"
          ? Math.min(prev + 1, menuItems.length - 1)
          : Math.max(prev - 1, 0);
      navigate(`/client/${paths[newIndex]}`);
      return newIndex;
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-nav"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="fixed bottom-0 left-0 z-[30]  right-0 sm:hidden max-w-[100%] mx-auto"
        >
          <div className="flex items-center justify-between   bg-gradient-to-r from-[#adf8c4] to-[#9de2ad]  text-black px-3 py-3 shadow-xl rounded-t-[2rem] backdrop-blur-md border-t border-white/10">
            {/* Left Arrow */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              disabled={activeIndex === 0}
              onClick={() => handleMenuChange("prev")}
              className={`p-2 rounded-full bg-white/20 ${
                activeIndex === 0
                  ? "opacity-40 cursor-not-allowed"
                  : "hover:bg-white/30"
              } transition`}
            >
              <motion.span
                initial={{ x: -4, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-lg font-bold"
              >
                <BiLeftArrow/>
              </motion.span>
            </motion.button>

            {/* Middle Label */}
            <motion.div
              key={menuItems[activeIndex]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="text-md font-semibold uppercase tracking-wide text-center"
            >
              <motion.span
                animate={{ backgroundPositionX: "100%" }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="bg-gradient-to-r from-black via-gray-600 to-black bg-[length:200%_200%] bg-clip-text text-transparent font-semibold"
              >
                {menuItems[activeIndex]}
              </motion.span>
            </motion.div>

            {/* Right Arrow */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              disabled={activeIndex === menuItems.length - 1}
              onClick={() => handleMenuChange("next")}
              className={`p-2 rounded-full bg-white/20 ${
                activeIndex === menuItems.length - 1
                  ? "opacity-40 cursor-not-allowed"
                  : "hover:bg-white/30"
              } transition`}
            >
              <motion.span
                initial={{ x: 4, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-lg font-bold"
              >      <BiRightArrow/>
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileQuickNav;
