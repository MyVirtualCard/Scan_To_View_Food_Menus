// OverviewChart.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";


const OverviewChart = ({TotalShop,TotalCategory,TotalItems}) => {

    const data = [
  { name: "Total Stroe", value: TotalShop },
  { name: "Total Categories", value: TotalCategory},
  { name: "Total Products/Items", value: TotalItems}
];

  return (
    <div className="bg-white shadow rounded-2xl p-4 w-full">
      <h2 className="text-lg font-semibold mb-4">Overview</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barSize={60}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="value" fill="#600697" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OverviewChart;
