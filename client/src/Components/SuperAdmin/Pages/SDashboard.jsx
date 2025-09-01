

import React, { useState, useEffect, useContext } from "react";
import "./styles/SDashboard.scss";
import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";
import {
  FaUsers,
  FaStore,
  FaCalendarAlt,
  FaCalendarCheck,
  FaMoneyBillWave,
} from "react-icons/fa";
import { MdSubscriptions } from "react-icons/md";
import axios from "axios";
const SDashboard = () => {
  const { users, shops, backendUrl, subscriptions } = useContext(AppContext);

  let [status, setStatus] = useState();
  let[dashboardData,setDashboardData]=useState()

  let fetchDashboardDetails = async () => {
    let res = await axios.get(`${backendUrl}/api/super-admin/dashboard-data`);
    console.log(res.data)
   setDashboardData(res.data);
    setStatus(res.data?.stats);
  };
  useEffect(() => {
    fetchDashboardDetails();
  }, []);
  const [totalUsers, setTotalUsers] = useState(0);
  const [monthlyUsers, setMonthlyUsers] = useState(0);
  const [yearlyUsers, setYearlyUsers] = useState(0);
  const [totalShops, setTotalShops] = useState(0);
  const [activeSubs, setActiveSubs] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    setTotalUsers(users?.length || 0);
    setTotalShops(shops?.length || 0);

    // Count subscription types
    const monthly =
      subscriptions?.filter((s) => s.plan === "monthly")?.length || 0;
    const yearly =
      subscriptions?.filter((s) => s.plan === "yearly")?.length || 0;
    const active =
      subscriptions?.filter((s) => s.status === "active")?.length || 0;
    const revenue = subscriptions?.reduce((acc, s) => acc + (s.amount || 0), 0);

    setMonthlyUsers(monthly);
    setYearlyUsers(yearly);
    setActiveSubs(active);
    setTotalRevenue(revenue);
  }, [users, shops, subscriptions]);

  return (
    <div className="dashboard_page_container">
      <div className="user_welcome_note">
        <h4>
          Hi, <span>Super Admin 👑</span>
        </h4>
      </div>

      {/* Stats Section */}
      <div className="stats_container">
        <div className="stat_card">
          <FaUsers className="stat_icon users" />
          <div>
            <p>Total Users</p>
            <h3>
              {status?.totalUsers <= 9 && status?.totalUsers > 0
                ? "0" + status?.totalUsers
                : status?.totalUsers || 0}
            </h3>
          </div>
        </div>

        <div className="stat_card">
          <FaCalendarAlt className="stat_icon monthly" />
          <div>
            <p>Monthly Pack Users</p>
            <h3>
              {status?.monthlyPackUsers <= 9 && status?.monthlyPackUsers > 0
                ? "0" + status?.monthlyPackUsers
                : status?.monthlyPackUsers || 0}
            </h3>
          </div>
        </div>

        <div className="stat_card">
          <FaCalendarCheck className="stat_icon yearly" />
          <div>
            <p>Yearly Pack Users</p>
            <h3>
              {status?.yearlyPackUsers <= 9 && status?.yearlyPackUsers > 0
                ? "0" + status?.yearlyPackUsers
                : status?.yearlyPackUsers || 0}
            </h3>
          </div>
        </div>

        <div className="stat_card">
          <FaStore className="stat_icon shops" />
          <div>
            <p>Total Shops</p>
            <h3>
              {" "}
              {status?.totalShops <= 9 && status?.totalShops > 0
                ? "0" + status?.totalShops
                : status?.totalShops || 0}
            </h3>
          </div>
        </div>

        <div className="stat_card">
          <MdSubscriptions className="stat_icon subs" />
          <div>
            <p>Active Subscriptions</p>
            <h3>
              {" "}
              {status?.activeSubscriptions <= 9 &&
              status?.activeSubscriptions > 0
                ? "0" + status?.activeSubscriptions
                : status?.activeSubscriptions || 0}
            </h3>
          </div>
        </div>

        <div className="stat_card">
          <FaMoneyBillWave className="stat_icon revenue" />
          <div>
            <p>Total Revenue</p>
            <h3>₹{status?.totalRevenue || 0}</h3>
          </div>
        </div>
      </div>

      {/* Graphs */}
      <div className="overview_container">
        <OverviewChart
        
          status={status}
          dashboardData={dashboardData}
        />
      </div>

      {/* Recent Activity */}
      {/* === Recent Stats Summary === */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm text-center">
          <h4 className="text-lg font-semibold text-blue-700">🛍️ New Shops</h4>
          <p className="text-2xl font-bold text-blue-900">
            {
              shops?.filter(
                (s) =>
                  new Date(s.createdAt) >=
                  new Date(Date.now() - 24 * 60 * 60 * 1000)
              ).length
            }
          </p>
          <small className="text-gray-500">last 24 hrs</small>

          {/* === Recent Shops Table === */}
          <div className="p-4 recent_section">
            <h4 className="section_title">📌 Recent Shops (Last 24 hrs)</h4>
            {shops?.filter(
              (s) =>
                new Date(s.createdAt) >=
                new Date(Date.now() - 24 * 60 * 60 * 1000)
            ).length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full border rounded-lg bg-white shadow-sm">
                  <thead className="bg-gray-100 text-gray-600 text-sm">
                    <tr>
                      <th className="px-4 py-2 text-left">Shop Name</th>
                      <th className="px-4 py-2 text-left">Owner</th>
                      <th className="px-4 py-2 text-left">Created At</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-gray-700">
                    {shops
                      .filter(
                        (s) =>
                          new Date(s.createdAt) >=
                          new Date(Date.now() - 24 * 60 * 60 * 1000)
                      )
                      .map((s, i) => {
                        const createdAt = new Date(s.createdAt);
                        const isNew =
                          createdAt >= new Date(Date.now() - 60 * 60 * 1000);
                        return (
                          <tr key={i} className="border-t hover:bg-gray-50">
                            <td className="px-4 py-2 flex items-center gap-2">
                              {s.name}
                              {isNew && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                  New 🔥
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2">{s.owner}</td>
                            <td className="px-4 py-2">
                              {createdAt.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No new shops in last 24 hrs
              </p>
            )}
          </div>
        </div>

        <div className="p-4 bg-green-50 border border-green-200 rounded-lg shadow-sm text-center">
          <h4 className="text-lg font-semibold text-green-700">👥 New Users</h4>
          <p className="text-2xl font-bold text-green-900">
            {
              users?.filter(
                (u) =>
                  new Date(u.createdAt) >=
                  new Date(Date.now() - 24 * 60 * 60 * 1000)
              ).length
            }
          </p>
          <small className="text-gray-500">last 24 hrs</small>

          {/* === Recent Users Table === */}
          <div className="recent_section mt-6">
            <h4 className="section_title">👥 Recent Users (Last 24 hrs)</h4>
            {users?.filter(
              (u) =>
                new Date(u.createdAt) >=
                new Date(Date.now() - 24 * 60 * 60 * 1000)
            ).length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full border rounded-lg bg-white shadow-sm">
                  <thead className="bg-gray-100 text-gray-600 text-sm">
                    <tr>
                      <th className="px-4 py-2 text-left">Name</th>
                      <th className="px-4 py-2 text-left">Email</th>
                      <th className="px-4 py-2 text-left">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-gray-700">
                    {users
                      .filter(
                        (u) =>
                          new Date(u.createdAt) >=
                          new Date(Date.now() - 24 * 60 * 60 * 1000)
                      )
                      .map((u, i) => {
                        const createdAt = new Date(u.createdAt);
                        const isNew =
                          createdAt >= new Date(Date.now() - 60 * 60 * 1000);
                        return (
                          <tr key={i} className="border-t hover:bg-gray-50">
                            <td className="px-4 py-2 flex items-center gap-2">
                              {u.name}
                              {isNew && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                  New 🔥
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2">{u.email}</td>
                            <td className="px-4 py-2">
                              {createdAt.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No new users in last 24 hrs
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SDashboard;
