// import React, { useState, useEffect, useContext } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";
// import {
//   FaUsers,
//   FaStore,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaMoneyBillWave,
//   FaWallet,
//   FaCreditCard,
//   FaMoneyCheckAlt,
//   FaUserClock,
// } from "react-icons/fa";
// import { MdSubscriptions } from "react-icons/md";
// import { AppContext } from "../../../../Context/Global_Context";
// import OverviewChart from "./OverviewChart";
// import { ResponsiveContainer } from "recharts";
// import "./styles/SDashboard.scss";
// const SDashboard = () => {
//   const { backendUrl } = useContext(AppContext);
//   const [status, setStatus] = useState(null);
//   const [dashboardData, setDashboardData] = useState(null);

//   useEffect(() => {
//     const fetchDashboardDetails = async () => {
//       try {
//         const res = await axios.get(
//           `${backendUrl}/api/super-admin/dashboard-data`,
//         );
//         console.log(res.data.stats);
//         setDashboardData(res.data);
//         setStatus(res.data?.stats);
//       } catch (err) {
//         console.error("Error fetching dashboard data:", err);
//       }
//     };
//     fetchDashboardDetails();
//   }, [backendUrl]);

//   if (!status) {
//     return (
//       <p className="text-center mt-20 text-gray-600">Loading Dashboard...</p>
//     );
//   }

//   return (
//     <div className="p-2 space-y-6 bg-gray-50 h-screen min-h-[100vh] overflow-y-scroll super-sidebar-scroll pb-20">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <h2 className="text-2xl font-bold text-gray-800">
//           Hi, <span className="text-indigo-600">Super Admin 👑</span>
//         </h2>
//       </div>

//       {/* === Overview Stats === */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
//         <StatCard
//           icon={<FaUsers />}
//           label="Total Users"
//           value={
//             status?.users?.total <= 9 && status?.users?.total > 0
//               ? "0" + status?.users?.total
//               : status?.users?.total || 0
//           }
//           color="indigo"
//         />
//         <StatCard
//           icon={<FaCalendarAlt />}
//           label="Monthly Pack Users"
//           value={
//             status?.distribution?.monthly <= 9 &&
//             status?.distribution?.monthly > 0
//               ? "0" + status?.distribution?.monthly
//               : status?.distribution?.monthly || 0
//           }
//           color="blue"
//         />
//         <StatCard
//           icon={<FaCalendarCheck />}
//           label="Yearly Pack Users"
//           value={
//             status?.distribution?.yearly <= 9 &&
//             status?.distribution?.yearly > 0
//               ? "0" + status?.distribution?.yearly
//               : status?.distribution?.yearly || 0
//           }
//           color="green"
//         />
//         <StatCard
//           icon={<FaStore />}
//           label="Total Shops"
//           value={
//             status?.shops?.total <= 9 && status?.shops?.total > 0
//               ? "0" + status?.shops?.total
//               : status?.shops?.total || 0
//           }
//           color="orange"
//         />
//         <StatCard
//           icon={<MdSubscriptions />}
//           label="Active Subscriptions"
//           value={
//             status?.subscriptions?.active <= 9 &&
//             status?.subscriptions?.active > 0
//               ? "0" + status?.subscriptions?.active
//               : status?.subscriptions?.active || 0
//           }
//           color="purple"
//         />
//         <StatCard
//           icon={<FaMoneyBillWave />}
//           label="Total Revenue"
//           value={`₹ ${status?.revenue?.total}`}
//           color="emerald"
//         />
//       </div>

//       <div className="title">
//         <h4>Revenue Details</h4>
//       </div>

//       {/* === Monthly & Yearly Breakdown === */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
//         <StatCard
//           icon={<FaWallet />}
//           label="💳 Online Revenue"
//           value={`₹ ${status?.revenue?.online}`}
//           color="green"
//         />
//         <StatCard
//           icon={<FaMoneyCheckAlt />}
//           label="💵 Offline Revenue"
//           value={`₹ ${status?.revenue?.offline}`}
//           color="yellow"
//         />
//         <StatCard
//           icon={<FaCreditCard />}
//           label="Monthly Online Users"
//           value={
//             status?.subscriptions?.monthly?.online?.count <= 9 &&
//             status?.subscriptions?.monthly?.online?.count > 0
//               ? "0" + status?.subscriptions?.monthly?.online?.count
//               : status?.subscriptions?.monthly?.online?.count || 0
//           }
//           color="blue"
//         />
//         <StatCard
//           icon={<FaUserClock />}
//           label="Monthly Offline Users"
//           value={
//             status?.subscriptions?.monthly?.offline?.count <= 9 &&
//             status?.subscriptions?.monthly?.offline?.count > 0
//               ? "0" + status?.subscriptions?.monthly?.offline?.count
//               : status?.subscriptions?.monthly?.offline?.count || 0
//           }
//           color="pink"
//         />
//         <StatCard
//           icon={<FaCreditCard />}
//           label="Yearly Online Users"
//           value={
//             status?.subscriptions?.yearly?.online?.count <= 9 &&
//             status?.subscriptions?.yearly?.online?.count > 0
//               ? "0" + status?.subscriptions?.yearly?.online?.count
//               : status?.subscriptions?.yearly?.online?.count || 0
//           }
//           color="indigo"
//         />
//         <StatCard
//           icon={<FaUserClock />}
//           label="Yearly Offline Users"
//           value={
//             status?.subscriptions?.yearly?.offline?.count <= 9 &&
//             status?.subscriptions?.yearly?.offline?.count > 0
//               ? "0" + status?.subscriptions?.yearly?.offline?.count
//               : status?.subscriptions?.yearly?.offline?.count || 0
//           }
//           color="red"
//         />
//         <StatCard
//           icon={<FaWallet />}
//           label="Yearly Online Revenue"
//           value={`₹ ${status?.subscriptions?.yearly?.online?.revenue}`}
//           color="emerald"
//         />
//         <StatCard
//           icon={<FaMoneyCheckAlt />}
//           label="Yearly Offline Revenue"
//           value={`₹ ${status?.subscriptions?.yearly?.offline?.revenue}`}
//           color="orange"
//         />
//       </div>

//       {/* === Charts === */}
//       <div className="bg-white shadow-md rounded-xl p-6">
//         <h3 className="text-lg font-semibold mb-4 text-gray-800">
//           📊 Revenue & Users Overview
//         </h3>
//         <OverviewChart status={status} dashboardData={dashboardData} />
//       </div>

//       {/* === Recent Activity Section === */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <RecentList
//           title="🛍️ Recent Shops (24 hrs)"
//           data={dashboardData?.shops}
//           type="shop"
//         />
//         <RecentList
//           title="👥 Recent Users (24 hrs)"
//           data={dashboardData?.users}
//           type="user"
//         />
//       </div>
//     </div>
//   );
// };

// /* ✅ Reusable Stat Card */
// const StatCard = ({ icon, label, value, color }) => {
//   const colors = {
//     indigo: "from-indigo-100 to-indigo-200 text-indigo-700",
//     blue: "from-blue-100 to-blue-200 text-blue-700",
//     green: "from-green-100 to-green-200 text-green-700",
//     yellow: "from-yellow-100 to-yellow-200 text-yellow-700",
//     orange: "from-orange-100 to-orange-200 text-orange-700",
//     pink: "from-pink-100 to-pink-200 text-pink-700",
//     red: "from-red-100 to-red-200 text-red-700",
//     purple: "from-purple-100 to-purple-200 text-purple-700",
//     emerald: "from-emerald-100 to-emerald-200 text-emerald-700",
//   };

//   return (
//     <motion.div
//       className={`bg-gradient-to-r ${colors[color]} p-4 rounded-xl shadow flex items-center gap-4`}
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//     >
//       <div className="text-2xl">{icon}</div>
//       <div>
//         <p className="text-sm font-medium">{label}</p>
//         <h3 className="text-xl font-bold">{value || 0}</h3>
//       </div>
//     </motion.div>
//   );
// };

// /* ✅ Reusable Recent List (Shops & Users) */
// const RecentList = ({ title, data = [], type }) => {
//   const last24hrs = data?.filter(
//     (item) =>
//       new Date(item.createdAt) >= new Date(Date.now() - 24 * 60 * 60 * 1000),
//   );

//   return (
//     <div className="bg-white p-4 rounded-xl shadow-md">
//       <h4 className="text-lg font-semibold mb-3">{title}</h4>
//       {last24hrs?.length > 0 ? (
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-gray-700 border rounded-lg">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="px-4 py-2 text-left">
//                   {type === "shop" ? "Shop Name" : "Name"}
//                 </th>
//                 <th className="px-4 py-2 text-left">
//                   {type === "shop" ? "Owner" : "Email"}
//                 </th>
//                 <th className="px-4 py-2 text-left">Created At</th>
//               </tr>
//             </thead>
//             <tbody>
//               {last24hrs.map((item, i) => {
//                 const createdAt = new Date(item.createdAt);
//                 const isNew =
//                   createdAt >= new Date(Date.now() - 60 * 60 * 1000);
//                 return (
//                   <tr key={i} className="border-t hover:bg-gray-50">
//                     <td className="px-4 py-2 flex items-center gap-2">
//                       {type === "shop" ? item.name : item.name}
//                       {isNew && (
//                         <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
//                           New 🔥
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-4 py-2">
//                       {type === "shop" ? item.owner : item.email}
//                     </td>
//                     <td className="px-4 py-2">{createdAt.toLocaleString()}</td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <p className="text-gray-500 italic">No new {type}s in last 24 hrs</p>
//       )}
//     </div>
//   );
// };

// export default SDashboard;

import React, { useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Users,
  Store,
  CalendarDays,
  CalendarCheck,
  Wallet,
  CreditCard,
  Banknote,
  UserRoundCheck,
  TrendingUp,
  RefreshCw,
  ArrowUpRight,
  Activity,
  ShieldCheck,
  Clock3,
  IndianRupee,
  AlertCircle,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";

const PRIMARY = "#63854a";

const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(Number(value) || 0);

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const getCount = (value) => formatNumber(value);

const getDateLabel = (date) => {
  if (!date || Number.isNaN(new Date(date).getTime())) return "—";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const SDashboard = () => {
  const { backendUrl } = useContext(AppContext);

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchDashboardDetails = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const res = await axios.get(
          `${backendUrl}/api/super-admin/dashboard-data`,
        );

        if (!res.data?.stats) {
          throw new Error(
            "Dashboard statistics were not returned by the server.",
          );
        }

        setDashboardData(res.data);
        setLastUpdated(new Date());
      } catch (err) {
        console.error("Dashboard fetch error:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load dashboard data.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl],
  );

  useEffect(() => {
    fetchDashboardDetails();
  }, [fetchDashboardDetails]);

  const status = dashboardData?.stats;

  if (loading && !dashboardData) {
    return <DashboardSkeleton />;
  }

  if (error && !dashboardData) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <AlertCircle size={27} />
          </div>

          <h2 className="mt-5 text-xl font-extrabold text-slate-900">
            Dashboard unavailable
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

          <button
            onClick={() => fetchDashboardDetails()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#63854a] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#526f3e]"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  const overviewCards = [
    {
      label: "Total Users",
      value: getCount(status?.users?.total),
      detail: "Registered platform users",
      icon: Users,
      tone: "green",
    },
    {
      label: "Total Shops",
      value: getCount(status?.shops?.total),
      detail: "Created online stores",
      icon: Store,
      tone: "blue",
    },
    {
      label: "Active Subscriptions",
      value: getCount(status?.subscriptions?.active),
      detail: "Paid + free demo subscriptions",
      icon: ShieldCheck,
      tone: "purple",
    },
    {
      label: "Free Demo Users",
      value: getCount(status?.subscriptions?.freeDemo?.count),
      detail: "Currently active demo plans",
      icon: CalendarCheck,
      tone: "green",
    },
    {
      label: "Paid Subscriptions",
      value: getCount(status?.subscriptions?.paid),
      detail: "Active paid plans",
      icon: CreditCard,
      tone: "blue",
    },
    {
      label: "Total Revenue",
      value: formatCurrency(status?.revenue?.total),
      detail: "Revenue from paid subscriptions",
      icon: Wallet,
      tone: "amber",
    },
  ];
  const subscriptionCards = [
    {
      label: "Monthly Plan Users",
      value: getCount(status?.distribution?.monthly),
      icon: CalendarDays,
    },
    {
      label: "Yearly Plan Users",
      value: getCount(status?.distribution?.yearly),
      icon: CalendarCheck,
    },
    {
      label: "Active Free Demos",
      value: getCount(status?.subscriptions?.freeDemo?.count),
      icon: Users,
    },
    {
      label: "Online Revenue",
      value: formatCurrency(status?.revenue?.online),
      icon: CreditCard,
    },
    {
      label: "Offline Revenue",
      value: formatCurrency(status?.revenue?.offline),
      icon: Banknote,
    },
  ];

  const paymentCards = [
    {
      label: "Monthly Online Users",
      value: getCount(status?.subscriptions?.monthly?.online?.count),
      revenue: formatCurrency(status?.subscriptions?.monthly?.online?.revenue),
      icon: CreditCard,
      tone: "green",
    },
    {
      label: "Monthly Offline Users",
      value: getCount(status?.subscriptions?.monthly?.offline?.count),
      revenue: formatCurrency(status?.subscriptions?.monthly?.offline?.revenue),
      icon: Banknote,
      tone: "blue",
    },
    {
      label: "Yearly Online Users",
      value: getCount(status?.subscriptions?.yearly?.online?.count),
      revenue: formatCurrency(status?.subscriptions?.yearly?.online?.revenue),
      icon: CreditCard,
      tone: "purple",
    },
    {
      label: "Yearly Offline Users",
      value: getCount(status?.subscriptions?.yearly?.offline?.count),
      revenue: formatCurrency(status?.subscriptions?.yearly?.offline?.revenue),
      icon: UserRoundCheck,
      tone: "amber",
    },
  ];
  console.log(paymentCards);
  return (
    <div className="min-h-full w-full space-y-6 pb-10 overflow-y-scroll h-screen ">
      {/* =========================================
          DASHBOARD HEADING
      ========================================= */}

      <section className="relative isolate overflow-hidden rounded-[6px] bg-[#263b28] px-5 py-7 text-white shadow-sm sm:px-7 sm:py-8 lg:px-9">
        <div className="pointer-events-none absolute -right-16 -top-32 h-80 w-80 rounded-full border-[40px] border-white/[0.04]" />
        <div className="pointer-events-none absolute -bottom-36 right-40 h-72 w-72 rounded-full bg-[#63854a]/25 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#d4e7c5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a7d17e]" />
              Platform overview
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl lg:text-[34px]">
              Dashboard Overview
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
              Monitor platform growth, subscriptions, revenue and recent
              registrations from one place.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.07] px-4 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                Last updated
              </p>
              <p className="mt-1 text-xs font-bold text-white">
                {lastUpdated
                  ? lastUpdated.toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Just now"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => fetchDashboardDetails(true)}
              disabled={refreshing}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#91b66c] px-4 text-sm font-bold text-[#dde2dc] shadow-sm transition hover:bg-[#a4ca7f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              <span>{refreshing ? "Refreshing" : "Refresh"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Refresh error while showing stale data */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <span>{error} Showing the last successfully loaded data.</span>
          <button
            onClick={() => fetchDashboardDetails(true)}
            className="shrink-0 font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* =========================================
          MAIN OVERVIEW
      ========================================= */}

      <section>
        <SectionHeading
          eyebrow="Key metrics"
          title="Platform performance"
          description="A quick snapshot of your platform's overall performance."
        />

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card, index) => (
            <OverviewCard key={card.label} {...card} index={index} />
          ))}
        </div>
      </section>

      {/* =========================================
          SUBSCRIPTION & REVENUE
      ========================================= */}

      <section>
        <SectionHeading
          eyebrow="Revenue summary"
          title="Subscription breakdown"
          description="Understand your plan distribution and payment collection."
        />

        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {subscriptionCards.map((card, index) => (
            <SummaryCard key={card.label} {...card} index={index} />
          ))}
        </div>
      </section>

      {/* =========================================
          PAYMENT CHANNEL BREAKDOWN
      ========================================= */}

      <section>
        <SectionHeading
          eyebrow="Payment analytics"
          title="Online & offline subscriptions"
          description="Compare subscriber counts and revenue by plan and payment method."
        />

        <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {paymentCards?.map((card, index) => (
            <PaymentCard key={card.label} {...card} index={index} />
          ))}
        </div>
      </section>

      {/* =========================================
          CHART
      ========================================= */}

      <section className="overflow-hidden rounded-md border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#63854a]">
              Analytics
            </p>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
              Revenue & users overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Visual breakdown of platform performance.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg bg-[#f2f6ee] px-3 py-2 text-xs font-bold text-[#63854a]">
            <Activity size={15} />
            Performance
          </div>
        </div>

        <div className="min-h-[280px] w-full p-1 sm:min-h-[350px] sm:p-1">
          <OverviewChart status={status} dashboardData={dashboardData} />
        </div>
      </section>

      {/* =========================================
          RECENT ACTIVITY
      ========================================= */}

      <section>
        <SectionHeading
          eyebrow="Live activity"
          title="Recent registrations"
          description="New shops and users created during the last 24 hours."
        />

        <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <RecentList
            title="Recent shops"
            subtitle="New stores registered in the last 24 hours"
            data={dashboardData?.shops}
            type="shop"
          />

          <RecentList
            title="Recent users"
            subtitle="New users registered in the last 24 hours"
            data={dashboardData?.users}
            type="user"
          />
        </div>
      </section>
    </div>
  );
};

// =============================================
// SECTION HEADING
// =============================================

const SectionHeading = ({ eyebrow, title, description }) => (
  <div>
    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#63854a]">
      {eyebrow}
    </p>
    <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
        {title}
      </h2>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
  </div>
);

// =============================================
// OVERVIEW CARD
// =============================================

const OverviewCard = ({ label, value, detail, icon: Icon, tone, index }) => {
  const tones = {
    green: {
      icon: "bg-[#edf4e7] text-[#63854a]",
      accent: "bg-[#63854a]",
    },
    blue: {
      icon: "bg-blue-50 text-blue-600",
      accent: "bg-blue-500",
    },
    purple: {
      icon: "bg-violet-50 text-violet-600",
      accent: "bg-violet-500",
    },
    amber: {
      icon: "bg-amber-50 text-amber-600",
      accent: "bg-amber-500",
    },
  };

  const theme = tones[tone] || tones.green;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="group relative overflow-hidden rounded-md border border-slate-300/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#d4e2c9] hover:shadow-lg"
    >
      <div className={`absolute inset-x-0 top-0 h-[3px] ${theme.accent}`} />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">{label}</p>
          <h3 className="mt-3 break-words text-[26px] font-black leading-tight tracking-tight text-slate-900 sm:text-[29px]">
            {value}
          </h3>
          <p className="mt-2 text-[11px] text-slate-400">{detail}</p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${theme.icon}`}
        >
          <Icon size={21} strokeWidth={2.1} />
        </div>
      </div>

      <div className="mt-1 flex items-center justify-between border-t border-slate-100 pt-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Platform metric
        </span>
        <ArrowUpRight
          size={16}
          className="text-slate-300 transition group-hover:text-[#63854a]"
        />
      </div>
    </motion.div>
  );
};

// =============================================
// SUMMARY CARD
// =============================================

const SummaryCard = ({ label, value, icon: Icon, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: index * 0.05 }}
    className="flex items-center gap-1 sm:gap-4 rounded-md border border-slate-300/80 bg-white p-2 shadow-sm transition hover:border-[#d4e2c9] hover:shadow-md sm:p-3"
  >
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ec] text-[#63854a]">
      <Icon size={20} />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <h3 className="mt-1 break-words text-xl font-extrabold tracking-tight text-slate-900">
        {value}
      </h3>
    </div>
  </motion.div>
);

// =============================================
// PAYMENT CARD
// =============================================

const PaymentCard = ({ label, value, revenue, icon: Icon, tone, index }) => {
  const tones = {
    green: "bg-[#edf4e7] text-[#63854a]",
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };
  console.log(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="rounded-md border border-slate-300/80 bg-white p-2 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold text-slate-600">{label}</p>
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tones[tone] || tones.green}`}
        >
          <Icon size={17} />
        </div>
      </div>

      <div className="mt-2 flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Subscribers
          </p>
          <h3 className="mt-1 text-md font-black text-slate-900">{value}</h3>
        </div>

        <div className="max-w-[55%] text-right">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Revenue
          </p>
          <p className="mt-1 break-words text-md font-extrabold text-[#63854a]">
            {revenue}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// =============================================
// RECENT ACTIVITY LIST
// =============================================

const RecentList = ({ title, subtitle, data = [], type }) => {
  const last24hrs = (Array.isArray(data) ? data : [])
    .filter((item) => {
      const createdAt = new Date(item.createdAt).getTime();

      return (
        Number.isFinite(createdAt) &&
        createdAt >= Date.now() - 24 * 60 * 60 * 1000
      );
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  const isShop = type === "shop";

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-slate-900">{title}</h3>
          <p className="mt-1 text-[11px] text-slate-400">{subtitle}</p>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ec] text-[#63854a]">
          {isShop ? <Store size={17} /> : <Users size={17} />}
        </div>
      </div>

      {last24hrs.length > 0 ? (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[470px] text-left">
              <thead>
                <tr className="bg-slate-50/80">
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {isShop ? "Shop name" : "User"}
                  </th>
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {isShop ? "Owner" : "Email"}
                  </th>
                  <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody>
                {last24hrs.map((item, index) => {
                  const createdAt = new Date(item.createdAt);
                  const isNew =
                    createdAt.getTime() >= Date.now() - 60 * 60 * 1000;

                  return (
                    <tr
                      key={item._id || item.id || index}
                      className="border-t border-slate-100 transition hover:bg-[#f8faf6]"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="max-w-[150px] truncate text-xs font-bold text-slate-700">
                            {item.name || "Unnamed"}
                          </span>

                          {isNew && (
                            <span className="rounded-full bg-[#edf4e7] px-2 py-0.5 text-[9px] font-extrabold text-[#63854a]">
                              NEW
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="max-w-[140px] truncate px-5 py-3.5 text-xs text-slate-500">
                        {isShop ? item.owner || "—" : item.email || "—"}
                      </td>

                      <td className="whitespace-nowrap px-5 py-3.5 text-[11px] text-slate-500">
                        {getDateLabel(item.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile list */}
          <div className="divide-y divide-slate-100 sm:hidden">
            {last24hrs.map((item, index) => {
              const createdAt = new Date(item.createdAt);
              const isNew = createdAt.getTime() >= Date.now() - 60 * 60 * 1000;

              return (
                <div
                  key={item._id || item.id || index}
                  className="flex items-start gap-3 px-4 py-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ec] text-[#63854a]">
                    {isShop ? (
                      <Store size={16} />
                    ) : (
                      <UserRoundCheck size={16} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-xs font-bold text-slate-800">
                        {item.name || "Unnamed"}
                      </p>
                      {isNew && (
                        <span className="rounded-full bg-[#edf4e7] px-2 py-0.5 text-[9px] font-extrabold text-[#63854a]">
                          NEW
                        </span>
                      )}
                    </div>

                    <p className="mt-1 truncate text-[11px] text-slate-500">
                      {isShop ? item.owner || "—" : item.email || "—"}
                    </p>

                    <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock3 size={11} />
                      {getDateLabel(item.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex min-h-[190px] flex-col items-center justify-center px-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
            {isShop ? <Store size={22} /> : <Users size={22} />}
          </div>

          <p className="mt-3 text-sm font-bold text-slate-600">
            No recent {isShop ? "shops" : "users"}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            No new registrations found in the last 24 hours.
          </p>
        </div>
      )}

      <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-3">
        <p className="text-[10px] font-semibold text-slate-400">
          {last24hrs.length} {isShop ? "shop" : "user"}
          {last24hrs.length !== 1 ? "s" : ""} registered in the last 24 hours
        </p>
      </div>
    </div>
  );
};

// =============================================
// LOADING SKELETON
// =============================================

const DashboardSkeleton = () => (
  <div className="w-full animate-pulse space-y-6 pb-10">
    <div className="h-44 rounded-[26px] bg-slate-200" />

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-40 rounded-2xl border border-slate-100 bg-white p-5"
        >
          <div className="h-3 w-24 rounded bg-slate-200" />
          <div className="mt-5 h-8 w-32 rounded bg-slate-200" />
          <div className="mt-4 h-3 w-40 rounded bg-slate-100" />
        </div>
      ))}
    </div>

    <div className="h-36 rounded-2xl bg-slate-200" />
    <div className="h-[350px] rounded-2xl bg-slate-200" />
  </div>
);

export default SDashboard;
