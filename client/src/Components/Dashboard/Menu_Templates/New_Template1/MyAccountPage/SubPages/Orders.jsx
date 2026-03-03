import React, { useContext, useEffect, useState } from "react";
import {
  FaBox,
  FaUser,
  FaHeart,
  FaPhoneAlt,
  FaCartArrowDown,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { AppContext } from "../../../../../../../Context/Global_Context";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { useMemo } from "react";
import { FaEye, FaChevronDown, FaChevronUp } from "react-icons/fa";
import {
  FaClipboardList,
  FaClipboardCheck,
  FaTruck,
  FaCheckCircle,
} from "react-icons/fa";
import StatusStepper from "./StatusStepper";

const ItemsCarousel = ({ order, navigate }) => {
  const [showAll, setShowAll] = useState(false);
  const [isAboveSm, setIsAboveSm] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth > 767 : true,
  );

  // 🔹 Combine clothItems & groceryItems
  const allItems = useMemo(() => {
    if (!order?.items) return [];

    return order.items.map((item) => {
      let imageUrl = "/placeholder.png";

      if (item.image) {
        // Extract URL from malformed string safely
        const match = item.image.match(/url:\s*'([^']+)'/);
        if (match && match[1]) {
          imageUrl = match[1];
        }
      }

      return {
        id: (item.variantId || item.productId)?.toString(),
        itemName: item.productName,
        label: item.selectedVariant,
        quantity: item.quantity,
        finalPrice: item.unitPrice,
        image: imageUrl,
        slug: item.productSlug,
        shopUsername: order.shopUsername,
        outofStock: false,
      };
    });
  }, [order?.items, order?.shopUsername]);

  useEffect(() => {
    const handleResize = () => setIsAboveSm(window.innerWidth > 767);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCount = isAboveSm ? 4 : 4;
  const itemsToShow = showAll ? allItems : allItems.slice(0, visibleCount);
  if (!order) return null;
  return (
    <div className="relative py-4 w-full">
      {/* Compact List */}
      {!showAll && (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-sm overflow-hidden shadow-sm">
            <thead className="bg-violet-400 text-white text-sm">
              <tr>
                <th className="px-3 py-2 text-left font-semibold">Item</th>
                <th className="px-3 py-2 text-center font-semibold">Size</th>
                <th className="px-3 py-2 text-center font-semibold">Qty</th>
                <th className="px-3 py-2 text-right font-semibold">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300">
              {itemsToShow.map((item) => (
                <tr
                  key={item.id.toString()}
                  className="hover:bg-gray-50 bg-gray-200 transition-colors duration-200"
                >
                  <td className="px-3 py-2 text-sm font-medium text-gray-800 truncate">
                    {item.itemName}
                  </td>
                  <td className="px-3 py-2 text-center text-xs text-gray-500">
                    {item.size == null ? item.label : item?.size}
                  </td>
                  <td className="px-3 py-2 text-center text-xs text-gray-600">
                    {item.size != null ? item.quantity : `${item.quantity}`}
                  </td>
                  <td className="px-3 py-2 text-right text-green-600 font-semibold text-sm">
                    ₹{(item.finalPrice * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Expanded Grid */}
      {showAll && (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {itemsToShow.map((item, index) => {
            console.log(item);
            return (
              <div
                key={index}
                className="bg-white rounded-sm p-2 shadow-md hover:shadow-xl transition duration-300 relative border border-gray-300 group"
              >
                <div className="relative w-auto mx-auto flex place-items-center justify-center h-36 p-1 sm:h-40 rounded-xl overflow-hidden border border-gray-200 mb-3">
                  <img
                    src={item.image}
                    alt={item.itemName}
                    className=" h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="hidden sm:block absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
                  <button
                    onClick={() =>
                      navigate(
                        `/${item?.shopUsername}/product/${item?.slug || item?._id}`,
                      )
                    }
                    className="absolute flex items-center justify-center text-white transition sm:opacity-0 sm:group-hover:opacity-100 sm:bottom-2 sm:right-2 sm:bg-black/40 sm:rounded-full sm:p-2 inset-0 sm:inset-auto"
                  >
                    <FaEye className="text-2xl" />
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                    {item.itemName}
                  </p>
                  {item.size != null ? (
                    <p className="text-xs text-gray-500">Size: {item.size}</p>
                  ) : (
                    <p className="text-xs text-gray-500">Unit:{item.label}</p>
                  )}
                  <p className="text-xs text-gray-500">
                    {item.size != null ? (
                      <span className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </span>
                    )}
                  </p>
                </div>
                <div className="mt-2 sm:mt-3 flex items-center justify-between">
                  <p className="text-green-600 font-bold text-sm sm:text-base">
                    ₹{(item.finalPrice * item.quantity).toFixed(2)}
                  </p>
                  <span
                    className={`px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-full ${
                      item.outofStock
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {item.outofStock ? "Out of Stock" : "Purchased"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Toggle Buttons */}
      {!showAll && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setShowAll(true)}
            className="flex items-center gap-2 px-4 py-2 text-blue-500 rounded-full hover:scale-105 transition text-xs"
          >
            Show full Details <FaChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
      {showAll && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setShowAll(false)}
            className="flex items-center gap-2 px-4 py-2 text-blue-500 rounded-full hover:scale-105 transition text-xs"
          >
            <FaChevronUp className="w-4 h-4" /> Show Less Details
          </button>
        </div>
      )}
    </div>
  );
};

// const StatusStepper = ({ status }) => {
//   const steps = [
//     { label: "pending", icon: <FaClipboardList /> },
//     { label: "Confirmed", icon: <FaClipboardCheck /> },
//     { label: "Shipped", icon: <FaTruck /> },
//     { label: "Delivered", icon: <FaCheckCircle /> },
//   ];
// const normalizeStatus = (status) => {
//   const map = {
//     paid: "Confirmed",
//     pending: "pending",
//     confirmed: "Confirmed",
//     shipped: "Shipped",
//     delivered: "Delivered",
//   };

//   return map[status?.toLowerCase()] || "pending";
// };
//  const currentStep = steps.findIndex(
//   (s) => s.label === normalizeStatus(status)
// );

//   return (
//     <div className="flex items-center justify-between my-0 relative px-0">
//       {steps.map((step, index) => {
//         const isActive = index <= currentStep;
//         const isCurrent = index === currentStep;

//         const iconAnimation = isCurrent
//           ? {
//               animate: { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] },
//               transition: { repeat: Infinity, duration: 2 },
//             }
//           : { animate: { scale: 1 }, transition: { duration: 0.5 } };

//         const bgColor = isActive ? "bg-blue-600" : "bg-gray-200";
//         const textColor = isActive ? "text-white" : "text-gray-400";
//         const borderColor = isActive ? "border-blue-600" : "border-gray-300";

//         return (
//           <div key={index} className="flex-1 flex flex-col items-center relative">
//             <motion.div
//               {...iconAnimation}
//               className={`w-10 h-10 flex items-center justify-center rounded-full border-2 text-lg z-10 ${bgColor} ${textColor} ${borderColor}`}
//             >
//               {step.icon}
//             </motion.div>

//             <p
//               className={`mt-1 text-xs font-medium ${
//                 isActive ? "text-blue-600" : "text-gray-400"
//               }`}
//             >
//               {step.label}
//             </p>

//        {/* Progress Line */}
// {index < steps.length - 1 && (
//   <div className="absolute top-5 right-[-50%] w-full h-1">
//     <div className="h-1 w-full rounded-full bg-gray-300 relative overflow-hidden">
//       {/* Blue progress only for completed steps */}
//       {index < currentStep && (
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: "100%" }}
//           transition={{ duration: 1.2, ease: "easeInOut" }}
//           className="h-1 w-full rounded-full bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 absolute top-0 left-0"
//         />
//       )}
//     </div>
//   </div>
// )}
//     {/* Current Badge */}
//                 {isCurrent && (
//                   <span className="mt-1 absolute -bottom-5 text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
//                     Current Status
//                   </span>
//                 )}
//           </div>
//         );
//       })}
//     </div>
//   );
// };

const OrdersPage = () => {
  const navigate = useNavigate();
  const { backendUrl, client, socket } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shop, setShop] = useState(null);

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  // Fetch shop data
  const fetchShopData = async () => {
    try {
      const apiUrl =
        hostname === "localhost" || hostname === "onlineshop4u.in"
          ? `${backendUrl}/api/allData/${
              window.location.pathname.split("/").filter(Boolean)[0]
            }`
          : `${backendUrl}/api/allData/customShop/${hostname}`;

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

    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${backendUrl}/api/clients/${client._id}/orders`,
          { signal: controller.signal },
        );

        if (res.data.success) {
          setOrders(res.data.orders);
        }
      } catch (err) {
        if (err.name !== "CanceledError") {
          console.error("Failed to fetch orders:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    fetchShopData?.();

    return () => controller.abort(); // 🔥 Prevent memory leaks
  }, [client?._id]);

  // Live updates
  useEffect(() => {
    if (!socket || !client?._id) return;

    socket.emit("joinRoom", client._id);

    const handleStatusUpdate = (data) => {
      setOrders((prev) =>
        prev.map((order) =>
          order._id === data.orderId
            ? { ...order, status: data.status }
            : order,
        ),
      );
    };

    socket.on("orderStatusUpdated", handleStatusUpdate);

    return () => {
      socket.off("orderStatusUpdated", handleStatusUpdate);
    };
  }, [socket, client?._id]);
  const [showAllItems, setShowAllItems] = useState(false);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="animate-pulse bg-white border border-gray-200 rounded-lg p-5 space-y-4"
          >
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }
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

  return (
    <div className="bg-gray-50 relative max-w-[1300px] min-h-screen mx-auto  pb-[10vh] px-2 sm:px-4 ">
      <div className="max-w-[1300px]  mx-auto flex flex-col lg:flex-row gap-4 relative">
        {/* Orders Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex-1 sm:p-0 pt-[10vh]]"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-1 pt-2">
            <FaBox className="text-blue-600" /> My Orders
            <sup className="ml-0 text-sm bg-gray-200 w-6 h-6 flex place-items-center justify-center p-1 text-green-800 rounded-full">
              {orders.length}
            </sup>
          </h2>

          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-10">
              No orders found. Start shopping!
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const visibleItems = showAllItems
                  ? order.items
                  : order.items.slice(0, 2);
                  console.log(order)
                return (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-sm border border-gray-200 shadow-sm hover:shadow-sm transition p-2 sm:p-4 space-y-5"
                  >
                    {/* ===== HEADER ===== */}
                    <div className="flex flex-row sm:flex-row sm:items-center justify-between gap-4">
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
                      <div>
                        <span
                          className={`px-4 py-2 text-xs font-semibold rounded-full capitalize
        ${
          order.status === "delivered"
            ? "bg-green-100 text-green-700"
            : order.status === "shipped"
              ? "bg-blue-100 text-blue-700"
              : order.status === "paid"
                ? "bg-indigo-100 text-indigo-700"
                : "bg-yellow-100 text-yellow-700"
        }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* ===== DELIVERY + TOTAL SECTION ===== */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-gray-300 pt-3">
                      {/* Address */}
                      <div className="lg:col-span-2 flex gap-3">
                        <FaMapMarkerAlt className="text-blue-600 mt-1 shrink-0" />

                        <div className="text-sm text-gray-700 leading-relaxed">
                          <p className="font-semibold text-gray-900">
                            {order.deliveryAddress.fullName}
                          </p>

                          <p>{order.deliveryAddress.line1}</p>

                          {order.deliveryAddress.line2 && (
                            <p>{order.deliveryAddress.line2}</p>
                          )}

                          <p>
                            {order.deliveryAddress.city},{" "}
                            {order.deliveryAddress.state} -{" "}
                            {order.deliveryAddress.pincode}
                          </p>

                          <p>{order.deliveryAddress.country}</p>

                          <p className="mt-2 flex items-center gap-2 text-gray-500">
                            <FaPhoneAlt className="text-green-600" />
                            {order.deliveryAddress.phone}
                          </p>
                        </div>
                      </div>

                      {/* Financial Summary */}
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
                            <span className="font-medium">
                              ₹{order.subTotal}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              Delivery Charge
                            </span>
                            <span
                              className={`font-medium ${order.deliveryCharge === 0 ? "text-green-600" : ""}`}
                            >
                              {order.deliveryCharge === 0
                                ? "FREE"
                                : `₹${order.deliveryCharge}`}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">
                              GST (Included)
                            </span>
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

                                {item.discount > 0 && (
                                  <span className="text-xs text-green-600 font-medium">
                                    You saved ₹
                                    {(item.mrp - item.unitPrice) *
                                      item.quantity}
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
                      {order.items.length > 2 && (
                        <div className="mt-5 text-center">
                          <button
                            onClick={() => setShowAllItems(!showAllItems)}
                            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
                          >
                            {showAllItems
                              ? "Show Less"
                              : `Show All Items (${order.items.length})`}
                          </button>
                        </div>
                      )}
                    </div>
                    {/* ===== STATUS STEPPER ===== */}
                    <div className="pt-4 border-t border-gray-300">
                      <StatusStepper status={order.status} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default OrdersPage;
