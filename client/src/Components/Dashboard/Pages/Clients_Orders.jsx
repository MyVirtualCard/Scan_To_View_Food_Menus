
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import {
  FaPrint,
  FaSearch,
  FaFilter,
  FaClock,
  FaCartArrowDown,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import {   FaMoneyBillWave, FaCheckCircle } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md"
const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
import { useNavigate } from "react-router-dom";
import { ClientsOrderStatusStepper } from "./ClientsOrderStatusStepper";
import ClientsItemsCarousel from "./ClientsItemsCarousel";

const Clients_Orders = () => {
  let navigate = useNavigate();
  const { backendUrl, shop } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/orders/shop/${shop[0]?._id}`,
          { withCredentials: true }
        );
        if (data.success) {
          setOrders(data.orders);
          console.log(data.orders);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch orders");
      }
    };
    if (shop[0]?._id) fetchOrders();
  }, [shop]);

  // Filtered orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address?.phone?.includes(searchQuery);

    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter;

    const matchesPayment =
      paymentFilter === "All" ||
      order.paymentMethod?.toUpperCase() === paymentFilter.toUpperCase();

    return matchesSearch && matchesStatus && matchesPayment;
  });

  // Update status
  const updateOrderStatus = async (orderId, nextStatus, otp = null) => {
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/orders/${orderId}/status`,
        { status: nextStatus, otp },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(`Order marked as ${nextStatus}`);
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: nextStatus } : o
          )
        );
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };
  return (
    <div className="sm:p-4 p-2 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6">
        All Orders -{" "}
        {orders.length < 10 && orders.length > 0
          ? "0" + orders.length
          : orders.length}
      </h2>

      {/* 🔍 Search + Filter Bar */}
      
<div className="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 p-4 rounded-lg shadow-md mb-6">
  {/* Grid layout for mobile / row layout for desktop */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
    
    {/* 🔍 Search Box */}
    <div className="relative col-span-2">
      <FaSearch className="absolute top-3 left-3 text-indigo-500 text-lg" />
      <input
        type="text"
        placeholder="Search by Order ID, Name, or Phone..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-10 pr-3 py-2 border border-indigo-300 rounded-lg shadow-sm focus:ring-1 focus:ring-indigo-400 outline-none placeholder:text-gray-400"
      />
    </div>

    {/* 📦 Status Filter */}
    <div className="relative col-span-2 sm:col-span-1">
      <MdLocalShipping className="absolute top-3 left-3 text-green-500 text-lg" />
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg shadow-sm focus:ring-1 focus:ring-green-400 outline-none text-gray-700"
      >
        <option value="All">All Status</option>
        <option value="Confirmed">✅ Confirmed</option>
        <option value="Shipped">📦 Shipped</option>
        <option value="Delivered">🚚 Delivered</option>
      </select>
    </div>

    {/* 💰 Payment Filter */}
    <div className="relative col-span-2 sm:col-span-1">
      <FaMoneyBillWave className="absolute top-3 left-3 text-yellow-500 text-lg" />
      <select
        value={paymentFilter}
        onChange={(e) => setPaymentFilter(e.target.value)}
        className="w-full pl-10 pr-3 py-2 border border-yellow-300 rounded-lg shadow-sm focus:ring-1 focus:ring-yellow-400 outline-none text-gray-700"
      >
        <option value="All">All Payments</option>
        <option value="COD">💵 Cash on Delivery</option>
        <option value="RAZORPAY">💳 Online</option>
      </select>
    </div>
  </div>

  {/* Optional filter info summary (responsive badge) */}
  <div className="flex flex-wrap gap-2 mt-3 text-sm text-gray-600 justify-center md:justify-start">
    <span className="bg-blue-200 text-blue-700 px-2 py-1 rounded-md">
      Showing: <strong>{statusFilter}</strong>
    </span>
    <span className="bg-yellow-200 text-yellow-700 px-2 py-1 rounded-md">
      Payment: <strong>{paymentFilter}</strong>
    </span>
    {searchQuery && (
      <span className="bg-purple-200 text-purple-700 px-2 py-1 rounded-md">
        Search: “{searchQuery}”
      </span>
    )}
  </div>
</div>

      {/* 📦 Orders List */}
      {filteredOrders.length === 0 ? (
        <p className="text-gray-500 w-full justify-center flex place-items-center">
          No orders found.
        </p>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const currentStatusIndex = STATUS_FLOW.indexOf(order.status);
            const nextStatus =
              currentStatusIndex < STATUS_FLOW.length - 1
                ? STATUS_FLOW[currentStatusIndex + 1]
                : null;
            return (
              <motion.div
  key={order._id}
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
  className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4 sm:p-6 mb-6 transition hover:shadow-xl"
>
  {/* ================= Order Header ================= */}
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">

    <div className="flex sm:flex-row flex-col gap-5">
    <div className="flex flex-col gap-1">
      <p className="font-semibold text-gray-700">
        Order ID: <span className="text-gray-900">{order.orderId}</span>
      </p>
      <p className="flex items-center gap-1 text-gray-500 text-sm">
        <FaClock className="text-gray-400" />
        {new Date(order.createdAt).toLocaleString()}
      </p>
    </div>
          {/* Delivered / Status Badge */}
      {order.status === "Delivered" ? (
        <div className="flex items-center w-auto gap-2 px-3 py-2 bg-green-100 border border-green-300 rounded-sm shadow-sm">
          <FaCheckCircle className="text-green-600" />
          <span className="text-sm font-medium text-green-800">
            Delivered Successfully
          </span>
        </div>
      ) : order.deliveryOtp ? (
        <div className="flex items-center gap-2 px-3 py-2 bg-yellow-100 border border-yellow-300 rounded-sm shadow-sm">
          <FaClock className="text-yellow-600" />
          <span className="text-sm font-medium text-yellow-800">
            Order {order.status}
          </span>
        </div>
      ) : null}
    </div>


    {/* Status Actions */}
    <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
      {order.status !== "Delivered" && nextStatus && (
        <>
          {nextStatus === "Delivered" ? (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={order.otpInput || ""}
                onChange={(e) =>
                  setOrders((prev) =>
                    prev.map((o) =>
                      o._id === order._id
                        ? { ...o, otpInput: e.target.value }
                        : o
                    )
                  )
                }
                className="border px-3 py-2 rounded-sm w-full sm:w-48 text-sm border-gray-300 outline-none focus:ring-2 focus:ring-green-400"
              />
              <button
                onClick={() =>
                  updateOrderStatus(order._id, "Delivered", order.otpInput)
                }
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-sm text-sm transition"
              >
                Verify OTP & Deliver
              </button>
            </>
          ) : (
            <button
              onClick={() => updateOrderStatus(order._id, nextStatus)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-sm text-sm transition"
            >
              Mark as {nextStatus}
            </button>
          )}
        </>
      )}


    </div>
  </div>

  {/* ================= Address + Phone + Total ================= */}
  <div className="flex flex-col sm:flex-row sm:justify-between gap-3 text-sm text-gray-600 border-t border-gray-100 sm:pt-3">
    <p className="flex flex-col sm:flex-row sm:gap-1 items-start sm:items-center">
      <FaMapMarkerAlt className="text-blue-500 mr-1" />
      {order?.address?.line1}, {order?.address?.city},{" "}
      {order?.address?.pincode || "N/A"}
    </p>
    <p className="flex items-center gap-1">
      <FaPhoneAlt className="text-green-500" /> {order?.address?.phone || "N/A"}
    </p>
    <span className="text-gray-900 font-semibold">
      Total: ₹{order.totalAmount}
    </span>
  </div>

  {/* ================= Items Carousel ================= */}
  <div className="mt-4">
    <div className="flex items-center gap-2 text-blue-500 font-medium text-sm mb-2">
      <FaCartArrowDown />
      <span>
        Ordered {order.items.length}{" "}
        {order.items.length > 1 ? "Products" : "Product"}
      </span>
    </div>
    <ClientsItemsCarousel order={order} navigate={navigate} />
  </div>

  {/* ================= Status Stepper ================= */}
  <div className="mt-4">
    <ClientsOrderStatusStepper status={order.status} />
  </div>
</motion.div>

            );
          })}
        </div>
      )}
    </div>
  );
};

export default Clients_Orders;
