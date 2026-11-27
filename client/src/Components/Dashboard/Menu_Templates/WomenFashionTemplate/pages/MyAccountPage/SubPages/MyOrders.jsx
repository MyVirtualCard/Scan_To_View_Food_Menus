// import React, { useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useOutletContext } from "react-router-dom";
// import Lottie from "lottie-react";
// import { AppContext } from "../../../../../../../../Context/Global_Context";
// import axios from "axios";
// import { motion } from "framer-motion";
// import emptyOrders from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
// import { BiRightArrowAlt } from "react-icons/bi";
// import { FiShoppingBag } from "react-icons/fi";
// import { Home, Menu } from "lucide-react";
// import OrdersPage from "./Orders";
// import { SocketContext } from "../../../../../../../../Context/Socket_Context";

// const EmptyOrders = ({ Shop }) => {
//   const navigate = useNavigate();
//   let { setSidebarOpen, lastSegment } = useOutletContext();

//   const buildPath = (path) => {
//     const hostname = window.location.hostname
//       .replace(/^www\./, "")
//       .toLowerCase();

//     const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

//     return isMain ? `/${Shop?.shopUsername}${path}` : path;
//   };

//   return (
//     <div className="w-full min-h-[75vh] flex items-center justify-center px-2 sm:px-4 bg-gray-50 relative">
//       <button
//         onClick={() => setSidebarOpen(true)}
//         className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
//        p-2 rounded-sm
//           hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
//       >
//         <Menu size={20} /> <span>My {lastSegment}</span>
//       </button>
//       <div className="SM:max-w-xl w-full border border-gray-100 p-1 sm:p-10 text-center flex flex-col items-center">
//         {/* Illustration */}
//         <div className="w-56 sm:w-72 mb-6">
//           <Lottie animationData={emptyOrders} loop autoplay />
//         </div>

//         {/* Heading */}
//         <h2 className="text-2xl font-semibold text-gray-800 mb-3">
//           No Orders Yet
//         </h2>

//         {/* Description */}
//         <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
//           You haven’t placed any orders yet. Start exploring our collection and
//           place your first order today.
//         </p>

//         {/* CTA Buttons */}
//         <div className="flex flex-row sm:flex-row gap-4 w-full justify-center">
//           <button
//             onClick={() => navigate(buildPath("/products"))}
//             className="flex items-center justify-center gap-1 sm:gap-2
//               bg-gradient-to-r from-violet-600 to-violet-700
//               hover:from-violet-700 hover:to-violet-800
//               text-white px-4 sm:px-8 py-2 rounded-md text-[0.7rem] sm:text-sm font-semibold
//               shadow-md transition-all duration-300 active:scale-[0.98]"
//           >
//             <FiShoppingBag size={16} />
//             Start Shopping
//             <BiRightArrowAlt size={18} />
//           </button>

//           <button
//             onClick={() => navigate(buildPath("/"))}
//             className="flex items-center justify-center gap-1 sm:gap-2 px-4 py-2 sm:px-8 sm:py-3 rounded-md text-sm font-medium
//               border border-gray-300 text-gray-700
//               hover:bg-gray-100 transition"
//           >
//             <Home size={25} />
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const MyOrders = () => {
//   const navigate = useNavigate();
//   let { Shop } = useOutletContext();
//   const { backendUrl, client } = useContext(AppContext);

//   const { socket } = useContext(SocketContext);
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [shop, setShop] = useState(null);
//   const [ordersLoading, setOrdersLoading] = useState(false);
//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

//   // Fetch orders
//   const fetchOrders = async () => {
//     try {
//       if (!client?._id) return;

//       setOrdersLoading(true);

//       const res = await axios.get(
//         `${backendUrl}/api/clients/${client._id}/orders`,
//       );

//       if (res.data.success) {
//         setOrders(res.data.orders);
//       }
//     } catch (err) {
//       console.error("Failed to fetch orders:", err);
//     } finally {
//       setOrdersLoading(false);
//     }
//   };

//   // Live updates
//   useEffect(() => {
//     if (!socket || !client?._id) return;
//     socket.emit("joinRoom", client._id);
//     socket.on("orderStatusUpdated", (data) => {
//       setOrders((prev) =>
//         prev.map((order) =>
//           order._id === data.orderId
//             ? { ...order, status: data.status }
//             : order,
//         ),
//       );
//     });
//     return () => socket.off("orderStatusUpdated");
//   }, [socket, client?._id]);

//   useEffect(() => {
//     const init = async () => {
//       try {
//         setLoading(true);

//         await Promise.all([client?._id ? fetchOrders() : null]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     init();
//   }, [client?._id]);

//   if (ordersLoading) {
//     return (
//       <div className="flex relative flex-col items-center justify-center min-h-screen bg-gray-50">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ repeat: Infinity, duration: 1 }}
//           className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"
//         ></motion.div>
//         <div className="flex space-x-2 text-gray-700 text-lg font-semibold">
//           <span>Fetching your orders</span>
//           <motion.span
//             animate={{ y: [0, -5, 0] }}
//             transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
//             className="inline-block"
//           >
//             .
//           </motion.span>
//           <motion.span
//             animate={{ y: [0, -5, 0] }}
//             transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
//             className="inline-block"
//           >
//             .
//           </motion.span>
//           <motion.span
//             animate={{ y: [0, -5, 0] }}
//             transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
//             className="inline-block"
//           >
//             .
//           </motion.span>
//         </div>
//         <motion.div
//           animate={{ y: [0, -15, 0] }}
//           transition={{ repeat: Infinity, duration: 0.8, delay: 0.6 }}
//           className="mt-4 text-4xl"
//         >
//           🛒
//         </motion.div>
//       </div>
//     );
//   }
//   if (orders?.length === 0) {
//     return (
//       <>
//         <EmptyOrders Shop={Shop} />
//       </>
//     );
//   }
//   return (
//     <>
//       <OrdersPage />
//     </>
//   );
// };

// export default MyOrders;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import {
  Package,
  ShoppingBag,
  ArrowRight,
  RefreshCw,
  Clock3,
  CheckCircle2,
  Truck,
  Menu,
  ClipboardList,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import { AppContext } from "../../../../../../../../Context/Global_Context";
import { SocketContext } from "../../../../../../../../Context/Socket_Context";
import emptyOrders from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import OrdersPage from "./Orders";

const getShopPath = (path, shopUsername) => {
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "localhost" || hostname === "onlineshop4u.in";

  return isMainDomain ? `/${shopUsername}${path}` : path;
};

// Reusable loading skeleton
const OrdersLoading = () => (
  <div className="space-y-5">
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="h-24 animate-pulse rounded-2xl border border-gray-100 bg-white"
        />
      ))}
    </div>

    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
      <div className="mb-5 h-5 w-40 animate-pulse rounded bg-gray-100" />

      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="flex items-center gap-4 border-b border-gray-100 py-4 last:border-0"
        >
          <div className="h-16 w-16 shrink-0 animate-pulse rounded-md bg-gray-100" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
          </div>
          <div className="h-8 w-20 animate-pulse rounded-lg bg-gray-100" />
        </div>
      ))}
    </div>
  </div>
);

// Empty orders screen
const EmptyOrders = ({ Shop, setSidebarOpen, onShopNow }) => {
  return (
    <div className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-md border border-gray-100 bg-white px-2 py-2 sm:min-h-[420px] sm:px-2">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#edf3e8] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#f1f6eb] blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-md text-center">
        <div className="relative mx-auto mb-5 flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60">
          <div className="absolute inset-3 rounded-full bg-[#f2f7ed]" />
          <Lottie
            animationData={emptyOrders}
            loop
            autoplay
            className="relative z-10"
          />
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#edf3e8] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#63854a]">
          <ShoppingBag size={13} />
          Your shopping journey starts here
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
          No orders yet!
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
          You haven't placed an order with{" "}
          <span className="font-semibold text-gray-700">
            {Shop?.shopName || "our store"}
          </span>{" "}
          yet. Explore our collection and find something you'll love.
        </p>

        <button
          type="button"
          onClick={onShopNow}
          className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#63854a] px-7 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:bg-[#52713e] active:scale-[0.98]"
        >
          <ShoppingBag size={17} />
          Start Shopping
          <ArrowRight size={17} />
        </button>

        <p className="mt-4 text-[11px] text-gray-400">
          Your future orders will appear here.
        </p>
      </div>
    </div>
  );
};

// Not signed in state
const OrdersSignIn = ({ setSignUpToggle, setSidebarOpen }) => (
  <div className="flex min-h-[420px] flex-col items-center justify-center rounded-md border border-gray-100 bg-white px-5 py-12 text-center">
    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-md bg-[#edf3e8] text-[#63854a]">
      <Package size={36} />
    </div>

    <h2 className="text-2xl font-extrabold text-gray-900">
      Sign in to view your orders
    </h2>

    <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
      Log in to check your purchases, track deliveries and view your order
      history.
    </p>

    <button
      type="button"
      onClick={() => setSignUpToggle?.(true)}
      className="mt-6 rounded-md bg-[#63854a] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#52713e]"
    >
      Sign In / Create Account
    </button>

    <button
      type="button"
      onClick={() => setSidebarOpen?.(true)}
      className="mt-4 text-xs font-semibold text-gray-400 hover:text-[#63854a] md:hidden"
    >
      Open account menu
    </button>
  </div>
);

const MyOrders = () => {
  const navigate = useNavigate();

  const { Shop, setSidebarOpen } = useOutletContext();

  const { backendUrl, client, setSignUpToggle } = useContext(AppContext);

  const { socket } = useContext(SocketContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const clientId = client?._id;
  const shopUsername = Shop?.shopUsername;

  // Fetch customer orders
  const fetchOrders = useCallback(
    async (showRefresh = false) => {
      if (!clientId) {
        setOrders([]);
        setLoading(false);
        return;
      }

      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const response = await axios.get(
          `${backendUrl}/api/clients/${clientId}/orders`,
          {
            withCredentials: true,
          },
        );

        if (!response.data?.success) {
          throw new Error(response.data?.message || "Unable to load orders");
        }

        setOrders(response.data.orders || []);
      } catch (err) {
        console.error("Failed to fetch orders:", err);

        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Unable to load your orders";

        setError(message);

        if (showRefresh) {
          toast.error(message);
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl, clientId],
  );

  // Initial fetch and client change
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Live order status updates
  useEffect(() => {
    if (!socket || !clientId) return;

    const handleOrderStatusUpdated = (data) => {
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === data.orderId
            ? { ...order, status: data.status }
            : order,
        ),
      );
    };

    socket.emit("joinRoom", clientId);

    socket.on("orderStatusUpdated", handleOrderStatusUpdated);

    return () => {
      socket.off("orderStatusUpdated", handleOrderStatusUpdated);
    };
  }, [socket, clientId]);

  // Order summary
  const orderStats = useMemo(() => {
    const total = orders.length;

    const normalizedStatus = (order) =>
      String(order.status || "").toLowerCase();

    const delivered = orders.filter((order) =>
      normalizedStatus(order).includes("deliver"),
    ).length;

    const processing = orders.filter((order) => {
      const status = normalizedStatus(order);

      return (
        status.includes("pending") ||
        status.includes("process") ||
        status.includes("confirm") ||
        status.includes("ship")
      );
    }).length;

    return {
      total,
      delivered,
      processing,
    };
  }, [orders]);

  const handleShopNow = () => {
    navigate(getShopPath("/products", shopUsername));
  };

  // Sign-in state
  if (!loading && !clientId) {
    return (
      <OrdersSignIn
        setSignUpToggle={setSignUpToggle}
        setSidebarOpen={setSidebarOpen}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 pb-5">
      {/* Page introduction */}
      <section className="relative overflow-hidden rounded-md bg-gradient-to-r from-[#243a28] via-[#365538] to-[#63854a] px-2 py-2 text-white shadow-lg shadow-[#63854a]/10 sm:px-4 sm:py-4">
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border-[30px] border-white/[0.05]" />

        <div className="relative flex  items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <Package size={window.innerWidth > 767 ? 24 : 20} />
            </div>

            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Your account
                </span>
                <Sparkles size={12} className="text-[#c7e7a5]" />
              </div>

              <h1 className="text-sm font-extrabold tracking-tight sm:text-2xl">
                My Orders
              </h1>

              <p className="mt-1 text-xs text-white/70 sm:text-sm">
                View purchases and track your deliveries
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchOrders(true)}
            disabled={loading || refreshing}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20 disabled:opacity-50"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </section>

      {/* Order statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-gray-300 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-gray-500">
              Total Orders
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#edf3e8] text-[#63854a]">
              <ClipboardList size={17} />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold tabular-nums text-gray-900">
            {loading ? "—" : orderStats.total}
          </p>
          <p className="mt-1 text-[10px] text-gray-400">All your purchases</p>
        </div>

        <div className="rounded-md border border-gray-300 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-gray-500">
              In Progress
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-50 text-amber-600">
              <Truck size={17} />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold tabular-nums text-gray-900">
            {loading ? "—" : orderStats.processing}
          </p>
          <p className="mt-1 text-[10px] text-gray-400">
            Processing and shipping
          </p>
        </div>

        <div className="col-span-2 rounded-md border border-gray-300 bg-white p-4 shadow-sm sm:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-gray-500">
              Delivered
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={17} />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold tabular-nums text-gray-900">
            {loading ? "—" : orderStats.delivered}
          </p>
          <p className="mt-1 text-[10px] text-gray-400">
            Successfully delivered
          </p>
        </div>
      </div>

      {/* Orders section */}
      <section className="overflow-hidden rounded-md border border-gray-300 bg-white shadow-sm">
        <div className="p-1 sm:p-1">
          {loading ? (
            <OrdersLoading />
          ) : error && orders.length === 0 ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center px-4 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <Clock3 size={25} />
              </div>

              <h3 className="text-base font-bold text-gray-900">
                Couldn't load your orders
              </h3>

              <p className="mt-2 max-w-sm text-xs leading-5 text-gray-500">
                {error}
              </p>

              <button
                type="button"
                onClick={() => fetchOrders(true)}
                disabled={refreshing}
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#63854a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#52713e] disabled:opacity-50"
              >
                <RefreshCw
                  size={14}
                  className={refreshing ? "animate-spin" : ""}
                />
                Try Again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <EmptyOrders
              Shop={Shop}
              setSidebarOpen={setSidebarOpen}
              onShopNow={handleShopNow}
            />
          ) : (
            <OrdersPage
              orders={orders}
              refreshOrders={fetchOrders}
              Shop={Shop}
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default MyOrders;
