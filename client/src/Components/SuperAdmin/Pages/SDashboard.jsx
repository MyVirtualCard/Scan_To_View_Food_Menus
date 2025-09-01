// import React, { useState, useEffect, useContext } from "react";
// import "./styles/SDashboard.scss";
// import { AppContext } from "../../../../Context/Global_Context";
// import OverviewChart from "./OverviewChart";
// import {
//   FaUsers,
//   FaStore,
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaMoneyBillWave,
// } from "react-icons/fa";
// import { MdSubscriptions } from "react-icons/md";
// import axios from "axios";
// import { motion } from "framer-motion";
// import { FaWallet, FaCreditCard, FaMoneyCheckAlt, FaUserClock } from "react-icons/fa";
// const SDashboard = () => {
//   const { users, shops, backendUrl, subscriptions } = useContext(AppContext);

//   let [status, setStatus] = useState();
//   let[dashboardData,setDashboardData]=useState()

//   let fetchDashboardDetails = async () => {
//     let res = await axios.get(`${backendUrl}/api/super-admin/dashboard-data`);
//     console.log(res.data)
//    setDashboardData(res.data);
//     setStatus(res.data?.stats);
//   };
//   useEffect(() => {
//     fetchDashboardDetails();
//   }, []);
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [monthlyUsers, setMonthlyUsers] = useState(0);
//   const [yearlyUsers, setYearlyUsers] = useState(0);
//   const [totalShops, setTotalShops] = useState(0);
//   const [activeSubs, setActiveSubs] = useState(0);
//   const [totalRevenue, setTotalRevenue] = useState(0);

//   useEffect(() => {
//     setTotalUsers(users?.length || 0);
//     setTotalShops(shops?.length || 0);

//     // Count subscription types
//     const monthly =
//       subscriptions?.filter((s) => s.plan === "monthly")?.length || 0;
//     const yearly =
//       subscriptions?.filter((s) => s.plan === "yearly")?.length || 0;
//     const active =
//       subscriptions?.filter((s) => s.status === "active")?.length || 0;
//     const revenue = subscriptions?.reduce((acc, s) => acc + (s.amount || 0), 0);

//     setMonthlyUsers(monthly);
//     setYearlyUsers(yearly);
//     setActiveSubs(active);
//     setTotalRevenue(revenue);
//   }, [users, shops, subscriptions]);

//   return (
//     <div className="dashboard_page_container">
//       <div className="user_welcome_note">
//         <h4>
//           Hi, <span>Super Admin 👑</span>
//         </h4>
//       </div>

//       {/* Stats Section */}
//       {/* <div className="stats_container">
//         <div className="stat_card">
//           <FaUsers className="stat_icon users" />
//           <div>
//             <p>Total Users</p>
//             <h3>
//               {status?.totalUsers <= 9 && status?.totalUsers > 0
//                 ? "0" + status?.totalUsers
//                 : status?.totalUsers || 0}
//             </h3>
//           </div>
//         </div>

//         <div className="stat_card">
//           <FaCalendarAlt className="stat_icon monthly" />
//           <div>
//             <p>Monthly Pack Users</p>
//             <h3>
//               {status?.monthlyPackUsers <= 9 && status?.monthlyPackUsers > 0
//                 ? "0" + status?.monthlyPackUsers
//                 : status?.monthlyPackUsers || 0}
//             </h3>
//           </div>
//         </div>

//         <div className="stat_card">
//           <FaCalendarCheck className="stat_icon yearly" />
//           <div>
//             <p>Yearly Pack Users</p>
//             <h3>
//               {status?.yearlyPackUsers <= 9 && status?.yearlyPackUsers > 0
//                 ? "0" + status?.yearlyPackUsers
//                 : status?.yearlyPackUsers || 0}
//             </h3>
//           </div>
//         </div>

//         <div className="stat_card">
//           <FaStore className="stat_icon shops" />
//           <div>
//             <p>Total Shops</p>
//             <h3>
//               {" "}
//               {status?.totalShops <= 9 && status?.totalShops > 0
//                 ? "0" + status?.totalShops
//                 : status?.totalShops || 0}
//             </h3>
//           </div>
//         </div>

//         <div className="stat_card">
//           <MdSubscriptions className="stat_icon subs" />
//           <div>
//             <p>Active Subscriptions</p>
//             <h3>
//               {" "}
//               {status?.activeSubscriptions <= 9 &&
//               status?.activeSubscriptions > 0
//                 ? "0" + status?.activeSubscriptions
//                 : status?.activeSubscriptions || 0}
//             </h3>
//           </div>
//         </div>

//         <div className="stat_card">
//           <FaMoneyBillWave className="stat_icon revenue" />
//           <div>
//             <p>Total Revenue</p>
//             <h3>₹{status?.totalRevenue || 0}</h3>
//           </div>
//         </div>
//       </div> */}
//       {/* === Revenue Breakdown === */}
// <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//   <motion.div
//     className="stat_card bg-gradient-to-r from-green-100 to-green-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5 }}
//   >
//     <FaWallet className="stat_icon text-green-700" />
//     <div>
//       <p>💳 Online Revenue</p>
//       <h3>₹{status?.onlineRevenue || 0}</h3>
//     </div>
//   </motion.div>

//   <motion.div
//     className="stat_card bg-gradient-to-r from-yellow-100 to-yellow-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.6 }}
//   >
//     <FaMoneyCheckAlt className="stat_icon text-yellow-700" />
//     <div>
//       <p>💵 Offline Revenue</p>
//       <h3>₹{status?.offlineRevenue || 0}</h3>
//     </div>
//   </motion.div>

//   <motion.div
//     className="stat_card bg-gradient-to-r from-blue-100 to-blue-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.7 }}
//   >
//     <FaCreditCard className="stat_icon text-blue-700" />
//     <div>
//       <p>Monthly Online Users</p>
//       <h3>{status?.monthlyOnlineUsers || 0}</h3>
//     </div>
//   </motion.div>

//   <motion.div
//     className="stat_card bg-gradient-to-r from-pink-100 to-pink-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.8 }}
//   >
//     <FaUserClock className="stat_icon text-pink-700" />
//     <div>
//       <p>Monthly Offline Users</p>
//       <h3>{status?.monthlyOfflineUsers || 0}</h3>
//     </div>
//   </motion.div>
// </div>

// {/* === Yearly Stats === */}
// <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//   <motion.div
//     className="stat_card bg-gradient-to-r from-indigo-100 to-indigo-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5 }}
//   >
//     <FaCreditCard className="stat_icon text-indigo-700" />
//     <div>
//       <p>Yearly Online Users</p>
//       <h3>{status?.yearlyOnlineUsers || 0}</h3>
//     </div>
//   </motion.div>

//   <motion.div
//     className="stat_card bg-gradient-to-r from-red-100 to-red-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.6 }}
//   >
//     <FaUserClock className="stat_icon text-red-700" />
//     <div>
//       <p>Yearly Offline Users</p>
//       <h3>{status?.yearlyOfflineUsers || 0}</h3>
//     </div>
//   </motion.div>

//   <motion.div
//     className="stat_card bg-gradient-to-r from-green-50 to-green-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.7 }}
//   >
//     <FaWallet className="stat_icon text-green-700" />
//     <div>
//       <p>Yearly Online Revenue</p>
//       <h3>₹{status?.yearlyOnlineRevenue || 0}</h3>
//     </div>
//   </motion.div>

//   <motion.div
//     className="stat_card bg-gradient-to-r from-orange-100 to-orange-200"
//     initial={{ opacity: 0, y: 30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.8 }}
//   >
//     <FaMoneyCheckAlt className="stat_icon text-orange-700" />
//     <div>
//       <p>Yearly Offline Revenue</p>
//       <h3>₹{status?.yearlyOfflineRevenue || 0}</h3>
//     </div>
//   </motion.div>
// </div>

//       {/* Graphs */}
//       <div className="overview_container">
//         <OverviewChart

//           status={status}
//           dashboardData={dashboardData}
//         />
//       </div>

//       {/* Recent Activity */}
//       {/* === Recent Stats Summary === */}
//       <div className="grid grid-cols-2 gap-4 mb-6">
//         <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm text-center">
//           <h4 className="text-lg font-semibold text-blue-700">🛍️ New Shops</h4>
//           <p className="text-2xl font-bold text-blue-900">
//             {
//               shops?.filter(
//                 (s) =>
//                   new Date(s.createdAt) >=
//                   new Date(Date.now() - 24 * 60 * 60 * 1000)
//               ).length
//             }
//           </p>
//           <small className="text-gray-500">last 24 hrs</small>

//           {/* === Recent Shops Table === */}
//           <div className="p-4 recent_section">
//             <h4 className="section_title">📌 Recent Shops (Last 24 hrs)</h4>
//             {shops?.filter(
//               (s) =>
//                 new Date(s.createdAt) >=
//                 new Date(Date.now() - 24 * 60 * 60 * 1000)
//             ).length > 0 ? (
//               <div className="overflow-x-auto">
//                 <table className="min-w-full border rounded-lg bg-white shadow-sm">
//                   <thead className="bg-gray-100 text-gray-600 text-sm">
//                     <tr>
//                       <th className="px-4 py-2 text-left">Shop Name</th>
//                       <th className="px-4 py-2 text-left">Owner</th>
//                       <th className="px-4 py-2 text-left">Created At</th>
//                     </tr>
//                   </thead>
//                   <tbody className="text-sm text-gray-700">
//                     {shops
//                       .filter(
//                         (s) =>
//                           new Date(s.createdAt) >=
//                           new Date(Date.now() - 24 * 60 * 60 * 1000)
//                       )
//                       .map((s, i) => {
//                         const createdAt = new Date(s.createdAt);
//                         const isNew =
//                           createdAt >= new Date(Date.now() - 60 * 60 * 1000);
//                         return (
//                           <tr key={i} className="border-t hover:bg-gray-50">
//                             <td className="px-4 py-2 flex items-center gap-2">
//                               {s.name}
//                               {isNew && (
//                                 <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
//                                   New 🔥
//                                 </span>
//                               )}
//                             </td>
//                             <td className="px-4 py-2">{s.owner}</td>
//                             <td className="px-4 py-2">
//                               {createdAt.toLocaleString()}
//                             </td>
//                           </tr>
//                         );
//                       })}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <p className="text-gray-500 italic">
//                 No new shops in last 24 hrs
//               </p>
//             )}
//           </div>
//         </div>

//         <div className="p-4 bg-green-50 border border-green-200 rounded-lg shadow-sm text-center">
//           <h4 className="text-lg font-semibold text-green-700">👥 New Users</h4>
//           <p className="text-2xl font-bold text-green-900">
//             {
//               users?.filter(
//                 (u) =>
//                   new Date(u.createdAt) >=
//                   new Date(Date.now() - 24 * 60 * 60 * 1000)
//               ).length
//             }
//           </p>
//           <small className="text-gray-500">last 24 hrs</small>

//           {/* === Recent Users Table === */}
//           <div className="recent_section mt-6">
//             <h4 className="section_title">👥 Recent Users (Last 24 hrs)</h4>
//             {users?.filter(
//               (u) =>
//                 new Date(u.createdAt) >=
//                 new Date(Date.now() - 24 * 60 * 60 * 1000)
//             ).length > 0 ? (
//               <div className="overflow-x-auto">
//                 <table className="min-w-full border rounded-lg bg-white shadow-sm">
//                   <thead className="bg-gray-100 text-gray-600 text-sm">
//                     <tr>
//                       <th className="px-4 py-2 text-left">Name</th>
//                       <th className="px-4 py-2 text-left">Email</th>
//                       <th className="px-4 py-2 text-left">Joined</th>
//                     </tr>
//                   </thead>
//                   <tbody className="text-sm text-gray-700">
//                     {users
//                       .filter(
//                         (u) =>
//                           new Date(u.createdAt) >=
//                           new Date(Date.now() - 24 * 60 * 60 * 1000)
//                       )
//                       .map((u, i) => {
//                         const createdAt = new Date(u.createdAt);
//                         const isNew =
//                           createdAt >= new Date(Date.now() - 60 * 60 * 1000);
//                         return (
//                           <tr key={i} className="border-t hover:bg-gray-50">
//                             <td className="px-4 py-2 flex items-center gap-2">
//                               {u.name}
//                               {isNew && (
//                                 <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
//                                   New 🔥
//                                 </span>
//                               )}
//                             </td>
//                             <td className="px-4 py-2">{u.email}</td>
//                             <td className="px-4 py-2">
//                               {createdAt.toLocaleString()}
//                             </td>
//                           </tr>
//                         );
//                       })}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <p className="text-gray-500 italic">
//                 No new users in last 24 hrs
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SDashboard;
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaStore,
  FaCalendarAlt,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaWallet,
  FaCreditCard,
  FaMoneyCheckAlt,
  FaUserClock,
} from "react-icons/fa";
import { MdSubscriptions } from "react-icons/md";
import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";
import { ResponsiveContainer } from "recharts";

const SDashboard = () => {
  const { backendUrl } = useContext(AppContext);
  const [status, setStatus] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchDashboardDetails = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/super-admin/dashboard-data`
        );
        console.log(res.data.stats);
        setDashboardData(res.data);
        setStatus(res.data?.stats);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };
    fetchDashboardDetails();
  }, [backendUrl]);

  if (!status) {
    return (
      <p className="text-center mt-20 text-gray-600">Loading Dashboard...</p>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">
          Hi, <span className="text-indigo-600">Super Admin 👑</span>
        </h2>
      </div>

      {/* === Overview Stats === */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          icon={<FaUsers />}
          label="Total Users"
          value={
            status?.users?.total <= 9 && status?.users?.total > 0
              ? "0" + status?.users?.total
              : status?.users?.total || 0
          }
          color="indigo"
        />
        <StatCard
          icon={<FaCalendarAlt />}
          label="Monthly Pack Users"
          value={
            status?.distribution?.monthly <= 9 &&
            status?.distribution?.monthly > 0
              ? "0" + status?.distribution?.monthly
              : status?.distribution?.monthly || 0
          }
          color="blue"
        />
        <StatCard
          icon={<FaCalendarCheck />}
          label="Yearly Pack Users"
          value={
            status?.distribution?.yearly <= 9 &&
            status?.distribution?.yearly > 0
              ? "0" + status?.distribution?.yearly
              : status?.distribution?.yearly || 0
          }
          color="green"
        />
        <StatCard
          icon={<FaStore />}
          label="Total Shops"
          value={
            status?.shops?.total <= 9 && status?.shops?.total > 0
              ? "0" + status?.shops?.total
              : status?.shops?.total || 0
          }
          color="orange"
        />
        <StatCard
          icon={<MdSubscriptions />}
          label="Active Subscriptions"
          value={
            status?.subscriptions?.active <= 9 &&
            status?.subscriptions?.active > 0
              ? "0" + status?.subscriptions?.active
              : status?.subscriptions?.active || 0
          }
          color="purple"
        />
        <StatCard
          icon={<FaMoneyBillWave />}
          label="Total Revenue"
          value={`₹ ${status?.revenue?.total}`}
          
          color="emerald"
        />
      </div>

      <div className="title">
        <h4>Revenue Details</h4>
      </div>

      {/* === Monthly & Yearly Breakdown === */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          icon={<FaWallet />}
          label="💳 Online Revenue"
           value={`₹ ${status?.revenue?.online}`}
          color="green"
        />
        <StatCard
          icon={<FaMoneyCheckAlt />}
          label="💵 Offline Revenue"
          value={`₹ ${status?.revenue?.offline}`}
          color="yellow"
        />
        <StatCard
          icon={<FaCreditCard />}
          label="Monthly Online Users"
               value={
            status?.subscriptions?.monthly?.online?.count <= 9 &&
            status?.subscriptions?.monthly?.online?.count > 0
              ? "0" + status?.subscriptions?.monthly?.online?.count
              : status?.subscriptions?.monthly?.online?.count || 0
          }
          color="blue"
        />
        <StatCard
          icon={<FaUserClock />}
          label="Monthly Offline Users"
                 value={
            status?.subscriptions?.monthly?.offline?.count <= 9 &&
            status?.subscriptions?.monthly?.offline?.count > 0
              ? "0" + status?.subscriptions?.monthly?.offline?.count
              : status?.subscriptions?.monthly?.offline?.count || 0
          }
          color="pink"
        />
        <StatCard
          icon={<FaCreditCard />}
          label="Yearly Online Users"
                   value={
            status?.subscriptions?.yearly?.online?.count <= 9 &&
            status?.subscriptions?.yearly?.online?.count > 0
              ? "0" + status?.subscriptions?.yearly?.online?.count
              : status?.subscriptions?.yearly?.online?.count || 0
          }
          color="indigo"
        />
        <StatCard
          icon={<FaUserClock />}
          label="Yearly Offline Users"
                       value={
            status?.subscriptions?.yearly?.offline?.count <= 9 &&
            status?.subscriptions?.yearly?.offline?.count > 0
              ? "0" + status?.subscriptions?.yearly?.offline?.count
              : status?.subscriptions?.yearly?.offline?.count || 0
          }
          color="red"
        />
        <StatCard
          icon={<FaWallet />}
          label="Yearly Online Revenue"
          value={`₹ ${status?.subscriptions?.yearly?.online?.revenue}`}
          color="emerald"
        />
        <StatCard
          icon={<FaMoneyCheckAlt />}
          label="Yearly Offline Revenue"
        value={`₹ ${status?.subscriptions?.yearly?.offline?.revenue}`}
          color="orange"
        />
      </div>


      

      {/* === Charts === */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          📊 Revenue & Users Overview
        </h3>
        <OverviewChart status={status} dashboardData={dashboardData} />
      </div>

      {/* === Recent Activity Section === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RecentList
          title="🛍️ Recent Shops (24 hrs)"
          data={dashboardData?.shops}
          type="shop"
        />
        <RecentList
          title="👥 Recent Users (24 hrs)"
          data={dashboardData?.users}
          type="user"
        />
      </div>
    </div>
  );
};

/* ✅ Reusable Stat Card */
const StatCard = ({ icon, label, value, color }) => {
  const colors = {
    indigo: "from-indigo-100 to-indigo-200 text-indigo-700",
    blue: "from-blue-100 to-blue-200 text-blue-700",
    green: "from-green-100 to-green-200 text-green-700",
    yellow: "from-yellow-100 to-yellow-200 text-yellow-700",
    orange: "from-orange-100 to-orange-200 text-orange-700",
    pink: "from-pink-100 to-pink-200 text-pink-700",
    red: "from-red-100 to-red-200 text-red-700",
    purple: "from-purple-100 to-purple-200 text-purple-700",
    emerald: "from-emerald-100 to-emerald-200 text-emerald-700",
  };

  return (
    <motion.div
      className={`bg-gradient-to-r ${colors[color]} p-4 rounded-xl shadow flex items-center gap-4`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-2xl">{icon}</div>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <h3 className="text-xl font-bold">{value || 0}</h3>
      </div>
    </motion.div>
  );
};

/* ✅ Reusable Recent List (Shops & Users) */
const RecentList = ({ title, data = [], type }) => {
  const last24hrs = data?.filter(
    (item) =>
      new Date(item.createdAt) >= new Date(Date.now() - 24 * 60 * 60 * 1000)
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h4 className="text-lg font-semibold mb-3">{title}</h4>
      {last24hrs?.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-700 border rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">
                  {type === "shop" ? "Shop Name" : "Name"}
                </th>
                <th className="px-4 py-2 text-left">
                  {type === "shop" ? "Owner" : "Email"}
                </th>
                <th className="px-4 py-2 text-left">Created At</th>
              </tr>
            </thead>
            <tbody>
              {last24hrs.map((item, i) => {
                const createdAt = new Date(item.createdAt);
                const isNew =
                  createdAt >= new Date(Date.now() - 60 * 60 * 1000);
                return (
                  <tr key={i} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2 flex items-center gap-2">
                      {type === "shop" ? item.name : item.name}
                      {isNew && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                          New 🔥
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {type === "shop" ? item.owner : item.email}
                    </td>
                    <td className="px-4 py-2">{createdAt.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500 italic">No new {type}s in last 24 hrs</p>
      )}
    </div>
  );
};

export default SDashboard;
