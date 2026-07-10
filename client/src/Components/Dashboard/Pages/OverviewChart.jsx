import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
} from "recharts";
import { Store, Grid, Package } from "lucide-react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const OverviewChart = ({ TotalShop, TotalCategory, TotalItems }) => {
  const data = [
    { name: "Stores", value: TotalShop, icon: <Store size={20} className="text-purple-500" /> },
    { name: "Categories", value: TotalCategory, icon: <Grid size={20} className="text-pink-500" /> },
    { name: "Products", value: TotalItems, icon: <Package size={20} className="text-green-500" /> },
  ];

  return (
    <motion.div
      className="bg-white p-0 sm:p-4 w-full rounded-sm shadow-sm w-full"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3  bg-gradient-to-r from-[#35A853] to-[#289144] rounded-full shadow-md">
          <Store size={20} className="text-white" />
        </div>
        <h2 className="text-lg sm:text-2xl font-extrabold text-gray-800 tracking-tight">
          Overview
        </h2>
      </div>

      {/* Chart */}
      <div className="h-[220px] sm:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barSize={window.innerWidth < 640 ? 20 : 50} // Smaller bars on mobile
          >
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#289144" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#35A853" stopOpacity={0.75} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{
                fontSize: window.innerWidth < 640 ? 11 : 13,
                fill: "#c5f7d5",
                fontWeight: 600,
              }}
            />
           
            <YAxis
              allowDecimals={false}
              tick={{
                fontSize: window.innerWidth < 640 ? 10 : 12,
                fill: "#c5f7d5",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                border: "none",
              }}
            />
            <Bar dataKey="value" fill="url(#barGradient)" radius={[10, 10, 0, 0]}>
              <LabelList
                dataKey="value"
                position="top"
                content={({ x, y, value }) => (
                  <text
                    x={x + 15}
                    y={y - 8}
                    fill="#c5f7d5"
                    textAnchor="middle"
                    fontSize={window.innerWidth < 640 ? 11 : 13}
                    fontWeight="bold"
                  >
                    <CountUp end={value} duration={1.5} separator="," />
                  </text>
                )}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-4 sm:gap-6 mt-0">
        {data.map((item, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-3 sm:p-5 rounded-xl shadow-sm hover:shadow-md transform hover:scale-105 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
          >
            <div className="mb-1 sm:mb-2">{item.icon}</div>
            <span className="text-base sm:text-xl font-extrabold text-gray-800">
              <CountUp end={item.value} duration={1.5} separator="," />
            </span>
            <span className="text-xs sm:text-sm text-gray-500 mt-0.5">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default OverviewChart;
