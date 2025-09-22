

// import React, { useContext, useEffect, useState } from "react";
// import { FaBox, FaUser, FaHeart, FaSignOutAlt } from "react-icons/fa";
// import { AppContext } from "../../../../../../Context/Global_Context";
// import axios from "axios";
// import StoreFooter from "../Footer/StoreFooter";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// const OrdersPage = () => {
//   let navigate = useNavigate();
//   const { backendUrl, client } = useContext(AppContext);
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [Shop, setShop] = useState(null);

//   const [formData, setFormData] = useState({
//     name: client?.name || "",
//     phone: client?.phone || "",
//     email: client?.email || "",
//   });

//   useEffect(() => {
//     // Fetch client orders
//     const fetchOrders = async () => {
//       if (!client?._id) return;
//       try {
//         const res = await axios.get(
//           `${backendUrl}/api/clients/${client._id}/orders`
//         );
//         if (res.data.success) setOrders(res.data.orders);
//       } catch (err) {
//         console.error("Failed to fetch orders:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     // Fetch shop data
//     const fetchShopData = async () => {
//       try {
//         const hostname = window.location.hostname
//           .replace(/^www\./, "")
//           .toLowerCase();
//         let apiUrl = "";
//         if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//           const pathSegment = window.location.pathname
//             .split("/")
//             .filter(Boolean)[0];
//           apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
//         } else {
//           apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
//         }
//         const res = await axios.get(apiUrl);
//         setShop(res.data.shop || null);
//       } catch (err) {
//         console.error("❌ Fetch shop error:", err);
//       }
//     };

//     fetchOrders();
//     fetchShopData();
//   }, [client?._id, backendUrl]);

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-lg font-medium text-gray-600 animate-pulse">
//         Loading your orders...
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen pt-[10vh]">
//       <div className="flex flex-col lg:flex-row max-w-[1300px] mx-auto gap-6 px-4">
//         {/* Sidebar */}
//         <motion.div
//           initial={{ x: -80, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           transition={{ duration: 0.4 }}
//           className="lg:w-72 w-full bg-white shadow-md rounded-2xl p-6"
//         >
//           <div className="flex flex-col items-center text-center">
//             <img
//               src={
//                 "https://img.freepik.com/premium-photo/color-user-icon-white-background_961147-8.jpg"
//               }
//               alt="Profile"
//               className="w-24 h-24 rounded-full border shadow"
//             />
//             <h2 className="mt-4 font-semibold text-lg">{formData.name}</h2>
//             <p className="text-gray-500 text-sm">{formData.email}</p>
//           </div>

//           <div className="mt-6 space-y-3">
//             <button
//               className="flex items-center w-full p-3 rounded-lg transition hover:bg-blue-50"
//               onClick={() => navigate(`/${Shop?.shopUsername}/profile`)}
//             >
//               <FaUser className="mr-3 text-blue-600" /> My Profile
//             </button>
//             <button
//               className="flex items-center w-full p-3 rounded-lg bg-blue-100 text-blue-600 font-medium shadow-sm"
//               onClick={() => navigate(`/${Shop?.shopUsername}/orders`)}
//             >
//               <FaBox className="mr-3" /> My Orders
//             </button>
//             <button className="flex items-center w-full p-3 rounded-lg transition hover:bg-pink-50">
//               <FaHeart className="mr-3 text-pink-500" /> Wishlists
//             </button>
//             <button className="flex items-center w-full p-3 rounded-lg transition hover:bg-red-50 text-red-600">
//               <FaSignOutAlt className="mr-3" /> Logout
//             </button>
//           </div>
//         </motion.div>

//         {/* Orders Section */}
//         <motion.div
//           initial={{ y: 40, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           className="flex-1 bg-white rounded-2xl shadow-md p-6 max-h-[80vh] overflow-y-auto "
//         >
//           <h2 className="text-2xl font-semibold mb-6 text-gray-800">
//             All Orders - {orders?.length > 0 && orders?.length <=9  ? '0'+orders.length : orders.length}
//           </h2>

//           {orders?.length === 0 ? (
//             <p className="text-gray-500 text-center py-10">
//               You have not placed any orders yet.
//             </p>
//           ) : (
//             <div className="space-y-6">
//               {orders.map((order) => (
//                 <motion.div
//                   key={order._id}
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{ duration: 0.3 }}
//                   className="bg-gray-50 shadow rounded-xl p-5 border border-gray-300 hover:shadow-lg transition"
//                 >
//                   {/* Header */}
//                   <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
//                     <div>
//                       <p className="font-medium text-gray-700">
//                         Order ID:{" "}
//                         <span className="text-gray-900">{order.orderId}</span>
//                       </p>
//                       <p className="text-sm text-gray-500">
//                         Placed on: {new Date(order.createdAt).toLocaleString()}
//                       </p>
//                     </div>

//                     <div className="flex items-center gap-5">
//                       {/* OTP Badge with Glow */}
//                       {order.deliveryOtp != null && (
//                         <span className="px-3 py-1 text-md font-semibold text-white bg-green-600 rounded-xs shadow-lg ring-1 ring-green-500 ring-offset-1 ring-offset-gray-100">
//                          OTP - {order.deliveryOtp}
//                         </span>
//                       )}

//                       {/* Status Badge */}
//                       <span
//                         className={`px-3 py-1 rounded-xs text-md font-semibold ${
//                           order.status === "Delivered"
//                             ? "bg-green-100 text-green-700"
//                             : order.status === "Shipped"
//                             ? "bg-blue-100 text-blue-700"
//                             : "bg-orange-100 text-orange-700"
//                         }`}
//                       >
//                         {order.status}
//                       </span>
//                     </div>
//                   </div>

//                   {/* Items */}
//                   <div className="border-t border-b border-gray-400 py-3 divide-y">
//                     {order.items.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex flex-col md:flex-row items-start md:items-center justify-between py-3 gap-3"
//                       >
//                         <div className="flex items-center gap-3">
//                           <img
//                             src={
//                               item.ImageType === "Paste_Image_Address"
//                                 ? item.ImageAddress
//                                 : item?.image?.url || "/placeholder.png"
//                             }
//                             alt={item.itemName}
//                             className="w-20 h-auto rounded-md object-cover border border-gray-300"
//                           />
//                           <div>
//                             <p className="font-medium text-gray-800">
//                               {item.itemName}
//                             </p>
//                             {item.selectedSize?.size && (
//                               <p className="text-sm text-gray-500">
//                                 Size: {item.selectedSize.size}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                         <div className="text-right">
//                           <p className="text-sm text-gray-600">
//                             Qty: {item.quantity} x {item.packOf}
//                             {item?.unit}
//                           </p>
//                           <p className="text-md font-medium text-green-600">
//                             ₹
//                             {(item.selectedSize?.offerPrice ||
//                               item.finalPrice) * item.quantity}
//                           </p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Summary */}
//                   <div className="mt-3 flex justify-between items-center">
//                     <p className="text-sm text-gray-600">
//                       Payment Method:{" "}
//                       {order.paymentMethod.toUpperCase() || "N/A"}
//                     </p>
//                     <div className="text-right font-semibold text-gray-900">
//                       Total: ₹{order.totalAmount}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </motion.div>
//       </div>

//       {/* Footer */}
//       <div className="mt-10 relative bottom-0 max-w-[1300px] mx-auto">
//         <StoreFooter Shop={Shop} />
//       </div>
//     </div>
//   );
// };

// export default OrdersPage;


import React, { useContext, useEffect, useState } from "react";
import { FaBox, FaUser, FaHeart, FaSignOutAlt, FaHandPointLeft } from "react-icons/fa";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
import StoreFooter from "../Footer/StoreFooter";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const OrdersPage = () => {
  const navigate = useNavigate();
  const { backendUrl, client,setClient} = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shop, setShop] = useState(null);

  const [formData, setFormData] = useState({
    name: client?.name || "",
    phone: client?.phone || "",
    email: client?.email || "",
  });

  useEffect(() => {
    const fetchOrders = async () => {
      if (!client?._id) return;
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

    const fetchShopData = async () => {
      try {
        const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
        let apiUrl = "";
        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname.split("/").filter(Boolean)[0];
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }
        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
      } catch (err) {
        console.error("❌ Fetch shop error:", err);
      }
    };

    fetchOrders();
    fetchShopData();
  }, [client?._id, backendUrl]);
  const logout = async () => {
    const toastId = toast.loading("Logging Out...");
    try {
      await axios.get(backendUrl + "/api/clientAuth/logout", {
        withCredentials: true, // ✅ so it sends cookie to backend
      });
      // Optional: clear global auth state and navigate
      setClient(null);
      toast.dismiss(toastId); // ✅ remove loading
      toast.success("Logout Successfully!");
      // Optionally redirect or clear state
      // setTimeout(() => {
      //   // window.location.href = "/login"; // or use navigate("/login")
      // }, 1000);
    } catch (error) {
      toast.dismiss(toastId); // ✅ remove loading
      toast.error(error.response.data.message);
    }
  };
  if (loading) {
    return (
      <div className="p-10 text-center text-lg font-medium text-gray-600 animate-pulse">
        Loading your orders...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-[10vh]">
      <div className="max-w-[1300px] mx-auto px-4 flex flex-col lg:flex-row gap-6">

        {/* Sidebar */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white shadow-md rounded-2xl p-6 flex-shrink-0 w-full lg:w-72"
        >
          {/* Profile */}
          <div className="flex relative flex-col items-center text-center mb-6 w-full">
            <img
              src="https://img.freepik.com/premium-photo/color-user-icon-white-background_961147-8.jpg"
              alt="Profile"
              className="w-24 h-24 rounded-full border shadow"
            />
            <h2 className="mt-4 font-semibold text-lg">{formData.name}</h2>
            <p className="text-gray-500 text-sm break-words">{formData.email}</p>

              <button className="sm:hidden absolute -right-10 -top-5 flex items-center gap-2  p-3 rounded-lg transition hover:bg-red-50 text-red-600"  onClick={() => logout()}>
              Logout<FaSignOutAlt className="mr-3" /> 
            </button>
             <button onClick={()=>navigate(`/${shop?.shopUsername}`)} className="sm:hidden absolute -left-10 -top-5 flex items-center gap-2 p-3 rounded-lg transition hover:bg-red-50 text-blue-600">
             <FaHandPointLeft className='mr-0'/> Back
            </button>
          </div>

          {/* Menu */}
          {/* Desktop: vertical list */}
          <div className="hidden lg:flex flex-col space-y-3">
            <button
              className="flex items-center w-full p-3 rounded-lg transition hover:bg-blue-50"
              onClick={() => navigate(`/${shop?.shopUsername}/profile`)}
            >
              <FaUser className="mr-3 text-blue-600" /> My Profile
            </button>
            <button
              className="flex items-center w-full p-3 rounded-lg bg-blue-100 text-blue-600 font-medium shadow-sm"
              onClick={() => navigate(`/${shop?.shopUsername}/orders`)}
            >
              <FaBox className="mr-3" /> My Orders
            </button>
            <button className="flex items-center w-full p-3 rounded-lg transition hover:bg-pink-50">
              <FaHeart className="mr-3 text-pink-500" /> Wishlists
            </button>
            <button className="flex items-center w-full p-3 rounded-lg transition hover:bg-red-50 text-red-600">
              <FaSignOutAlt className="mr-3" /> Logout
            </button>
          </div>

          {/* Mobile: horizontal scroll menu */}
          <div className="lg:hidden flex overflow-x-auto gap-3 py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <button
              className="flex-shrink-0 flex items-center p-3 rounded-lg bg-white shadow hover:bg-blue-50"
              onClick={() => navigate(`/${shop?.shopUsername}/profile`)}
            >
              <FaUser className="mr-2 text-blue-600" /> Profile
            </button>
            <button
              className="flex-shrink-0 flex items-center p-3 rounded-lg bg-blue-100 text-blue-600 font-medium shadow-sm"
              onClick={() => navigate(`/${shop?.shopUsername}/orders`)}
            >
              <FaBox className="mr-2" /> Orders
            </button>
            <button className="flex-shrink-0 flex items-center p-3 rounded-lg bg-white shadow hover:bg-pink-50">
              <FaHeart className="mr-2 text-pink-500" /> Wishlist
            </button>
            <button className="flex-shrink-0 flex items-center p-3 rounded-lg bg-white shadow hover:bg-red-50 text-red-600">
              <FaSignOutAlt className="mr-2" /> Logout
            </button>
          </div>
        </motion.div>

        {/* Orders Section */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white rounded-2xl shadow-md p-6 overflow-x-auto mt-6 lg:mt-0"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            All Orders - {orders?.length <= 9 && orders?.length > 0 ? `0${orders.length}` : orders.length}
          </h2>

          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-10">
              You have not placed any orders yet.
            </p>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-50 shadow rounded-xl p-5 border border-gray-300 hover:shadow-lg transition"
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div>
                      <p className="font-medium text-gray-700">
                        Order ID: <span className="text-gray-900">{order.orderId}</span>
                      </p>
                      <p className="text-sm text-gray-500">
                        Placed on: {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-5 mt-2 sm:mt-0">
                      {order.deliveryOtp != null && (
                        <span className="px-3 py-1 text-md font-semibold text-white bg-green-600 rounded shadow-lg ring-1 ring-green-500 ring-offset-1 ring-offset-gray-100">
                          OTP - {order.deliveryOtp}
                        </span>
                      )}

                      <span
                        className={`px-3 py-1 rounded text-md font-semibold ${
                          order.status === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="border-t border-b border-gray-300 py-3 divide-y">
                    {order.items.map((item) => (
                      <div
                        key={item._id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3 gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              item.ImageType === "Paste_Image_Address"
                                ? item.ImageAddress
                                : item?.image?.url || "/placeholder.png"
                            }
                            alt={item.itemName}
                            className="w-20 h-auto rounded-md object-cover border border-gray-300"
                          />
                          <div className="min-w-[120px]">
                            <p className="font-medium text-gray-800">{item.itemName}</p>
                            {item.selectedSize?.size && (
                              <p className="text-sm text-gray-500">
                                Size: {item.selectedSize.size}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">
                            Qty: {item.quantity} x {item.packOf}
                            {item?.unit}
                          </p>
                          <p className="text-md font-medium text-green-600">
                            ₹
                            {(item.selectedSize?.offerPrice || item.finalPrice) * item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="mt-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                    <p className="text-sm text-gray-600">
                      Payment Method: {order.paymentMethod.toUpperCase() || "N/A"}
                    </p>
                    <div className="text-right font-semibold text-gray-900">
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
      <div className="mt-10 max-w-[1300px] mx-auto">
        <StoreFooter Shop={shop} />
      </div>
    </div>
  );
};

export default OrdersPage;
