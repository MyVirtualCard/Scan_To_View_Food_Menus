
import React, { useContext, useEffect, useState } from "react";
import "./styles/Dashboard.scss";
import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";
import SubscriptionCard from "./SubscriptionCard";

// Modern lucide-react icons
import { Store, Layers, Package, DollarSign, ShoppingCart, Users } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { shop, category, items, plan, user,backendUrl,orders,setOrders} = useContext(AppContext);

  let[clients,setClients]=useState([]);
  let[revenue,setRevenue]=useState(0);
useEffect(() => {
  const fetchData = async () => {
    try {
      // Run both requests at the same time
      const [usersRes, ordersRes] = await Promise.all([
        axios.get(`${backendUrl}/api/clientAuth/allusers`, {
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
      console.error("Error fetching data:", error);
      toast.error("Failed to fetch data");
    }
  };

  fetchData();
}, [shop]); // re-run when shop changes

  const TotalShop = shop?.length || 0;
  const TotalCategory = category?.length || 0;
  const TotalItems = items?.length || 0;
  const TotalClients=clients?.length || 0 ;
  const TotalOrders=orders.length || 0 ;
  // Reusable Stat Card
  const StatCard = ({ icon: Icon, title, value, gradient }) => (
    <div className="relative group overflow-hidden bg-white shadow-md rounded-2xl px-6 py-6 hover:shadow-2xl transition-all duration-500">
      {/* Background Accent */}
      <div
        className={`absolute inset-0 opacity-10 blur-2xl ${gradient}`}
      ></div>

      <div className="flex items-center gap-5 relative z-10">
        {/* Icon with gradient circle */}
        <div
          className={`w-16 h-16 flex items-center justify-center rounded-xl text-white shadow-lg ${gradient} transform group-hover:scale-110 transition-transform duration-500`}
        >
          <Icon size={28} />
        </div>

        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            {value <= 9 ? `0${value}` : value}
          </h3>
        </div>
      </div>
    </div>
  );

  return (

    <div className="dashboard_page_container p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
  {/* Welcome Section */}
  <div className="flex items-center justify-between mb-10">
    <h4 className="text-4xl font-extrabold text-gray-800 tracking-tight">
      Hi,{" "}
      <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
        {`${user?.firstname}`}
      </span>{" "}
      👋
    </h4>
  </div>

  {/* Subscription Info */}
  <div className="mb-12">
    <SubscriptionCard subscription={plan?.subscription} />
  </div>

  {/* Stats Section */}
  <h5 className="text-xl font-bold text-gray-700 mb-6 tracking-wide">
    Quick Status
  </h5>

 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
  {/* Shops Overview */}
  <StatCard
    icon={Store}
    title="Total Stores"
    value={TotalShop}
    gradient="bg-gradient-to-r from-purple-500 to-pink-500"
    animation="animate-fadeInUp"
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
    value={`₹${revenue}`} // add currency format
    gradient="bg-gradient-to-r from-pink-500 to-red-500"
    animation="animate-fadeInUp delay-750"
  />
</div>


  {/* Overview Chart */}
  <div className="bg-white rounded-3xl shadow-lg p-6 transform transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl">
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

