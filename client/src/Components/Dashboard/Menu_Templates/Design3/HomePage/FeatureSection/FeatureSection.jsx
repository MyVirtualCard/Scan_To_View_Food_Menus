import React from "react";
import { motion } from "framer-motion";
import { Truck, RotateCcw, Lock, Headphones, PackageSearch } from "lucide-react";

const features = [
      {
    icon: <Lock size={60} strokeWidth={1.5} />,
    title: "Secure Payments",
    underlineColor: "bg-blue-200",
  },
  {
    icon: <Headphones size={60} strokeWidth={1.5} />,
    title: "Customer Support",
    underlineColor: "bg-yellow-200",
  },
  {
    icon: <Truck size={60} strokeWidth={1.5} />,
    title: "Free Shipping",
    underlineColor: "bg-yellow-400",
  },
 {
  icon: <PackageSearch size={60} strokeWidth={1.5} />,
  title: "Track Your Order Easily",
  underlineColor: "bg-red-300",
},


];

export default function FeatureSection() {
  return (
    <div className="w-full py-16 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto flex flex-wrap justify-between gap-10"
      >
        {features.map((item, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center text-center w-[220px] cursor-pointer"
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              {item.icon}
            </motion.div>

            <div className="text-lg font-semibold mt-3">{item.title}</div>

            <div
              className={`h-[3px] w-20 mt-1 rounded-full ${item.underlineColor}`}
            ></div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
