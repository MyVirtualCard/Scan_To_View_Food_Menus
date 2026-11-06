import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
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
import { FaMoneyBillWave, FaCheckCircle } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";
const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
import { useNavigate } from "react-router-dom";
import { ClientsOrderStatusStepper } from "./ClientsOrderStatusStepper";
import ClientsItemsCarousel from "./ClientsItemsCarousel";
import StatusStepper from "../Menu_Templates/New_Template1/MyAccountPage/SubPages/StatusStepper";
import { SocketContext } from "../../../../Context/Socket_Context";
import { FaLock } from "react-icons/fa";
import { FaTruck } from "react-icons/fa";
import { GoVerified } from "react-icons/go";
import { BiPurchaseTag } from "react-icons/bi";
import { CiDeliveryTruck } from "react-icons/ci";
const Clients_Orders = () => {
  let navigate = useNavigate();
  const { backendUrl, shop } = useContext(AppContext);
  // const { socket } = useContext(SocketContext);
  const socketContext = useContext(SocketContext);
  const socket = socketContext?.socket;
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  let [loading, setLoading] = useState(false);
  // Fetch orders
  const shopId = shop?.[0]?._id;
  useEffect(() => {
    if (!shopId) return;

    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        setLoading(true);

        const { data } = await axios.get(
          `${backendUrl}/api/orders/shop/${shopId}`,
          {
            withCredentials: true,
            signal: controller.signal,
          },
        );

        if (data.success) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        if (err.name !== "CanceledError") {
          toast.error("Failed to fetch orders");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    return () => controller.abort();
  }, [shopId, backendUrl]);
  useEffect(() => {
    if (!socket || !shopId) return;

    const handleOrderStatusUpdated = (updatedOrder) => {
      if (!updatedOrder?.orderId) return;

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          String(order._id) === String(updatedOrder.orderId)
            ? {
                ...order,
                status: updatedOrder.status,
                updatedAt: updatedOrder.updatedAt || order.updatedAt,
              }
            : order,
        ),
      );
    };

    socket.on("orderStatusUpdated", handleOrderStatusUpdated);

    return () => {
      socket.off("orderStatusUpdated", handleOrderStatusUpdated);
    };
  }, [socket, shopId]);
  // Filtered orders
  const filteredOrders = useMemo(() => {
    const search = searchQuery.toLowerCase();

    return orders.filter((order) => {
      const name = order.deliveryAddress?.fullName?.toLowerCase() || "";
      const phone = order.deliveryAddress?.phone || "";
      const orderId = order.orderId?.toLowerCase() || "";

      const matchesSearch =
        orderId.includes(search) ||
        name.includes(search) ||
        phone.includes(search);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter.toLowerCase();

      const matchesPayment =
        paymentFilter === "All" ||
        order.paymentMethod?.toLowerCase() === paymentFilter.toLowerCase();

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, searchQuery, statusFilter, paymentFilter]);

  // Update status
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  // const updateOrderStatus = async (orderId, nextStatus, otp = null) => {
  //   try {
  //     if (updatingOrderId === orderId) return;

  //     setUpdatingOrderId(orderId);

  //     const { data } = await axios.put(
  //       `${backendUrl}/api/orders/${orderId}/status`,
  //       {
  //         status: nextStatus,
  //         otp,
  //       },
  //       { withCredentials: true }
  //     );

  //     if (data.success) {
  //       toast.success(`Order marked as ${nextStatus}`);

  //       setOrders((prev) =>
  //         prev.map((o) =>
  //           o._id === orderId
  //             ? { ...o, status: nextStatus.toLowerCase() }
  //             : o
  //         )
  //       );
  //     }
  //   } catch (err) {
  //     toast.error(err.response?.data?.message || "Failed to update status");
  //   } finally {
  //     setUpdatingOrderId(null);
  //   }
  // };
  const [expandedOrders, setExpandedOrders] = useState({});
  const toggleItems = (orderId) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };
  const extractImageUrl = (imageString) => {
    if (!imageString) return "/placeholder.png";

    // Case 1: Base64 image
    if (imageString.startsWith("data:image")) {
      return imageString;
    }

    // Case 2: Normal URL
    if (imageString.startsWith("http")) {
      return imageString;
    }

    // Case 3: url: '...'
    const match = imageString.match(/url:\s*'([^']+)'/);
    if (match?.[1]) return match[1];

    return "/placeholder.png";
  };
  const [otpInputs, setOtpInputs] = useState({});
  const STATUS_FLOW = [
    "pending",
    "confirmed",
    "shipped",
    "out_for_delivery",
    "delivered",
  ];

  const getNextStatus = (status) => {
    const index = STATUS_FLOW.indexOf(status);
    return index !== -1 && index < STATUS_FLOW.length - 1
      ? STATUS_FLOW[index + 1]
      : null;
  };
  const formatStatus = (status) =>
    status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const updateOrderStatus = async (orderId, nextStatus) => {
    try {
      if (updatingOrderId === orderId) return;

      setUpdatingOrderId(orderId);

      const { data } = await axios.put(
        `${backendUrl}/api/orders/${orderId}/status`,
        { status: nextStatus },
        { withCredentials: true },
      );

      if (data.success) {
        toast.success(`Order marked as ${formatStatus(nextStatus)}`);

        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: nextStatus } : o,
          ),
        );
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const verifyDeliveryOtp = async (orderId, otp) => {
    try {
      if (!otp || otp.length !== 4) {
        toast.error("Enter valid delivery OTP");
        return;
      }

      setUpdatingOrderId(orderId);

      const { data } = await axios.post(
        `${backendUrl}/api/orders/verify-otp`,
        { orderId, otp },
        { withCredentials: true },
      );

      if (data.success) {
        toast.success("Order delivered successfully");

        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: "delivered" } : o,
          ),
        );

        setOtpInputs((prev) => ({
          ...prev,
          [orderId]: ["", "", "", "", "", ""],
        }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const OTP_LENGTH = 4;

  const OtpInput = ({ orderId, otpInputs, setOtpInputs, disabled }) => {
    const inputsRef = useRef([]);

    const otp = otpInputs[orderId] || Array(OTP_LENGTH).fill("");

    const updateOtp = (newOtp) => {
      setOtpInputs((prev) => ({
        ...prev,
        [orderId]: newOtp,
      }));
    };

    const handleChange = (e, index) => {
      const value = e.target.value.replace(/\D/g, "");

      if (!value) {
        const newOtp = [...otp];
        newOtp[index] = "";
        updateOtp(newOtp);
        return;
      }

      const newOtp = [...otp];
      newOtp[index] = value[0];

      updateOtp(newOtp);

      if (index < OTP_LENGTH - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    };

    const handleKeyDown = (e, index) => {
      if (e.key === "Backspace") {
        if (otp[index]) {
          const newOtp = [...otp];
          newOtp[index] = "";
          updateOtp(newOtp);
        } else if (index > 0) {
          inputsRef.current[index - 1]?.focus();
        }
      }

      if (e.key === "ArrowLeft" && index > 0) {
        inputsRef.current[index - 1]?.focus();
      }

      if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    };

    const handlePaste = (e) => {
      e.preventDefault();

      const pasted = e.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, OTP_LENGTH);

      if (!pasted) return;

      const newOtp = Array(OTP_LENGTH).fill("");

      pasted.split("").forEach((digit, i) => {
        newOtp[i] = digit;
      });

      updateOtp(newOtp);

      const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
      inputsRef.current[focusIndex]?.focus();
    };

    return (
      <div className="flex gap-2" onPaste={handlePaste}>
        {Array.from({ length: OTP_LENGTH }).map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            disabled={disabled}
            value={otp[index]}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="w-10 h-10 text-center text-lg font-semibold border rounded-md focus:ring-2 focus:ring-green-500 outline-none"
          />
        ))}
      </div>
    );
  };

  const DeliveryOtpVerification = ({ orderId, onVerify, loading }) => {
    const [otp, setOtp] = useState(Array(4).fill(""));
    const inputsRef = useRef([]);

    const handleChange = (value, index) => {
      if (!/^\d?$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value;

      setOtp(newOtp);

      if (value && index < 3) {
        inputsRef.current[index + 1]?.focus();
      }
    };

    const handleKeyDown = (e, index) => {
      if (e.key === "Backspace") {
        const newOtp = [...otp];

        if (otp[index]) {
          newOtp[index] = "";
        } else if (index > 0) {
          inputsRef.current[index - 1]?.focus();
        }

        setOtp(newOtp);
      }
    };

    const handleVerify = () => {
      const finalOtp = otp.join("");

      if (finalOtp.length !== 4) {
        toast.error("Enter complete OTP");
        return;
      }

      onVerify(orderId, finalOtp);
    };

    return (
      <div className="flex flex-wrap items-center w-full justify-center gap-3">
        <div className="flex gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-10 h-10 text-center border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 outline-none"
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          disabled={loading}
          className="px-4 py-2 flex place-item-center justify-center gap-1 bg-green-600 text-white rounded-sm hover:bg-green-700"
        >
          <small className="flex place-items-center justify-center gap-2">
            <CiDeliveryTruck size={20} />{" "}
            {loading ? "Verifying..." : "Verify Delivery OTP"}
          </small>
        </button>
      </div>
    );
  };

  const OrderStatusAction = ({
    order,
    updatingOrderId,
    otpInputs,
    setOtpInputs,
    updateOrderStatus,
    verifyDeliveryOtp,
  }) => {
    const nextStatus = getNextStatus(order.status);

    if (!nextStatus || order.status === "delivered") return null;

    const isLoading = updatingOrderId === order._id;

    return (
      <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-200 mb-20">
        {nextStatus === "delivered" && (
          <DeliveryOtpVerification
            orderId={order._id}
            loading={updatingOrderId === order._id}
            onVerify={verifyDeliveryOtp}
          />
        )}

        {nextStatus != "delivered" && (
          <button
            disabled={isLoading}
            onClick={() =>
              nextStatus === "delivered"
                ? verifyDeliveryOtp(order._id)
                : updateOrderStatus(order._id, nextStatus)
            }
            className={`px-4 py-2 rounded-sm text-sm text-white transition
        ${
          isLoading
            ? "bg-gray-400 cursor-not-allowed"
            : nextStatus === "delivered"
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
        }`}
          >
            {isLoading
              ? "Updating..."
              : nextStatus === "delivered"
                ? "Verify OTP & Deliver"
                : `Mark as ${formatStatus(nextStatus)}`}
          </button>
        )}
      </div>
    );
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
            const showAllItems = expandedOrders[order._id] || false;

            const visibleItems = showAllItems
              ? order.items
              : order.items.slice(0, 2);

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
                className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-3 sm:p-5 space-y-5"
              >
                {/* ===== HEADER ===== */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                      Order ID
                    </p>

                    <p className="font-semibold text-gray-900 text-sm sm:text-base">
                      {order.orderId}
                    </p>

                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                      <FaClock />
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>

                  {/* STATUS BADGE */}
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full capitalize
            ${
              order.status === "delivered"
                ? "bg-green-100 text-green-700"
                : order.status === "shipped"
                  ? "bg-blue-100 text-blue-700"
                  : order.status === "confirmed"
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-yellow-100 text-yellow-700"
            }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* ===== ADDRESS + PAYMENT ===== */}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-gray-300 pt-4">
                  {/* Address */}
                  <div className="lg:col-span-2 flex gap-3">
                    <FaMapMarkerAlt className="text-blue-600 mt-1 shrink-0" />

                    <div className="text-sm text-gray-700 leading-relaxed">
                      <p className="font-semibold text-gray-900">
                        {order.deliveryAddress.fullName}
                      </p>

                      <p>
                        {order.deliveryAddress.line1}
                        {" , "}
                        {order.deliveryAddress.line2 && (
                          <span>{order.deliveryAddress.line2}</span>
                        )}
                      </p>

                      <p>
                        {order.deliveryAddress.city},{" "}
                        {order.deliveryAddress.state} -{" "}
                        {order.deliveryAddress.pincode}
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-gray-500">
                        <FaPhoneAlt className="text-green-600" />
                        {order.deliveryAddress.phone}
                      </p>
                    </div>
                  </div>

                  {/* Payment Summary */}

                  <div className="rounded-sm border border-gray-200 bg-white shadow-sm p-1 sm:p-5 space-y-4">
                    {/* Section Title */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
                        Payment Summary
                      </h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium capitalize">
                        {order.paymentMethod}
                      </span>
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-2 text-sm text-gray-700">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Subtotal</span>
                        <span className="font-medium">₹{order.subTotal}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-500">Delivery Charge</span>
                        <span
                          className={`font-medium ${order.deliveryCharge === 0 ? "text-green-600" : ""}`}
                        >
                          {order.deliveryCharge === 0
                            ? "FREE"
                            : `₹${order.deliveryCharge}`}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-gray-500">GST (Included)</span>
                        <span className="font-medium">₹{order.gst}</span>
                      </div>
                    </div>

                    {/* Total Highlight */}
                    <div className="border-t border-gray-300 pt-4 flex justify-between items-center">
                      <span className="text-base font-semibold text-gray-900">
                        Total Paid
                      </span>
                      <span className="text-2xl font-bold text-indigo-600">
                        ₹{order.totalAmount}
                      </span>
                    </div>
                  </div>
                </div>

                {/* ===== ITEMS SECTION ===== */}
                <div className="border-t border-gray-200 pt-6">
                  {/* Section Header */}
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                      Items Ordered
                    </h3>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
                      {order.items.length} Item
                      {order.items.length > 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* Items Grid */}
                  <div className="space-y-4 transition-all duration-300">
                    {visibleItems.map((item) => (
                      <div
                        key={`${item.productId}-${item.variantId}`}
                        className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-4 bg-white border border-gray-200 rounded-lg p-2 sm:p-4 shadow-sm hover:shadow-md transition"
                      >
                        {/* Product Image */}
                        <div className="w-24 h-24 rounded-md overflow-hidden bg-gray-50 border border-gray-200">
                          <img
                            src={extractImageUrl(item.image)}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex flex-col justify-between">
                          <div>
                            <p className="font-semibold text-gray-900 text-sm sm:text-base">
                              {item.productName}
                            </p>

                            <p className="text-xs text-gray-500 mt-1">
                              Variant:{" "}
                              <span className="font-medium">
                                {item.selectedVariant}
                              </span>
                            </p>

                            <p className="text-xs text-gray-500 mt-1">
                              Quantity:{" "}
                              <span className="font-medium">
                                {item.quantity}
                              </span>
                            </p>
                          </div>

                          {/* Pricing Row */}
                          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                            <span className="text-gray-500">
                              ₹{item.unitPrice} each
                            </span>

                            {item.mrp > item.unitPrice && (
                              <span className="text-gray-400 line-through">
                                ₹{item.mrp}
                              </span>
                            )}

                            <span className="ml-auto text-base font-bold text-indigo-600">
                              ₹{item.finalPrice}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Toggle Button */}
                  {/* Toggle */}

                  {order.items.length > 2 && (
                    <div className="mt-4 text-center">
                      <button
                        onClick={() => toggleItems(order._id)}
                        className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        {showAllItems
                          ? "Show Less"
                          : `Show All Items (${order.items.length})`}
                      </button>
                    </div>
                  )}
                </div>

                {/* ===== STATUS STEPPER ===== */}

                <div className="pt-0">
                  <StatusStepper status={order.status} />
                </div>
                <OrderStatusAction
                  order={order}
                  updatingOrderId={updatingOrderId}
                  otpInputs={otpInputs}
                  setOtpInputs={setOtpInputs}
                  updateOrderStatus={updateOrderStatus}
                  verifyDeliveryOtp={verifyDeliveryOtp}
                />
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Clients_Orders;
