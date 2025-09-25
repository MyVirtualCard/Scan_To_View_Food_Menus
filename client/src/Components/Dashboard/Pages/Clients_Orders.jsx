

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
//         `${backendUrl}/api/orders/update-status/${orderId}`,
//         { status: nextStatus, otp }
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
//   // Inside your return, add the print function
// const handlePrintOrder = (order) => {
//   const itemsRows = order.items
//     .map(
//       (item, index) => `
//     <tr>
//       <td style="border: 1px solid #ddd; padding: 8px; text-align:center;">${
//         index + 1
//       }</td>
//       <td style="border: 1px solid #ddd; padding: 8px;">${item.itemName}${
//         item.selectedSize?.size ? ` (Size: ${item.selectedSize.size})` : ""
//       }</td>
//       <td style="border: 1px solid #ddd; padding: 8px; text-align:center;">${
//         item.quantity
//       }</td>
//       <td style="border: 1px solid #ddd; padding: 8px; text-align:right;">₹${
//         item.selectedSize?.offerPrice || item.finalPrice
//       }</td>
//       <td style="border: 1px solid #ddd; padding: 8px; text-align:right;">₹${
//         (item.selectedSize?.offerPrice || item.finalPrice) * item.quantity
//       }</td>
//     </tr>`
//     )
//     .join("");

//   const printContent = `
//     <html>
//     <head>
//       <title>Invoice - ${order._id}</title>
//       <style>
//         body { font-family: Arial, sans-serif; margin: 20px; }
//         h2 { text-align: center; margin-bottom: 20px; }
//         .section { margin-bottom: 20px; }
//         table { width: 100%; border-collapse: collapse; }
//         th, td { border: 1px solid #ddd; padding: 8px; }
//         th { background-color: #f2f2f2; text-align: center; }
//       </style>
//     </head>
//     <body>
//       <h2>Order Invoice</h2>

//       <div class="section">
//         <h4>Customer Details:</h4>
//         <p><strong>Name:</strong> ${order.address?.name || "N/A"}</p>
//         <p><strong>Address:</strong> ${order.address?.line1 || ""}, ${
//     order.address?.city || ""
//   }</p>
//         <p><strong>PinCode:</strong> ${order.address?.pincode || ""}</p>
//         <p><strong>Phone:</strong> ${order.address?.phone || ""}</p>
//       </div>

//       <div class="section">
//         <p><strong>Order ID:</strong> ${order._id}</p>
//         <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
//         <p><strong>Payment Method:</strong> ${order.paymentMethod || "N/A"}</p>
//       </div>

//       <div class="section">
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
//           <tbody>
//             ${itemsRows}
//           </tbody>
//         </table>
//       </div>

//       <div class="section" style="text-align: right; font-size: 1.1rem;">
//         <strong>Grand Total: ₹${order.totalAmount}</strong>
//       </div>
//     </body>
//     </html>
//   `;

//   const printWindow = window.open("", "_blank");
//   printWindow.document.write(printContent);
//   printWindow.document.close();
//   printWindow.focus();
//   printWindow.print();
// };

//   return (
//     <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//       {/* Clients List */}
//       <div className="bg-white shadow rounded-lg p-4">
//         <h2 className="font-semibold text-lg mb-4">Registered Clients</h2>
//         {clients.length === 0 ? (
//           <p className="text-gray-500">No clients found.</p>
//         ) : (
//           <ul className="space-y-2">
//             {clients.map((c) => (
//               <li
//                 key={c._id}
//                 onClick={() => fetchOrders(c._id)}
//                 className={`cursor-pointer p-2 rounded-md border ${
//                   selectedClient === c._id
//                     ? "bg-green-100 border-green-500"
//                     : "hover:bg-gray-100"
//                 }`}
//               >
//                 <p className="font-medium">{c.name}</p>
//                 <p className="text-xs text-gray-600">{c.email}</p>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>

//       {/* Orders of Selected Client */}
//       <div className="bg-white shadow rounded-lg p-4">
//         <h2 className="font-semibold text-lg mb-4">Client Orders</h2>

//         {selectedClient === null ? (
//           <p className="text-gray-500">Click a client to view their orders.</p>
//         ) : orders.length === 0 ? (
//           <p className="text-gray-500">No orders found for this client.</p>
//         ) : (
//           <div className="space-y-5">
//             {orders.map((order) => {
//               const currentStatusIndex = STATUS_FLOW.indexOf(order.status);
//               const nextStatus =
//                 currentStatusIndex < STATUS_FLOW.length - 1
//                   ? STATUS_FLOW[currentStatusIndex + 1]
//                   : null;

//               return (
//                 <div
//                   key={order._id}
//                   className="p-4 border rounded-lg shadow-sm hover:shadow-md transition"
//                 >
//                   {/* Order Header */}
//                   <div className="mb-3 flex justify-between items-center">
//                     <div>
//                       <p className="font-medium text-gray-700">
//                         Order ID: {order._id}
//                       </p>
//                       <p className="text-sm text-gray-600">
//                         Status:{" "}
//                         <span
//                           className={`font-semibold ${
//                             order.status === "Delivered"
//                               ? "text-green-600"
//                               : order.status === "Shipped"
//                               ? "text-blue-600"
//                               : "text-orange-600"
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
//                       <p className="text-xs text-gray-500">
//                         Placed: {new Date(order.createdAt).toLocaleString()}
//                       </p>
//                     </div>

//                     {/* 🔹 Print Button */}
//                     <button
//                       onClick={() => handlePrintOrder(order)}
//                       className="ml-2 p-2 text-gray-600 hover:text-gray-900 rounded-md border"
//                       title="Print Order"
//                     >
//                       <FaPrint />
//                     </button>
//                   </div>

//                   {/* Customer Address */}
//                   {order.address && (
//                     <div className="mb-3 bg-gray-50 p-3 rounded-md text-sm text-gray-700">
//                       <p className="font-medium">Shipping Address:</p>
//                       <p>{order.address.name}</p>
//                       <p>
//                         {order.address.line1}, {order.address.city}
//                       </p>
//                       <p>PinCode - {order.address.pincode}</p>
//                       <p>Phone: {order.address.phone}</p>
//                     </div>
//                   )}

//                   {/* Ordered Items */}
//                   <div className="space-y-3">
//                     {order.items.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex items-start gap-4 border rounded-md p-3"
//                       >
//                         <img
//                           src={
//                             item.ImageType === "Paste_Image_Address"
//                               ? item?.ImageAddress
//                               : item?.image?.url || "/placeholder.png"
//                           }
//                           alt={item.itemName}
//                           className="w-16 h-16 rounded-md object-cover border"
//                         />
//                         <div className="flex-1">
//                           <p className="font-semibold text-gray-800">
//                             {item.itemName}{" "}
//                             {item.selectedSize?.size && (
//                               <span className="text-gray-500 text-sm">
//                                 (Size: {item.selectedSize.size})
//                               </span>
//                             )}
//                           </p>
//                           <p className="text-sm mt-1">
//                             Qty: {item.quantity} × ₹
//                             {item.selectedSize?.offerPrice || item.finalPrice}
//                           </p>
//                           <p className="text-sm font-medium text-green-600">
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
//                             className="border px-3 py-1 rounded mr-2"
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
import { useParams } from "react-router-dom";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { FaPrint } from "react-icons/fa";

const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];

const Clients_Orders = () => {
  const { backendUrl, shop } = useContext(AppContext);
  const { shopId } = useParams();
  const [clients, setClients] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/clients/shop/${shop[0]?._id}`
        );
        if (data.success) setClients(data.clients);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch clients");
      }
    };
    fetchClients();
  }, [shop[0]?._id]);

  const fetchOrders = async (clientId) => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/clients/${clientId}/orders`
      );
      if (data.success) {
        setSelectedClient(clientId);
        setOrders(data.orders);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch orders");
    }
  };

  const updateOrderStatus = async (orderId, nextStatus, otp = null) => {
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/orders/${orderId}/status`,
        { status: nextStatus, otp },{withCredentials:true}
      );
      if (data.success) {
        toast.success(`Order ${nextStatus}!`);
        setOrders((prev) =>
          prev.map((o) =>
            o._id === orderId ? { ...o, status: nextStatus } : o
          )
        );
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  const handlePrintOrder = (order) => {
    const itemsRows = order.items
      .map(
        (item, index) => `
      <tr>
        <td style="border:1px solid #ddd;padding:6px;text-align:center;">${
          index + 1
        }</td>
        <td style="border:1px solid #ddd;padding:6px;">${item.itemName}${
          item.selectedSize?.size ? ` (Size: ${item.selectedSize.size})` : ""
        }</td>
        <td style="border:1px solid #ddd;padding:6px;text-align:center;">${
          item.quantity
        }</td>
        <td style="border:1px solid #ddd;padding:6px;text-align:right;">₹${
          item.selectedSize?.offerPrice || item.finalPrice
        }</td>
        <td style="border:1px solid #ddd;padding:6px;text-align:right;">₹${
          (item.selectedSize?.offerPrice || item.finalPrice) * item.quantity
        }</td>
      </tr>`
      )
      .join("");

    const printContent = `
      <html>
      <head>
        <title>Invoice - ${order._id}</title>
        <style>
          body { font-family: Arial, sans-serif; margin:20px; }
          h2 { text-align:center; margin-bottom:20px; }
          table { width:100%; border-collapse: collapse; margin-top:10px; }
          th, td { border:1px solid #ddd; padding:8px; }
          th { background-color:#f2f2f2; text-align:center; }
          .section { margin-bottom:15px; }
        </style>
      </head>
      <body>
        <h2>Order Invoice</h2>
        <div class="section">
          <h4>Customer Details:</h4>
          <p><strong>Name:</strong> ${order.address?.name || "N/A"}</p>
          <p><strong>Address:</strong> ${order.address?.line1 || ""}, ${
      order.address?.city || ""
    }</p>
          <p><strong>PinCode:</strong> ${order.address?.pincode || ""}</p>
          <p><strong>Phone:</strong> ${order.address?.phone || ""}</p>
        </div>
        <div class="section">
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>Date:</strong> ${new Date(
            order.createdAt
          ).toLocaleString()}</p>
          <p><strong>Payment Method:</strong> ${order.paymentMethod || "N/A"}</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>${itemsRows}</tbody>
        </table>
        <div style="text-align:right;margin-top:10px;font-size:1.1rem;">
          <strong>Grand Total: ₹${order.totalAmount}</strong>
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Clients List */}
      <div className="bg-white shadow-lg rounded-lg p-5">
        <h2 className="font-semibold text-xl mb-4 pb-2">
          Registered Clients
        </h2>
        {clients.length === 0 ? (
          <p className="text-gray-500 mt-4">No clients found.</p>
        ) : (
          <ul className="space-y-3 max-h-[500px] overflow-y-auto">
            {clients.map((c) => (
              <li
                key={c._id}
                onClick={() => fetchOrders(c._id)}
                className={`cursor-pointer p-3 rounded-lg border transition ${
                  selectedClient === c._id
                    ? "bg-green-50 border-green-400"
                    : "hover:bg-gray-50 border-gray-200"
                }`}
              >
                <p className="font-medium text-gray-800">{c.name}</p>
                <p className="text-sm text-gray-500">{c.email}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Orders */}
      <div className="bg-white shadow-lg rounded-lg p-5">
        <h2 className="font-semibold text-xl mb-4 pb-2">
          Client Orders
        </h2>

        {selectedClient === null ? (
          <p className="text-gray-500 mt-4">
            Click a client to view their orders.
          </p>
        ) : orders.length === 0 ? (
          <p className="text-gray-500 mt-4">
            No orders found for this client.
          </p>
        ) : (
          <div className="space-y-6 max-h-[70vh] overflow-y-auto">
            {orders.map((order) => {
              const currentStatusIndex = STATUS_FLOW.indexOf(order.status);
              const nextStatus =
                currentStatusIndex < STATUS_FLOW.length - 1
                  ? STATUS_FLOW[currentStatusIndex + 1]
                  : null;

              return (
                <div
                  key={order._id}
                  className="border border-gray-300 rounded-lg p-4 shadow-sm hover:shadow-md transition"
                >
                  {/* Header */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium text-gray-700">
                        Order ID: {order.orderId}
                      </p>
                              <p className="text-sm text-gray-600">
                        Payment Mode:{" "}
                        <span
                          className={`font-semibold ${
                            order.paymentMethod}`}
                        >
                          {order.paymentMethod.toUpperCase()}
                        </span>
                      </p>
                      <p className="text-sm text-gray-600">
                        Status:{" "}
                        <span
                          className={`font-semibold ${
                            order.status === "Delivered"
                              ? "text-green-600"
                              : order.status === "Shipped"
                              ? "text-blue-600"
                              : "text-orange-500"
                          }`}
                        >
                          {order.status}
                        </span>
                      </p>
                      <p className="text-sm text-gray-600">
                        Total:{" "}
                        <span className="font-semibold">
                          ₹{order.totalAmount}
                        </span>
                      </p>
                      <p className="text-xs text-gray-400">
                        Placed: {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => handlePrintOrder(order)}
                      className="p-2 text-gray-600 hover:text-gray-900 rounded-md border"
                      title="Print Order"
                    >
                      <FaPrint />
                    </button>
                  </div>

                  {/* Address */}
                  {order.address && (
                    <div className="bg-gray-50 p-0 rounded-md mb-3 text-sm text-gray-700">
                      <p className="font-medium">Shipping Address:</p>
                      <p>{order.address.name}</p>
                      <p>
                        {order.address.line1}, {order.address.city}
                      </p>
                      <p>PinCode - {order.address.pincode}</p>
                      <p>Phone: {order.address.phone}</p>
                    </div>
                  )}

                  {/* Items */}
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-start justify-between gap-4 border border-gray-300 rounded-md p-3"
                      >
                        <img
                          src={
                            item.ImageType === "Paste_Image_Address"
                              ? item.ImageAddress
                              : item?.image?.url || "/placeholder.png"
                          }
                          alt={item.itemName}
                          className="w-25 h-auto  rounded-md object-cover"
                        />
                        <div className="flex-1/2">
                          <p className="font-semibold text-gray-800">
                            {item.itemName}{" "}
                            {item.selectedSize?.size && (
                              <span className="text-gray-500 text-sm">
                                (Size: {item.selectedSize.size})
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Qty: {item.quantity}{item.unit} × ₹
                            {item.selectedSize?.offerPrice || item.finalPrice}
                          </p>
                          <p className="text-sm font-medium text-green-600 mt-1">
                            Total: ₹
                            {(item.selectedSize?.offerPrice ||
                              item.finalPrice) * item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Status Actions */}
                  {order.status !== "Delivered" && nextStatus && (
                    <div className="mt-3 flex flex-col sm:flex-row gap-2">
                      {nextStatus === "Delivered" ? (
                        <>
                          <input
                            type="text"
                            maxLength={6}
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
                            className="border px-3 py-1 rounded mr-2 outline-none border-gray-400 text-gray-500"
                          />
                          <button
                            onClick={() =>
                              updateOrderStatus(
                                order._id,
                                "Delivered",
                                order.otpInput
                              )
                            }
                            className="bg-green-600 text-white px-3 py-1 rounded"
                          >
                            Verify OTP & Deliver
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() =>
                            updateOrderStatus(order._id, nextStatus)
                          }
                          className="bg-blue-600 text-white px-3 py-1 rounded"
                        >
                          Mark as {nextStatus}
                        </button>
                      )}
                    </div>
                  )}

                  {order.status === "Delivered" && (
                    <span className="inline-block mt-3 px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                      Delivered
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Clients_Orders;
