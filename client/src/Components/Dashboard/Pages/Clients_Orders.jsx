// import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import {
//   FaPrint,
//   FaSearch,
//   FaFilter,
//   FaClock,
//   FaCartArrowDown,
//   FaMapMarkerAlt,
//   FaPhoneAlt,
// } from "react-icons/fa";
// import { motion } from "framer-motion";
// import { FaMoneyBillWave, FaCheckCircle } from "react-icons/fa";
// import { MdLocalShipping } from "react-icons/md";
// const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
// import { useNavigate } from "react-router-dom";
// import { ClientsOrderStatusStepper } from "./ClientsOrderStatusStepper";
// import ClientsItemsCarousel from "./ClientsItemsCarousel";
// import StatusStepper from "../Menu_Templates/New_Template1/MyAccountPage/SubPages/StatusStepper";
// import { SocketContext } from "../../../../Context/Socket_Context";
// import { FaLock } from "react-icons/fa";
// import { FaTruck } from "react-icons/fa";
// import { GoVerified } from "react-icons/go";
// import { BiPurchaseTag } from "react-icons/bi";
// import { CiDeliveryTruck } from "react-icons/ci";
// const Clients_Orders = () => {
//   let navigate = useNavigate();
//   const { backendUrl, shop } = useContext(AppContext);
//   // const { socket } = useContext(SocketContext);
//   const socketContext = useContext(SocketContext);
//   const socket = socketContext?.socket;
//   const [orders, setOrders] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [paymentFilter, setPaymentFilter] = useState("All");
//   let [loading, setLoading] = useState(false);
//   // Fetch orders
//   const shopId = shop?.[0]?._id;
//   useEffect(() => {
//     if (!shopId) return;

//     const controller = new AbortController();

//     const fetchOrders = async () => {
//       try {
//         setLoading(true);

//         const { data } = await axios.get(
//           `${backendUrl}/api/orders/shop/${shopId}`,
//           {
//             withCredentials: true,
//             signal: controller.signal,
//           },
//         );

//         if (data.success) {
//           setOrders(data.orders || []);
//         }
//       } catch (err) {
//         if (err.name !== "CanceledError") {
//           toast.error("Failed to fetch orders");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();

//     return () => controller.abort();
//   }, [shopId, backendUrl]);
//   useEffect(() => {
//     if (!socket || !shopId) return;

//     const handleOrderStatusUpdated = (updatedOrder) => {
//       if (!updatedOrder?.orderId) return;

//       setOrders((prevOrders) =>
//         prevOrders.map((order) =>
//           String(order._id) === String(updatedOrder.orderId)
//             ? {
//                 ...order,
//                 status: updatedOrder.status,
//                 updatedAt: updatedOrder.updatedAt || order.updatedAt,
//               }
//             : order,
//         ),
//       );
//     };

//     socket.on("orderStatusUpdated", handleOrderStatusUpdated);

//     return () => {
//       socket.off("orderStatusUpdated", handleOrderStatusUpdated);
//     };
//   }, [socket, shopId]);
//   // Filtered orders
//   const filteredOrders = useMemo(() => {
//     const search = searchQuery.toLowerCase();

//     return orders.filter((order) => {
//       const name = order.deliveryAddress?.fullName?.toLowerCase() || "";
//       const phone = order.deliveryAddress?.phone || "";
//       const orderId = order.orderId?.toLowerCase() || "";

//       const matchesSearch =
//         orderId.includes(search) ||
//         name.includes(search) ||
//         phone.includes(search);

//       const matchesStatus =
//         statusFilter === "All" || order.status === statusFilter.toLowerCase();

//       const matchesPayment =
//         paymentFilter === "All" ||
//         order.paymentMethod?.toLowerCase() === paymentFilter.toLowerCase();

//       return matchesSearch && matchesStatus && matchesPayment;
//     });
//   }, [orders, searchQuery, statusFilter, paymentFilter]);

//   // Update status
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);

//   // const updateOrderStatus = async (orderId, nextStatus, otp = null) => {
//   //   try {
//   //     if (updatingOrderId === orderId) return;

//   //     setUpdatingOrderId(orderId);

//   //     const { data } = await axios.put(
//   //       `${backendUrl}/api/orders/${orderId}/status`,
//   //       {
//   //         status: nextStatus,
//   //         otp,
//   //       },
//   //       { withCredentials: true }
//   //     );

//   //     if (data.success) {
//   //       toast.success(`Order marked as ${nextStatus}`);

//   //       setOrders((prev) =>
//   //         prev.map((o) =>
//   //           o._id === orderId
//   //             ? { ...o, status: nextStatus.toLowerCase() }
//   //             : o
//   //         )
//   //       );
//   //     }
//   //   } catch (err) {
//   //     toast.error(err.response?.data?.message || "Failed to update status");
//   //   } finally {
//   //     setUpdatingOrderId(null);
//   //   }
//   // };
//   const [expandedOrders, setExpandedOrders] = useState({});
//   const toggleItems = (orderId) => {
//     setExpandedOrders((prev) => ({
//       ...prev,
//       [orderId]: !prev[orderId],
//     }));
//   };
//   const extractImageUrl = (imageString) => {
//     if (!imageString) return "/placeholder.png";

//     // Case 1: Base64 image
//     if (imageString.startsWith("data:image")) {
//       return imageString;
//     }

//     // Case 2: Normal URL
//     if (imageString.startsWith("http")) {
//       return imageString;
//     }

//     // Case 3: url: '...'
//     const match = imageString.match(/url:\s*'([^']+)'/);
//     if (match?.[1]) return match[1];

//     return "/placeholder.png";
//   };
//   const [otpInputs, setOtpInputs] = useState({});
//   const STATUS_FLOW = [
//     "pending",
//     "confirmed",
//     "shipped",
//     "out_for_delivery",
//     "delivered",
//   ];

//   const getNextStatus = (status) => {
//     const index = STATUS_FLOW.indexOf(status);
//     return index !== -1 && index < STATUS_FLOW.length - 1
//       ? STATUS_FLOW[index + 1]
//       : null;
//   };
//   const formatStatus = (status) =>
//     status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
//   const updateOrderStatus = async (orderId, nextStatus) => {
//     try {
//       if (updatingOrderId === orderId) return;

//       setUpdatingOrderId(orderId);

//       const { data } = await axios.put(
//         `${backendUrl}/api/orders/${orderId}/status`,
//         { status: nextStatus },
//         { withCredentials: true },
//       );

//       if (data.success) {
//         toast.success(`Order marked as ${formatStatus(nextStatus)}`);

//         setOrders((prev) =>
//           prev.map((o) =>
//             o._id === orderId ? { ...o, status: nextStatus } : o,
//           ),
//         );
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to update status");
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   const verifyDeliveryOtp = async (orderId, otp) => {
//     try {
//       if (!otp || otp.length !== 4) {
//         toast.error("Enter valid delivery OTP");
//         return;
//       }

//       setUpdatingOrderId(orderId);

//       const { data } = await axios.post(
//         `${backendUrl}/api/orders/verify-otp`,
//         { orderId, otp },
//         { withCredentials: true },
//       );

//       if (data.success) {
//         toast.success("Order delivered successfully");

//         setOrders((prev) =>
//           prev.map((o) =>
//             o._id === orderId ? { ...o, status: "delivered" } : o,
//           ),
//         );

//         setOtpInputs((prev) => ({
//           ...prev,
//           [orderId]: ["", "", "", "", "", ""],
//         }));
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "OTP verification failed");
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   const OTP_LENGTH = 4;

//   const OtpInput = ({ orderId, otpInputs, setOtpInputs, disabled }) => {
//     const inputsRef = useRef([]);

//     const otp = otpInputs[orderId] || Array(OTP_LENGTH).fill("");

//     const updateOtp = (newOtp) => {
//       setOtpInputs((prev) => ({
//         ...prev,
//         [orderId]: newOtp,
//       }));
//     };

//     const handleChange = (e, index) => {
//       const value = e.target.value.replace(/\D/g, "");

//       if (!value) {
//         const newOtp = [...otp];
//         newOtp[index] = "";
//         updateOtp(newOtp);
//         return;
//       }

//       const newOtp = [...otp];
//       newOtp[index] = value[0];

//       updateOtp(newOtp);

//       if (index < OTP_LENGTH - 1) {
//         inputsRef.current[index + 1]?.focus();
//       }
//     };

//     const handleKeyDown = (e, index) => {
//       if (e.key === "Backspace") {
//         if (otp[index]) {
//           const newOtp = [...otp];
//           newOtp[index] = "";
//           updateOtp(newOtp);
//         } else if (index > 0) {
//           inputsRef.current[index - 1]?.focus();
//         }
//       }

//       if (e.key === "ArrowLeft" && index > 0) {
//         inputsRef.current[index - 1]?.focus();
//       }

//       if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
//         inputsRef.current[index + 1]?.focus();
//       }
//     };

//     const handlePaste = (e) => {
//       e.preventDefault();

//       const pasted = e.clipboardData
//         .getData("text")
//         .replace(/\D/g, "")
//         .slice(0, OTP_LENGTH);

//       if (!pasted) return;

//       const newOtp = Array(OTP_LENGTH).fill("");

//       pasted.split("").forEach((digit, i) => {
//         newOtp[i] = digit;
//       });

//       updateOtp(newOtp);

//       const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
//       inputsRef.current[focusIndex]?.focus();
//     };

//     return (
//       <div className="flex gap-2" onPaste={handlePaste}>
//         {Array.from({ length: OTP_LENGTH }).map((_, index) => (
//           <input
//             key={index}
//             ref={(el) => (inputsRef.current[index] = el)}
//             type="text"
//             inputMode="numeric"
//             maxLength={1}
//             disabled={disabled}
//             value={otp[index]}
//             onChange={(e) => handleChange(e, index)}
//             onKeyDown={(e) => handleKeyDown(e, index)}
//             className="w-10 h-10 text-center text-lg font-semibold border rounded-md focus:ring-2 focus:ring-green-500 outline-none"
//           />
//         ))}
//       </div>
//     );
//   };

//   const DeliveryOtpVerification = ({ orderId, onVerify, loading }) => {
//     const [otp, setOtp] = useState(Array(4).fill(""));
//     const inputsRef = useRef([]);

//     const handleChange = (value, index) => {
//       if (!/^\d?$/.test(value)) return;

//       const newOtp = [...otp];
//       newOtp[index] = value;

//       setOtp(newOtp);

//       if (value && index < 3) {
//         inputsRef.current[index + 1]?.focus();
//       }
//     };

//     const handleKeyDown = (e, index) => {
//       if (e.key === "Backspace") {
//         const newOtp = [...otp];

//         if (otp[index]) {
//           newOtp[index] = "";
//         } else if (index > 0) {
//           inputsRef.current[index - 1]?.focus();
//         }

//         setOtp(newOtp);
//       }
//     };

//     const handleVerify = () => {
//       const finalOtp = otp.join("");

//       if (finalOtp.length !== 4) {
//         toast.error("Enter complete OTP");
//         return;
//       }

//       onVerify(orderId, finalOtp);
//     };

//     return (
//       <div className="flex flex-wrap items-center w-full justify-center gap-3">
//         <div className="flex gap-2">
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               ref={(el) => (inputsRef.current[index] = el)}
//               type="text"
//               maxLength={1}
//               inputMode="numeric"
//               value={digit}
//               onChange={(e) => handleChange(e.target.value, index)}
//               onKeyDown={(e) => handleKeyDown(e, index)}
//               className="w-10 h-10 text-center border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 outline-none"
//             />
//           ))}
//         </div>

//         <button
//           onClick={handleVerify}
//           disabled={loading}
//           className="px-4 py-2 flex place-item-center justify-center gap-1 bg-green-600 text-white rounded-sm hover:bg-green-700"
//         >
//           <small className="flex place-items-center justify-center gap-2">
//             <CiDeliveryTruck size={20} />{" "}
//             {loading ? "Verifying..." : "Verify Delivery OTP"}
//           </small>
//         </button>
//       </div>
//     );
//   };

//   const OrderStatusAction = ({
//     order,
//     updatingOrderId,
//     otpInputs,
//     setOtpInputs,
//     updateOrderStatus,
//     verifyDeliveryOtp,
//   }) => {
//     const nextStatus = getNextStatus(order.status);

//     if (!nextStatus || order.status === "delivered") return null;

//     const isLoading = updatingOrderId === order._id;

//     return (
//       <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-200 mb-20">
//         {nextStatus === "delivered" && (
//           <DeliveryOtpVerification
//             orderId={order._id}
//             loading={updatingOrderId === order._id}
//             onVerify={verifyDeliveryOtp}
//           />
//         )}

//         {nextStatus != "delivered" && (
//           <button
//             disabled={isLoading}
//             onClick={() =>
//               nextStatus === "delivered"
//                 ? verifyDeliveryOtp(order._id)
//                 : updateOrderStatus(order._id, nextStatus)
//             }
//             className={`px-4 py-2 rounded-sm text-sm text-white transition
//         ${
//           isLoading
//             ? "bg-gray-400 cursor-not-allowed"
//             : nextStatus === "delivered"
//               ? "bg-green-600 hover:bg-green-700"
//               : "bg-blue-600 hover:bg-blue-700"
//         }`}
//           >
//             {isLoading
//               ? "Updating..."
//               : nextStatus === "delivered"
//                 ? "Verify OTP & Deliver"
//                 : `Mark as ${formatStatus(nextStatus)}`}
//           </button>
//         )}
//       </div>
//     );
//   };
//   return (
//     <div className="sm:p-4 p-2 bg-gray-50 min-h-screen">
//       <h2 className="text-2xl font-semibold mb-6">
//         All Orders -{" "}
//         {orders.length < 10 && orders.length > 0
//           ? "0" + orders.length
//           : orders.length}
//       </h2>

//       {/* 🔍 Search + Filter Bar */}

//       <div className="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 p-4 rounded-lg shadow-md mb-6">
//         {/* Grid layout for mobile / row layout for desktop */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           {/* 🔍 Search Box */}
//           <div className="relative col-span-2">
//             <FaSearch className="absolute top-3 left-3 text-indigo-500 text-lg" />
//             <input
//               type="text"
//               placeholder="Search by Order ID, Name, or Phone..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-10 pr-3 py-2 border border-indigo-300 rounded-lg shadow-sm focus:ring-1 focus:ring-indigo-400 outline-none placeholder:text-gray-400"
//             />
//           </div>

//           {/* 📦 Status Filter */}
//           <div className="relative col-span-2 sm:col-span-1">
//             <MdLocalShipping className="absolute top-3 left-3 text-green-500 text-lg" />
//             <select
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className="w-full pl-10 pr-3 py-2 border border-green-300 rounded-lg shadow-sm focus:ring-1 focus:ring-green-400 outline-none text-gray-700"
//             >
//               <option value="All">All Status</option>
//               <option value="Confirmed">✅ Confirmed</option>
//               <option value="Shipped">📦 Shipped</option>
//               <option value="Delivered">🚚 Delivered</option>
//             </select>
//           </div>

//           {/* 💰 Payment Filter */}
//           <div className="relative col-span-2 sm:col-span-1">
//             <FaMoneyBillWave className="absolute top-3 left-3 text-yellow-500 text-lg" />
//             <select
//               value={paymentFilter}
//               onChange={(e) => setPaymentFilter(e.target.value)}
//               className="w-full pl-10 pr-3 py-2 border border-yellow-300 rounded-lg shadow-sm focus:ring-1 focus:ring-yellow-400 outline-none text-gray-700"
//             >
//               <option value="All">All Payments</option>
//               <option value="COD">💵 Cash on Delivery</option>
//               <option value="RAZORPAY">💳 Online</option>
//             </select>
//           </div>
//         </div>

//         {/* Optional filter info summary (responsive badge) */}
//         <div className="flex flex-wrap gap-2 mt-3 text-sm text-gray-600 justify-center md:justify-start">
//           <span className="bg-blue-200 text-blue-700 px-2 py-1 rounded-md">
//             Showing: <strong>{statusFilter}</strong>
//           </span>
//           <span className="bg-yellow-200 text-yellow-700 px-2 py-1 rounded-md">
//             Payment: <strong>{paymentFilter}</strong>
//           </span>
//           {searchQuery && (
//             <span className="bg-purple-200 text-purple-700 px-2 py-1 rounded-md">
//               Search: “{searchQuery}”
//             </span>
//           )}
//         </div>
//       </div>

//       {/* 📦 Orders List */}
//       {filteredOrders.length === 0 ? (
//         <p className="text-gray-500 w-full justify-center flex place-items-center">
//           No orders found.
//         </p>
//       ) : (
//         <div className="space-y-4">
//           {filteredOrders.map((order) => {
//             const showAllItems = expandedOrders[order._id] || false;

//             const visibleItems = showAllItems
//               ? order.items
//               : order.items.slice(0, 2);

//             const currentStatusIndex = STATUS_FLOW.indexOf(order.status);

//             const nextStatus =
//               currentStatusIndex < STATUS_FLOW.length - 1
//                 ? STATUS_FLOW[currentStatusIndex + 1]
//                 : null;

//             return (
//               <motion.div
//                 key={order._id}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.3 }}
//                 className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-3 sm:p-5 space-y-5"
//               >
//                 {/* ===== HEADER ===== */}
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
//                   <div>
//                     <p className="text-xs text-gray-500 uppercase tracking-wide">
//                       Order ID
//                     </p>

//                     <p className="font-semibold text-gray-900 text-sm sm:text-base">
//                       {order.orderId}
//                     </p>

//                     <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
//                       <FaClock />
//                       {new Date(order.createdAt).toLocaleString()}
//                     </p>
//                   </div>

//                   {/* STATUS BADGE */}
//                   <span
//                     className={`px-3 py-1 text-xs font-semibold rounded-full capitalize
//             ${
//               order.status === "delivered"
//                 ? "bg-green-100 text-green-700"
//                 : order.status === "shipped"
//                   ? "bg-blue-100 text-blue-700"
//                   : order.status === "confirmed"
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "bg-yellow-100 text-yellow-700"
//             }`}
//                   >
//                     {order.status}
//                   </span>
//                 </div>

//                 {/* ===== ADDRESS + PAYMENT ===== */}

//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-gray-300 pt-4">
//                   {/* Address */}
//                   <div className="lg:col-span-2 flex gap-3">
//                     <FaMapMarkerAlt className="text-blue-600 mt-1 shrink-0" />

//                     <div className="text-sm text-gray-700 leading-relaxed">
//                       <p className="font-semibold text-gray-900">
//                         {order.deliveryAddress.fullName}
//                       </p>

//                       <p>
//                         {order.deliveryAddress.line1}
//                         {" , "}
//                         {order.deliveryAddress.line2 && (
//                           <span>{order.deliveryAddress.line2}</span>
//                         )}
//                       </p>

//                       <p>
//                         {order.deliveryAddress.city},{" "}
//                         {order.deliveryAddress.state} -{" "}
//                         {order.deliveryAddress.pincode}
//                       </p>

//                       <p className="mt-2 flex items-center gap-2 text-gray-500">
//                         <FaPhoneAlt className="text-green-600" />
//                         {order.deliveryAddress.phone}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Payment Summary */}

//                   <div className="rounded-sm border border-gray-200 bg-white shadow-sm p-1 sm:p-5 space-y-4">
//                     {/* Section Title */}
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
//                         Payment Summary
//                       </h3>
//                       <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium capitalize">
//                         {order.paymentMethod}
//                       </span>
//                     </div>

//                     {/* Breakdown */}
//                     <div className="space-y-2 text-sm text-gray-700">
//                       <div className="flex justify-between">
//                         <span className="text-gray-500">Subtotal</span>
//                         <span className="font-medium">₹{order.subTotal}</span>
//                       </div>

//                       <div className="flex justify-between">
//                         <span className="text-gray-500">Delivery Charge</span>
//                         <span
//                           className={`font-medium ${order.deliveryCharge === 0 ? "text-green-600" : ""}`}
//                         >
//                           {order.deliveryCharge === 0
//                             ? "FREE"
//                             : `₹${order.deliveryCharge}`}
//                         </span>
//                       </div>

//                       <div className="flex justify-between">
//                         <span className="text-gray-500">GST (Included)</span>
//                         <span className="font-medium">₹{order.gst}</span>
//                       </div>
//                     </div>

//                     {/* Total Highlight */}
//                     <div className="border-t border-gray-300 pt-4 flex justify-between items-center">
//                       <span className="text-base font-semibold text-gray-900">
//                         Total Paid
//                       </span>
//                       <span className="text-2xl font-bold text-indigo-600">
//                         ₹{order.totalAmount}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* ===== ITEMS SECTION ===== */}
//                 <div className="border-t border-gray-200 pt-6">
//                   {/* Section Header */}
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
//                       Items Ordered
//                     </h3>
//                     <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
//                       {order.items.length} Item
//                       {order.items.length > 1 ? "s" : ""}
//                     </span>
//                   </div>

//                   {/* Items Grid */}
//                   <div className="space-y-4 transition-all duration-300">
//                     {visibleItems.map((item) => (
//                       <div
//                         key={`${item.productId}-${item.variantId}`}
//                         className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-4 bg-white border border-gray-200 rounded-lg p-2 sm:p-4 shadow-sm hover:shadow-md transition"
//                       >
//                         {/* Product Image */}
//                         <div className="w-24 h-24 rounded-md overflow-hidden bg-gray-50 border border-gray-200">
//                           <img
//                             src={extractImageUrl(item.image)}
//                             alt={item.productName}
//                             className="w-full h-full object-cover"
//                           />
//                         </div>

//                         {/* Product Details */}
//                         <div className="flex flex-col justify-between">
//                           <div>
//                             <p className="font-semibold text-gray-900 text-sm sm:text-base">
//                               {item.productName}
//                             </p>

//                             <p className="text-xs text-gray-500 mt-1">
//                               Variant:{" "}
//                               <span className="font-medium">
//                                 {item.selectedVariant}
//                               </span>
//                             </p>

//                             <p className="text-xs text-gray-500 mt-1">
//                               Quantity:{" "}
//                               <span className="font-medium">
//                                 {item.quantity}
//                               </span>
//                             </p>
//                           </div>

//                           {/* Pricing Row */}
//                           <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
//                             <span className="text-gray-500">
//                               ₹{item.unitPrice} each
//                             </span>

//                             {item.mrp > item.unitPrice && (
//                               <span className="text-gray-400 line-through">
//                                 ₹{item.mrp}
//                               </span>
//                             )}

//                             <span className="ml-auto text-base font-bold text-indigo-600">
//                               ₹{item.finalPrice}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Toggle Button */}
//                   {/* Toggle */}

//                   {order.items.length > 2 && (
//                     <div className="mt-4 text-center">
//                       <button
//                         onClick={() => toggleItems(order._id)}
//                         className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
//                       >
//                         {showAllItems
//                           ? "Show Less"
//                           : `Show All Items (${order.items.length})`}
//                       </button>
//                     </div>
//                   )}
//                 </div>

//                 {/* ===== STATUS STEPPER ===== */}

//                 <div className="pt-0">
//                   <StatusStepper status={order.status} />
//                 </div>
//                 <OrderStatusAction
//                   order={order}
//                   updatingOrderId={updatingOrderId}
//                   otpInputs={otpInputs}
//                   setOtpInputs={setOtpInputs}
//                   updateOrderStatus={updateOrderStatus}
//                   verifyDeliveryOtp={verifyDeliveryOtp}
//                 />
//               </motion.div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Clients_Orders;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  RefreshCw,
  ShoppingBag,
  Package,
  Truck,
  CheckCircle2,
  Clock3,
  XCircle,
  MapPin,
  Phone,
  CreditCard,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  UserRound,
  CalendarDays,
  ClipboardList,
  ShieldCheck,
  LoaderCircle,
  Box,
  PackageCheck,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";
import { SocketContext } from "../../../../Context/Socket_Context";

/* =========================================================
   CONSTANTS
========================================================= */

const STATUS_FLOW = [
  "pending",
  "confirmed",
  "shipped",
  "out_for_delivery",
  "delivered",
];

const STATUS_FILTERS = [
  "All",
  "pending",
  "confirmed",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const PAYMENT_FILTERS = ["All", "COD", "RAZORPAY"];

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    dot: "bg-amber-500",
    icon: Clock3,
  },
  confirmed: {
    label: "Confirmed",
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    dot: "bg-blue-500",
    icon: CheckCircle2,
  },
  shipped: {
    label: "Shipped",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    dot: "bg-violet-500",
    icon: Truck,
  },
  out_for_delivery: {
    label: "Out for delivery",
    color: "text-orange-700",
    bg: "bg-orange-50",
    border: "border-orange-200",
    dot: "bg-orange-500",
    icon: PackageCheck,
  },
  delivered: {
    label: "Delivered",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
  cancelled: {
    label: "Cancelled",
    color: "text-rose-700",
    bg: "bg-rose-50",
    border: "border-rose-200",
    dot: "bg-rose-500",
    icon: XCircle,
  },
};

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatStatus = (status = "") =>
  status.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

const normalizeStatus = (status) =>
  String(status || "pending")
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

const getNextStatus = (status) => {
  const index = STATUS_FLOW.indexOf(normalizeStatus(status));

  return index >= 0 && index < STATUS_FLOW.length - 1
    ? STATUS_FLOW[index + 1]
    : null;
};

const getImageUrl = (image) => {
  if (!image) return "/placeholder.png";

  if (typeof image === "object") {
    return image.url || "/placeholder.png";
  }

  if (image.startsWith("data:image") || image.startsWith("http")) {
    return image;
  }

  const match = image.match(/url:\s*['"]([^'"]+)['"]/);
  return match?.[1] || "/placeholder.png";
};

const getOrderItems = (order) =>
  Array.isArray(order?.items) ? order.items : [];

const getOrderStatusConfig = (status) => {
  const normalized = normalizeStatus(status);

  return STATUS_CONFIG[normalized] || STATUS_CONFIG.pending;
};

/* =========================================================
   REUSABLE UI
========================================================= */

const StatusBadge = ({ status }) => {
  const config = getOrderStatusConfig(status);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold sm:text-xs ${config.bg} ${config.color} ${config.border}`}
    >
      <Icon size={13} />
      {config.label}
    </span>
  );
};

const StatCard = ({ label, value, icon: Icon, color, bg }) => (
  <div className="min-w-[145px] flex-1 rounded-md border border-[#d1ced0] bg-white p-3 shadow-sm sm:min-w-0 sm:p-4">
    <div className="flex items-center justify-between gap-2">
      <p className="text-[11px] font-semibold text-[#85778B] sm:text-xs">
        {label}
      </p>

      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${bg} ${color}`}
      >
        <Icon size={17} />
      </div>
    </div>

    <p className="mt-2 text-xl font-extrabold tracking-tight text-[#382B46] sm:text-2xl">
      {value}
    </p>
  </div>
);

const EmptyState = ({ searchQuery, onClear }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#EADCEB] bg-white px-4 py-14 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8EFF8] text-[#913BA5]">
      <ShoppingBag size={28} />
    </div>

    <h3 className="mt-4 text-base font-extrabold text-[#382B46]">
      {searchQuery ? "No matching orders" : "No orders found"}
    </h3>

    <p className="mt-1 max-w-xs text-xs text-[#918397]">
      {searchQuery
        ? "Try searching with a different order ID, customer name or phone number."
        : "New customer orders will appear here."}
    </p>

    {searchQuery && (
      <button
        onClick={onClear}
        className="mt-4 rounded-lg bg-[#913BA5] px-4 py-2 text-xs font-bold text-white"
      >
        Clear search
      </button>
    )}
  </div>
);

/* =========================================================
   ORDER TRACKING
========================================================= */

const OrderTimeline = ({ status }) => {
  const normalized = normalizeStatus(status);

  if (normalized === "cancelled") {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-rose-50 p-3 text-xs font-semibold text-rose-700">
        <XCircle size={17} />
        This order has been cancelled.
      </div>
    );
  }

  const currentIndex = STATUS_FLOW.indexOf(normalized);

  return (
    <div className="grid grid-cols-5 gap-1">
      {STATUS_FLOW.map((step, index) => {
        const Icon = STATUS_CONFIG[step]?.icon || Package;

        const completed = index <= currentIndex;

        return (
          <div key={step} className="relative flex flex-col items-center">
            <div
              className={`z-10 flex h-8 w-8 items-center justify-center rounded-full transition ${
                completed
                  ? "bg-[#913BA5] text-white"
                  : "bg-[#F1EAF2] text-[#AA9BAD]"
              }`}
            >
              <Icon size={14} />
            </div>

            <p
              className={`mt-2 text-center text-[9px] font-semibold sm:text-[10px] ${
                completed ? "text-[#913BA5]" : "text-[#A99BAE]"
              }`}
            >
              {STATUS_CONFIG[step].label}
            </p>

            {index < STATUS_FLOW.length - 1 && (
              <div
                className={`absolute left-[calc(50%+16px)] top-4 h-[2px] w-[calc(100%-32px)] ${
                  index < currentIndex ? "bg-[#913BA5]" : "bg-[#EDE5EF]"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

/* =========================================================
   DELIVERY OTP
========================================================= */

const DeliveryOtpInput = ({ onVerify, loading }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];

    next[index] = digit;
    setOtp(next);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();

    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (!pasted) return;

    const next = Array(4).fill("");

    pasted.split("").forEach((digit, index) => {
      next[index] = digit;
    });

    setOtp(next);
    inputRefs.current[Math.min(pasted.length, 3)]?.focus();
  };

  const submitOtp = () => {
    const value = otp.join("");

    if (value.length !== 4) {
      toast.error("Enter the complete 4-digit OTP");
      return;
    }

    onVerify(value);
  };

  return (
    <div className="rounded-md border border-emerald-200 bg-emerald-50/70 p-1 sm:p-1">
      <div className="mb-3 flex items-center gap-2">
        <ShieldCheck size={18} className="text-emerald-700" />

        <div>
          <p className="text-xs font-extrabold text-emerald-800">
            Delivery verification
          </p>
          <p className="text-[10px] text-emerald-700">
            Enter the customer's 4-digit OTP to complete delivery.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              disabled={loading}
              onChange={(event) => handleChange(event.target.value, index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="h-10 w-10 rounded-lg border border-emerald-200 bg-white text-center text-lg font-extrabold text-[#382B46] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={submitOtp}
          disabled={loading}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle size={15} className="animate-spin" />
          ) : (
            <CheckCircle2 size={15} />
          )}

          {loading ? "Verifying..." : "Verify & Deliver"}
        </button>
      </div>
    </div>
  );
};

/* =========================================================
   ORDER STATUS ACTION
========================================================= */

const OrderStatusAction = ({
  order,
  updating,
  onUpdateStatus,
  onVerifyOtp,
}) => {
  const status = normalizeStatus(order.status);
  const nextStatus = getNextStatus(status);

  if (!nextStatus) return null;

  if (nextStatus === "delivered") {
    return (
      <DeliveryOtpInput
        loading={updating}
        onVerify={(otp) => onVerifyOtp(order._id, otp)}
      />
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F0DFE9] bg-white p-3">
      <div>
        <p className="text-xs font-extrabold text-[#382B46]">Next action</p>
        <p className="mt-0.5 text-[10px] text-[#918397]">
          Move this order to {formatStatus(nextStatus)}
        </p>
      </div>

      <button
        type="button"
        disabled={updating}
        onClick={() => onUpdateStatus(order._id, nextStatus)}
        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {updating ? (
          <LoaderCircle size={15} className="animate-spin" />
        ) : (
          <PackageCheck size={15} />
        )}

        {updating ? "Updating..." : `Mark as ${formatStatus(nextStatus)}`}
      </button>
    </div>
  );
};

/* =========================================================
   ORDER CARD
========================================================= */

const OrderCard = ({
  order,
  expanded,
  onToggle,
  updating,
  onUpdateStatus,
  onVerifyOtp,
}) => {
  const [showAllItems, setShowAllItems] = useState(false);

  const items = getOrderItems(order);
  const statusConfig = getOrderStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  const visibleItems = showAllItems ? items : items.slice(0, 2);

  const address = order.deliveryAddress || {};

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-md border border-[#c7c7c7] bg-white shadow-sm transition hover:border-[#E5CDE4] hover:shadow-md"
    >
      {/* Order header */}
      <div className="p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EFF9] text-[#913BA5]">
              <ShoppingBag size={19} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-sm font-extrabold text-[#382B46]">
                  #{order.orderId || order._id}
                </h3>

                <StatusBadge status={order.status} />
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#918397] sm:text-xs">
                <span className="flex items-center gap-1">
                  <CalendarDays size={12} />
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })
                    : "Date unavailable"}
                </span>

                <span className="flex items-center gap-1">
                  <Package size={12} />
                  {items.length} items
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-dashed border-[#F0DFE9] pt-3 sm:border-0 sm:pt-0">
            <div>
              <p className="text-[10px] text-[#918397]">Order value</p>
              <p className="text-lg font-extrabold text-[#913BA5]">
                {formatCurrency(order.totalAmount)}
              </p>
            </div>

            <button
              type="button"
              onClick={onToggle}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#EBDDEC] bg-[#FCF8FD] px-3 text-xs font-bold text-[#913BA5] transition hover:bg-[#F6ECF8]"
            >
              {expanded ? "Less" : "Details"}
              {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-[#F0DFE9] bg-[#FFFCFE] p-3.5 sm:p-4">
              {/* Customer and payment */}
              <div className="grid gap-3 lg:grid-cols-[1.3fr_0.7fr]">
                <div className="rounded-xl border border-[#F0DFE9] bg-white p-3.5">
                  <div className="mb-3 flex items-center gap-2">
                    <UserRound size={16} className="text-[#913BA5]" />
                    <h4 className="text-xs font-extrabold text-[#382B46]">
                      Customer Details
                    </h4>
                  </div>

                  <p className="text-sm font-bold text-[#382B46]">
                    {address.fullName || "Customer"}
                  </p>

                  <div className="mt-2 space-y-1.5 text-xs text-[#74677D]">
                    <p className="flex items-start gap-2">
                      <MapPin
                        size={14}
                        className="mt-0.5 shrink-0 text-[#913BA5]"
                      />
                      <span>
                        {[
                          address.line1,
                          address.line2,
                          address.city,
                          address.state,
                          address.pincode,
                        ]
                          .filter(Boolean)
                          .join(", ") || "Address unavailable"}
                      </span>
                    </p>

                    <p className="flex items-center gap-2">
                      <Phone size={13} className="text-emerald-600" />
                      {address.phone || "Phone unavailable"}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#F0DFE9] bg-white p-3.5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CreditCard size={16} className="text-[#913BA5]" />
                      <h4 className="text-xs font-extrabold text-[#382B46]">
                        Payment Summary
                      </h4>
                    </div>

                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-700">
                      {order.paymentMethod || "N/A"}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-[#74677D]">
                      <span>Subtotal</span>
                      <span>{formatCurrency(order.subTotal)}</span>
                    </div>

                    <div className="flex justify-between text-[#74677D]">
                      <span>Delivery charge</span>
                      <span>
                        {Number(order.deliveryCharge || 0) === 0
                          ? "FREE"
                          : formatCurrency(order.deliveryCharge)}
                      </span>
                    </div>

                    <div className="flex justify-between text-[#74677D]">
                      <span>GST</span>
                      <span>{formatCurrency(order.gst)}</span>
                    </div>

                    <div className="flex justify-between border-t border-dashed border-[#EBDDEC] pt-2 text-sm font-extrabold text-[#913BA5]">
                      <span>Total</span>
                      <span>{formatCurrency(order.totalAmount)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="overflow-hidden rounded-xl border border-[#F0DFE9] bg-white">
                <div className="flex items-center justify-between border-b border-[#F0DFE9] px-3.5 py-3">
                  <div className="flex items-center gap-2">
                    <ClipboardList size={16} className="text-[#913BA5]" />
                    <h4 className="text-xs font-extrabold text-[#382B46]">
                      Ordered Items
                    </h4>
                  </div>

                  <span className="rounded-md bg-[#F7EFF9] px-2 py-1 text-[10px] font-bold text-[#913BA5]">
                    {items.length} items
                  </span>
                </div>

                {items.length > 0 ? (
                  <div className="divide-y divide-[#F5ECF3]">
                    {visibleItems.map((item, index) => (
                      <div
                        key={`${item.productId || item._id || index}-${item.variantId || ""}`}
                        className="flex items-center gap-3 p-3"
                      >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#F0DFE9] bg-[#FFFAF5]">
                          <img
                            src={getImageUrl(item.image)}
                            alt={item.productName || "Product"}
                            className="h-full w-full object-cover"
                            onError={(event) => {
                              event.currentTarget.src = "/placeholder.png";
                            }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-[#382B46]">
                            {item.productName || "Product"}
                          </p>

                          <p className="mt-1 text-[10px] text-[#918397]">
                            {item.selectedVariant
                              ? `Variant: ${item.selectedVariant} · `
                              : ""}
                            Qty: {item.quantity || 0}
                          </p>

                          <p className="mt-1 text-[10px] text-[#74677D]">
                            {formatCurrency(item.unitPrice)} each
                            {Number(item.mrp) > Number(item.unitPrice) && (
                              <span className="ml-2 text-[#B4A8B8] line-through">
                                {formatCurrency(item.mrp)}
                              </span>
                            )}
                          </p>
                        </div>

                        <p className="shrink-0 text-xs font-extrabold text-[#913BA5]">
                          {formatCurrency(
                            item.finalPrice ??
                              Number(item.unitPrice || 0) *
                                Number(item.quantity || 0),
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="p-4 text-xs text-[#918397]">
                    No item details available.
                  </p>
                )}

                {items.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setShowAllItems((value) => !value)}
                    className="w-full border-t border-[#F0DFE9] py-2.5 text-xs font-bold text-[#913BA5] hover:bg-[#FCF8FD]"
                  >
                    {showAllItems
                      ? "Show less"
                      : `Show all ${items.length} items`}
                  </button>
                )}
              </div>

              {/* Timeline */}
              <div className="rounded-xl border border-[#F0DFE9] bg-white p-3.5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-extrabold text-[#382B46]">
                      Order Tracking
                    </h4>
                    <p className="mt-0.5 text-[10px] text-[#918397]">
                      Current delivery progress
                    </p>
                  </div>

                  <Truck size={19} className="text-[#913BA5]" />
                </div>

                <OrderTimeline status={order.status} />

                <p className="mt-3 text-[10px] text-[#A99BAE]">
                  Last updated:{" "}
                  {order.updatedAt
                    ? new Date(order.updatedAt).toLocaleString("en-IN")
                    : "Not available"}
                </p>
              </div>

              {/* Status action */}
              {normalizeStatus(order.status) !== "cancelled" && (
                <OrderStatusAction
                  order={order}
                  updating={updating}
                  onUpdateStatus={onUpdateStatus}
                  onVerifyOtp={onVerifyOtp}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};

/* =========================================================
   MAIN PAGE
========================================================= */

const Clients_Orders = () => {
  const { backendUrl, shop } = useContext(AppContext);
  const socketContext = useContext(SocketContext);
  const socket = socketContext?.socket;

  const shopId = shop?.[0]?._id;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");

  const [expandedOrders, setExpandedOrders] = useState({});
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  /* -----------------------------------------
     Fetch orders
  ----------------------------------------- */

  const fetchOrders = useCallback(
    async (isRefresh = false) => {
      if (!shopId) {
        setOrders([]);
        setLoading(false);
        return;
      }

      try {
        if (isRefresh) setRefreshing(true);
        else setLoading(true);

        const { data } = await axios.get(
          `${backendUrl}/api/orders/shop/${shopId}`,
          { withCredentials: true },
        );

        if (data.success) {
          setOrders(data.orders || []);
        } else {
          toast.error(data.message || "Unable to load orders");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [shopId, backendUrl],
  );

  useEffect(() => {
    fetchOrders();

    return () => {
      // No manual socket disconnection here.
    };
  }, [fetchOrders]);

  /* -----------------------------------------
     Socket.IO updates
  ----------------------------------------- */

  useEffect(() => {
    if (!socket || !shopId) return;

    const handleOrderStatusUpdated = (updatedOrder) => {
      const targetId = updatedOrder?._id || updatedOrder?.orderId;

      if (!targetId) return;

      setOrders((previous) =>
        previous.map((order) =>
          String(order._id) === String(targetId)
            ? {
                ...order,
                ...updatedOrder,
                status: updatedOrder.status || order.status,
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

  /* -----------------------------------------
     Filter orders
  ----------------------------------------- */

  // const filteredOrders = useMemo(() => {
  //   const search = searchQuery.trim().toLowerCase();

  //   return orders.filter((order) => {
  //     const name = String(order.deliveryAddress?.fullName || "").toLowerCase();

  //     const phone = String(order.deliveryAddress?.phone || "").toLowerCase();

  //     const orderId = String(order.orderId || "").toLowerCase();

  //     const matchesSearch =
  //       !search ||
  //       orderId.includes(search) ||
  //       name.includes(search) ||
  //       phone.includes(search);

  //     const matchesStatus =
  //       statusFilter === "All" ||
  //       normalizeStatus(order.status) === statusFilter;

  //     const matchesPayment =
  //       paymentFilter === "All" ||
  //       String(order.paymentMethod || "").toUpperCase() === paymentFilter;

  //     return matchesSearch && matchesStatus && matchesPayment;
  //   });
  // }, [orders, searchQuery, statusFilter, paymentFilter]);

  const filteredOrders = useMemo(() => {
    const search = searchQuery.trim().toLowerCase();

    return orders
      .filter((order) => {
        const name = String(
          order.deliveryAddress?.fullName || "",
        ).toLowerCase();

        const phone = String(order.deliveryAddress?.phone || "").toLowerCase();

        const orderId = String(order.orderId || "").toLowerCase();

        const matchesSearch =
          !search ||
          orderId.includes(search) ||
          name.includes(search) ||
          phone.includes(search);

        const matchesStatus =
          statusFilter === "All" ||
          normalizeStatus(order.status) === statusFilter;

        const matchesPayment =
          paymentFilter === "All" ||
          String(order.paymentMethod || "").toUpperCase() === paymentFilter;

        return matchesSearch && matchesStatus && matchesPayment;
      })
      .sort((a, b) => {
        return (
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
        );
      });
  }, [orders, searchQuery, statusFilter, paymentFilter]);

  /* -----------------------------------------
     Statistics
  ----------------------------------------- */

  const stats = useMemo(() => {
    const count = (status) =>
      orders.filter((order) => normalizeStatus(order.status) === status).length;

    const completedRevenue = orders
      .filter((order) => normalizeStatus(order.status) === "delivered")
      .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

    return {
      total: orders.length,
      pending: count("pending"),
      processing: orders.filter((order) =>
        ["confirmed", "shipped", "out_for_delivery"].includes(
          normalizeStatus(order.status),
        ),
      ).length,
      delivered: count("delivered"),
      revenue: completedRevenue,
    };
  }, [orders]);

  /* -----------------------------------------
     Expand order
  ----------------------------------------- */

  const toggleOrder = (orderId) => {
    setExpandedOrders((previous) => ({
      ...previous,
      [orderId]: !previous[orderId],
    }));
  };

  /* -----------------------------------------
     Update order status
  ----------------------------------------- */

  const updateOrderStatus = async (orderId, nextStatus) => {
    if (updatingOrderId) return;

    try {
      setUpdatingOrderId(orderId);

      const { data } = await axios.put(
        `${backendUrl}/api/orders/${orderId}/status`,
        { status: nextStatus },
        { withCredentials: true },
      );

      if (data.success) {
        const updatedStatus = normalizeStatus(data.order?.status || nextStatus);

        setOrders((previous) =>
          previous.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  ...(data.order || {}),
                  status: updatedStatus,
                  updatedAt: data.order?.updatedAt || new Date().toISOString(),
                }
              : order,
          ),
        );

        toast.success(`Order marked as ${formatStatus(updatedStatus)}`);
      } else {
        toast.error(data.message || "Unable to update order");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  /* -----------------------------------------
     Verify delivery OTP
  ----------------------------------------- */

  const verifyDeliveryOtp = async (orderId, otp) => {
    if (updatingOrderId) return;

    try {
      setUpdatingOrderId(orderId);

      const { data } = await axios.post(
        `${backendUrl}/api/orders/verify-otp`,
        { orderId, otp },
        { withCredentials: true },
      );

      if (data.success) {
        setOrders((previous) =>
          previous.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  ...(data.order || {}),
                  status: normalizeStatus(data.order?.status || "delivered"),
                  updatedAt: data.order?.updatedAt || new Date().toISOString(),
                }
              : order,
          ),
        );

        toast.success("Order delivered successfully");
      } else {
        toast.error(data.message || "OTP verification failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP verification failed");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  /* -----------------------------------------
     Render
  ----------------------------------------- */

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-1 py-1 text-[#382B46] sm:px-2 sm:py-2 lg:px-2">
      <div className="mx-auto max-w-[1500px] space-y-5">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EAF3] text-[#913BA5]">
              <ShoppingBag size={21} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Client Orders
              </h1>
              <p className="text-xs text-[#85778B] sm:text-sm">
                Manage, process and track your store orders
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchOrders(true)}
            disabled={refreshing}
            className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-md border border-[#e6c3e9] bg-white px-4 text-xs font-bold text-[#913BA5] shadow-sm transition hover:bg-[#FCF6FD] disabled:opacity-50 sm:self-auto"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh Orders"}
          </button>
        </div>

        {/* Statistics */}
        <div className="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 scrollbar-hide sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          <StatCard
            label="Total Orders"
            value={stats.total}
            icon={ShoppingBag}
            color="text-[#913BA5]"
            bg="bg-[#F7EFF9]"
          />

          <StatCard
            label="Pending"
            value={stats.pending}
            icon={Clock3}
            color="text-amber-600"
            bg="bg-amber-50"
          />

          <StatCard
            label="In Progress"
            value={stats.processing}
            icon={Truck}
            color="text-blue-600"
            bg="bg-blue-50"
          />

          <StatCard
            label="Delivered"
            value={stats.delivered}
            icon={CheckCircle2}
            color="text-emerald-600"
            bg="bg-emerald-50"
          />

          <StatCard
            label="Delivered Revenue"
            value={formatCurrency(stats.revenue)}
            icon={IndianRupee}
            color="text-[#E7489B]"
            bg="bg-[#FCEAF3]"
          />
        </div>

        {/* Search and filters */}
        <section className="rounded-2xl border border-[#F0DFE9] bg-white p-1.5 shadow-sm sm:p-2">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A99BAE]"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search order ID, customer name or phone..."
                className="h-10 w-full rounded-md border border-[#cccccc] bg-[#FFFAF5] pl-9 pr-3 text-xs outline-none transition focus:border-[#E7489B] focus:ring-2 focus:ring-[#E7489B]/10 sm:text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 lg:w-[360px]">
              <div className="relative">
                <Filter
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#913BA5]"
                />

                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-10 w-full appearance-none rounded-md border border-[#cccccc] bg-white pl-9 pr-2 text-xs font-semibold text-[#74677D] outline-none focus:border-[#E7489B]"
                >
                  {STATUS_FILTERS.map((status) => (
                    <option key={status} value={status}>
                      {status === "All" ? "All Status" : formatStatus(status)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <CreditCard
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#913BA5]"
                />

                <select
                  value={paymentFilter}
                  onChange={(event) => setPaymentFilter(event.target.value)}
                  className="h-10 w-full appearance-none rounded-md border border-[#cccccc] bg-white pl-9 pr-2 text-xs font-semibold text-[#74677D] outline-none focus:border-[#E7489B]"
                >
                  <option value="All">All Payments</option>
                  <option value="COD">Cash on Delivery</option>
                  <option value="RAZORPAY">Online Payment</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-[#918397]">
              Showing{" "}
              <span className="font-extrabold text-[#382B46]">
                {filteredOrders.length}
              </span>{" "}
              of {orders.length} orders
            </p>

            {(searchQuery ||
              statusFilter !== "All" ||
              paymentFilter !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("All");
                  setPaymentFilter("All");
                }}
                className="text-[11px] font-bold text-[#913BA5] hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        </section>

        {/* Order list */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold">Orders List</h2>
              <p className="text-[11px] text-[#918397]">
                Select an order to view details and update its status
              </p>
            </div>

            <span className="rounded-lg bg-[#F7EFF9] px-2.5 py-1.5 text-xs font-bold text-[#913BA5]">
              {filteredOrders.length} Orders
            </span>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-24 animate-pulse rounded-2xl border border-[#F0DFE9] bg-white"
                />
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <EmptyState
              searchQuery={searchQuery}
              onClear={() => {
                setSearchQuery("");
                setStatusFilter("All");
                setPaymentFilter("All");
              }}
            />
          ) : (
            <div className="space-y-3">
              {filteredOrders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  expanded={!!expandedOrders[order._id]}
                  onToggle={() => toggleOrder(order._id)}
                  updating={updatingOrderId === order._id}
                  onUpdateStatus={updateOrderStatus}
                  onVerifyOtp={verifyDeliveryOtp}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Clients_Orders;
