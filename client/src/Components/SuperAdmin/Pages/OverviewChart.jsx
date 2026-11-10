import React, { useMemo } from "react";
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
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import {
  Users,
  Store,
  CalendarDays,
  CalendarCheck,
  TrendingUp,
  ChartNoAxesCombined,
} from "lucide-react";
import "./styles/OverviewChart.scss";

const COLORS = ["#8b5cf6", "#06b6d4"];

const OverviewChart = ({ status = {}, dashboardData }) => {
  const monthly = Number(status?.distribution?.monthly) || 0;
  const yearly = Number(status?.distribution?.yearly) || 0;
  const users = Number(status?.users?.total) || 0;
  const shops = Number(status?.shops?.total) || 0;

  const totalSubscriptions = monthly + yearly;

  const barData = useMemo(
    () => [
      { name: "Users", value: users, color: "#8b5cf6" },
      { name: "Monthly", value: monthly, color: "#06b6d4" },
      { name: "Yearly", value: yearly, color: "#10b981" },
      { name: "Shops", value: shops, color: "#f59e0b" },
    ],
    [users, monthly, yearly, shops],
  );

  const pieData = [
    { name: "Monthly Pack", value: monthly },
    { name: "Yearly Pack", value: yearly },
  ];

  const stats = [
    {
      title: "Total Users",
      value: users,
      icon: Users,
      color: "#8b5cf6",
      bg: "#f3e8ff",
      detail: "Registered users",
    },
    {
      title: "Total Shops",
      value: shops,
      icon: Store,
      color: "#f59e0b",
      bg: "#fef3c7",
      detail: "Active shop records",
    },
    {
      title: "Monthly Plans",
      value: monthly,
      icon: CalendarDays,
      color: "#06b6d4",
      bg: "#cffafe",
      detail: "Monthly subscriptions",
    },
    {
      title: "Yearly Plans",
      value: yearly,
      icon: CalendarCheck,
      color: "#10b981",
      bg: "#d1fae5",
      detail: "Yearly subscriptions",
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
      <div className="overview-tooltip">
        <span>{label || payload[0]?.name}</span>
        <strong>{Number(payload[0]?.value || 0).toLocaleString()}</strong>
      </div>
    );
  };

  return (
    <section className="overview-dashboard">
      {/* Statistics */}
      <div className="overview-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="overview-stat-card"
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="overview-stat-icon"
                style={{ color: item.color, background: item.bg }}
              >
                <Icon size={20} />
              </div>

              <div className="overview-stat-content">
                <span>{item.title}</span>
                <h3>{item.value.toLocaleString()}</h3>
                <small>{item.detail}</small>
              </div>

              <div
                className="overview-stat-indicator"
                style={{ background: item.color }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="overview-charts">
        {/* Bar Chart */}
        <motion.div
          className="overview-chart-card overview-bar-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="overview-chart-header">
            <div>
              <h3>Platform Overview</h3>
              <p>Users, subscriptions and shops</p>
            </div>

            <div className="overview-header-icon purple">
              <ChartNoAxesCombined size={19} />
            </div>
          </div>

          <div className="overview-bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 12, right: 8, left: -22, bottom: 0 }}
                barCategoryGap="30%"
              >
                <defs>
                  <linearGradient
                    id="overviewBarGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 5"
                  vertical={false}
                  stroke="#eeeaf5"
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8b8798", fontSize: 11 }}
                  dy={8}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8b8798", fontSize: 11 }}
                />

                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "#f5f0ff" }}
                />

                <Bar
                  dataKey="value"
                  fill="url(#overviewBarGradient)"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={48}
                  animationDuration={1200}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Subscription Chart */}
        <motion.div
          className="overview-chart-card overview-pie-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          <div className="overview-chart-header">
            <div>
              <h3>Subscriptions</h3>
              <p>Plan distribution</p>
            </div>

            <div className="overview-header-icon cyan">
              <TrendingUp size={19} />
            </div>
          </div>

          <div className="overview-pie-content">
            <div className="overview-donut">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="65%"
                    outerRadius="88%"
                    paddingAngle={totalSubscriptions > 0 ? 5 : 0}
                    stroke="none"
                    animationDuration={1300}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index]} />
                    ))}
                  </Pie>

                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="overview-donut-center">
                <strong>{totalSubscriptions.toLocaleString()}</strong>
                <span>Total Plans</span>
              </div>
            </div>

            <div className="overview-plan-list">
              {pieData.map((item, index) => {
                const percentage =
                  totalSubscriptions > 0
                    ? Math.round((item.value / totalSubscriptions) * 100)
                    : 0;

                return (
                  <div className="overview-plan-item" key={item.name}>
                    <div className="overview-plan-top">
                      <div className="overview-plan-name">
                        <span
                          className="overview-plan-dot"
                          style={{ background: COLORS[index] }}
                        />
                        <span>{item.name}</span>
                      </div>

                      <strong>{item.value.toLocaleString()}</strong>
                    </div>

                    <div className="overview-plan-progress">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{ background: COLORS[index] }}
                      />
                    </div>

                    <small>{percentage}% of subscriptions</small>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OverviewChart;
