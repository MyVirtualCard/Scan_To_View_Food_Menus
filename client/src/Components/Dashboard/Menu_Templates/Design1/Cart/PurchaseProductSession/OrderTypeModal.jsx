// import React, { useContext, useState } from "react";
// import { motion } from "framer-motion";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import { TbGardenCartFilled } from "react-icons/tb";
// import { FaCarSide } from "react-icons/fa";
// import { useEffect } from "react";
// import axios from "axios";
// export default function OrderTypeModal({
//   onClose,
//   onEmail,
//   onStripe,
//   Shop,
//   totalItems,
//   setshowBillModal,
//   setShowSuccess,
// }) {
//   let { cart, backendUrl, client, offerAmount, totalAmount, setCart } =
//     useContext(AppContext);

//   let [apiKey, setApiKey] = useState(null);

//   useEffect(() => {
//     axios
//       .get(`${backendUrl}/api/payment-settings/${Shop._id}`)
//       .then((res) => {
//         console.log(res.data);

//         if (res.data.success) {
//           setApiKey(res.data.settings);
//         } else {
//           setApiKey(null);
//         }
//       })
//       .catch((error) => {
//         console.log(error);
//         setApiKey(null);
//       });
//   }, []);
//   const [selected, setSelected] = useState("razorpay");
//   const [stage, setStage] = useState("form");
//   const [address, setAddress] = useState({
//     name: "",
//     phone: "",
//     line1: "",
//     city: "",
//     pincode: "",
//   });
//   const navigate = useNavigate();
//   const { shopUsername } = useParams();

//   // Delivery logic
//   const DELIVERY_CHARGE = 49;
//   const FREE_LIMIT = 250;
//   const COD_CHARGE = 7;
//   const GST_RATE = Number(Shop?.gst || 0);
//   const gstAmount = Number((GST_RATE / 100) * totalAmount);
//   const deliveryCharge = totalAmount >= FREE_LIMIT ? 0 : DELIVERY_CHARGE;
//   const codCharge = selected === "cod" ? COD_CHARGE : 0;
//   const grandTotal = Number(
//     totalAmount + deliveryCharge + codCharge + gstAmount
//   );
//   const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);

//   const methods = [
//     { key: "cod", label: "Cash on Delivery", color: "green" },
//     ...(apiKey
//       ? [{ key: "razorpay", label: "Pay with Razorpay", color: "indigo" }]
//       : []),
//   ];

//   const [isPlacingOrder, setIsPlacingOrder] = useState(false);

//   // 🔹 COD Flow
//   const placeCodOrder = async ({
//     cart,
//     totalAmount,
//     address,
//     client,
//     Shop,
//   }) => {
//     try {
//       const res = await fetch(`${backendUrl}/api/orders`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           clientId: client?._id,
//           email: client?.email,
//           shopId: Shop?._id,
//           shopUsername: Shop?.shopUsername,
//           items: cart,
//           address,
//           totalAmount,
//           paymentMethod: "cod",
//         }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         // toast.success("✅ Order placed successfully with Cash on Delivery!");
//         setshowBillModal(false);
//         setCart([]);
//         onClose();
//         setShowSuccess(true);
//         navigate(`/${Shop?.shopUsername}`);
//       } else {
//         toast.error("❌ Failed to place order: " + data.message);
//       }
//     } catch (err) {
//       console.error("COD order error:", err);
//       toast.error("⚠️ COD order failed, please try again!");
//     }
//   };

//   // 🔹 Razorpay Flow
//   const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
//     try {
//       // 1️⃣ Create Razorpay order from backend
//       const { data } = await axios.post(
//         `${backendUrl}/api/orders/razorpay/create`,
//         {
//           clientId: client._id,
//           shopId: Shop?._id,
//           shopUsername: Shop?.shopUsername,
//           items: cart,
//           address,
//           totalAmount,
//           email: client.email,
//         }
//       );

//       if (!data.success) {
//         return toast.error("Failed to create Razorpay order: " + data.message);
//       }

//       const { razorpayOrder, order, key } = data;

//       const options = {
//         key: key || apiKey?.apiKey,
//         amount: razorpayOrder.amount,
//         currency: razorpayOrder.currency,
//         order_id: razorpayOrder.id,
//         handler: async function (response) {
//           try {
//             if (!order?._id) {
//               toast.error("Order reference missing. Cannot verify payment.");
//               return;
//             }

//             const verifyRes = await axios.post(
//               `${backendUrl}/api/orders/razorpay/verify`,
//               {
//                 razorpay_order_id: response.razorpay_order_id,
//                 razorpay_payment_id: response.razorpay_payment_id,
//                 razorpay_signature: response.razorpay_signature,
//                 orderId: order._id, // pass DB _id
//                 email: client?.email, // MUST be included
//               }
//             );

//             if (verifyRes.data.success) {
//               // toast.success("✅ Payment successful! Order confirmed.");
//               setshowBillModal(false);
//               setCart([]);
//               onClose();
//               setShowSuccess(true);
//               navigate(`/${Shop?.shopUsername}`);
//             } else {
//               toast.error(
//                 "❌ Payment verification failed: " +
//                   (verifyRes.data?.message || "Unknown error")
//               );
//             }
//           } catch (err) {
//             console.error("Payment verification error:", err);
//             toast.error(
//               "⚠️ Payment verification failed, please contact support."
//             );
//           }
//         },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (error) {
//       console.error("Razorpay checkout error:", error);
//       toast.error("⚠️ Failed to initiate Razorpay payment");
//     }
//   };

//   // 🔹 Main form submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Validate address
//     if (
//       !address?.name?.trim() ||
//       !address?.phone?.trim() ||
//       !address?.line1?.trim() ||
//       !address?.city?.trim() ||
//       !address?.pincode?.trim()
//     ) {
//       toast.error("⚠️ Please fill all required address fields!");
//       return;
//     }
//     const goToSignup = (shopUsername) => {
//       const hostname = window.location.hostname
//         .replace(/^www\./, "")
//         .toLowerCase();

//       if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//         // ✅ Subdomain/path based
//         navigate(`/${shopUsername}/signup`);
//                setshowBillModal(false)
//       } else {
//         // ✅ Custom domain → no need for shopUsername
//         navigate(`/${shopUsername}/signup`);
//         setshowBillModal(false)
//       }
//     };
//     if (!client) {
//       goToSignup(shopUsername);
//       return;
//     }

//     setIsPlacingOrder(true);
//     let load = toast.loading("Processing your order...");

//     try {
//       if (selected === "cod") {
//         await placeCodOrder({
//           cart,
//           totalAmount: grandTotal,
//           address,
//           client,
//           Shop,
//         });
//       } else if (selected === "razorpay") {
//         await onRazorpay({
//           cart,
//           totalAmount: grandTotal,
//           address,
//           client,
//           Shop,
//         });
//       } else if (selected === "stripe") {
//         await onStripe({
//           cart,
//           totalAmount: grandTotal,
//           address,
//           client,
//           Shop,
//         });
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("⚠️ Error while placing order");
//     } finally {
//       setIsPlacingOrder(false);
//       toast.dismiss(load);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50"
//     >
//       {/* Free Delivery Progress */}
//       <div className="mb-5">
//         {/* 🔹 User Note */}
//         <div className="flex justify-between text-sm mb-1">
//           {totalAmount >= FREE_LIMIT ? (
//             <span className="text-green-600 font-medium text-xs sm:text-sm">
//               🎉 Congrats! You’ve unlocked <b className="font-medium">FREE Delivery</b> 🚚
//             </span>
//           ) : (
//             <span className="text-gray-600">
//               Add <b>₹{FREE_LIMIT - totalAmount}</b> more to get Free Delivery!
//             </span>
//           )}
//           <span className="text-gray-600">{progress.toFixed(0)}%</span>
//         </div>

//         {/* 🔹 Progress Bar with Car */}
//         {/* 🔹 Progress Bar */}
//         <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//           <motion.div
//             initial={{ width: 0 }}
//             animate={{ width: `${progress}%` }}
//             transition={{ duration: 0.6 }}
//             className="h-full bg-gradient-to-r from-green-400 to-green-600"
//           />
//         </div>

//       </div>

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="space-y-3">
//         <label className="text-xs text-gray-500">Full Name</label>
//         <input
//           required
//           value={address.name}
//           onChange={(e) => setAddress({ ...address, name: e.target.value })}
//           placeholder="Enter your full name"
//           className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
//         />
//         <label className="text-xs text-gray-500">Mobile Number</label>
//         <input
//           required
//           value={address.phone}
//           onChange={(e) => setAddress({ ...address, phone: e.target.value })}
//           placeholder="Phone"
//           className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
//         />
//         <label className="text-xs text-gray-500">Delivery Address</label>
//         <input
//           required
//           value={address.line1}
//           onChange={(e) => setAddress({ ...address, line1: e.target.value })}
//           placeholder="Address line"
//           className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
//         />
//         <div className="flex gap-2">
//           <input
//             required
//             value={address.city}
//             onChange={(e) => setAddress({ ...address, city: e.target.value })}
//             placeholder="City"
//             className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
//           />
//           <input
//             required
//             value={address.pincode}
//             onChange={(e) =>
//               setAddress({ ...address, pincode: e.target.value })
//             }
//             placeholder="Pincode"
//             className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
//           />
//         </div>

//         {/* Payment Methods */}
//         <div className="grid relative w-full sm:grid-cols-2 grid-cols-1 gap-3">
//           {methods.map((m) => (
//             <label
//               key={m.key}
//               className={`sm:p-2 p-3 rounded-md border flex items-center text-sm gap-2 cursor-pointer transition ${
//                 selected === m.key
//                   ? `border-${m.color}-600 bg-${m.color}-50`
//                   : "border-gray-300 bg-white"
//               }`}
//             >
//               <input
//                 type="radio"
//                 name="method"
//                 value={m.key}
//                 checked={selected === m.key}
//                 onChange={() => {
//                   setSelected(m.key);
//                   setStage("form");
//                 }}
//                 className="hidden"
//               />
//               <span
//                 className={`w-4 h-4 relative rounded-full border-2 flex items-center justify-center ${
//                   selected === m.key
//                     ? `border-${m.color}-600 bg-${m.color}-600`
//                     : "border-gray-400"
//                 }`}
//               >
//                 {selected === m.key && (
//                   <span className="w-2 h-2 bg-white rounded-full" />
//                 )}
//                  {/* Right-side highlight */}
//       {selected === m.key && (
//         <span
//           className={`sm:hidden block absolute top-2 left-65 text-${m.color}-600 text-xs font-semibold w-full`}
//         >
//           Selected
//         </span>
//       )}
//               </span>
//               <span className="text-gray-800 font-medium">{m.label}</span>
//             </label>
//           ))}
//         </div>

//         {/* Summary */}
//         <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 space-y-1">
//           <div className="flex justify-between">
//             <span>🛒 Items ({cart.length})</span>
//             <span>₹{totalAmount + offerAmount}</span>
//           </div>

//           <div className="flex justify-between text-red-500">
//             <span>Discount</span>
//             <span>-₹{offerAmount || 0}</span>
//           </div>

//           <div className="flex justify-between">
//             <span>Sub-Total</span>
//             <span>₹{totalAmount}</span>
//           </div>

//           <div className="flex justify-between">
//             <span>GST (12%)</span>
//             <span>₹{gstAmount.toFixed(2)}</span>
//           </div>

//           {/* Delivery + COD */}
//           <div className="flex justify-between">
//             <span>🚚 Delivery</span>
//             <span>
//               {deliveryCharge === 0 ? (
//                 <span className="text-green-600 font-medium">Free</span>
//               ) : (
//                 `₹${deliveryCharge}`
//               )}
//             </span>
//           </div>

//           {selected === "cod" && (
//             <div className="flex justify-between relative group">
//               <span>💵 COD Charges</span>
//               <span>₹{COD_CHARGE}</span>
//               {/* Tooltip */}
//               <div className="absolute -left-5 mt-5 w-64 p-2 text-xs text-gray-700 bg-white border border-gray-400 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
//                 A fee of ₹{COD_CHARGE}.00 will be charged for Cash/Pay on
//                 Delivery orders to cover handling costs. Pay online to avoid
//                 this fee.
//               </div>
//             </div>
//           )}

//           <hr className="border-dashed my-2" />

//           <div className="flex justify-between font-semibold text-lg">
//             <span>Grand Total</span>
//             <span className="text-green-600">
//               ₹
//               {(
//                 totalAmount +
//                 gstAmount +
//                 deliveryCharge +
//                 (selected === "cod" ? COD_CHARGE : 0)
//               ).toFixed(2)}
//             </span>
//           </div>
//         </div>
//         {/* Buttons */}
//         <div className="flex items-center justify-between gap-3">
//           <button
//             type="button"
//             onClick={onClose}
//             className="w-1/2 px-3 py-2 rounded-md text-sm border border-gray-400 text-gray-700 hover:bg-gray-100 hover:text-red-500"
//           >
//             Cancel
//           </button>
//           {/* <button
//             type="submit"
//             className="w-1/2 px-3 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700"
//           >
//             Place Order
//           </button> */}
//           <button
//           type="submit"
//             onClick={handleSubmit}
//             disabled={isPlacingOrder}
//             className={`w-1/2 px-4 py-2 flex gap-1 justify-center text-sm place-items-center rounded-xs text-white font-medium transition z-300
//               ${
//                 isPlacingOrder
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-[#86AA6B] hover:bg-[#678153]"
//               }`}
//           >
//             <TbGardenCartFilled className="text-xl" />
//             {isPlacingOrder ? "Placing Order..." : "Place Order"}
//           </button>
//         </div>
//       </form>
//     </motion.div>
//   );
// }

//.......................................

// import React, { useState, useContext, useEffect } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { IoMdClose } from "react-icons/io";
// import { GoTrash } from "react-icons/go";
// import { FaArrowLeft, FaChevronDown, FaChevronUp } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";
// import EmptyCart from "../EmptyCart";
// import ShippingProgress from "./ShippingProgress";
// import DeliveryForm from "./DeliveryForm";
// import { Mail } from "lucide-react";

// export default function OrderTypeModal({
//   setShowSuccess,
//   setshowBillModal,
//   setShowAddressInput,
//   getItemPrice,
//   handleQuantityChange,
//   handleRemoveItem,
//   offerAmount,
//   totalAmount,
//   totalItems,
//   Shop,
//   Items,
// }) {
//   const { cart, backendUrl, client, setCart,setClient } = useContext(AppContext);

//   const navigate = useNavigate();
//   const { shopUsername } = useParams();
//   let [ordersToggle, setOrdersToggle] = useState(false);

//   const [apiKey, setApiKey] = useState(null);
//   const [isPlacingOrder, setIsPlacingOrder] = useState(false);
//   // Delivery logic

//   const FREE_LIMIT = 250;
//   const COD_CHARGE = 7;
//   const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
//   const DELIVERY_CHARGE = 49;
//   const deliveryCharge = totalAmount >= FREE_LIMIT ? 0 : DELIVERY_CHARGE;
//   const methods = [
//     { key: "cod", label: "Cash on Delivery", color: "green" },
//     ...(apiKey
//       ? [{ key: "razorpay", label: "Pay with Razorpay", color: "indigo" }]
//       : []),
//   ];
//   const [address, setAddress] = useState({
//     email: client?.email || "",
//     firstName: "",
//     lastName: "",
//     line1: "",
//     line2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     phone: "",
//   });

//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     axios
//       .get(`${backendUrl}/api/payment-settings/${cart[0]?.shopId}`)
//       .then((res) => {
//         if (res.data.success) setApiKey(res.data.settings);
//       })
//       .catch(() => setApiKey(null));
//   }, [backendUrl, cart]);

//   // charges
//   const GST_RATE = 0.12;
//   const gstAmount = Number((GST_RATE / 100) * totalAmount);
//   // const grandTotal = totalAmount + DELIVERY_CHARGE + gstAmount;
//   const grandTotal = Number(totalAmount + deliveryCharge + gstAmount);
//   // 🔹 Razorpay Payment Flow
//   // const handleRazorpay = async (e) => {
//   //   e.preventDefault();

//   //   if (
//   //     !address.firstName ||
//   //     !address.lastName ||
//   //     !address.phone ||
//   //     !address.line1 ||
//   //     !address.city ||
//   //     !address.pincode
//   //   ) {
//   //     toast.error("⚠️ Please fill all required fields");
//   //     return;
//   //   }

//   //   if (!client) {
//   //     navigate(`/${shopUsername}/signup`);
//   //     setshowBillModal(false);
//   //     return;
//   //   }

//   //   setIsPlacingOrder(true);
//   //   toast.loading("Redirecting to Razorpay...");

//   //   try {
//   //     const { data } = await axios.post(
//   //       `${backendUrl}/api/orders/razorpay/create`,
//   //       {
//   //         clientId: client._id,
//   //         shopId: cart[0]?.shopId,
//   //         shopUsername,
//   //         items: cart,
//   //         address,
//   //         totalAmount: grandTotal,
//   //         email: client.email,
//   //       }
//   //     );

//   //     if (!data.success) {
//   //       toast.error("Failed to create order");
//   //       return;
//   //     }

//   //     const { razorpayOrder, order, key } = data;

//   //     const options = {
//   //       key: key || apiKey?.apiKey,
//   //       amount: razorpayOrder.amount,
//   //       currency: razorpayOrder.currency,
//   //       order_id: razorpayOrder.id,
//   //       name: "Checkout",
//   //       description: "Complete your payment",
//   //       handler: async function (response) {
//   //         try {
//   //           const verifyRes = await axios.post(
//   //             `${backendUrl}/api/orders/razorpay/verify`,
//   //             {
//   //               razorpay_order_id: response.razorpay_order_id,
//   //               razorpay_payment_id: response.razorpay_payment_id,
//   //               razorpay_signature: response.razorpay_signature,
//   //               orderId: order._id,
//   //               email: client.email,
//   //             }
//   //           );

//   //           if (verifyRes.data.success) {
//   //             setCart([]);
//   //             setshowBillModal(false);
//   //             setShowSuccess(true);
//   //             navigate(`/${shopUsername}`);
//   //           } else {
//   //             toast.error("Payment verification failed");
//   //           }
//   //         } catch {
//   //           toast.error("⚠️ Payment verification error");
//   //         }
//   //       },
//   //       theme: { color: "#2563eb" },
//   //     };

//   //     const rzp = new window.Razorpay(options);
//   //     rzp.open();
//   //   } catch (err) {
//   //     toast.error("⚠️ Razorpay initiation failed");
//   //   } finally {
//   //     setIsPlacingOrder(false);
//   //     toast.dismiss();
//   //   }
//   // };

// const handleRazorpay = async (e) => {
//   e.preventDefault();

//   if (
//     !address.firstName ||
//     !address.lastName ||
//     !address.phone ||
//     !address.line1 ||
//     !address.city ||
//     !address.pincode
//   ) {
//     toast.error("⚠️ Please fill all required fields");
//     return;
//   }

//   setIsPlacingOrder(true);
//   toast.loading("Redirecting to Razorpay...");

//   try {
//     let activeClient = client;

//     // 🔹 Auto-create guest client if not logged in
//     if (!activeClient) {
//       const { data: guestRes } = await axios.post(
//         `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
//         {
//           shopId:Shop._id,
//           email: address.email || undefined,
//           phone: address.phone,
//           firstName: address.firstName,
//           lastName: address.lastName,
//           address,
//         },
//         { withCredentials: true } // ✅ stores JWT cookie automatically
//       );

//       if (!guestRes.success) {
//         toast.error("⚠️ Could not create guest account");
//         setIsPlacingOrder(false);
//         toast.dismiss();
//         return;
//       }

//       activeClient = guestRes.client;

//       // ✅ Save client in React state for reuse
//       setClient(activeClient);
//     }

//     // 🔹 Create Razorpay order
//     const { data } = await axios.post(
//       `${backendUrl}/api/orders/razorpay/create`,
//       {
//         clientId: activeClient._id,
//         shopId: cart[0]?.shopId,
//         shopUsername,
//         items: cart,
//         address,
//         totalAmount: grandTotal,
//         email: activeClient.email,
//       },
//       { withCredentials: true } // ensure cookie is sent
//     );

//     if (!data.success) {
//       toast.error("⚠️ Failed to create order");
//       setIsPlacingOrder(false);
//       toast.dismiss();
//       return;
//     }

//     const { razorpayOrder, order, key } = data;

//     const options = {
//       key: key || apiKey?.apiKey,
//       amount: razorpayOrder.amount,
//       currency: razorpayOrder.currency,
//       order_id: razorpayOrder.id,
//       name: "Checkout",
//       description: "Complete your payment",
//       handler: async function (response) {
//         try {
//           const verifyRes = await axios.post(
//             `${backendUrl}/api/orders/razorpay/verify`,
//             {
//               razorpay_order_id: response.razorpay_order_id,
//               razorpay_payment_id: response.razorpay_payment_id,
//               razorpay_signature: response.razorpay_signature,
//               orderId: order._id,
//               email: activeClient.email,
//             },
//             { withCredentials: true }
//           );

//           if (verifyRes.data.success) {
//             setCart([]);
//             setshowBillModal(false);
//             setShowSuccess(true);
//             navigate(`/${shopUsername}`);
//           } else {
//             toast.error("⚠️ Payment verification failed");
//           }
//         } catch (err) {
//           console.error("❌ Payment verify error:", err);
//           toast.error("⚠️ Payment verification error");
//         }
//       },
//       theme: { color: "#2563eb" },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   } catch (err) {
//     console.error("❌ Razorpay initiation error:", err);
//     toast.error("⚠️ Razorpay initiation failed");
//   } finally {
//     setIsPlacingOrder(false);
//     toast.dismiss();
//   }
// };

//   return (
//     <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
//       <div className="flex items-center justify-between min-h-[10vh] px-1 py-2 bg-white">
//         <FaArrowLeft
//           className="text-blue-500 cursor-pointer"
//           onClick={() => setShowAddressInput(false)}
//         />
//         <h2 className="text-xl font-semibold">Delivery & Payment</h2>
//         <IoMdClose
//           onClick={() => setshowBillModal(false)}
//           className="cursor-pointer text-gray-500 hover:text-red-500 transition"
//           size={22}
//         />
//       </div>

//       <div className="orders flex w-full justify-between place-items-center">
//         <div className="left">
//           <p
//             className="flex w-full justify-start gap-3 place-items-center text-blue-500 cursor-pointer"
//             onClick={() => setOrdersToggle(!ordersToggle)}
//           >
//             Order Summary{" "}
//             {ordersToggle ? (
//               <FaChevronUp className="text-sm" />
//             ) : (
//               <FaChevronDown className="text-sm" />
//             )}
//           </p>
//         </div>
//         <div className="right">₹{grandTotal.toFixed(2)}</div>
//       </div>
//       {ordersToggle && (
//         <>
//           {/* Cart Items */}
//           <div className="flex-1 py-1">
//             <AnimatePresence>
//               {cart.length > 0 ? (
//                 <>
//                   <div className="header border-b border-gray-300 w-[95%] flex justify-between place-items-center mx-auto">
//                     <div className="left mb-3">
//                       <p className="text-gray-500">Product</p>
//                     </div>
//                     <div className="right mb-3">
//                       <p className="text-gray-500">Total</p>
//                     </div>
//                   </div>
//                   <>
//                     {cart.map((item) => {
//                       const price = getItemPrice(item);
//                       const total = Number(price * item.quantity);

//                       return (
//                         <motion.div
//                           key={`${item._id}-${
//                             item.selectedSize?._id || "default"
//                           }`}
//                           initial={{ opacity: 0, y: 15 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           exit={{ opacity: 0, scale: 0.9 }}
//                           className="flex w-full flex-col items-start justify-between mt-4 mb-0 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
//                         >
//                           <div className="row1 w-[100%] flex justify-between place-items-start">
//                             {/* Image */}
//                             <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center shadow-sm bg-green-500">
//                               {item.ImageType === "Upload_Image" &&
//                                 item?.image?.url && (
//                                   <img
//                                     src={item.image.url}
//                                     alt={item.itemName}
//                                     className="w-full h-full object-cover "
//                                   />
//                                 )}
//                               {item.ImageType === "Paste_Image_Address" &&
//                                 item?.ImageAddress && (
//                                   <img
//                                     src={item.ImageAddress}
//                                     alt={item.itemName}
//                                     className="w-full h-full object-cover "
//                                   />
//                                 )}
//                               {item.ImageType === "Icon_Link" &&
//                                 item?.IconLink && (
//                                   <img
//                                     src={item.IconLink}
//                                     alt={item.itemName}
//                                     className="w-15 h-15 object-cover"
//                                   />
//                                 )}
//                             </div>
//                             {/* Info */}
//                             <div className="ml-2 flex-1 w-60">
//                               <h3 className="text-md font-semibold text-gray-800">
//                                 {item.itemName}{" "}
//                                 <span className="text-[#80AB5E]">
//                                   {item.productType === "Clothing" &&
//                                   item.selectedSize
//                                     ? `(${item.selectedSize.size})`
//                                     : ""}
//                                 </span>
//                               </h3>
//                               <p className="text-xs text-gray-500">
//                                 {item.productType}
//                               </p>
//                               <p className="font-medium text-gray-500  pt-1">
//                                 {item?.quantity}
//                                 {item?.unit} x {price}
//                               </p>
//                             </div>

//                             <div className="total w-20 text-[#616097] justify-start place-items-end flex flex-col">
//                               <p>Rs.{total}</p>
//                               {/* Actions */}
//                               <div className="flex flex-1 w-full justify-end place-items-center gap-6 my-2">
//                                 <div className="flex items-center  border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
//                                   <button
//                                     disabled={item.quantity <= 1}
//                                     onClick={() =>
//                                       handleQuantityChange(
//                                         item._id,
//                                         item.selectedSize,
//                                         "dec"
//                                       )
//                                     }
//                                     className="px-2 py-1 text-lg  disabled:opacity-40"
//                                   >
//                                     −
//                                   </button>
//                                   <span className="px-2">{item.quantity}</span>
//                                   <button
//                                     onClick={() =>
//                                       handleQuantityChange(
//                                         item._id,
//                                         item.selectedSize,
//                                         "inc"
//                                       )
//                                     }
//                                     className="px-2 py-1 text-lg"
//                                   >
//                                     +
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </motion.div>
//                       );
//                     })}
//                   </>
//                 </>
//               ) : (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="text-center text-gray-400 mt-0"
//                 >
//                   <EmptyCart
//                     Items={Items}
//                     setshowBillModal={setshowBillModal}
//                   />
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </>
//       )}
//       {/* Contact Section */}
//        <div className="w-full bg-white mt-4 p-0 border border-gray-200 rounded-lg shadow-sm">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-lg font-semibold text-gray-800">Contact</h2>
//         <p
//          onClick={()=>{navigate(`/${shopUsername}/login`),setshowBillModal(false)}}
//           className="text-blue-600 text-sm font-medium hover:underline cursor-pointer"
//         >
//           Sign in
//         </p>
//       </div>

//       {/* Email / Phone Input */}
//       <div className="relative">
//         {/* Icon */}
//         <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />

//         <input
//           type="email"
//           id="email"
//           value={address.email}
//           onChange={(e) => setAddress({ ...address, email: e.target.value })}
//           placeholder=" " // 👈 required for floating label
//           className={`peer w-full border rounded-sm px-9 py-3 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ${
//             errors.email ? "border-red-500" : "border-gray-300"
//           }`}
//         />

//         {/* Floating Label */}
//         <label
//           htmlFor="email"
//           className="absolute left-9 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600"
//         >
//           Email or Mobile Number
//         </label>

//         {/* Error Message */}
//         {errors.email && (
//           <p className="text-xs text-red-500 mt-1">{errors.email}</p>
//         )}
//       </div>
//     </div>

//       {/* Delivery */}
//       <DeliveryForm address={address} setAddress={setAddress} errors={errors}/>

//       {/* Free Delivery Progress */}
//       <div className="mb-0">
//         <div className="flex justify-between text-sm my-1">
//           <ShippingProgress totalAmount={totalAmount} progress={progress} />
//         </div>
//       </div>

//       {/* Payment */}
//       <h3 className="text-lg font-semibold">Payment</h3>
//       <div className="p-4 border rounded bg-blue-50 border-blue-500">
//         Razorpay Secure (UPI, Cards, Wallets, NetBanking)
//       </div>

//       {/* Billing address */}
//       <label className="flex items-center gap-2 text-sm">
//         <input type="checkbox" className="w-4 h-4" defaultChecked />
//         Same as shipping address
//       </label>

//       {/* Bill Summary */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-gray-100 rounded-xl p-0 mt-0 text-sm shadow-inner"
//       >
//         <div className="flex justify-between mb-1">
//           <span>Items ({totalItems})</span>
//           <span>₹{totalAmount + offerAmount}</span>
//         </div>
//         <div className="flex justify-between text-red-500 mb-1">
//           <span>Discount</span>
//           <span>-₹{offerAmount}</span>
//         </div>
//         <div className="flex justify-between mb-1">
//           <span>Sub-Total</span>
//           <span>₹{totalAmount}</span>
//         </div>
//         <div className="flex justify-between mb-1">
//           <span>GST ({Shop?.gst}%)</span>
//           <span>₹{gstAmount.toFixed(2)}</span>
//         </div>
//         {/* Delivery + COD */}
//         <div className="flex justify-between">
//           <span>🚚 Delivery</span>
//           <span>
//             {deliveryCharge === 0 ? (
//               <span className="text-green-600 font-medium">Free</span>
//             ) : (
//               `₹${deliveryCharge}`
//             )}
//           </span>
//         </div>
//         <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800">
//           <span>Grand Total</span>
//           <span className="text-green-700">₹{grandTotal.toFixed(2)}</span>
//         </div>
//       </motion.div>

//       {/* Pay button */}
//       <button
//         onClick={handleRazorpay}
//         disabled={isPlacingOrder}
//         className={`w-full py-3 mt-2 text-white font-semibold rounded ${
//           isPlacingOrder ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//         }`}
//       >
//         {isPlacingOrder ? "Processing..." : "Pay now"}
//       </button>
//     </div>
//   );
// }
import React, { useState, useContext, useEffect,useRef } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { IoMdClose } from "react-icons/io";
import { FaArrowLeft, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import EmptyCart from "../EmptyCart";
import ShippingProgress from "./ShippingProgress";
import { Mail } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { CiMenuKebab } from "react-icons/ci";

export default function OrderTypeModal({
  setShowSuccess,
  setshowBillModal,
  setShowAddressInput,
  getItemPrice,
  handleQuantityChange,
  offerAmount,
  totalAmount,
  totalItems,
  Shop,
  Items,
  onClose,
}) {
  const formikRef = useRef();
  const { cart, backendUrl, client, setCart, setClient } =
    useContext(AppContext);
  const navigate = useNavigate();
  const { shopUsername } = useParams();
  const [ordersToggle, setOrdersToggle] = useState(false);
  const [apiKey, setApiKey] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const FREE_LIMIT = 250;
  const DELIVERY_CHARGE = 49;
  const deliveryCharge = totalAmount >= FREE_LIMIT ? 0 : DELIVERY_CHARGE;
  const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
  const GST_RATE = Shop?.gst || 12;
  const gstAmount = Number((GST_RATE / 100) * totalAmount);
  const grandTotal = Number(totalAmount + deliveryCharge + gstAmount);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/payment-settings/${cart[0]?.shopId}`)
      .then((res) => {
        if (res.data.success) setApiKey(res.data.settings);
      })
      .catch(() => setApiKey(null));
  }, [backendUrl, cart]);

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required!"),
    lastName: Yup.string().required("Last name is required!"),
    email: Yup.string().email("Invalid email").required('Email is required!'),
    phone: Yup.string().required("Phone number is required!"),
    line1: Yup.string().required("Address is required!"),
    city: Yup.string().required("City is required!"),
    pincode: Yup.string().required("Pincode is required!"),
  });

  const initialValues = {
    email: client?.email || "",
    firstName: client?.firstName || "",
    lastName: client?.lastName || "",
    phone: client?.phone || "",
    line1: client?.line1 || "",
    line2: client?.line2 || "",
    city: client?.city || "",
    state: client?.state || "",
    pincode: client?.pincode || "",
  };

  // 🔹 Razorpay Flow
  const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
    try {
      // 1️⃣ Create Razorpay order from backend
      const { data } = await axios.post(
        `${backendUrl}/api/orders/razorpay/create`,
        {
          clientId: client?._id,
          shopId: Shop?._id,
          shopUsername: Shop?.shopUsername,
          items: cart,
          address,
          totalAmount,
          email: client?.email,
        }
      );

      if (!data.success) {
        return toast.error("Failed to create Razorpay order: " + data.message);
      }

      const { razorpayOrder, order, key } = data;

      const options = {
        key: key || apiKey?.apiKey,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        handler: async function (response) {
          try {
            if (!order?._id) {
              toast.error("Order reference missing. Cannot verify payment.");
              return;
            }

            const verifyRes = await axios.post(
              `${backendUrl}/api/orders/razorpay/verify`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderId: order._id, // pass DB _id
                email: client?.email, // MUST be included
              }
            );

            if (verifyRes.data.success) {
              // toast.success("✅ Payment successful! Order confirmed.");
              setshowBillModal(false);
              setCart([]);
              onClose();
              setShowSuccess(true);
              navigate(`/${Shop?.shopUsername}`);
            } else {
              toast.error(
                "❌ Payment verification failed: " +
                  (verifyRes.data?.message || "Unknown error")
              );
            }
          } catch (err) {
            console.error("Payment verification error:", err);
            toast.error(
              "⚠️ Payment verification failed, please contact support."
            );
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Razorpay checkout error:", error);
      toast.error("⚠️ Failed to initiate Razorpay payment");
    }
  };

  const handleRazorpay = async (values) => {
    setIsPlacingOrder(true);
    toast.loading("Redirecting to Razorpay...");

    try {
      let activeClient = client;

      // Auto-create guest client if not logged in
      if (activeClient == null) {
        const { data: guestRes } = await axios.post(
          `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
          {
            shopId: Shop._id,
            email: values.email || undefined,
            phone: values.phone,
            firstName: values.firstName,
            lastName: values.lastName,
            pincode: values.pincode,
            city: values.city,
            line1: values.line1,
            line2: values.line2,
          },
          { withCredentials: true }
        );

        if (!guestRes.success) {
          toast.error("⚠️ Could not create guest account");
          setIsPlacingOrder(false);
          toast.dismiss();
          return;
        }

        activeClient = guestRes.client;
        setClient(activeClient);

        // Open Razorpay automatically after guest creation
        await onRazorpay({
          cart,
          totalAmount: grandTotal,
          address: {
            email: values.email || undefined,
            phone: values.phone,
            firstName: values.firstName,
            lastName: values.lastName,
            pincode: values.pincode,
            city: values.city,
            line1: values.line1,
            line2: values.line2,
          },
          client: activeClient, // ✅ Corrected
          Shop,
        });

        return;
      }

      // Existing client, open Razorpay
      if (client != null) {
        await onRazorpay({
          cart,
          totalAmount: grandTotal,
          address: {
            email: values.email || undefined,
            phone: values.phone,
            firstName: values.firstName,
            lastName: values.lastName,
            pincode: values.pincode,
            city: values.city,
            line1: values.line1,
            line2: values.line2,
          },
          client,
          Shop,
        });
      }
    } catch (err) {
      console.error("❌ Razorpay initiation error:", err);
      toast.error("⚠️ Razorpay initiation failed");
    } finally {
      setIsPlacingOrder(false);
      toast.dismiss();
    }
  };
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
            const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          // 👉 Subpath model: /shopUsername/signup
          navigate(`/${Shop?.shopUsername}`);
        } else {
          // 👉 Custom domain model: /login
          navigate(`/`);
        }
    } catch (error) {
      toast.dismiss(toastId); // ✅ remove loading
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between min-h-[10vh] px-1 py-2 bg-white">
        <FaArrowLeft
          className="text-blue-500 cursor-pointer"
          onClick={() => setShowAddressInput(false)}
        />
        <h2 className="text-xl font-semibold">Delivery & Payment</h2>
        <IoMdClose
          onClick={() => setshowBillModal(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>

      {/* Order Summary */}
      <div className="orders flex w-full justify-between place-items-center">
        <div className="left">
          <p
            className="flex w-full text-sm justify-start gap-3 place-items-center text-blue-500 cursor-pointer"
            onClick={() => setOrdersToggle(!ordersToggle)}
          >
            Order Summary{" "}
            {ordersToggle ? (
              <FaChevronUp className="text-sm" />
            ) : (
              <FaChevronDown className="text-sm" />
            )}
          </p>
        </div>
        <div className="right">₹{grandTotal.toFixed(2)}</div>
      </div>

      {ordersToggle && (
        <div className="flex-1 py-1">
          <AnimatePresence>
            {cart.length > 0 ? (
              <>
                <div className="header border-b border-gray-300 w-[95%] flex justify-between place-items-center mx-auto">
                  <div className="left mb-3">
                    <p className="text-gray-500">Product</p>
                  </div>
                  <div className="right mb-3">
                    <p className="text-gray-500">Total</p>
                  </div>
                </div>
                {cart.map((item) => {
                  const price = getItemPrice(item);
                  const total = Number(price * item.quantity);
                  return (
                    <motion.div
                      key={`${item._id}-${item.selectedSize?._id || "default"}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex w-full flex-col items-start justify-between mt-4 mb-0 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
                    >
                      <div className="row1 w-[100%] flex justify-between place-items-start">
                        <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center shadow-sm bg-green-500">
                          {item.ImageType === "Upload_Image" &&
                            item?.image?.url && (
                              <img
                                src={item.image.url}
                                alt={item.itemName}
                                className="w-full h-full object-cover"
                              />
                            )}
                          {item.ImageType === "Paste_Image_Address" &&
                            item?.ImageAddress && (
                              <img
                                src={item.ImageAddress}
                                alt={item.itemName}
                                className="w-full h-full object-cover"
                              />
                            )}
                          {item.ImageType === "Icon_Link" && item?.IconLink && (
                            <img
                              src={item.IconLink}
                              alt={item.itemName}
                              className="w-15 h-15 object-cover"
                            />
                          )}
                        </div>
                        <div className="ml-2 flex-1 w-60">
                          <h3 className="text-md font-semibold text-gray-800">
                            {item.itemName}{" "}
                            <span className="text-[#80AB5E]">
                              {item.productType === "Clothing" &&
                              item.selectedSize
                                ? `(${item.selectedSize.size})`
                                : ""}
                            </span>
                          </h3>
                          <p className="text-xs text-gray-500">
                            {item.productType}
                          </p>
                          <p className="font-medium text-gray-500 pt-1">
                            {item?.quantity} {item?.unit} x {price}
                          </p>
                        </div>

                        <div className="total w-20 text-[#616097] justify-start place-items-end flex flex-col">
                          <p>Rs.{total}</p>
                          <div className="flex flex-1 w-full justify-end place-items-center gap-6 my-2">
                            <div className="flex items-center border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
                              <button
                                disabled={item.quantity <= 1}
                                onClick={() =>
                                  handleQuantityChange(
                                    item._id,
                                    item.selectedSize,
                                    "dec"
                                  )
                                }
                                className="px-2 py-1 text-lg disabled:opacity-40"
                              >
                                −
                              </button>
                              <span className="px-2">{item.quantity}</span>
                              <button
                                onClick={() =>
                                  handleQuantityChange(
                                    item._id,
                                    item.selectedSize,
                                    "inc"
                                  )
                                }
                                className="px-2 py-1 text-lg"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400 mt-0"
              >
                <EmptyCart Items={Items} setshowBillModal={setshowBillModal} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Formik Delivery & Contact Form */}
      <Formik
       innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleRazorpay}
      >
        {({ isSubmitting, values }) => (
          <Form className="space-y-4">
            {/** Email Input */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Field
                name="email"
                type="email"
                placeholder=" "
                className="peer w-full border rounded-sm px-9 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
              />
              <label
                className={`absolute left-9 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
                  peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
                  ${
                    values.email
                      ? "top-2 text-xs text-blue-600 -translate-y-0"
                      : ""
                  }`}
              >
                Email or Mobile Number
              </label>
              {/* <div className="logout absolute bottom-4 cursor-pointer hover:text-blue-600 text-gray-700 right-2">
              <CiMenuKebab/>
              </div> */}
              <div className="absolute bottom-4 right-2">
      {/* Kebab Icon */}
      <div
        className="cursor-pointer text-gray-700 hover:text-blue-600"
        onClick={() => setShowMenu((prev) => !prev)}
      >
        <CiMenuKebab size={22} />
      </div>

      {/* Dropdown */}
      {showMenu && (
        <div className="absolute bottom-8 right-0 bg-white border border-gray-200 shadow-md rounded-md">
          <button
            onClick={() => {
              setShowMenu(false); // close menu
              
              logout(); // run logout function
            }}
            className="block w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
              <ErrorMessage
                name="email"
                component="div"
                className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
              />
            </div>

            <h4 className="font-semibold text-lg">Delivery</h4>

            {/* Name Inputs */}
            <div className="grid grid-cols-1 gap-4">
              {["firstName", "lastName"].map((field) => (
                <div className="relative" key={field}>
                  <Field
                    name={field}
                    type="text"
                    placeholder=" "
                    className="peer w-full border rounded-sm px-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                  />
                  <label
                    className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
                      peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
                      peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
                      ${
                        values[field]
                          ? "top-2 text-xs text-blue-600 -translate-y-0"
                          : ""
                      }`}
                  >
                    {field === "firstName" ? "First Name" : "Last Name"}
                  </label>
                  <ErrorMessage
                    name={field}
                    component="div"
                    className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
                  />
                </div>
              ))}
            </div>

            {/* Phone */}
            <div className="relative">
              <Field
                name="phone"
                type="text"
                placeholder=" "
                className="peer w-full border rounded-sm px-3 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
              />
              <label
                className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
                  peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
                  ${
                    values.phone
                      ? "top-2 text-xs text-blue-600 -translate-y-0"
                      : ""
                  }`}
              >
                Phone
              </label>
              <ErrorMessage
                name="phone"
                component="div"
                className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
              />
            </div>

{/* Address */}
<div className="relative w-full">
  <Field
    as="textarea"
    rows={4}
    id="line1"
    name="line1"
    placeholder=" "
    className="peer w-full border rounded-sm px-3 py-4 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
  />

  <label
    htmlFor="line1"
    className={`absolute left-3 text-gray-400 text-sm transition-all border-gray-400
      ${values.line1
        ? "top-0 text-xs text-blue-600"
        : "top-2 peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm"}
      peer-focus:top-0 peer-focus:text-xs 
    `}
  >
    Address
  </label>

  <ErrorMessage
    name="line1"
    component="div"
    className="text-xs text-red-500 mt-1 absolute bottom-4 right-2"
  />
</div>



            {/* City & Pincode */}
            <div className="grid grid-cols-1 gap-4">
              {["city", "pincode"].map((field) => (
                <div className="relative" key={field}>
                  <Field
                    name={field}
                    type="text"
                    placeholder=" "
                    className="peer w-full border rounded-sm px-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                  />
                  <label
                    className={`absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
                      peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
                      peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
                      ${
                        values[field]
                          ? "top-2 text-xs text-blue-600 -translate-y-0"
                          : ""
                      }`}
                  >
                    {field === "city" ? "City" : "Pincode"}
                  </label>
                  <ErrorMessage
                    name={field}
                    component="div"
                    className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
                  />
                </div>
              ))}
            </div>
      {/* Free Delivery Progress */}
      <div className="mb-0">
        <ShippingProgress totalAmount={totalAmount} progress={progress} />
      </div>

      {/* Bill Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-100 rounded-xl p-3 mt-0 text-sm shadow-inner"
      >
        <div className="flex justify-between mb-1">
          <span>Items ({totalItems})</span>
          <span>₹{totalAmount + offerAmount}</span>
        </div>
        <div className="flex justify-between text-red-500 mb-1">
          <span>Discount</span>
          <span>-₹{offerAmount}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>Sub-Total</span>
          <span>₹{totalAmount}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>GST ({GST_RATE}%)</span>
          <span>₹{gstAmount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>🚚 Delivery</span>
          <span>
            {deliveryCharge === 0 ? (
              <span className="text-green-600 font-medium">Free</span>
            ) : (
              `₹${deliveryCharge}`
            )}
          </span>
        </div>
        <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800">
          <span>Grand Total</span>
          <span className="text-green-700">₹{grandTotal.toFixed(2)}</span>
        </div>
      </motion.div>
            <button
              type="submit"
              disabled={isSubmitting || isPlacingOrder}
              className={`w-full py-3 mt-2 text-white font-semibold rounded ${
                isSubmitting || isPlacingOrder
                  ? "bg-gray-400"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isSubmitting || isPlacingOrder ? "Processing..." : "Pay now"}
            </button>
          </Form>
        )}
      </Formik>


    </div>
  );
}
