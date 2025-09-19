import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaLock } from "react-icons/fa";
import axios from "axios";

const OtpVerification = ({ clientId, onVerified }) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (value, index) => {
    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleSubmit = async () => {
    const finalOtp = otp.join("");
    if (finalOtp.length !== 6) return alert("Enter full OTP");

    setLoading(true);
    try {
      const res = await axios.post("/api/clientAuth/verify-otp", {
        clientId,
        otp: finalOtp,
      });
      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        onVerified?.();
      }, 1200);
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        {!success ? (
          <>
            <FaLock className="text-indigo-600 text-5xl mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              OTP Verification
            </h2>
            <p className="text-gray-500 mb-6">
              Enter the 6-digit code sent to your email
            </p>

            {/* OTP Inputs */}
            <div className="flex justify-between mb-6">
              {otp.map((digit, index) => (
                <motion.input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
                  whileFocus={{ scale: 1.1 }}
                />
              ))}
            </div>

            {/* Submit Button */}
            <motion.button
              onClick={handleSubmit}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow-md hover:bg-indigo-700 transition"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </motion.button>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex flex-col items-center"
          >
            <FaCheckCircle className="text-green-500 text-6xl mb-4" />
            <h2 className="text-xl font-bold text-green-600">
              Verified Successfully!
            </h2>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default OtpVerification;
