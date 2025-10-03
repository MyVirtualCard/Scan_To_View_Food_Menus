// import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// import { AppContext } from "../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { FaPrint } from "react-icons/fa";

// const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];

// const Clients_Orders = () => {
//   const { backendUrl, shop } = useContext(AppContext);
//   const { shopId } = useParams();
//   const [clients, setClients] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [selectedClient, setSelectedClient] = useState(null);

//   useEffect(() => {
//     const fetchClients = async () => {
//       try {
//         const { data } = await axios.get(
//           `${backendUrl}/api/clients/shop/${shop[0]?._id}`
//         );
//         if (data.success) setClients(data.clients);
//       } catch (err) {
//         console.error(err);
//         toast.error("Failed to fetch clients");
//       }
//     };
//     fetchClients();
//   }, [shop[0]?._id]);

//   const fetchOrders = async (clientId) => {
//     try {
//       const { data } = await axios.get(
//         `${backendUrl}/api/clients/${clientId}/orders`
//       );
//       if (data.success) {
//         setSelectedClient(clientId);
//         setOrders(data.orders);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to fetch orders");
//     }
//   };

//   const updateOrderStatus = async (orderId, nextStatus, otp = null) => {
//     try {
//       const { data } = await axios.put(
//         `${backendUrl}/api/orders/${orderId}/status`,
//         { status: nextStatus, otp },{withCredentials:true}
//       );
//       if (data.success) {
//         toast.success(`Order ${nextStatus}!`);
//         setOrders((prev) =>
//           prev.map((o) =>
//             o._id === orderId ? { ...o, status: nextStatus } : o
//           )
//         );
//       }
//     } catch (err) {
//       console.log(err);
//       toast.error(err.response?.data?.message || "Failed to update status");
//     }
//   };

//   const handlePrintOrder = (order) => {
//     const itemsRows = order.items
//       .map(
//         (item, index) => `
//       <tr>
//         <td style="border:1px solid #ddd;padding:6px;text-align:center;">${
//           index + 1
//         }</td>
//         <td style="border:1px solid #ddd;padding:6px;">${item.itemName}${
//           item.selectedSize?.size ? ` (Size: ${item.selectedSize.size})` : ""
//         }</td>
//         <td style="border:1px solid #ddd;padding:6px;text-align:center;">${
//           item.quantity
//         }</td>
//         <td style="border:1px solid #ddd;padding:6px;text-align:right;">₹${
//           item.selectedSize?.offerPrice || item.finalPrice
//         }</td>
//         <td style="border:1px solid #ddd;padding:6px;text-align:right;">₹${
//           (item.selectedSize?.offerPrice || item.finalPrice) * item.quantity
//         }</td>
//       </tr>`
//       )
//       .join("");

//     const printContent = `
//       <html>
//       <head>
//         <title>Invoice - ${order._id}</title>
//         <style>
//           body { font-family: Arial, sans-serif; margin:20px; }
//           h2 { text-align:center; margin-bottom:20px; }
//           table { width:100%; border-collapse: collapse; margin-top:10px; }
//           th, td { border:1px solid #ddd; padding:8px; }
//           th { background-color:#f2f2f2; text-align:center; }
//           .section { margin-bottom:15px; }
//         </style>
//       </head>
//       <body>
//         <h2>Order Invoice</h2>
//         <div class="section">
//           <h4>Customer Details:</h4>
//           <p><strong>Name:</strong> ${order.address?.name || "N/A"}</p>
//           <p><strong>Address:</strong> ${order.address?.line1 || ""}, ${
//       order.address?.city || ""
//     }</p>
//           <p><strong>PinCode:</strong> ${order.address?.pincode || ""}</p>
//           <p><strong>Phone:</strong> ${order.address?.phone || ""}</p>
//         </div>
//         <div class="section">
//           <p><strong>Order ID:</strong> ${order._id}</p>
//           <p><strong>Date:</strong> ${new Date(
//             order.createdAt
//           ).toLocaleString()}</p>
//           <p><strong>Payment Method:</strong> ${order.paymentMethod || "N/A"}</p>
//         </div>
//         <table>
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Item</th>
//               <th>Qty</th>
//               <th>Price</th>
//               <th>Total</th>
//             </tr>
//           </thead>
//           <tbody>${itemsRows}</tbody>
//         </table>
//         <div style="text-align:right;margin-top:10px;font-size:1.1rem;">
//           <strong>Grand Total: ₹${order.totalAmount}</strong>
//         </div>
//       </body>
//       </html>
//     `;

//     const printWindow = window.open("", "_blank");
//     printWindow.document.write(printContent);
//     printWindow.document.close();
//     printWindow.focus();
//     printWindow.print();
//   };

//   return (
//     <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//       {/* Clients List */}
//       <div className="bg-white shadow-lg rounded-lg p-5">
//         <h2 className="font-semibold text-xl mb-4 pb-2">
//           Registered Clients
//         </h2>
//         {clients.length === 0 ? (
//           <p className="text-gray-500 mt-4">No clients found.</p>
//         ) : (
//           <ul className="space-y-3 max-h-[500px] overflow-y-auto">
//             {clients.map((c) => (
//               <li
//                 key={c._id}
//                 onClick={() => fetchOrders(c._id)}
//                 className={`cursor-pointer p-3 rounded-lg border transition ${
//                   selectedClient === c._id
//                     ? "bg-green-50 border-green-400"
//                     : "hover:bg-gray-50 border-gray-200"
//                 }`}
//               >
//                 <p className="font-medium text-gray-800">{c.name}</p>
//                 <p className="text-sm text-gray-500">{c.email}</p>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Orders */}
//       <div className="bg-white shadow-lg rounded-lg p-5">
//         <h2 className="font-semibold text-xl mb-4 pb-2">
//           Client Orders
//         </h2>

//         {selectedClient === null ? (
//           <p className="text-gray-500 mt-4">
//             Click a client to view their orders.
//           </p>
//         ) : orders.length === 0 ? (
//           <p className="text-gray-500 mt-4">
//             No orders found for this client.
//           </p>
//         ) : (
//           <div className="space-y-6 max-h-[70vh] overflow-y-auto">
//             {orders.map((order) => {
//               const currentStatusIndex = STATUS_FLOW.indexOf(order.status);
//               const nextStatus =
//                 currentStatusIndex < STATUS_FLOW.length - 1
//                   ? STATUS_FLOW[currentStatusIndex + 1]
//                   : null;

//               return (
//                 <div
//                   key={order._id}
//                   className="border border-gray-300 rounded-lg p-4 shadow-sm hover:shadow-md transition"
//                 >
//                   {/* Header */}
//                   <div className="flex justify-between items-start mb-3">
//                     <div>
//                       <p className="font-medium text-gray-700">
//                         Order ID: {order.orderId}
//                       </p>
//                               <p className="text-sm text-gray-600">
//                         Payment Mode:{" "}
//                         <span
//                           className={`font-semibold ${
//                             order.paymentMethod}`}
//                         >
//                           {order.paymentMethod.toUpperCase()}
//                         </span>
//                       </p>
//                       <p className="text-sm text-gray-600">
//                         Status:{" "}
//                         <span
//                           className={`font-semibold ${
//                             order.status === "Delivered"
//                               ? "text-green-600"
//                               : order.status === "Shipped"
//                               ? "text-blue-600"
//                               : "text-orange-500"
//                           }`}
//                         >
//                           {order.status}
//                         </span>
//                       </p>
//                       <p className="text-sm text-gray-600">
//                         Total:{" "}
//                         <span className="font-semibold">
//                           ₹{order.totalAmount}
//                         </span>
//                       </p>
//                       <p className="text-xs text-gray-400">
//                         Placed: {new Date(order.createdAt).toLocaleString()}
//                       </p>
//                     </div>

//                     <button
//                       onClick={() => handlePrintOrder(order)}
//                       className="p-2 text-gray-600 hover:text-gray-900 rounded-md border"
//                       title="Print Order"
//                     >
//                       <FaPrint />
//                     </button>
//                   </div>

//                   {/* Address */}
//                   {order.address && (
//                     <div className="bg-gray-50 p-0 rounded-md mb-3 text-sm text-gray-700">
//                       <p className="font-medium">Shipping Address:</p>
//                       <p>{order.address.name}</p>
//                       <p>
//                         {order.address.line1}, {order.address.city}
//                       </p>
//                       <p>PinCode - {order.address.pincode}</p>
//                       <p>Phone: {order.address.phone}</p>
//                     </div>
//                   )}

//                   {/* Items */}
//                   <div className="space-y-2">
//                     {order.items.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex items-start justify-between gap-4 border border-gray-300 rounded-md p-3"
//                       >
//                         <img
//                           src={
//                             item.ImageType === "Paste_Image_Address"
//                               ? item.ImageAddress
//                               : item?.image?.url || "/placeholder.png"
//                           }
//                           alt={item.itemName}
//                           className="w-25 h-auto  rounded-md object-cover"
//                         />
//                         <div className="flex-1/2">
//                           <p className="font-semibold text-gray-800">
//                             {item.itemName}{" "}
//                             {item.selectedSize?.size && (
//                               <span className="text-gray-500 text-sm">
//                                 (Size: {item.selectedSize.size})
//                               </span>
//                             )}
//                           </p>
//                           <p className="text-sm text-gray-600 mt-1">
//                             Qty: {item.quantity}{item.unit} × ₹
//                             {item.selectedSize?.offerPrice || item.finalPrice}
//                           </p>
//                           <p className="text-sm font-medium text-green-600 mt-1">
//                             Total: ₹
//                             {(item.selectedSize?.offerPrice ||
//                               item.finalPrice) * item.quantity}
//                           </p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Status Actions */}
//                   {order.status !== "Delivered" && nextStatus && (
//                     <div className="mt-3 flex flex-col sm:flex-row gap-2">
//                       {nextStatus === "Delivered" ? (
//                         <>
//                           <input
//                             type="text"
//                             maxLength={6}
//                             placeholder="Enter OTP"
//                             value={order.otpInput || ""}
//                             onChange={(e) =>
//                               setOrders((prev) =>
//                                 prev.map((o) =>
//                                   o._id === order._id
//                                     ? { ...o, otpInput: e.target.value }
//                                     : o
//                                 )
//                               )
//                             }
//                             className="border px-3 py-1 rounded mr-2 outline-none border-gray-400 text-gray-500"
//                           />
//                           <button
//                             onClick={() =>
//                               updateOrderStatus(
//                                 order._id,
//                                 "Delivered",
//                                 order.otpInput
//                               )
//                             }
//                             className="bg-green-600 text-white px-3 py-1 rounded"
//                           >
//                             Verify OTP & Deliver
//                           </button>
//                         </>
//                       ) : (
//                         <button
//                           onClick={() =>
//                             updateOrderStatus(order._id, nextStatus)
//                           }
//                           className="bg-blue-600 text-white px-3 py-1 rounded"
//                         >
//                           Mark as {nextStatus}
//                         </button>
//                       )}
//                     </div>
//                   )}

//                   {order.status === "Delivered" && (
//                     <span className="inline-block mt-3 px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
//                       Delivered
//                     </span>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Clients_Orders;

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
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6">
        All Orders -{" "}
        {orders.length < 10 && orders.length > 0
          ? "0" + orders.length
          : orders.length}
      </h2>

      {/* 🔍 Search + Filter Bar */}
      <div className="bg-white  p-0 mb-6 flex flex-col md:flex-row md:items-center gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <FaSearch className="absolute top-3 left-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Order ID, Name, or Phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border rounded-sm focus:ring-1 focus:border-none outline-none border-gray-400 focus:ring-blue-500"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <FaFilter className="text-gray-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-sm px-3 py-2 focus:ring-1 text-gray-500 focus:border-none outline-none border-gray-400 focus:ring-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        {/* Payment Filter */}
        <div>
          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="border rounded-sm px-3 py-2 focus:ring-1 text-gray-500 focus:border-none outline-none border-gray-400 focus:ring-blue-500"
          >
            <option value="All">All Payments</option>
            <option value="COD">Cash on Delivery</option>
            <option value="RAZORPAY">Online</option>
          </select>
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
                className="bg-white rounded-xl shadow-sm border border-gray-300 p-1 sm:p-4"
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
                
                  </div>
                  {/* Status Actions */}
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
                            className="border px-3 py-2 rounded w-60 text-sm border-gray-300 outline-none"
                          />
                          <button
                            onClick={() =>
                              updateOrderStatus(
                                order._id,
                                "Delivered",
                                order.otpInput
                              )
                            }
                            className="bg-green-600 text-white px-4 py-2 rounded-sm text-sm"
                          >
                            Verify OTP & Deliver
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() =>
                            updateOrderStatus(order._id, nextStatus)
                          }
                          className="bg-blue-600 text-white px-4 py-2 rounded-sm text-sm"
                        >
                          Mark as {nextStatus}
                        </button>
                      )}
                    </div>
                  )}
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
                      </div>
                    </div>
                  ) : null}
                </div>
   {/* Row 2: Address + Phone + Total */}
      <div className="flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-600 border-t border-gray-100 pt-2">
        <p className="flex items-start gap-1">
          <FaMapMarkerAlt className="text-blue-500" />
          {order?.address?.line1},<br/> {order?.address?.city},{" "}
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
                {/* Row 3: Items Carousel */}
                <div className="mt-3">
                  {/* Total Items Badge */}
                  <div className="text-blue-400 px-0 py-0 rounded-sm font-medium z-20 text-sm flex place-items-center gap-1 ">
                    <FaCartArrowDown />
                    <small>
                      Ordered {order.items.length}{" "}
                      {order.items.length > 1 ? "Products" : "Product"}
                    </small>
                  </div>
                 {/* Items Horizontal Scroll */}
                <ClientsItemsCarousel order={order} navigate={navigate} />
                </div>
             
                {/* Status Stepper */}
                <ClientsOrderStatusStepper status={order.status} />
              
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Clients_Orders;
