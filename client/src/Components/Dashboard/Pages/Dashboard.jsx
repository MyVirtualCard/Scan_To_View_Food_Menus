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
// Reusable Seller Dashboard Stat Card
// Premium Seller Dashboard Stat Card
const StatCard = ({ icon: Icon, title, value, gradient }) => (
  <div
    className="
      relative
      group
      overflow-hidden

      bg-white

      rounded-[22px]

      border
      border-gray-100

      p-5

      shadow-[0_10px_35px_rgba(0,0,0,0.07)]

      hover:shadow-[0_20px_50px_rgba(0,0,0,0.13)]

      hover:-translate-y-1

      transition-all
      duration-300
    "
  >


    {/* Glow Background */}
    <div
      className={`
        absolute
        -top-12
        -right-12

        w-36
        h-36

        rounded-full
        blur-3xl

        opacity-20

        ${gradient}

        group-hover:opacity-30

        transition
      `}
    />


    {/* Top */}
    <div
      className="
        relative
        z-10

        flex
        items-start
        justify-between
      "
    >


      {/* Text */}

      <div>

        <p
          className="
            text-gray-500

            text-[13px]

            font-semibold
          "
        >
          {title}
        </p>


        <h3
          className="
            mt-2

            text-3xl

            font-black

            text-gray-900
          "
        >

          {
            typeof value === "number"
            ? value.toString().padStart(2,"0")
            : value
          }

        </h3>


      </div>




      {/* Icon */}

      <div
        className={`
          ${gradient}

          w-12
          h-12

          rounded-2xl

          flex
          items-center
          justify-center

          text-white

          shadow-xl

          group-hover:scale-110
          group-hover:rotate-6

          transition-all
          duration-300
        `}
      >

        <Icon size={25}/>

      </div>


    </div>




    {/* Footer */}

    <div
      className="
        relative
        z-10

        mt-5

        flex
        items-center
        justify-between
      "
    >


      <span
        className="
          text-xs

          bg-green-50

          text-green-600

          px-3
          py-1

          rounded-full

          font-bold
        "
      >

        ↑ Active

      </span>



      <span
        className="
          text-xs
          text-gray-400
        "
      >

        Updated

      </span>


    </div>





    {/* Gradient bottom bar */}

    <div
      className={`
        absolute

        bottom-0
        left-0

        h-[4px]
        w-full

        ${gradient}

      `}
    />


  </div>
);
  return (
    <div className="dashboard_page_container sm:p-6 p-1  bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Welcome Section */}
      <div className="flex items-center justify-between mb-2 sm:mb-5">
        <h4 className="text-2xl lg:text-4xl font-extrabold text-gray-800 tracking-tight">
          Hi,{" "}
          <span className=" bg-gradient-to-r from-[#35A853] to-[#289144] bg-clip-text text-transparent">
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
    grid-cols-2
    sm:grid-cols-2
    lg:grid-cols-3
    xl:grid-cols-3

    gap-3
    sm:gap-5

    mb-8

    px-2
    sm:px-0
  "
>

  {/* Stores */}
  <StatCard
    icon={Store}
    title="My Stores"
    value={TotalShop}
    gradient="
      bg-gradient-to-br
      from-[#35A853]
      to-[#1F8A3B]
    "
    animation="animate-fadeInUp"
  />





  {/* Categories */}
  <StatCard
    icon={Layers}
    title="Categories"
    value={TotalCategory}
    gradient="
      bg-gradient-to-br
      from-[#A855F7]
      to-[#7E22CE]
    "
    animation="animate-fadeInUp delay-300"
  />



  {/* Products */}
  <StatCard
    icon={Package}
    title="Products"
    value={TotalItems}
    gradient="
      bg-gradient-to-br
      from-[#F59E0B]
      to-[#D97706]
    "
    animation="animate-fadeInUp delay-450"
  />


  {/* Customers */}
  <StatCard
    icon={Users}
    title="Customers"
    value={TotalClients}
    gradient="
      bg-gradient-to-br
      from-[#3B82F6]
      to-[#1D4ED8]
    "
    animation="animate-fadeInUp delay-150"
  />

  {/* Orders */}
  <StatCard
    icon={ShoppingCart}
    title="Orders"
    value={TotalOrders}
    gradient="
      bg-gradient-to-br
      from-[#14B8A6]
      to-[#0F766E]
    "
    animation="animate-fadeInUp delay-600"
  />



  {/* Revenue */}
  <StatCard
    icon={DollarSign}
    title="Revenue"
    value={`₹${revenue}`}
    gradient="
      bg-gradient-to-br
      from-[#166534]
      to-[#052E16]
    "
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