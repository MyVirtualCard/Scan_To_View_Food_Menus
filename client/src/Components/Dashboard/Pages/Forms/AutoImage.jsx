import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

function AutoImage({ backendUrl, formik }) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState("Generate Image");

  // auto-hide tooltip after 3s (only when not loading)
  useEffect(() => {
    if (showTooltip && !loading) {
      const timer = setTimeout(() => setShowTooltip(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip, loading]);

  const handleFetchImage = async () => {
    if (!formik.values.itemName?.trim() && !formik.values.categoryName?.trim()) {
      toast.error("⚠️ Enter product name or category first!");
      return;
    }

    try {
      setLoading(true);
      setShowTooltip(true);
      setTooltipText("Fetching... ✨");

      // cycle if already loaded
      if (images.length > 0) {
        const nextIndex = (index + 1) % images.length;
        formik.setFieldValue("ImageAddress", images[nextIndex]);
        setIndex(nextIndex);
        toast.success("Image updated ✨");
        setShowTooltip(false);
        setTooltipText("Generate Image");
        return;
      }

      // fetch new images
      const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
        query: formik.values.itemName || formik.values.categoryName,
      });

      if (res.data.imageUrls && res.data.imageUrls.length > 0) {
        setImages(res.data.imageUrls);
        setIndex(0);
        formik.setFieldValue("ImageAddress", res.data.imageUrls[0]);
        toast.success("Image auto-filled ✨");
      } else {
        toast.error("No image found!");
      }

      setShowTooltip(false);
      setTooltipText("Generate Image");
    } catch (err) {
      console.error("Image fetch error:", err);
      toast.error("❌ Image fetch failed!");
      setTooltipText("Generate Image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => !loading && setShowTooltip(true)}
      onMouseLeave={() => !loading && setShowTooltip(false)}
    >
      <motion.button
        type="button"
        onClick={handleFetchImage}
        disabled={loading}
        className={`p-2 rounded-full text-white shadow-md ${
          loading ? "bg-green-500 cursor-wait" : "bg-green-600 hover:bg-green-600"
        }`}
        animate={
          !loading
            ? {
                boxShadow: [
                  "0 0 6px #22c55e",
                  "0 0 18px #22c55e",
                  "0 0 6px #22c55e",
                ],
              }
            : {}
        }
        transition={
          !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
        }
      >
        {!loading ? (
          <motion.span
            className="inline-flex"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              animate={{ scaleY: [1, 0.7, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                times: [0, 0.05, 0.1],
              }}
              style={{ display: "inline-block", transformOrigin: "center" }}
            >
              🖼️
            </motion.span>
          </motion.span>
        ) : (
          <motion.span
            animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          >
            ✨
          </motion.span>
        )}
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              boxShadow: "0 0 10px #22c55e",
            }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
function UpdateAutoImage({ backendUrl, Updateformik }) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState("Generate Image");

  // auto-hide tooltip after 3s (only when not loading)
  useEffect(() => {
    if (showTooltip && !loading) {
      const timer = setTimeout(() => setShowTooltip(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip, loading]);

  const handleFetchImage = async () => {
    if (!Updateformik.values.itemName?.trim() && !Updateformik.values.categoryName?.trim()) {
      toast.error("⚠️ Enter product name or category first!");
      return;
    }

    try {
      setLoading(true);
      setShowTooltip(true);
      setTooltipText("Fetching... ✨");

      // cycle if already loaded
      if (images.length > 0) {
        const nextIndex = (index + 1) % images.length;
        Updateformik.setFieldValue("ImageAddress", images[nextIndex]);
        setIndex(nextIndex);
        toast.success("Image updated ✨");
        setShowTooltip(false);
        setTooltipText("Generate Image");
        return;
      }

      // fetch new images
      const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
        query: Updateformik.values.itemName || Updateformik.values.categoryName,
      });

      if (res.data.imageUrls && res.data.imageUrls.length > 0) {
        setImages(res.data.imageUrls);
        setIndex(0);
        Updateformik.setFieldValue("ImageAddress", res.data.imageUrls[0]);
        toast.success("Image auto-filled ✨");
      } else {
        toast.error("No image found!");
      }

      setShowTooltip(false);
      setTooltipText("Generate Image");
    } catch (err) {
      console.error("Image fetch error:", err);
      toast.error("❌ Image fetch failed!");
      setTooltipText("Generate Image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => !loading && setShowTooltip(true)}
      onMouseLeave={() => !loading && setShowTooltip(false)}
    >
      <motion.button
        type="button"
        onClick={handleFetchImage}
        disabled={loading}
        className={`p-2 rounded-full text-white shadow-md ${
          loading ? "bg-green-500 cursor-wait" : "bg-green-600 hover:bg-green-600"
        }`}
        animate={
          !loading
            ? {
                boxShadow: [
                  "0 0 6px #22c55e",
                  "0 0 18px #22c55e",
                  "0 0 6px #22c55e",
                ],
              }
            : {}
        }
        transition={
          !loading ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}
        }
      >
        {!loading ? (
          <motion.span
            className="inline-flex"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              animate={{ scaleY: [1, 0.7, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                times: [0, 0.05, 0.1],
              }}
              style={{ display: "inline-block", transformOrigin: "center" }}
            >
              🖼️
            </motion.span>
          </motion.span>
        ) : (
          <motion.span
            animate={{ rotate: [0, 25, -25, 0], scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          >
            ✨
          </motion.span>
        )}
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              boxShadow: "0 0 10px #22c55e",
            }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-10 right-0 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}



export {AutoImage,UpdateAutoImage}