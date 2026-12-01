import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

import {
  Store,
  Layers3,
  Package,
  TrendingUp,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

import { motion } from "framer-motion";
import CountUp from "react-countup";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(Number(value) || 0);

// --------------------------------------------------
// Metric Card
// --------------------------------------------------

const MetricCard = ({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBackground,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="group rounded-xl border border-slate-200/80 bg-white p-1 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-1"
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconBackground} ${iconColor}`}
        >
          <Icon size={18} strokeWidth={1.9} />
        </div>

        <ArrowUpRight
          size={15}
          className="text-slate-300 transition-colors group-hover:text-slate-500"
        />
      </div>

      <h3 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
        <CountUp end={Number(value) || 0} duration={1.2} separator="," />
      </h3>

      <p className="mt-1 text-[11px] font-semibold text-slate-500 sm:text-xs">
        {title}
      </p>
    </motion.div>
  );
};

// --------------------------------------------------
// Custom Tooltip
// --------------------------------------------------

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const item = payload[0].payload;

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-500">{item.name}</p>

      <p className="mt-1 text-lg font-extrabold text-slate-900">
        {formatNumber(item.value)}
      </p>
    </div>
  );
};

// --------------------------------------------------
// Overview Chart
// --------------------------------------------------

const OverviewChart = ({
  TotalShop = 0,
  TotalCategory = 0,
  TotalItems = 0,
}) => {
  const metrics = useMemo(
    () => [
      {
        name: "Stores",
        value: Number(TotalShop) || 0,
        icon: Store,
        iconColor: "text-emerald-700",
        iconBackground: "bg-emerald-50",
        barColor: "#29945B",
      },
      {
        name: "Categories",
        value: Number(TotalCategory) || 0,
        icon: Layers3,
        iconColor: "text-violet-700",
        iconBackground: "bg-violet-50",
        barColor: "#8B70CF",
      },
      {
        name: "Products",
        value: Number(TotalItems) || 0,
        icon: Package,
        iconColor: "text-amber-700",
        iconBackground: "bg-amber-50",
        barColor: "#D99A36",
      },
    ],
    [TotalShop, TotalCategory, TotalItems],
  );

  const total = metrics.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="w-full space-y-5 bg-white p-1 sm:p-1">
      {/* -------------------------------------- */}
      {/* Header */}
      {/* -------------------------------------- */}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <BarChart3 size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              Store Statistics
            </h2>

            <p className="text-xs text-slate-500">
              Your store inventory at a glance
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Overview
        </span>
      </div>

      {/* -------------------------------------- */}
      {/* Main Summary */}
      {/* -------------------------------------- */}

      <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-r from-[#f1faf4] to-[#f8fcf9] p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-emerald-100/60 blur-3xl" />

        <div className="relative flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Total Business Assets
            </p>

            <h3 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              <CountUp end={total} duration={1.5} separator="," />
            </h3>

            <p className="mt-2 text-[11px] text-slate-500">
              Combined stores, categories and products
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm sm:h-14 sm:w-14">
            <TrendingUp size={25} />
          </div>
        </div>
      </div>

      {/* -------------------------------------- */}
      {/* Metric Cards */}
      {/* -------------------------------------- */}

      {/* <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {metrics.map((item, index) => (
          <MetricCard
            key={item.name}
            title={item.name}
            value={item.value}
            icon={item.icon}
            iconColor={item.iconColor}
            iconBackground={item.iconBackground}
            index={index}
          />
        ))}
      </div> */}

      {/* -------------------------------------- */}
      {/* Comparison Chart */}
      {/* -------------------------------------- */}

      <div className="rounded-xl border border-slate-200/80 bg-white p-3 sm:p-5">
        <div className="mb-5">
          <h3 className="text-sm font-extrabold text-slate-800">
            Inventory Distribution
          </h3>

          <p className="mt-1 text-[11px] text-slate-400">
            Compare your store, category and product counts
          </p>
        </div>

        <div className="h-[190px] w-full sm:h-[230px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={metrics}
              layout="vertical"
              margin={{
                top: 4,
                right: 24,
                left: 0,
                bottom: 4,
              }}
              barSize={18}
            >
              <CartesianGrid
                horizontal={false}
                stroke="#eef2f6"
                strokeDasharray="3 3"
              />

              <XAxis
                type="number"
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 10,
                  fill: "#94a3b8",
                }}
              />

              <YAxis
                type="category"
                dataKey="name"
                width={76}
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#64748b",
                  fontWeight: 600,
                }}
              />

              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                content={<CustomTooltip />}
              />

              <Bar
                dataKey="value"
                radius={[0, 7, 7, 0]}
                background={{
                  fill: "#f1f5f9",
                  radius: 7,
                }}
                animationDuration={1000}
              >
                {metrics.map((item) => (
                  <Cell key={item.name} fill={item.barColor} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* -------------------------------------- */}
      {/* Footer */}
      {/* -------------------------------------- */}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <p className="text-[10px] font-medium text-slate-400">
          OnlineShop4U · Store Analytics
        </p>

        <p className="text-[10px] font-semibold text-slate-500">
          {metrics.length} key metrics
        </p>
      </div>
    </div>
  );
};

export default OverviewChart;
