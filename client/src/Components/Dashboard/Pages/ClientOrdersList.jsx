import { motion } from "framer-motion";
import {
  FaClock,
  FaCartArrowDown,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const ClientsOrdersList = ({
  filteredOrders,
  STATUS_FLOW,
  navigate,
  updateOrderStatus,
  setOrders,
}) => {
  return (
    <>
      {/* 📦 Orders List */}
      {filteredOrders.length === 0 ? (
        <p className="text-gray-500 w-full justify-center flex place-items-center text-center py-10">
          No orders found.
        </p>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const currentStatusIndex = STATUS_FLOW.indexOf(order.status);
            const nextStatus =
              currentStatusIndex < STATUS_FLOW.length - 1
                ? STATUS_FLOW[currentStatusIndex + 1]
                : null;

            return (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 hover:shadow-lg transition-all"
              >
                {/* 🧾 Order Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 ">
                  <div>
                    <p className="font-semibold text-gray-800">
                      Order ID:{" "}
                      <span className="text-gray-900">{order.orderId}</span>
                    </p>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                      <FaClock className="text-blue-400" />
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                    {/* 🛒 Total Items Badge */}
                    <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-xs font-medium mt-1">
                      <FaCartArrowDown />
                      {order.items.length}{" "}
                      {order.items.length > 1 ? "Products" : "Product"}
                    </div>
                  </div>

                  {/* ✅ Status Badge */}
                  {order.status === "Delivered" ? (
                    <div className="flex items-center gap-2 px-3 py-0.5 sm:py-1.5 bg-green-100 border border-green-200 rounded-xl shadow-sm">
                      <svg
                        className="w-4 h-4 text-green-600"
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
                      <span className="text-[0.8rem] sm:text-xs font-medium text-green-700">
                        Delivered
                      </span>
                    </div>
                  ) : order.deliveryOtp ? (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-100 border border-yellow-200 rounded-xl shadow-sm">
                      <span className="text-xs font-medium text-yellow-700">
                        {order.status}
                      </span>
                    </div>
                  ) : null}
                </div>

                {/* 📍 Address & Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600 mb-3">
                  <p className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-red-400" />
                    {order?.address?.line1}, {order?.address?.city},{" "}
                    {order?.address?.pincode}
                  </p>
                  <p className="flex items-center gap-1">
                    <FaPhoneAlt className="text-green-500" />
                    {order?.address?.phone}
                  </p>
                  <p className="text-gray-900 font-semibold">
                    Total: ₹{order.totalAmount}
                  </p>
                </div>

                {/* 🛍 Items (Mini Cards Scroll) */}
                <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
                  {order.items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="flex-none w-28 bg-gray-50 rounded-lg shadow-sm border border-gray-100 p-2 text-center"
                    >
                      <img
                        src={item.image?.url}
                        alt={item.name}
                        className="w-full h-20 object-cover rounded-md mb-1"
                      />
                      <p className="text-xs font-medium text-gray-700 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        x{item.quantity}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* 🔄 Status Actions */}
                {order.status !== "Delivered" && nextStatus && (
                  <div className="mt-4 flex flex-col sm:flex-row gap-2">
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
                          className="border px-3 py-2 rounded-md w-40 text-sm focus:ring focus:ring-green-200"
                        />
                        <button
                          onClick={() =>
                            updateOrderStatus(
                              order._id,
                              "Delivered",
                              order.otpInput
                            )
                          }
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm shadow-sm transition"
                        >
                          Verify OTP & Deliver
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => updateOrderStatus(order._id, nextStatus)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-[0.8rem] sm:text-sm shadow-sm transition"
                      >
                        Mark as {nextStatus}
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default ClientsOrdersList;
