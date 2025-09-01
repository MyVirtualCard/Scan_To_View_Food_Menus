import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCrown } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function OfflineSubscriptionModal({ isOpen, onClose, userId }) {
  const [formData, setFormData] = useState({
    planName: "",
    basePrice: "",
    gst: "",
    amount: "",
    duration: "",
    referenceId: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (e.target.name === "basePrice") {
      const base = parseFloat(e.target.value) || 0;
      const gst = (base * 0.18).toFixed(2);
      setFormData((prev) => ({
        ...prev,
        gst,
        amount: (base + parseFloat(gst)).toFixed(2),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post("/api/subscription/offline", {
        ...formData,
        userId,
      });

      if (res.data.success) {
        toast.success("✅ Offline subscription created successfully!");
        onClose();
      } else {
        toast.error(res.data.message || "Failed to create subscription");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error while creating subscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
            >
              <MdClose size={24} />
            </button>

            {/* Title */}
            <div className="flex items-center gap-2 mb-6">
              <FaCrown className="text-yellow-400 text-2xl" />
              <h2 className="text-xl font-bold text-gray-800">
                Create Offline Subscription
              </h2>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-600 mb-1">Plan Name</label>
                <input
                  type="text"
                  name="planName"
                  value={formData.planName}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring focus:ring-indigo-300"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 mb-1">Base Price (₹)</label>
                  <input
                    type="number"
                    name="basePrice"
                    value={formData.basePrice}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-2 focus:ring focus:ring-indigo-300"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-1">GST (18%)</label>
                  <input
                    type="text"
                    name="gst"
                    value={formData.gst}
                    readOnly
                    className="w-full border rounded-lg p-2 bg-gray-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Total Amount (₹)</label>
                <input
                  type="text"
                  name="amount"
                  value={formData.amount}
                  readOnly
                  className="w-full border rounded-lg p-2 bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Duration (months)</label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring focus:ring-indigo-300"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">
                  Reference ID (optional)
                </label>
                <input
                  type="text"
                  name="referenceId"
                  value={formData.referenceId}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring focus:ring-indigo-300"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileTap={{ scale: 0.95 }}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:opacity-90 transition"
              >
                {loading ? "Processing..." : "Create Subscription"}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
