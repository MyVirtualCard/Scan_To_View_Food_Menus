// OverviewChart.jsx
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
import { Store, Grid, Package } from "lucide-react"; // Icons
import CountUp from "react-countup"; // Animated numbers

const OverviewChart = ({ TotalShop, TotalCategory, TotalItems }) => {
  const data = [
    { name: "Stores", value: TotalShop, icon: <Store size={20} className="text-purple-500" /> },
    { name: "Categories", value: TotalCategory, icon: <Grid size={20} className="text-pink-500" /> },
    { name: "Products", value: TotalItems, icon: <Package size={20} className="text-green-500" /> },
  ];

  return (
    <div className="bg-white shadow-xl rounded-2xl p-0 w-full">
      {/* Header with Icon */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full shadow-md">
          <Store size={20} className="text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Overview</h2>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barSize={50}>
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#9333ea" stopOpacity={0.75} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#374151" }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#374151" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              border: "none",
            }}
          />
          <Bar
            dataKey="value"
            fill="url(#barGradient)"
            radius={[10, 10, 0, 0]}
            animationDuration={1200}
          >
            {/* Animated Value Labels */}
            <LabelList
              dataKey="value"
              position="top"
              content={({ x, y, value }) => (
                <text
                  x={x + 25}
                  y={y - 10}
                  fill="#4b5563"
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight="bold"
                >
                  <CountUp end={value} duration={1.5} />
                </text>
              )}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Stats with Icons */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition duration-300"
          >
            <div className="mb-2">{item.icon}</div>
            <span className="text-lg font-bold text-gray-800">
              <CountUp end={item.value} duration={1.5} />
            </span>
            <span className="text-sm text-gray-500">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverviewChart;
