import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollToTopButton({mobileNavbarStyle}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="
            fixed bottom-2 right-2 sm:right-2 z-[800]
            sm:w-11 sm:h-11 w-9 h-9
            rounded-full
            bg-gray-800 text-white
            flex items-center justify-center
            shadow-lg
            hover:bg-gray-900
            hover:scale-105
            active:scale-95
            transition-all
          "
        style={{
    background: `${mobileNavbarStyle?.backgroundColor || "#ffffff"}`,
    color:`${mobileNavbarStyle?.color || '#000'}`
  }}
        >
          <ChevronUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
