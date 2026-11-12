// import React, { useContext, useEffect, useState } from "react";
// import "./styles/Dashboard.scss";
// import { AppContext } from "../../../../Context/Global_Context";
// import OverviewChart from "./OverviewChart";
// import SubscriptionCard from "./SubscriptionCard";

// // Modern lucide-react icons
// import {
//   Store,
//   Layers,
//   Package,
//   DollarSign,
//   ShoppingCart,
//   Users,
// } from "lucide-react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";

// const Dashboard = () => {
//   const { shop, category, items, plan, user, backendUrl, orders, setOrders,SelectedTemplate } =
//     useContext(AppContext);
//     let navigate=useNavigate();
//   let [clients, setClients] = useState([]);
//   let [revenue, setRevenue] = useState(0);
//     // 🚀 Redirect if no active plan
//   useEffect(() => {
//     if (!plan || !plan.subscription || Object.keys(plan.subscription).length === 0) {
//       navigate("/client/My-Shop");
//     }
//   }, [plan, navigate]);
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // Run both requests at the same time
//         const [usersRes, ordersRes] = await Promise.all([
//           axios.get(`${backendUrl}/api/clientAuth/${shop[0]?.shopUsername}/clients`, {
//             withCredentials: true,
//           }),
//           shop?.[0]?._id
//             ? axios.get(`${backendUrl}/api/orders/shop/${shop[0]._id}`, {
//                 withCredentials: true,
//               })
//             : Promise.resolve(null), // if shop is not ready, skip orders
//         ]);

//         // Handle users response
//         if (usersRes.data.success) {
//           setClients(usersRes.data.clients);

//         } else {
//           setClients([]);
//         }

//         // Handle orders response (only if shop exists)
//         if (ordersRes && ordersRes.data.success) {
//           setOrders(ordersRes.data.orders);
//           // Calculate total revenue from orders array
//           const totalRevenue = ordersRes.data.orders.reduce(
//             (sum, order) => sum + (order.totalAmount || 0),
//             0
//           );

//           setRevenue(totalRevenue); // <-- create a revenue state
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error.response?.data?.message);
//       }
//     };

//     fetchData();
//   }, [shop]); // re-run when shop changes

//   const TotalShop = shop?.length || 0;
//   const TotalCategory = category?.length || 0;
//   const TotalItems = items?.length || 0;
//   const TotalClients = clients?.length || 0;
//   const TotalOrders = orders.length || 0;
// // Reusable Seller Dashboard Stat Card
// // Premium Seller Dashboard Stat Card
// const StatCard = ({ icon: Icon, title, value, gradient }) => (
//   <div
//     className="
//       relative
//       group
//       overflow-hidden

//       bg-white

//       rounded-[22px]

//       border
//       border-gray-100

//       p-5

//       shadow-[0_10px_35px_rgba(0,0,0,0.07)]

//       hover:shadow-[0_20px_50px_rgba(0,0,0,0.13)]

//       hover:-translate-y-1

//       transition-all
//       duration-300
//     "
//   >

//     {/* Glow Background */}
//     <div
//       className={`
//         absolute
//         -top-12
//         -right-12

//         w-36
//         h-36

//         rounded-full
//         blur-3xl

//         opacity-20

//         ${gradient}

//         group-hover:opacity-30

//         transition
//       `}
//     />

//     {/* Top */}
//     <div
//       className="
//         relative
//         z-10

//         flex
//         items-start
//         justify-between
//       "
//     >

//       {/* Text */}

//       <div>

//         <p
//           className="
//             text-gray-500

//             text-[13px]

//             font-semibold
//           "
//         >
//           {title}
//         </p>

//         <h3
//           className="
//             mt-2

//             text-3xl

//             font-black

//             text-gray-900
//           "
//         >

//           {
//             typeof value === "number"
//             ? value.toString().padStart(2,"0")
//             : value
//           }

//         </h3>

//       </div>

//       {/* Icon */}

//       <div
//         className={`
//           ${gradient}

//           w-12
//           h-12

//           rounded-2xl

//           flex
//           items-center
//           justify-center

//           text-white

//           shadow-xl

//           group-hover:scale-110
//           group-hover:rotate-6

//           transition-all
//           duration-300
//         `}
//       >

//         <Icon size={25}/>

//       </div>

//     </div>

//     {/* Footer */}

//     <div
//       className="
//         relative
//         z-10

//         mt-5

//         flex
//         items-center
//         justify-between
//       "
//     >

//       <span
//         className="
//           text-xs

//           bg-green-50

//           text-green-600

//           px-3
//           py-1

//           rounded-full

//           font-bold
//         "
//       >

//         ↑ Active

//       </span>

//       <span
//         className="
//           text-xs
//           text-gray-400
//         "
//       >

//         Updated

//       </span>

//     </div>

//     {/* Gradient bottom bar */}

//     <div
//       className={`
//         absolute

//         bottom-0
//         left-0

//         h-[4px]
//         w-full

//         ${gradient}

//       `}
//     />

//   </div>
// );
//   return (
//     <div className="dashboard_page_container sm:p-6 p-1  bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
//       {/* Welcome Section */}
//       <div className="flex items-center justify-between mb-2 sm:mb-5">
//         <h4 className="text-2xl lg:text-4xl font-extrabold text-gray-800 tracking-tight">
//           Hi,{" "}
//           <span className=" bg-gradient-to-r from-[#35A853] to-[#289144] bg-clip-text text-transparent">
//             {`${user?.firstname}`}
//           </span>{" "}
//           👋
//         </h4>
//       </div>

//       {/* Subscription Info */}
//       <div className="mb-3">
//         <SubscriptionCard subscription={plan?.subscription} shop={shop} SelectedTemplate={SelectedTemplate} />
//       </div>

//       {/* Stats Section */}
//       <h5 className="text-xl font-bold text-gray-700 mb-6 tracking-wide">
//         Quick Status
//       </h5>

// <div
//   className="
//     grid
//     grid-cols-2
//     sm:grid-cols-2
//     lg:grid-cols-3
//     xl:grid-cols-3

//     gap-3
//     sm:gap-5

//     mb-8

//     px-2
//     sm:px-0
//   "
// >

//   {/* Stores */}
//   <StatCard
//     icon={Store}
//     title="My Stores"
//     value={TotalShop}
//     gradient="
//       bg-gradient-to-br
//       from-[#35A853]
//       to-[#1F8A3B]
//     "
//     animation="animate-fadeInUp"
//   />

//   {/* Categories */}
//   <StatCard
//     icon={Layers}
//     title="Categories"
//     value={TotalCategory}
//     gradient="
//       bg-gradient-to-br
//       from-[#A855F7]
//       to-[#7E22CE]
//     "
//     animation="animate-fadeInUp delay-300"
//   />

//   {/* Products */}
//   <StatCard
//     icon={Package}
//     title="Products"
//     value={TotalItems}
//     gradient="
//       bg-gradient-to-br
//       from-[#F59E0B]
//       to-[#D97706]
//     "
//     animation="animate-fadeInUp delay-450"
//   />

//   {/* Customers */}
//   <StatCard
//     icon={Users}
//     title="Customers"
//     value={TotalClients}
//     gradient="
//       bg-gradient-to-br
//       from-[#3B82F6]
//       to-[#1D4ED8]
//     "
//     animation="animate-fadeInUp delay-150"
//   />

//   {/* Orders */}
//   <StatCard
//     icon={ShoppingCart}
//     title="Orders"
//     value={TotalOrders}
//     gradient="
//       bg-gradient-to-br
//       from-[#14B8A6]
//       to-[#0F766E]
//     "
//     animation="animate-fadeInUp delay-600"
//   />

//   {/* Revenue */}
//   <StatCard
//     icon={DollarSign}
//     title="Revenue"
//     value={`₹${revenue}`}
//     gradient="
//       bg-gradient-to-br
//       from-[#166534]
//       to-[#052E16]
//     "
//     animation="animate-fadeInUp delay-750"
//   />

// </div>
//       {/* Overview Chart */}
//       <div className="bg-white p-0 pb-20 transform transition-all duration-500 hover:scale-[1.01]">
//         <OverviewChart
//           TotalShop={TotalShop}
//           TotalCategory={TotalCategory}
//           TotalItems={TotalItems}
//         />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useContext, useEffect, useMemo, useState } from "react";

import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";
import SubscriptionCard from "./SubscriptionCard";

import {
  Store,
  Layers,
  Package,
  IndianRupee,
  ShoppingCart,
  Users,
  ArrowUpRight,
  RefreshCw,
  LayoutDashboard,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Clock3,
  TrendingUp,
  Activity,
} from "lucide-react";

import axios from "axios";
import { useNavigate } from "react-router-dom";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(Number(value) || 0);

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

// --------------------------------------------------
// Skeleton
// --------------------------------------------------

const StatSkeleton = () => (
  <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
    <div className="flex items-center justify-between">
      <div className="h-3 w-24 rounded bg-slate-200" />
      <div className="h-11 w-11 rounded-xl bg-slate-200" />
    </div>
    <div className="mt-5 h-8 w-20 rounded bg-slate-200" />
    <div className="mt-4 h-3 w-28 rounded bg-slate-100" />
  </div>
);

// --------------------------------------------------
// Stat Card
// --------------------------------------------------

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconStyle,
  accent,
  loading,
}) => {
  if (loading) return <StatSkeleton />;

  // Convert gradient classes into subtle icon backgrounds.
  const iconColors = {
    "bg-emerald-600": "bg-emerald-50 text-emerald-700",
    "bg-violet-600": "bg-violet-50 text-violet-700",
    "bg-amber-500": "bg-amber-50 text-amber-700",
    "bg-blue-600": "bg-blue-50 text-blue-700",
    "bg-cyan-600": "bg-cyan-50 text-cyan-700",
    "bg-green-700": "bg-green-50 text-green-700",
  };

  const iconColor = iconColors[iconStyle] || "bg-slate-50 text-slate-600";

  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:p-5">
      {/* Top section */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] font-semibold tracking-wide text-slate-500 sm:text-[13px]">
          {title}
        </p>

        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-105 ${iconColor}`}
        >
          <Icon size={18} strokeWidth={1.9} />
        </div>
      </div>

      {/* Value */}
      <div className="mt-4">
        <h3 className="break-words text-[25px] font-bold leading-none tracking-tight text-slate-800 sm:text-[29px]">
          {value}
        </h3>

        <p className="mt-2 text-[11px] font-medium text-slate-400 sm:text-xs">
          {description}
        </p>
      </div>

      {/* Subtle bottom accent */}
      <div
        className={`absolute bottom-0 left-4 right-4 h-[2px] rounded-full opacity-50 transition-all duration-300 group-hover:left-0 group-hover:right-0 group-hover:opacity-100 ${accent}`}
      />
    </div>
  );
};

// --------------------------------------------------
// Section Heading
// --------------------------------------------------

const SectionHeading = ({ title, subtitle, icon: Icon }) => (
  <div className="mb-4 flex items-center gap-3">
    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
      <Icon size={18} />
    </div>

    <div>
      <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
        {title}
      </h2>

      {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
    </div>
  </div>
);

// --------------------------------------------------
// Main Dashboard
// --------------------------------------------------

const Dashboard = () => {
  const {
    shop = [],
    category = [],
    items = [],
    plan,
    user,
    backendUrl,
    orders = [],
    setOrders,
    SelectedTemplate,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const [clients, setClients] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const activeShop = shop?.[0];

  const shopId = activeShop?._id;
  const shopUsername = activeShop?.shopUsername;

  // --------------------------------------------------
  // Subscription Guard
  // --------------------------------------------------

  useEffect(() => {
    // Wait until plan data is available.
    if (!plan) return;

    const hasSubscription =
      plan.subscription && Object.keys(plan.subscription).length > 0;

    if (!hasSubscription) {
      navigate("/client/My-Shop", { replace: true });
    }
  }, [plan, navigate]);

  // --------------------------------------------------
  // Dashboard Data Fetching
  // --------------------------------------------------

  const fetchDashboardData = async (isRefresh = false) => {
    if (!shopId || !shopUsername) {
      setClients([]);
      setRevenue(0);
      setLoading(false);
      return;
    }

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const [clientsResult, ordersResult] = await Promise.allSettled([
        axios.get(`${backendUrl}/api/clientAuth/${shopUsername}/clients`, {
          withCredentials: true,
        }),

        axios.get(`${backendUrl}/api/orders/shop/${shopId}`, {
          withCredentials: true,
        }),
      ]);

      // Clients
      if (clientsResult.status === "fulfilled") {
        const response = clientsResult.value.data;

        setClients(response?.success ? response.clients || [] : []);
      } else {
        setClients([]);
        console.error(
          "Clients fetch failed:",
          clientsResult.reason?.response?.data?.message ||
            clientsResult.reason?.message,
        );
      }

      // Orders and revenue
      if (ordersResult.status === "fulfilled") {
        const response = ordersResult.value.data;

        if (response?.success) {
          const fetchedOrders = response.orders || [];

          setOrders?.(fetchedOrders);

          const total = fetchedOrders.reduce((sum, order) => {
            return sum + (Number(order.totalAmount) || 0);
          }, 0);

          setRevenue(total);
        } else {
          setRevenue(0);
          setOrders?.([]);
        }
      } else {
        console.error(
          "Orders fetch failed:",
          ordersResult.reason?.response?.data?.message ||
            ordersResult.reason?.message,
        );
        setRevenue(0);
      }
    } catch (error) {
      console.error(
        "Dashboard fetch error:",
        error.response?.data?.message || error.message,
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!shopId || !shopUsername) return;

    fetchDashboardData();

    // Fetch again when the active shop changes.
  }, [shopId, shopUsername, backendUrl]);

  // --------------------------------------------------
  // Dashboard Metrics
  // --------------------------------------------------

  const metrics = useMemo(() => {
    return {
      totalShops: shop?.length || 0,
      totalCategories: category?.length || 0,
      totalProducts: items?.length || 0,
      totalClients: clients?.length || 0,
      totalOrders: orders?.length || 0,
      totalRevenue: revenue,
    };
  }, [shop, category, items, clients, orders, revenue]);

  // --------------------------------------------------
  // Shop Details
  // --------------------------------------------------

  const shopName =
    activeShop?.shopName || activeShop?.name || "Your Online Store";

  const shopType =
    activeShop?.shopType || activeShop?.businessType || "Online Store";

  const shopStatus = activeShop?.status || "Active";

  // --------------------------------------------------
  // Stat Cards
  // --------------------------------------------------

  const stats = [
    {
      title: "Total Stores",
      value: formatNumber(metrics.totalShops),
      description: "Registered stores",
      icon: Store,
      iconStyle: "bg-emerald-600",
      accent: "bg-emerald-500",
    },
    {
      title: "Categories",
      value: formatNumber(metrics.totalCategories),
      description: "Available categories",
      icon: Layers,
      iconStyle: "bg-violet-600",
      accent: "bg-violet-500",
    },
    {
      title: "Products",
      value: formatNumber(metrics.totalProducts),
      description: "Products in catalog",
      icon: Package,
      iconStyle: "bg-amber-500",
      accent: "bg-amber-400",
    },
    {
      title: "Customers",
      value: formatNumber(metrics.totalClients),
      description: "Registered customers",
      icon: Users,
      iconStyle: "bg-blue-600",
      accent: "bg-blue-500",
    },
    {
      title: "Total Orders",
      value: formatNumber(metrics.totalOrders),
      description: "Orders received",
      icon: ShoppingCart,
      iconStyle: "bg-cyan-600",
      accent: "bg-cyan-500",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(metrics.totalRevenue),
      description: "Total order value",
      icon: IndianRupee,
      iconStyle: "bg-green-700",
      accent: "bg-green-600",
    },
  ];
  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-[#f5f7f8] px-1 py-2 sm:px-2 sm:py-2 lg:px-2">
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* ----------------------------------------- */}
        {/* Header */}
        {/* ----------------------------------------- */}

        <section className="flex flex-row justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">
              <LayoutDashboard size={14} />
              Seller Dashboard
            </div>

            <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Welcome back,{" "}
              <span className="text-emerald-700">
                {user?.firstname || "Seller"}
              </span>
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Here's what's happening with your store today.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing || !shopId}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </section>

        {/* ----------------------------------------- */}
        {/* Shop Overview */}
        {/* ----------------------------------------- */}

        <section className="relative overflow-hidden rounded-md bg-gradient-to-r from-[#23885b] via-[#71c29b] to-[#228b55] p-5 text-white shadow-lg sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/[0.05] blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
                  <Store size={15} />
                </span>

                <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                  Store Overview
                </span>
              </div>

              <h2 className="break-words text-2xl font-black tracking-tight sm:text-3xl">
                {shopName}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                  {shopType}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/15 px-3 py-1 text-xs font-bold text-emerald-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {shopStatus}
                </span>
              </div>

              {shopUsername && (
                <p className="mt-4 text-xs text-emerald-100/80">
                  Store username: @{shopUsername}
                </p>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigate("/client/My-Shop")}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
              >
                Manage Store
                <ArrowUpRight size={16} />
              </button>

              {shopUsername && (
                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      `https://${shopUsername}.onlineshop4u.in`,
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <ExternalLink size={15} />
                  View Store
                </button>
              )}
            </div>
          </div>

          <div className="relative mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div>
              <p className="text-xs text-emerald-100/75">Products</p>
              <p className="mt-1 text-xl font-extrabold">
                {formatNumber(metrics.totalProducts)}
              </p>
            </div>

            <div>
              <p className="text-xs text-emerald-100/75">Orders</p>
              <p className="mt-1 text-xl font-extrabold">
                {formatNumber(metrics.totalOrders)}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-emerald-100/75">Customers</p>
              <p className="mt-1 text-xl font-extrabold">
                {formatNumber(metrics.totalClients)}
              </p>
            </div>
          </div>
        </section>

        {/* ----------------------------------------- */}
        {/* Subscription */}
        {/* ----------------------------------------- */}

        <section>
          <SectionHeading
            title="Subscription & Plan"
            subtitle="Your current store subscription details"
            icon={CheckCircle2}
          />

          <SubscriptionCard
            subscription={plan?.subscription}
            shop={shop}
            SelectedTemplate={SelectedTemplate}
          />
        </section>

        {/* ----------------------------------------- */}
        {/* Statistics */}
        {/* ----------------------------------------- */}

        <section>
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <SectionHeading
                title="Business Overview"
                subtitle="A quick snapshot of your store performance"
                icon={Activity}
              />
            </div>

            <span className="text-xs font-medium text-slate-400">
              {loading ? "Updating statistics..." : "Latest fetched data"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} loading={loading} />
            ))}
          </div>
        </section>

        {/* ----------------------------------------- */}
        {/* Analytics */}
        {/* ----------------------------------------- */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-1 pb-6 sm:p-0">
            <OverviewChart
              TotalShop={metrics.totalShops}
              TotalCategory={metrics.totalCategories}
              TotalItems={metrics.totalProducts}
              dashboardData={{
                clients,
                orders,
                revenue,
              }}
            />
          </div>
        </section>

        {/* ----------------------------------------- */}
        {/* Footer Information */}
        {/* ----------------------------------------- */}

        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 text-xs text-slate-400">
          <span>Seller Dashboard · OnlineShop4U</span>

          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={13} />
            Dashboard data refreshes when you reload or press Refresh.
          </span>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
