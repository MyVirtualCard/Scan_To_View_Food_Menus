import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const OrdersOverview = () => {
  // Example live data (you can fetch from API)
  const data = [
    { name: "Mon", orders: 5 },
    { name: "Tue", orders: 8 },
    { name: "Wed", orders: 3 },
    { name: "Thu", orders: 10 },
    { name: "Fri", orders: 6 },
    { name: "Sat", orders: 12 },
    { name: "Sun", orders: 7 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white shadow-md rounded-2xl p-6"
    >
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Orders Overview
      </h2>

      {/* Responsive Animated Bar Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Bar
              dataKey="orders"
              fill="#6366F1"
              barSize={40}
              animationDuration={1500}
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default OrdersOverview;
