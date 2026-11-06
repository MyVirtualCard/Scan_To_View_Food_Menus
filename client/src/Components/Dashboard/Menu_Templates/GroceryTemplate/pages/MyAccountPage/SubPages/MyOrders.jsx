import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import Lottie from "lottie-react";
import { AppContext } from "../../../../../../../../Context/Global_Context";
import axios from "axios";
import { motion } from "framer-motion";
import emptyOrders from "../../../../../../../assets/Lottie_Animation/empty_wishlist.json";
import { BiRightArrowAlt } from "react-icons/bi";
import { FiShoppingBag } from "react-icons/fi";
import { Home, Menu } from "lucide-react";
import OrdersPage from "./Orders";
import { SocketContext } from "../../../../../../../../Context/Socket_Context";

const EmptyOrders = ({ Shop }) => {
  const navigate = useNavigate();
  let { setSidebarOpen, lastSegment } = useOutletContext();

  const buildPath = (path) => {
    const hostname = window.location.hostname
      .replace(/^www\./, "")
      .toLowerCase();

    const isMain = hostname === "localhost" || hostname === "onlineshop4u.in";

    return isMain ? `/${Shop?.shopUsername}${path}` : path;
  };

  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center px-2 sm:px-4 bg-gray-50 relative">
      <button
        onClick={() => setSidebarOpen(true)}
        className="bg-white border text-gray-700 border-gray-200 fixed top-20 left-2
       p-2 rounded-sm
          hover:bg-gray-100 active:scale-95 transition flex place-items-center justify-start gap-2"
      >
        <Menu size={20} /> <span>My {lastSegment}</span>
      </button>
      <div className="SM:max-w-xl w-full border border-gray-100 p-1 sm:p-10 text-center flex flex-col items-center">
        {/* Illustration */}
        <div className="w-56 sm:w-72 mb-6">
          <Lottie animationData={emptyOrders} loop autoplay />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          No Orders Yet
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed mb-8 max-w-md">
          You haven’t placed any orders yet. Start exploring our collection and
          place your first order today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-row sm:flex-row gap-4 w-full justify-center">
          <button
            onClick={() => navigate(buildPath("/products"))}
            className="flex items-center justify-center gap-1 sm:gap-2
              bg-gradient-to-r from-violet-600 to-violet-700
              hover:from-violet-700 hover:to-violet-800
              text-white px-4 sm:px-8 py-2 rounded-md text-[0.7rem] sm:text-sm font-semibold
              shadow-md transition-all duration-300 active:scale-[0.98]"
          >
            <FiShoppingBag size={16} />
            Start Shopping
            <BiRightArrowAlt size={18} />
          </button>

          <button
            onClick={() => navigate(buildPath("/"))}
            className="flex items-center justify-center gap-1 sm:gap-2 px-4 py-2 sm:px-8 sm:py-3 rounded-md text-sm font-medium
              border border-gray-300 text-gray-700
              hover:bg-gray-100 transition"
          >
            <Home size={25} />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

const MyOrders = () => {
  const navigate = useNavigate();
  let { Shop } = useOutletContext();
  const { backendUrl, client } = useContext(AppContext);

  const { socket } = useContext(SocketContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shop, setShop] = useState(null);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  // Fetch orders
  const fetchOrders = async () => {
    try {
      if (!client?._id) return;

      setOrdersLoading(true);

      const res = await axios.get(
        `${backendUrl}/api/clients/${client._id}/orders`,
      );

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  // Live updates
  useEffect(() => {
    if (!socket || !client?._id) return;
    socket.emit("joinRoom", client._id);
    socket.on("orderStatusUpdated", (data) => {
      setOrders((prev) =>
        prev.map((order) =>
          order._id === data.orderId
            ? { ...order, status: data.status }
            : order,
        ),
      );
    });
    return () => socket.off("orderStatusUpdated");
  }, [socket, client?._id]);

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);

        await Promise.all([client?._id ? fetchOrders() : null]);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [client?._id]);

  if (ordersLoading) {
    return (
      <div className="flex relative flex-col items-center justify-center min-h-screen bg-gray-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"
        ></motion.div>
        <div className="flex space-x-2 text-gray-700 text-lg font-semibold">
          <span>Fetching your orders</span>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
            className="inline-block"
          >
            .
          </motion.span>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
            className="inline-block"
          >
            .
          </motion.span>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
            className="inline-block"
          >
            .
          </motion.span>
        </div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, delay: 0.6 }}
          className="mt-4 text-4xl"
        >
          🛒
        </motion.div>
      </div>
    );
  }
  if (orders?.length === 0) {
    return (
      <>
        <EmptyOrders Shop={Shop} />
      </>
    );
  }
  return (
    <>
      <OrdersPage />
    </>
  );
};

export default MyOrders;
