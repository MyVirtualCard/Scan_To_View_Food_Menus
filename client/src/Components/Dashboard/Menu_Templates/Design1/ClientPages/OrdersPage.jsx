import React, { useContext, useEffect, useState } from "react";
import {
  FaBox,
  FaUser,
  FaHeart,
  FaSignOutAlt,
  FaHandPointLeft,
  FaMapMarkerAlt,
  FaClock,
  FaPhone,
  FaPhoneAlt,
  FaCartArrowDown,
} from "react-icons/fa";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import StoreFooter from "../Footer/StoreFooter";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { StatusStepper } from "./Stepper";
import ItemsCarousel from "./ItemsCarousel";
import Sidebar from "./sideBar";

const OrdersPage = () => {
  const navigate = useNavigate();
  const { backendUrl, client, setClient, socket } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shop, setShop] = useState(null);
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

    // Fetch shop data
  const fetchShopData = async () => {
    try {
      const apiUrl =
        hostname === "localhost" || hostname === "onlineshop4u.in"
          ? `${backendUrl}/api/alldata/${
              window.location.pathname.split("/").filter(Boolean)[0]
            }`
          : `${backendUrl}/api/alldata/customShop/${hostname}`;

      const res = await axios.get(apiUrl);
      setShop(res.data.shop || null);
    } catch (err) {
      console.error("❌ Fetch shop error:", err);
      setShop(null);
    } finally {
      setLoading(false);
    }
  };
  // Fetch orders
  useEffect(() => {
    if (!client?._id) return;
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/clients/${client._id}/orders`
        );
        if (res.data.success) setOrders(res.data.orders);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
    fetchShopData();
  }, [client?._id, backendUrl]);

  // Live updates
  useEffect(() => {
    if (!socket || !client?._id) return;
    socket.emit("joinRoom", client._id);
    socket.on("orderStatusUpdated", (data) => {
      setOrders((prev) =>
        prev.map((order) =>
          order._id === data.orderId ? { ...order, status: data.status } : order
        )
      );
    });
    return () => socket.off("orderStatusUpdated");
  }, [socket, client?._id]);


  // Logout
  const logout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(backendUrl + "/api/clientAuth/logout", {
        withCredentials: true,
      });
      setClient(null);
      toast.dismiss(toastId);
      toast.success("Logout Successfully!");
      const hostname = window.location.hostname
        .replace(/^www\./, "")
        .toLowerCase();
      navigate(
        hostname === "localhost" || hostname === "onlineshop4u.in"
          ? `/${shop?.shopUsername}`
          : `/`
      );
    } catch (err) {
      toast.dismiss(toastId);
      toast.error(err.response?.data?.message || "Logout failed");
    }
  };

  if (loading) {
    return (
     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      {/* Spinner */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"
      ></motion.div>

      {/* Animated Text */}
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

      {/* Optional: bouncing emoji */}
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

  return (
    <div className="bg-gray-50 min-h-screen pt-[10vh] px-2 sm:px-4">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-4 relative">
        {/* Sidebar */}
          <Sidebar client={client} shop={shop} loading={loading}/>

        {/* Orders Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex-1 sm:p-0 pt-[10vh]"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <FaBox className="text-blue-600" /> My Orders
            <sup  className="ml-0 text-sm bg-gray-200 px-3 py-1 text-green-800 rounded-full">
              {orders.length}
            </sup>
          </h2>

          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-10">
              No orders found. Start shopping!
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 sm:p-4"
                >
                  {/* Order Header */}
                  <div className="flex relative justify-between items-start sm:items-center flex-row sm:flex-row sm:gap-2 mb-2">
                    <div>
                      <p className="font-medium text-gray-700">
                        Order ID:{" "}
                        <span className="text-gray-900">{order.orderId}</span>
                      </p>
                      <p className="text-gray-500 text-sm flex items-center gap-1">
                        <FaClock /> {new Date(order.createdAt).toLocaleString()}
                      </p>
                      {/* Total Items Badge */}
                      <div className="text-blue-400 px-0 py-1 rounded-sm font-medium z-20 text-sm flex place-items-center gap-1 ">
                        <FaCartArrowDown />
                        <small>
                          Ordered {order.items.length}{" "}
                          {order.items.length > 1 ? "Products" : "Product"}
                        </small>
                      </div>
                    </div>
                    {order.status === "Delivered" ? (
                      <div className="flex items-center gap-2 px-3 py-2 bg-green-100 border border-green-300 rounded-xl shadow-sm">
                        <svg
                          className="w-5 h-5 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-sm font-medium text-green-800">
                          Delivered Successfully
                        </span>
                      </div>
                    ) : order.deliveryOtp ? (
                      <div className="flex items-center gap-2 px-3 py-2 bg-yellow-100 border border-yellow-300 rounded-xl shadow-sm">
                        <svg
                          className="w-5 h-5 text-yellow-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 3h12v13H3V3zM15 8h5l2 3v5H15V8zM5 20a2 2 0 100-4 2 2 0 000 4zm14 0a2 2 0 100-4 2 2 0 000 4z"
                          />
                        </svg>

                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-yellow-800">
                            Order {order.status}
                          </span>
                          <span className="text-xs text-yellow-700">
                            OTP:{" "}
                            <span className="font-semibold">
                              {order.deliveryOtp}
                            </span>
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Status Stepper */}
                  <StatusStepper status={order.status} />
                  {/* Items Horizontal Scroll */}
                  <ItemsCarousel order={order} navigate={navigate} />

                  {/* Summary */}
                  <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-sm text-gray-600">
                    <p className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-blue-500" />{" "}
                      {order?.address?.line1 +
                        "," +
                        order?.address?.city +
                        "," +
                        order?.address?.pincode || "N/A"}
                    </p>
                    <small className="flex justify-start place-items-center gap-2 text-md">
                      <FaPhoneAlt className="text-green-500" />{" "}
                      {order?.address?.phone || "N/A"}
                    </small>
                    <div className="text-gray-900 font-semibold">
                      Total: ₹{order.totalAmount}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-6 max-w-[1200px] mx-auto">
        <StoreFooter Shop={shop} />
      </div>
    </div>
  );
};

export default OrdersPage;
