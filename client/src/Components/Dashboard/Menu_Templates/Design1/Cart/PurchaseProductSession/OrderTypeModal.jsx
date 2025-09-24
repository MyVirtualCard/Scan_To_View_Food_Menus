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

import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

export default function OrderTypeModal({ setShowSuccess, setshowBillModal }) {
  const { cart, backendUrl, client, totalAmount, setCart } =
    useContext(AppContext);

  const navigate = useNavigate();
  const { shopUsername } = useParams();

  const [apiKey, setApiKey] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [address, setAddress] = useState({
    email: client?.email || "",
    firstName: "",
    lastName: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/payment-settings/${cart[0]?.shopId}`)
      .then((res) => {
        if (res.data.success) setApiKey(res.data.settings);
      })
      .catch(() => setApiKey(null));
  }, [backendUrl, cart]);

  // charges
  const DELIVERY_CHARGE = 40;
  const GST_RATE = 0.12;
  const gstAmount = Number((GST_RATE / 100) * totalAmount);
  const grandTotal = totalAmount + DELIVERY_CHARGE + gstAmount;

  // 🔹 Razorpay Payment Flow
  const handleRazorpay = async (e) => {
    e.preventDefault();

    if (
      !address.firstName ||
      !address.lastName ||
      !address.phone ||
      !address.line1 ||
      !address.city ||
      !address.pincode
    ) {
      toast.error("⚠️ Please fill all required fields");
      return;
    }

    if (!client) {
      navigate(`/${shopUsername}/signup`);
      setshowBillModal(false);
      return;
    }

    setIsPlacingOrder(true);
    toast.loading("Redirecting to Razorpay...");

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/orders/razorpay/create`,
        {
          clientId: client._id,
          shopId: cart[0]?.shopId,
          shopUsername,
          items: cart,
          address,
          totalAmount: grandTotal,
          email: client.email,
        }
      );

      if (!data.success) {
        toast.error("Failed to create order");
        return;
      }

      const { razorpayOrder, order, key } = data;

      const options = {
        key: key || apiKey?.apiKey,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: "Checkout",
        description: "Complete your payment",
        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              `${backendUrl}/api/orders/razorpay/verify`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderId: order._id,
                email: client.email,
              }
            );

            if (verifyRes.data.success) {
              setCart([]);
              setshowBillModal(false);
              setShowSuccess(true);
              navigate(`/${shopUsername}`);
            } else {
              toast.error("Payment verification failed");
            }
          } catch {
            toast.error("⚠️ Payment verification error");
          }
        },
        theme: { color: "#2563eb" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error("⚠️ Razorpay initiation failed");
    } finally {
      setIsPlacingOrder(false);
      toast.dismiss();
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
      <h2 className="text-xl font-semibold">Delivery & Payment</h2>

      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        value={address.email}
        onChange={(e) => setAddress({ ...address, email: e.target.value })}
        className="w-full border p-3 rounded"
      />

      {/* News & offers */}
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="w-4 h-4" />
        Email me with news and offers
      </label>

      {/* Delivery */}
      <h3 className="text-lg font-semibold">Delivery</h3>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="First name"
          value={address.firstName}
          onChange={(e) =>
            setAddress({ ...address, firstName: e.target.value })
          }
          className="w-1/2 border p-3 rounded"
        />
        <input
          type="text"
          placeholder="Last name"
          value={address.lastName}
          onChange={(e) =>
            setAddress({ ...address, lastName: e.target.value })
          }
          className="w-1/2 border p-3 rounded"
        />
      </div>
      <input
        type="text"
        placeholder="Address"
        value={address.line1}
        onChange={(e) => setAddress({ ...address, line1: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <input
        type="text"
        placeholder="Apartment, suite, etc. (optional)"
        value={address.line2}
        onChange={(e) => setAddress({ ...address, line2: e.target.value })}
        className="w-full border p-3 rounded"
      />
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="City"
          value={address.city}
          onChange={(e) => setAddress({ ...address, city: e.target.value })}
          className="w-1/2 border p-3 rounded"
        />
        <input
          type="text"
          placeholder="State"
          value={address.state}
          onChange={(e) => setAddress({ ...address, state: e.target.value })}
          className="w-1/2 border p-3 rounded"
        />
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="PIN Code"
          value={address.pincode}
          onChange={(e) =>
            setAddress({ ...address, pincode: e.target.value })
          }
          className="w-1/2 border p-3 rounded"
        />
        <input
          type="text"
          placeholder="Phone"
          value={address.phone}
          onChange={(e) => setAddress({ ...address, phone: e.target.value })}
          className="w-1/2 border p-3 rounded"
        />
      </div>

      {/* Offers checkbox */}
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="w-4 h-4" />
        Text me with news and offers
      </label>

      {/* Shipping */}
      <h3 className="text-lg font-semibold">Shipping method</h3>
      <div className="border p-3 rounded flex justify-between">
        <span>Standard Delivery</span>
        <span>₹{DELIVERY_CHARGE}</span>
      </div>

      {/* Payment */}
      <h3 className="text-lg font-semibold">Payment</h3>
      <div className="p-4 border rounded bg-blue-50 border-blue-500">
        Razorpay Secure (UPI, Cards, Wallets, NetBanking)
      </div>

      {/* Billing address */}
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="w-4 h-4" defaultChecked />
        Same as shipping address
      </label>

      {/* Order summary */}
      <h3 className="text-lg font-semibold">Order summary</h3>
      {cart.map((item, idx) => (
        <div key={idx} className="flex justify-between mb-2 text-sm">
          <span>
            {item.itemName} × {item.qty}
          </span>
          <span>₹{item.price * item.qty}</span>
        </div>
      ))}
      <hr />
      <div className="flex justify-between text-sm">
        <span>Subtotal</span>
        <span>₹{totalAmount}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span>Shipping</span>
        <span>₹{DELIVERY_CHARGE}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span>GST (12%)</span>
        <span>₹{gstAmount.toFixed(2)}</span>
      </div>
      <hr />
      <div className="flex justify-between font-semibold text-lg">
        <span>Total</span>
        <span>₹{grandTotal.toFixed(2)}</span>
      </div>

      {/* Pay button */}
      <button
        onClick={handleRazorpay}
        disabled={isPlacingOrder}
        className={`w-full py-3 mt-2 text-white font-semibold rounded ${
          isPlacingOrder ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isPlacingOrder ? "Processing..." : "Pay now"}
      </button>
    </div>
  );
}
