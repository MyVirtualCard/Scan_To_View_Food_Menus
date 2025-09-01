import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#7e22ce", "#22c55e", "#3b82f6"];

const OverviewChart = ({status,dashboardData }) => {
  // Bar chart data
  const barData = [
    { name: "Users", value: status?.users?.total || 0 },
    { name: "Monthly Pack", value: status?.distribution?.monthly || 0 },
    { name: "Yearly Pack", value: status?.distribution?.yearly || 0 },
    { name: "Shops", value: status?.shops?.total || 0 },
  ];

  // Pie chart data
  const pieData = [
    { name: "Monthly Pack", value:  status?.distribution?.monthly || 0 },
    { name: "Yearly Pack", value: status?.distribution?.yearly || 0 },
  ];

  return (
    <div className="charts_container">
      {/* Bar Chart */}
      <div className="chart_box">

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#7e22ce" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="chart_box">
        <h4 className="chart_title">🥧 Subscription Distribution</h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OverviewChart;
