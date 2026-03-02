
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
const ItemsCarousel = ({ order, navigate }) => {
  if (!order) return null;

  const [showAll, setShowAll] = useState(false);
  const [isAboveSm, setIsAboveSm] = useState(window.innerWidth > 767);

  // 🔹 Combine clothItems & groceryItems
  const allItems = useMemo(() => {
    const clothItems = order.clothItems || [];
    const groceryItems = order.groceryItems || [];
    return [...clothItems, ...groceryItems].map((item) => ({
      ...item,
      finalPrice: item.offerPrice || item.price || 0,
      outofStock: item.outofStock ?? false,
      imageUrl:
        item.ImageType === "Paste_Image_Address"
          ? item.ImageAddress
          : item?.image?.url || "/placeholder.png",
    }));
  }, [order.clothItems, order.groceryItems]);

  useEffect(() => {
    const handleResize = () => setIsAboveSm(window.innerWidth > 767);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCount = isAboveSm ? 4 : 4;
  const itemsToShow = showAll ? allItems : allItems.slice(0, visibleCount);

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
                  key={item._id + item.size + item.label} // unique key
                  className="hover:bg-gray-50 bg-gray-200 transition-colors duration-200"
                >
                  <td className="px-3 py-2 text-sm font-medium text-gray-800 truncate">
                    {item.itemName}
                  </td>
                  <td className="px-3 py-2 text-center text-xs text-gray-500">
                    {item.size ==null ? item.label : item?.size }
                  </td>
                  <td className="px-3 py-2 text-center text-xs text-gray-600">
                    {item.size !=null
                      ? item.quantity
                      : `${item.quantity}`}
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
          {itemsToShow.map((item) => (
            <div
              key={item._id + item.size + item.label}
              className="bg-white rounded-2xl p-2 shadow-md hover:shadow-xl transition duration-300 relative border border-gray-300 group"
            >
              <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden border border-gray-200 mb-3">
                <img
                  src={item.image}
                  alt={item.itemName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="hidden sm:block absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
                <button
                  onClick={() =>
                    navigate(
                      `/${item?.shopUsername}/product/${item?.slug || item?._id}`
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
                    {item.size !=null ? <p className="text-xs text-gray-500">Size: {item.size}</p> : <p className="text-xs text-gray-500">Unit:{item.label}</p> }
                <p className="text-xs text-gray-500">
                  {item.size !=null ? (
                    <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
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
          ))}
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



const StatusStepper = ({ status }) => {
  const steps = [
    { label: "pending", icon: <FaClipboardList /> },
    { label: "Confirmed", icon: <FaClipboardCheck /> },
    { label: "Shipped", icon: <FaTruck /> },
    { label: "Delivered", icon: <FaCheckCircle /> },
  ];

  const currentStep = steps.findIndex((s) => s.label === status);

  return (
    <div className="flex items-center justify-between my-0 relative px-0">
      {steps.map((step, index) => {
        const isActive = index <= currentStep;
        const isCurrent = index === currentStep;

        const iconAnimation = isCurrent
          ? {
              animate: { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] },
              transition: { repeat: Infinity, duration: 2 },
            }
          : { animate: { scale: 1 }, transition: { duration: 0.5 } };

        const bgColor = isActive ? "bg-blue-600" : "bg-gray-200";
        const textColor = isActive ? "text-white" : "text-gray-400";
        const borderColor = isActive ? "border-blue-600" : "border-gray-300";

        return (
          <div key={index} className="flex-1 flex flex-col items-center relative">
            <motion.div
              {...iconAnimation}
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2 text-lg z-10 ${bgColor} ${textColor} ${borderColor}`}
            >
              {step.icon}
            </motion.div>

            <p
              className={`mt-1 text-xs font-medium ${
                isActive ? "text-blue-600" : "text-gray-400"
              }`}
            >
              {step.label}
            </p>

       {/* Progress Line */}
{index < steps.length - 1 && (
  <div className="absolute top-5 right-[-50%] w-full h-1">
    <div className="h-1 w-full rounded-full bg-gray-300 relative overflow-hidden">
      {/* Blue progress only for completed steps */}
      {index < currentStep && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="h-1 w-full rounded-full bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 absolute top-0 left-0"
        />
      )}
    </div>
  </div>
)}

          </div>
        );
      })}
    </div>
  );
};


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

  if (loading) {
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
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2 pt-2">
            <FaBox className="text-blue-600" /> My Orders
            <sup className="ml-0 text-sm bg-gray-200 px-3 py-1 text-green-800 rounded-full">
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
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 sm:p-5"
                >
                  {/* Order Header */}
                  <div className="flex flex-row sm:flex-row justify-between items-start sm:items-center mb-3 gap-2">
                    <div>
                      <p className="font-medium text-gray-700">
                        Order ID:{" "}
                        <span className="text-gray-900">{order.orderId}</span>
                      </p>
                      <p className="text-gray-500 text-sm flex items-center gap-1">
                        <FaClock /> {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    {/* Status */}
                    <div
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg shadow-sm"
                    ${
                      order.status === "Delivered"
                        ? "bg-green-100 border border-green-300 text-green-800"
                        : order.deliveryOtp
                        ? "bg-yellow-100 border border-yellow-300 text-yellow-800"
                        : ""
                    }`}
                    >
                      {order.status === "Delivered" && (
                        <>
                          <svg
                            className="w-5 h-5 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-sm font-medium">
                            Delivered Successfully
                          </span>
                        </>
                      )}
                      {order.deliveryOtp && order.status !== "Delivered" && (
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            Order {order.status}
                          </span>
                          <span className="text-xs">
                            OTP:{" "}
                            <span className="font-semibold">
                              {order.deliveryOtp}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Address + Phone + Total */}
                  <div className="flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-600 border-t border-gray-100 pt-2">
                    <p className="flex items-start gap-1">
                      <FaMapMarkerAlt className="text-blue-500" />
                      {order?.address?.line1},<br /> {order?.address?.city},{" "}
                      {order?.address?.pincode || "N/A"}
                    </p>
                    <p className="flex items-center gap-1">
                      <FaPhoneAlt className="text-green-500" />
                      {order?.address?.phone || "N/A"}
                    </p>
                    <span className="text-gray-900 font-semibold">
                      Total: ₹{order.totalAmount}
                    </span>
                  </div>

                  {/* Items Carousel */}
                  <div className="mt-3">
                    <div className="text-blue-400 px-0 py-0 rounded-sm font-medium z-20 text-sm flex items-center gap-1">
                      <FaCartArrowDown />
                      <small>
                        Ordered {order.items.length}{" "}
                        {order.items.length > 1 ? "Products" : "Product"}
                      </small>
                    </div>
                    <ItemsCarousel order={order} navigate={navigate} />
                  </div>

                  {/* Status Stepper */}
                  <div className="mt-3">
                    <StatusStepper status={order.status} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      {/* <div className="mt-6 max-w-[1300px]  absolute bottom-0 mx-auto">
        <StoreFooter Shop={shop} />
      </div> */}
    </div>
  );
};

export default OrdersPage;
