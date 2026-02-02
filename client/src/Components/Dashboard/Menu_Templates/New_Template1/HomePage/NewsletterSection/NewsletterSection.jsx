import React from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import FeatureSection from "../FeatureSection/FeatureSection";

export default function NewsletterSection() {
  return (
    <section className="w-full bg-white py-5 px-4">
      <FeatureSection/>
      <div className="max-w-4xl mx-auto text-center py-10">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-gray-900 tracking-tight"
        >
          Join Our Newsletter
          <div className="h-1.5 w-40 bg-gradient-to-r from-yellow-300 to-orange-400 mx-auto mt-3 rounded-full"></div>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="text-gray-600 mt-6 text-lg leading-relaxed"
        >
          Subscribe and be the first to know about  
          <span className="font-semibold text-gray-800"> exclusive deals</span>,  
          new arrivals, and limited-time offers.
        </motion.p>

        {/* Email Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          viewport={{ once: true }}
          className="flex mt-10 shadow-lg rounded-lg overflow-hidden max-w-2xl mx-auto bg-white"
        >
          <div className="px-4 bg-gray-100 flex items-center">
            <Mail size={22} className="text-gray-500" />
          </div>

          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-5 py-4 text-gray-700 focus:outline-none"
          />

          <button className="px-10 py-4 bg-black text-white font-semibold tracking-wider hover:bg-gray-800 transition-all duration-300">
            SUBSCRIBE
          </button>
        </motion.div>

        {/* Bottom Benefit Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-gray-500 mt-6 text-sm"
        >
          Join 100+ shoppers already getting amazing discounts.
        </motion.p>
      </div>
    </section>
  );
}
