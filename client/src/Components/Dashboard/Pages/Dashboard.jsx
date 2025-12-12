import React, { useContext, useEffect, useState } from "react";
import "./styles/Dashboard.scss";
import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";
import SubscriptionCard from "./SubscriptionCard";

// Modern lucide-react icons
import {
  Store,
  Layers,
  Package,
  DollarSign,
  ShoppingCart,
  Users,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { shop, category, items, plan, user, backendUrl, orders, setOrders,SelectedTemplate } =
    useContext(AppContext);
    let navigate=useNavigate();
  let [clients, setClients] = useState([]);
  let [revenue, setRevenue] = useState(0);
    // 🚀 Redirect if no active plan
  useEffect(() => {
    if (!plan || !plan.subscription || Object.keys(plan.subscription).length === 0) {
      navigate("/client/My-Shop");
    }
  }, [plan, navigate]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Run both requests at the same time
        const [usersRes, ordersRes] = await Promise.all([
          axios.get(`${backendUrl}/api/clientAuth/${shop[0]?.shopUsername}/clients`, {
            withCredentials: true,
          }),
          shop?.[0]?._id
            ? axios.get(`${backendUrl}/api/orders/shop/${shop[0]._id}`, {
                withCredentials: true,
              })
            : Promise.resolve(null), // if shop is not ready, skip orders
        ]);

        // Handle users response
        if (usersRes.data.success) {
          setClients(usersRes.data.clients);
        
        } else {
          setClients([]);
        }

        // Handle orders response (only if shop exists)
        if (ordersRes && ordersRes.data.success) {
          setOrders(ordersRes.data.orders);
          // Calculate total revenue from orders array
          const totalRevenue = ordersRes.data.orders.reduce(
            (sum, order) => sum + (order.totalAmount || 0),
            0
          );

          setRevenue(totalRevenue); // <-- create a revenue state
        }
      } catch (error) {
        console.error("Error fetching data:", error.response?.data?.message);
      }
    };

    fetchData();
  }, [shop]); // re-run when shop changes

  const TotalShop = shop?.length || 0;
  const TotalCategory = category?.length || 0;
  const TotalItems = items?.length || 0;
  const TotalClients = clients?.length || 0;
  const TotalOrders = orders.length || 0;
  // Reusable Stat Card
  const StatCard = ({ icon: Icon, title, value, gradient }) => (
    <div
      className="
      relative group overflow-hidden 
      bg-white 
      
      shadow-[0_2px_10px_rgba(0,0,0,0.13)] hover:shadow-[0_4px_25px_rgba(0,0,0,0.15)] 
             transform hover:scale-105 transition-all duration-300
      rounded-lg 
      border
      border-gray-300 sm:border-gray-200
      px-4 py-4 sm:px-6 sm:py-6 
    
      
      flex flex-col sm:flex-row 
      items-center sm:items-start 
      justify-center sm:justify-start 
      text-center sm:text-left
    "
    >
      {/* Soft gradient background accent */}
      <div className={`absolute inset-0 opacity-10 blur-2xl ${gradient}`}></div>

      <div
        className={`
        flex-shrink-0
        ${gradient}
        w-10 h-10 sm:w-16 sm:h-16 
        flex items-center justify-center 
        rounded-xl text-white shadow-md 
        transform group-hover:scale-110 
        transition-transform duration-500
        mb-2 sm:mb-0
      `}
      >
        <Icon size={20} className="sm:size-[28px]" />
      </div>

      <div className="relative z-1 sm:ml-5">
        <p className="text-gray-500 text-[12px] sm:text-sm font-medium">
          {title}
        </p>
        <h3 className="text-lg sm:text-3xl font-extrabold text-gray-800 tracking-tight">
          {value <= 9 ? `0${value}` : value}
        </h3>
      </div>
    </div>
  );

  return (
    <div className="dashboard_page_container sm:p-6 p-1  bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Welcome Section */}
      <div className="flex items-center justify-between mb-2 sm:mb-5">
        <h4 className="text-2xl lg:text-4xl font-extrabold text-gray-800 tracking-tight">
          Hi,{" "}
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            {`${user?.firstname}`}
          </span>{" "}
          👋
        </h4>
      </div>

      {/* Subscription Info */}
      <div className="mb-3">
        <SubscriptionCard subscription={plan?.subscription} shop={shop} SelectedTemplate={SelectedTemplate} />
      </div>

      {/* Stats Section */}
      <h5 className="text-xl font-bold text-gray-700 mb-6 tracking-wide">
        Quick Status
      </h5>

      <div
        className="
    grid
    grid-cols-2           /* 🟢 2 columns by default (mobile) */
    sm:grid-cols-2        /* stays 2 columns on small screens */
    lg:grid-cols-3        /* expands to 3 on large screens */
    gap-3 sm:gap-5 lg:gap-8
    mb-6
    px-2 sm:px-0
 
  "
      >
        {/* Shops Overview */}
        <StatCard
          icon={Store}
          title="Total Stores"
          value={TotalShop}
          gradient="bg-gradient-to-r from-purple-500 to-pink-500"
          animation="animate-fadeInUp "
         
        />

        <StatCard
          icon={Users}
          title="Total Clients"
          value={TotalClients}
          gradient="bg-gradient-to-r from-indigo-500 to-purple-500"
          animation="animate-fadeInUp delay-150"
        />

        {/* Products Overview */}
        <StatCard
          icon={Layers}
          title="Categories"
          value={TotalCategory}
          gradient="bg-gradient-to-r from-blue-500 to-cyan-500"
          animation="animate-fadeInUp delay-300"
        />

        <StatCard
          icon={Package}
          title="Products / Items"
          value={TotalItems}
          gradient="bg-gradient-to-r from-green-500 to-emerald-500"
          animation="animate-fadeInUp delay-450"
        />

        {/* Orders & Revenue */}
        <StatCard
          icon={ShoppingCart}
          title="Total Orders"
          value={TotalOrders}
          gradient="bg-gradient-to-r from-orange-500 to-yellow-500"
          animation="animate-fadeInUp delay-600"
        />

        <StatCard
          icon={DollarSign}
          title="Total Revenue"
          value={`₹${revenue}`}
          gradient="bg-gradient-to-r from-pink-500 to-red-500"
          animation="animate-fadeInUp delay-750"
        />
      </div>

      {/* Overview Chart */}
      <div className="bg-white p-0 pb-20 transform transition-all duration-500 hover:scale-[1.01]">
        <OverviewChart
          TotalShop={TotalShop}
          TotalCategory={TotalCategory}
          TotalItems={TotalItems}
        />
      </div>
    </div>
  );
};

export default Dashboard;