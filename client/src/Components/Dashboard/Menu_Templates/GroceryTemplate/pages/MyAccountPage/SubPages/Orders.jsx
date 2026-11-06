// import React, { useContext, useEffect, useState } from "react";
// import {
//   FaBox,
//   FaUser,
//   FaHeart,
//   FaPhoneAlt,
//   FaCartArrowDown,
//   FaMapMarkerAlt,
//   FaClock,
// } from "react-icons/fa";
// import { AppContext } from "../../../../../../../../Context/Global_Context";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// import StatusStepper from "./StatusStepper";
// import { SocketContext } from "../../../../../../../../Context/Socket_Context";
// import { MdEmail } from "react-icons/md";

// const OrdersPage = () => {
//   const navigate = useNavigate();
//   const { backendUrl, client } = useContext(AppContext);

//   const { socket } = useContext(SocketContext);
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [shop, setShop] = useState(null);

//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

//   // Fetch shop data
//   const fetchShopData = async () => {
//     try {
//       const apiUrl =
//         hostname === "localhost" || hostname === "onlineshop4u.in"
//           ? `${backendUrl}/api/allData/${
//               window.location.pathname.split("/").filter(Boolean)[0]
//             }`
//           : `${backendUrl}/api/allData/customShop/${hostname}`;

//       const res = await axios.get(apiUrl);
//       setShop(res.data.shop || null);
//     } catch (err) {
//       console.error("❌ Fetch shop error:", err);
//       setShop(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch orders
//   useEffect(() => {
//     if (!client?._id) return;

//     const controller = new AbortController();

//     const fetchOrders = async () => {
//       try {
//         setLoading(true);

//         const res = await axios.get(
//           `${backendUrl}/api/clients/${client._id}/orders`,
//           { signal: controller.signal },
//         );

//         if (res.data.success) {
//           setOrders(res.data.orders);
//         }
//       } catch (err) {
//         if (err.name !== "CanceledError") {
//           console.error("Failed to fetch orders:", err);
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//     fetchShopData?.();

//     return () => controller.abort(); // 🔥 Prevent memory leaks
//   }, [client?._id]);

//   // Live updates
//   useEffect(() => {
//     if (!socket || !client?._id) return;

//     const roomId = client._id;

//     socket.emit("joinRoom", roomId);
//     socket.emit("joinOrderRoom", client._id);
//     const handleStatusUpdate = ({ orderId, status }) => {
//       setOrders((prev) =>
//         prev.map((order) =>
//           order._id === orderId ? { ...order, status } : order,
//         ),
//       );
//     };

//     socket.on("orderStatusUpdated", handleStatusUpdate);

//     return () => {
//       socket.off("orderStatusUpdated", handleStatusUpdate);
//     };
//   }, [socket, client?._id]);
//   const [showAllItems, setShowAllItems] = useState(false);

//   if (loading) {
//     return (
//       <div className="p-6 space-y-6">
//         {[1, 2, 3].map((i) => (
//           <div
//             key={i}
//             className="animate-pulse bg-white border border-gray-200 rounded-lg p-5 space-y-4"
//           >
//             <div className="h-4 bg-gray-200 rounded w-1/3"></div>
//             <div className="h-20 bg-gray-200 rounded"></div>
//           </div>
//         ))}
//       </div>
//     );
//   }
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

//   return (
//     <div className="bg-gray-50 relative max-w-[1300px] min-h-screen mx-auto  pb-[10vh] px-2 sm:px-4 ">
//       <div className="max-w-[1300px]  mx-auto flex flex-col lg:flex-row gap-4 relative">
//         {/* Orders Section */}
//         <motion.div
//           initial={{ y: 20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.4 }}
//           className="flex-1 sm:p-0 pt-[10vh]]"
//         >
//           <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-1 pt-2">
//             <FaBox className="text-blue-600" /> My Orders
//             <sup className="ml-0 text-sm bg-gray-200 w-6 h-6 flex place-items-center justify-center p-1 text-green-800 rounded-full">
//               {orders.length}
//             </sup>
//           </h2>

//           {orders.length === 0 ? (
//             <p className="text-gray-500 text-center py-10">
//               No orders found. Start shopping!
//             </p>
//           ) : (
//             <div className="space-y-4">
//               {orders.map((order) => {
//                 const visibleItems = showAllItems
//                   ? order.items
//                   : order.items.slice(0, 2);
//                 console.log(order);
//                 return (
//                   <motion.div
//                     key={order._id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="bg-white rounded-sm border border-gray-200 shadow-sm hover:shadow-sm transition p-2 sm:p-4 space-y-5"
//                   >
//                     {/* ===== HEADER ===== */}
//                     <div className="flex flex-row sm:flex-row sm:items-center justify-between gap-4">
//                       <div>
//                         <p className="text-xs text-gray-500 uppercase tracking-wide">
//                           Order ID
//                         </p>

//                         <p className="font-semibold text-gray-900 text-sm sm:text-base">
//                           {order.orderId}
//                         </p>

//                         <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
//                           <FaClock />
//                           {new Date(order.createdAt).toLocaleString()}
//                         </p>
//                       </div>

//                       <div className="flex flex-col items-end gap-2">
//                         {/* STATUS BADGE */}
//                         <span
//                           className={`px-4 py-2 text-xs font-semibold rounded-full capitalize
//       ${
//         order.status === "delivered"
//           ? "bg-green-100 text-green-700"
//           : order.status === "out_for_delivery"
//             ? "bg-orange-100 text-orange-700"
//             : order.status === "shipped"
//               ? "bg-blue-100 text-blue-700"
//               : order.status === "confirmed"
//                 ? "bg-indigo-100 text-indigo-700"
//                 : "bg-yellow-100 text-yellow-700"
//       }`}
//                         >
//                           {order.status.replace("_", " ")}
//                         </span>

//                         {/* DELIVERY OTP */}
//                         {order.status === "out_for_delivery" &&
//                           order.deliveryOtp && (
//                             <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1 rounded-md">
//                               <span className="text-xs text-gray-600">
//                                 Delivery OTP:
//                               </span>

//                               <span className="font-bold text-green-700 tracking-widest text-sm">
//                                 {order.deliveryOtp}
//                               </span>
//                             </div>
//                           )}
//                       </div>
//                     </div>
//                     {/* ===== DELIVERY + TOTAL SECTION ===== */}
//                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-gray-300 pt-3">
//                       {/* Address */}
//                       <div className="lg:col-span-2 flex gap-3">
//                         <FaMapMarkerAlt className="text-blue-600 mt-1 shrink-0" />

//                         <div className="text-sm text-gray-700 leading-relaxed">
//                           <p className="font-semibold text-gray-900">
//                             {order.deliveryAddress.fullName}
//                           </p>

//                           <p>{order.deliveryAddress.line1}</p>

//                           {order.deliveryAddress.line2 && (
//                             <p>{order.deliveryAddress.line2}</p>
//                           )}

//                           <p>
//                             {order.deliveryAddress.city},{" "}
//                             {order.deliveryAddress.state} -{" "}
//                             {order.deliveryAddress.pincode}
//                           </p>

//                           <p>{order.deliveryAddress.country}</p>

//                           <p className="mt-2 flex items-center gap-2 text-gray-500">
//                             <FaPhoneAlt className="text-green-600" />
//                             {order.deliveryAddress.phone}
//                           </p>
//                           <p className="mt-2 flex items-center gap-2 text-gray-500">
//                             <MdEmail className="text-green-600" />
//                             {order.deliveryAddress.email}
//                           </p>
//                         </div>
//                       </div>

//                       {/* Financial Summary */}
//                       <div className="rounded-sm border border-gray-200 bg-white shadow-sm p-1 sm:p-5 space-y-4">
//                         {/* Section Title */}
//                         <div className="flex items-center justify-between">
//                           <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
//                             Payment Summary
//                           </h3>
//                           <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium capitalize">
//                             {order.paymentMethod}
//                           </span>
//                         </div>

//                         {/* Breakdown */}
//                         <div className="space-y-2 text-sm text-gray-700">
//                           <div className="flex justify-between">
//                             <span className="text-gray-500">Subtotal</span>
//                             <span className="font-medium">
//                               ₹{order.subTotal}
//                             </span>
//                           </div>

//                           <div className="flex justify-between">
//                             <span className="text-gray-500">
//                               Delivery Charge
//                             </span>
//                             <span
//                               className={`font-medium ${order.deliveryCharge === 0 ? "text-green-600" : ""}`}
//                             >
//                               {order.deliveryCharge === 0
//                                 ? "FREE"
//                                 : `₹${order.deliveryCharge}`}
//                             </span>
//                           </div>

//                           <div className="flex justify-between">
//                             <span className="text-gray-500">
//                               GST (Included)
//                             </span>
//                             <span className="font-medium">₹{order.gst}</span>
//                           </div>
//                         </div>

//                         {/* Total Highlight */}
//                         <div className="border-t border-gray-300 pt-4 flex justify-between items-center">
//                           <span className="text-base font-semibold text-gray-900">
//                             Total Paid
//                           </span>
//                           <span className="text-2xl font-bold text-indigo-600">
//                             ₹{order.totalAmount}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* ===== ITEMS SECTION ===== */}
//                     <div className="border-t border-gray-200 pt-6">
//                       {/* Section Header */}
//                       <div className="flex justify-between items-center mb-4">
//                         <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
//                           Items Ordered
//                         </h3>
//                         <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
//                           {order.items.length} Item
//                           {order.items.length > 1 ? "s" : ""}
//                         </span>
//                       </div>

//                       {/* Items Grid */}
//                       <div className="space-y-4 transition-all duration-300">
//                         {visibleItems.map((item) => (
//                           <div
//                             key={`${item.productId}-${item.variantId}`}
//                             className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-4 bg-white border border-gray-200 rounded-lg p-2 sm:p-4 shadow-sm hover:shadow-md transition"
//                           >
//                             {/* Product Image */}
//                             <div className="w-24 h-24 rounded-md overflow-hidden bg-gray-50 border border-gray-200">
//                               <img
//                                 src={extractImageUrl(item.image)}
//                                 alt={item.productName}
//                                 className="w-full h-full object-cover"
//                               />
//                             </div>

//                             {/* Product Details */}
//                             <div className="flex flex-col justify-between">
//                               <div>
//                                 <p className="font-semibold text-gray-900 text-sm sm:text-base">
//                                   {item.productName}
//                                 </p>

//                                 <p className="text-xs text-gray-500 mt-1">
//                                   Variant:{" "}
//                                   <span className="font-medium">
//                                     {item.selectedVariant}
//                                   </span>
//                                 </p>

//                                 <p className="text-xs text-gray-500 mt-1">
//                                   Quantity:{" "}
//                                   <span className="font-medium">
//                                     {item.quantity}
//                                   </span>
//                                 </p>
//                               </div>

//                               {/* Pricing Row */}
//                               <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
//                                 <span className="text-gray-500">
//                                   ₹{item.unitPrice} each
//                                 </span>

//                                 {item.mrp > item.unitPrice && (
//                                   <span className="text-gray-400 line-through">
//                                     ₹{item.mrp}
//                                   </span>
//                                 )}

//                                 {item.discount > 0 && (
//                                   <span className="text-xs text-green-600 font-medium">
//                                     You saved ₹
//                                     {(item.mrp - item.unitPrice) *
//                                       item.quantity}
//                                   </span>
//                                 )}

//                                 <span className="ml-auto text-base font-bold text-indigo-600">
//                                   ₹{item.finalPrice}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>

//                       {/* Toggle Button */}
//                       {order.items.length > 2 && (
//                         <div className="mt-5 text-center">
//                           <button
//                             onClick={() => setShowAllItems(!showAllItems)}
//                             className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
//                           >
//                             {showAllItems
//                               ? "Show Less"
//                               : `Show All Items (${order.items.length})`}
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                     {/* ===== STATUS STEPPER ===== */}
//                     <div className="pt-4 border-t border-gray-300">
//                       <StatusStepper status={order.status} />
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           )}
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default OrdersPage;

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import {
  Package,
  ShoppingBag,
  Search,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  CreditCard,
  Truck,
  CheckCircle2,
  Clock,
  PackageCheck,
  XCircle,
  RotateCcw,
  Copy,
  Check,
  Radio,
  Receipt,
  Boxes,
  X,
} from "lucide-react";
import { AppContext } from "../../../../../../../../Context/Global_Context";
import { useSocket } from "../../../../../../../../Context/Socket_Context";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const STATUS = {
  pending: {
    label: "Order placed",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock,
    step: 0,
  },
  placed: {
    label: "Order placed",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock,
    step: 0,
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    icon: CheckCircle2,
    step: 1,
  },
  processing: {
    label: "Processing",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    icon: Boxes,
    step: 2,
  },
  packed: {
    label: "Packed",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    icon: Package,
    step: 2,
  },
  shipped: {
    label: "Shipped",
    color: "bg-sky-50 text-sky-700 border-sky-200",
    icon: Truck,
    step: 3,
  },
  out_for_delivery: {
    label: "Out for delivery",
    color: "bg-orange-50 text-orange-700 border-orange-200",
    icon: Truck,
    step: 3,
  },
  delivered: {
    label: "Delivered",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: PackageCheck,
    step: 4,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
    step: -1,
  },
  returned: {
    label: "Returned",
    color: "bg-gray-100 text-gray-700 border-gray-200",
    icon: RotateCcw,
    step: -1,
  },
};

const TRACKING_STEPS = [
  { label: "Placed", icon: ShoppingBag },
  { label: "Confirmed", icon: CheckCircle2 },
  { label: "Processing", icon: Boxes },
  { label: "Shipped", icon: Truck },
  { label: "Delivered", icon: PackageCheck },
];

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

const normalizeStatus = (value) =>
  String(value || "pending")
    .toLowerCase()
    .trim()
    .replaceAll(" ", "_");

const getStatus = (value) => {
  const key = normalizeStatus(value);

  return (
    STATUS[key] || {
      label: key.replaceAll("_", " "),
      color: "bg-gray-100 text-gray-700 border-gray-200",
      icon: Package,
      step: 0,
    }
  );
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getOrderId = (order) => order?.orderId || order?._id || "N/A";

const getItems = (order) => (Array.isArray(order?.items) ? order.items : []);

const getImage = (image) => {
  if (!image) return "/placeholder.png";

  if (typeof image === "object") {
    return image.url || image.secure_url || "/placeholder.png";
  }

  if (typeof image !== "string") return "/placeholder.png";

  if (image.startsWith("http") || image.startsWith("data:image")) {
    return image;
  }

  const match = image.match(/url:\s*['"]([^'"]+)['"]/);
  return match?.[1] || "/placeholder.png";
};

const getItemTotal = (item) => {
  if (item?.finalPrice != null) {
    return Number(item.finalPrice) || 0;
  }

  return (Number(item?.unitPrice) || 0) * (Number(item?.quantity) || 1);
};

const isActive = (status) =>
  !["delivered", "cancelled", "returned"].includes(normalizeStatus(status));

// --------------------------------------------------
// Status badge
// --------------------------------------------------

const StatusBadge = ({ status }) => {
  const config = getStatus(status);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[9px] font-bold capitalize sm:text-[10px] ${config.color}`}
    >
      <Icon size={11} />
      {config.label}
    </span>
  );
};

// --------------------------------------------------
// Compact tracking timeline
// --------------------------------------------------

const TrackingTimeline = ({ status }) => {
  const normalized = normalizeStatus(status);
  const config = getStatus(normalized);

  if (config.step === -1) {
    const Icon = config.icon;

    return (
      <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
        <Icon size={17} className="text-gray-500" />
        <span className="text-xs font-bold text-gray-700">{config.label}</span>
      </div>
    );
  }

  const currentStep = normalized === "out_for_delivery" ? 3 : config.step;

  return (
    <div className="rounded-xl border border-gray-100 bg-[#fbfcfa] p-3 sm:p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="text-[11px] font-extrabold text-gray-800">
          Delivery progress
        </p>

        <span className="text-[9px] font-semibold text-[#63854a]">
          {config.label}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1">
        {TRACKING_STEPS.map((step, index) => {
          const Icon = step.icon;
          const completed = index <= currentStep;

          return (
            <div key={step.label} className="relative text-center">
              {index > 0 && (
                <div
                  className={`absolute right-1/2 top-4 h-[2px] w-full ${
                    completed ? "bg-[#63854a]" : "bg-gray-200"
                  }`}
                />
              )}

              <div
                className={`relative z-10 mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                  completed
                    ? "border-[#63854a] bg-[#63854a] text-white"
                    : "border-gray-200 bg-white text-gray-400"
                }`}
              >
                <Icon size={13} />
              </div>

              <p
                className={`mt-2 text-[8px] font-bold sm:text-[9px] ${
                  completed ? "text-[#54783d]" : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
            </div>
          );
        })}
      </div>

      {normalized === "out_for_delivery" && (
        <p className="mt-3 text-[10px] font-semibold text-orange-600">
          Your order is on its way to your address.
        </p>
      )}
    </div>
  );
};

// --------------------------------------------------
// Compact product row
// --------------------------------------------------

const ProductRow = ({ item }) => {
  const quantity = Number(item?.quantity) || 1;
  const price = Number(item?.unitPrice) || 0;
  const total = getItemTotal(item);

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-100 bg-white p-2">
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-50">
        <img
          src={getImage(item?.image)}
          alt={item?.productName || "Product"}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/placeholder.png";
          }}
          className="h-full w-full object-contain p-1"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 text-[11px] font-bold text-gray-800 sm:text-xs">
          {item?.productName || "Product"}
        </p>

        {item?.selectedVariant && (
          <p className="mt-0.5 truncate text-[9px] text-gray-400">
            {item.selectedVariant}
          </p>
        )}

        <p className="mt-1 text-[9px] text-gray-500">
          Qty: {quantity} × {formatCurrency(price)}
        </p>
      </div>

      <p className="shrink-0 text-xs font-extrabold text-gray-900">
        {formatCurrency(total)}
      </p>
    </div>
  );
};

// --------------------------------------------------
// Order card
// --------------------------------------------------

const OrderCard = ({ order, expanded, onToggle, index }) => {
  const [copied, setCopied] = useState(false);

  const items = getItems(order);
  const status = normalizeStatus(order?.status);
  const address = order?.deliveryAddress || {};

  const orderNumber = getOrderId(order);

  const total = order?.totalAmount ?? order?.grandTotal ?? order?.total ?? 0;

  const subtotal =
    order?.subTotal ?? items.reduce((sum, item) => sum + getItemTotal(item), 0);

  const deliveryCharge = Number(order?.deliveryCharge) || 0;
  const gst = Number(order?.gst) || 0;

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(String(orderNumber));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const addressLines = [
    address.line1,
    address.line2,
    [address.city, address.state, address.pincode].filter(Boolean).join(", "),
    address.country,
  ].filter(Boolean);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.025, 0.12) }}
      className="overflow-hidden rounded-md border border-gray-200 bg-white transition hover:border-[#d6e2ce]"
    >
      {/* Always-visible compact order summary */}
      <div className="flex items-center gap-3 p-2 sm:px-2 sm:py-2">
        {/* Product preview */}
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
          {items[0]?.image ? (
            <img
              src={getImage(items[0].image)}
              alt=""
              className="h-full w-full object-contain p-1"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/placeholder.png";
              }}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-300">
              <Package size={20} />
            </div>
          )}

          {items.length > 1 && (
            <span className="absolute bottom-0 right-0 rounded-tl-md bg-[#63854a] px-1.5 py-0.5 text-[8px] font-bold text-white">
              +{items.length - 1}
            </span>
          )}
        </div>

        {/* Order details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-[11px] font-extrabold text-gray-900 sm:text-xs">
              {orderNumber}
            </p>

            <button
              type="button"
              onClick={copyId}
              title="Copy order ID"
              className="text-gray-400 transition hover:text-[#63854a]"
            >
              {copied ? (
                <Check size={12} className="text-emerald-600" />
              ) : (
                <Copy size={12} />
              )}
            </button>
          </div>

          <p className="mt-1 flex items-center gap-1 text-[9px] text-gray-400">
            <CalendarDays size={10} />
            {formatDate(order?.createdAt)}
          </p>

          <p className="mt-1 truncate text-[9px] text-gray-500">
            {items.length} {items.length === 1 ? "item" : "items"}
            {items[0]?.productName ? ` · ${items[0].productName}` : ""}
          </p>
        </div>

        {/* Amount and status */}
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <p className="text-xs font-extrabold text-gray-900 sm:text-sm">
            {formatCurrency(total)}
          </p>

          <StatusBadge status={status} />
        </div>

        {/* Expand */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-label={expanded ? "Hide order details" : "View order details"}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
            expanded
              ? "bg-[#edf3e8] text-[#63854a]"
              : "bg-gray-50 text-gray-500 hover:bg-[#edf3e8] hover:text-[#63854a]"
          }`}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Expandable details */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 border-t border-gray-100 bg-[#fbfcfa] p-3 sm:p-4">
              {/* Products */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-600">
                    Ordered products
                  </p>
                  <span className="text-[9px] font-bold text-[#63854a]">
                    {items.length} items
                  </span>
                </div>

                <div className="space-y-2">
                  {items.length ? (
                    items.map((item, itemIndex) => (
                      <ProductRow
                        key={
                          item?._id ||
                          `${item?.productId || "product"}-${item?.variantId || itemIndex}`
                        }
                        item={item}
                      />
                    ))
                  ) : (
                    <p className="rounded-lg bg-white p-3 text-xs text-gray-400">
                      Product details unavailable.
                    </p>
                  )}
                </div>
              </div>

              {/* Address + payment */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-100 bg-white p-3">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-gray-600">
                    <MapPin size={13} className="text-[#63854a]" />
                    Delivery address
                  </p>

                  <p className="text-[11px] font-bold text-gray-800">
                    {address.fullName || "Customer"}
                  </p>

                  <div className="mt-1 space-y-0.5 text-[10px] leading-4 text-gray-500">
                    {addressLines.length ? (
                      addressLines.map((line, i) => <p key={i}>{line}</p>)
                    ) : (
                      <p>Address unavailable</p>
                    )}
                  </div>

                  {address.phone && (
                    <p className="mt-2 flex items-center gap-1.5 text-[10px] text-gray-500">
                      <Phone size={11} className="text-[#63854a]" />
                      {address.phone}
                    </p>
                  )}

                  {address.email && (
                    <p className="mt-1 flex min-w-0 items-center gap-1.5 text-[10px] text-gray-500">
                      <Mail size={11} className="shrink-0 text-[#63854a]" />
                      <span className="truncate">{address.email}</span>
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-gray-600">
                    <Receipt size={13} className="text-[#63854a]" />
                    Payment summary
                  </p>

                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-gray-500">Method</span>
                    <span className="flex items-center gap-1 rounded-full bg-[#edf3e8] px-2 py-1 text-[9px] font-bold capitalize text-[#54783d]">
                      <CreditCard size={10} />
                      {String(order?.paymentMethod || "N/A").replaceAll(
                        "_",
                        " ",
                      )}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="font-semibold text-gray-800">
                        {formatCurrency(subtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Delivery</span>
                      <span className="font-semibold text-gray-800">
                        {deliveryCharge === 0
                          ? "FREE"
                          : formatCurrency(deliveryCharge)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">GST</span>
                      <span className="font-semibold text-gray-800">
                        {formatCurrency(gst)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between border-t border-dashed border-gray-200 pt-2">
                    <span className="text-[11px] font-bold text-gray-800">
                      Total
                    </span>
                    <span className="text-sm font-extrabold text-[#63854a]">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* OTP */}
              {status === "out_for_delivery" && order?.deliveryOtp && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2.5">
                  <div>
                    <p className="text-[10px] font-extrabold text-orange-800">
                      Delivery OTP
                    </p>
                    <p className="text-[9px] text-orange-700">
                      Share with the delivery person on arrival.
                    </p>
                  </div>

                  <span className="rounded-lg bg-white px-3 py-1.5 text-sm font-extrabold tracking-[0.2em] text-orange-700">
                    {order.deliveryOtp}
                  </span>
                </div>
              )}

              {/* Tracking */}
              <TrackingTimeline status={status} />

              <p className="text-right text-[9px] text-gray-400">
                Last updated: {formatDate(order?.updatedAt || order?.createdAt)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};

// --------------------------------------------------
// Skeleton
// --------------------------------------------------

const OrdersSkeleton = () => (
  <div className="space-y-2.5">
    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className="flex animate-pulse items-center gap-3 rounded-xl border border-gray-100 bg-white p-3"
      >
        <div className="h-12 w-12 rounded-lg bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-28 rounded bg-gray-200" />
          <div className="h-2 w-36 rounded bg-gray-100" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-14 rounded bg-gray-200" />
          <div className="h-5 w-20 rounded-full bg-gray-100" />
        </div>
      </div>
    ))}
  </div>
);

// --------------------------------------------------
// Main component
// --------------------------------------------------

const OrdersPage = () => {
  const { backendUrl, client } = useContext(AppContext);

  const { socket, socketReady } = useSocket();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [socketConnected, setSocketConnected] = useState(
    Boolean(socket?.connected),
  );

  // -----------------------------------------------
  // Fetch orders
  // -----------------------------------------------

  const fetchOrders = useCallback(
    async (silent = false) => {
      if (!client?._id || !backendUrl) return;

      try {
        if (silent) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = await axios.get(
          `${backendUrl}/api/clients/${client._id}/orders`,
          { withCredentials: true },
        );

        if (!response.data?.success) {
          throw new Error(response.data?.message || "Unable to fetch orders.");
        }

        const fetchedOrders = Array.isArray(response.data.orders)
          ? response.data.orders
          : [];

        setOrders(fetchedOrders);
      } catch (err) {
        console.error("Orders fetch failed:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load your orders.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl, client?._id],
  );

  useEffect(() => {
    if (!client?._id) {
      setOrders([]);
      setLoading(false);
      return;
    }

    fetchOrders();
  }, [client?._id, fetchOrders]);

  // -----------------------------------------------
  // Real-time Socket.IO updates
  // -----------------------------------------------

  // -----------------------------------------------
  // Real-time Socket.IO updates
  // -----------------------------------------------

  useEffect(() => {
    if (!socket || !client?._id) return;

    const handleOrderStatusUpdated = (payload) => {
      if (!payload?.orderId || !payload?.status) return;

      console.log("[Socket] Order status updated:", payload);

      // Fetch the latest order details from MongoDB.
      fetchOrders(true);
    };

    const handleReconnect = () => {
      console.log("[Socket] Reconnected. Refreshing orders...");
      fetchOrders(true);
    };

    socket.on("orderStatusUpdated", handleOrderStatusUpdated);
    socket.on("connect", handleReconnect);

    // Handle an already-connected socket.
    if (socket.connected) {
      fetchOrders(true);
    }

    return () => {
      socket.off("orderStatusUpdated", handleOrderStatusUpdated);
      socket.off("connect", handleReconnect);
    };
  }, [socket, client?._id, fetchOrders]);
  useEffect(() => {
    if (!socket || !socketReady) return;

    const handleOrderStatusUpdated = (payload) => {
      console.log("🟢 ORDER UPDATE RECEIVED:", payload);

      fetchOrders(true);
    };

    socket.on("orderStatusUpdated", handleOrderStatusUpdated);

    return () => {
      socket.off("orderStatusUpdated", handleOrderStatusUpdated);
    };
  }, [socket, socketReady, fetchOrders]);
  // -----------------------------------------------
  // Statistics
  // -----------------------------------------------

  const stats = useMemo(() => {
    return {
      total: orders.length,
      active: orders.filter((order) => isActive(order.status)).length,
      delivered: orders.filter(
        (order) => normalizeStatus(order.status) === "delivered",
      ).length,
    };
  }, [orders]);

  // -----------------------------------------------
  // Search + filters
  // -----------------------------------------------

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...orders]
      .filter((order) => {
        const status = normalizeStatus(order.status);

        if (filter === "active" && !isActive(status)) return false;
        if (filter === "delivered" && status !== "delivered") return false;

        if (
          filter === "cancelled" &&
          !["cancelled", "returned"].includes(status)
        ) {
          return false;
        }

        if (!query) return true;

        const productNames = getItems(order)
          .map((item) => item?.productName || "")
          .join(" ")
          .toLowerCase();

        return (
          String(getOrderId(order)).toLowerCase().includes(query) ||
          productNames.includes(query) ||
          status.includes(query)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime(),
      );
  }, [orders, filter, search]);

  // -----------------------------------------------
  // Empty / unauthenticated
  // -----------------------------------------------

  if (!client?._id) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-gray-100 bg-white p-6 text-center">
        <Package size={32} className="text-[#63854a]" />
        <h2 className="mt-3 text-sm font-extrabold text-gray-900">
          Sign in to view your orders
        </h2>
        <p className="mt-1 text-xs text-gray-500">
          Your purchases and delivery updates will appear here.
        </p>
      </div>
    );
  }

  // -----------------------------------------------
  // Main UI
  // -----------------------------------------------

  return (
    <div className="w-full min-w-0 space-y-3 pb-2">
      {/* Orders container */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Order History Toolbar */}
        <div className="border-b border-gray-100 bg-white px-3 py-3.5 sm:px-4">
          {/* Header + Search */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf3e8] text-[#63854a]">
                  <Package size={17} />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xs font-extrabold tracking-tight text-gray-900 sm:text-sm">
                      Order History
                    </h2>

                    <span className="rounded-full bg-[#f0f5eb] px-2 py-0.5 text-[9px] font-bold text-[#63854a]">
                      {orders.length}
                    </span>
                  </div>

                  <p className="mt-0.5 text-[9px] text-gray-400 sm:text-[10px]">
                    Manage and track your purchases
                  </p>
                </div>
              </div>

              {/* Mobile result count */}
              <span className="text-[9px] font-medium text-gray-400 sm:hidden">
                {filteredOrders.length} results
              </span>
            </div>

            {/* Search */}
            <div className="relative w-full sm:max-w-[260px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search order ID or product..."
                className="h-9 w-full rounded-xl border border-gray-200 bg-[#fafbf9] pl-9 pr-9 text-[10px] font-medium text-gray-700 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#91aa80] focus:bg-white focus:ring-2 focus:ring-[#63854a]/10 sm:text-xs"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Filters */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto pb-0.5">
              <span className="mr-1 shrink-0 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                Filter
              </span>

              {FILTERS.map((item) => {
                const selected = filter === item.value;

                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-[9px] font-bold transition-all duration-200 sm:text-[10px] ${
                      selected
                        ? "border-[#63854a] bg-[#63854a] text-white shadow-sm shadow-[#63854a]/15"
                        : "border-gray-200 bg-white text-gray-500 hover:border-[#cbd9c1] hover:bg-[#f5f8f2] hover:text-[#63854a]"
                    }`}
                  >
                    {selected && <Check size={11} strokeWidth={2.5} />}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Results / Clear filters */}
            <div className="hidden items-center gap-2 sm:flex">
              <span className="text-[9px] text-gray-400">
                {filteredOrders.length} of {orders.length} orders
              </span>

              {(search || filter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setFilter("all");
                  }}
                  className="text-[9px] font-bold text-[#63854a] transition hover:text-[#3e612e]"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>
        {/* Compact page heading */}
        <div className="flex flex-wrap items-center justify-end gap-3 rounded-sm border border-[#e4ebdf] bg-white px-2 py-1 sm:px-2">
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center gap-1 text-[9px] font-semibold ${
                socketConnected ? "text-emerald-600" : "text-gray-400"
              }`}
              title={
                socketConnected
                  ? "Connected to live order updates"
                  : "Live connection unavailable"
              }
            >
              <Radio
                size={12}
                className={socketConnected ? "animate-pulse" : ""}
              />
              {socketConnected ? "Live" : "Offline"}
            </span>

            <button
              type="button"
              onClick={() => fetchOrders(true)}
              disabled={refreshing || loading}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-[#b9cbaa] hover:bg-[#f5f8f2] hover:text-[#63854a] disabled:opacity-50"
              title="Refresh orders"
            >
              <RefreshCw
                size={14}
                className={refreshing ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>
        {/* List */}
        <div className="space-y-2.5 bg-[#fafbf9] p-1 sm:p-1">
          {loading ? (
            <OrdersSkeleton />
          ) : error ? (
            <div className="rounded-xl border border-red-100 bg-white px-4 py-10 text-center">
              <XCircle size={25} className="mx-auto text-red-400" />
              <p className="mt-2 text-xs font-bold text-gray-800">
                Unable to load orders
              </p>
              <p className="mt-1 text-[10px] text-gray-500">{error}</p>

              <button
                type="button"
                onClick={() => fetchOrders()}
                className="mt-3 rounded-lg bg-[#63854a] px-4 py-2 text-[10px] font-bold text-white"
              >
                Try again
              </button>
            </div>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-gray-200 bg-white px-4 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0f5eb] text-[#63854a]">
                <ShoppingBag size={25} />
              </div>
              <p className="mt-3 text-sm font-extrabold text-gray-800">
                No orders yet
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Your purchases will appear here.
              </p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="rounded-md bg-white px-2 py-5 text-center">
              <Search size={22} className="mx-auto text-gray-300" />
              <p className="mt-2 text-xs font-bold text-gray-700">
                No matching orders
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="mt-2 text-[10px] font-bold text-[#63854a]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredOrders.map((order, index) => (
                <OrderCard
                  key={order._id || order.orderId || index}
                  order={order}
                  index={index}
                  expanded={expandedOrder === (order._id || order.orderId)}
                  onToggle={() =>
                    setExpandedOrder((previous) =>
                      previous === (order._id || order.orderId)
                        ? null
                        : order._id || order.orderId,
                    )
                  }
                />
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Footer */}
        {!loading && !error && orders.length > 0 && (
          <div className="flex items-center justify-between border-t border-gray-100 bg-white px-3 py-2.5 sm:px-4">
            <p className="text-[9px] text-gray-400">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>

            <p className="flex items-center gap-1 text-[9px] font-semibold text-[#63854a]">
              <Radio size={11} />
              Live order tracking
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default OrdersPage;
