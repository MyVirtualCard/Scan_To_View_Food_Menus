// import React, { useContext, useState } from "react";
// import { motion } from "framer-motion";
// import { AppContext } from "../../../../../../../Context/Global_Context";

// export default function OrderTypeModal({
//   cart,
//   totalAmount,
//   onClose,
//   onEmail,
//   onRazorpay,
//   onStripe,
//   Shop,
//   totalItems,
// }) {
//   let {backendUrl,client}=useContext(AppContext)
//   const [selected, setSelected] = useState("whatsapp");
//   const [stage, setStage] = useState("form"); // form → confirm (for WhatsApp only)
//   const [address, setAddress] = useState({
//     name: "",
//     phone: "",
//     line1: "",
//     city: "",
//     pincode: "",
//   });
//   // Delivery logic
//   const DELIVERY_CHARGE = 49;
//   const FREE_LIMIT = 250;
//   const deliveryCharge = totalAmount >= FREE_LIMIT ? 0 : DELIVERY_CHARGE;
//   const grandTotal = totalAmount + deliveryCharge;
//   const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);

//   const methods = [
//     { key: "razorpay", label: "Pay with Razorpay", color: "indigo" },
//     { key: "stripe", label: "Pay with Stripe", color: "purple" },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50 rounded-xl shadow-lg"
//     >
//       {/* Free Delivery Progress */}
//       <div className="mb-5">
//         <div className="flex justify-between text-sm mb-1">
//           {totalAmount >= FREE_LIMIT ? (
//             <span className="text-green-600 font-medium">
//               🎉 You unlocked Free Delivery!
//             </span>
//           ) : (
//             <span className="text-gray-600">
//               Add ₹{FREE_LIMIT - totalAmount} more for Free Delivery
//             </span>
//           )}
//           <span className="text-gray-600">{progress.toFixed(0)}%</span>
//         </div>
//         <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden relative">
//           <motion.div
//             initial={{ width: 0 }}
//             animate={{ width: `${progress}%` }}
//             transition={{ duration: 0.6 }}
//             className={`h-full bg-gradient-to-r from-green-400 to-green-600`}
//           />
//           <motion.div
//             animate={{ x: ["0%", "100%"] }}
//             transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
//             className="absolute top-0 h-full w-12 bg-white/30 blur-md"
//           />
//         </div>
//       </div>

//       {/* Form */}
//       <form  className="space-y-3">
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
//         <div className="grid grid-cols-2 gap-3">
//           {methods.map((m) => (
//             <label
//               key={m.key}
//               className={`p-2 rounded-md border flex items-center text-sm gap-2 cursor-pointer transition ${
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
//                 className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
//                   selected === m.key
//                     ? `border-${m.color}-600 bg-${m.color}-600`
//                     : "border-gray-400"
//                 }`}
//               >
//                 {selected === m.key && (
//                   <span className="w-2 h-2 bg-white rounded-full" />
//                 )}
//               </span>
//               <span className="text-gray-800 font-medium">{m.label}</span>
//             </label>
//           ))}
//         </div>

//         {/* Buttons */}
//         <div className="flex items-center justify-between gap-3">
//           <button
//             type="button"
//             onClick={onClose}
//             className="w-1/2 px-3 py-2 rounded-md border border-gray-400 text-gray-700 hover:bg-gray-100 hover:text-red-500"
//           >
//             Cancel
//           </button>

//             <button
//               type="submit"
//               className="w-1/2 px-3 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700"
//             >
//               Continue
//             </button>

//         </div>
//       </form>

//       {/* Summary */}
//       <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 space-y-1">
//         <div>🛒 Items: {cart.length}</div>
//         <div>💰 Amount: ₹{totalAmount}</div>
//         <div>
//           🚚 Delivery:{" "}
//           {deliveryCharge === 0 ? (
//             <span className="text-green-600 font-medium">Free</span>
//           ) : (
//             `₹${deliveryCharge}`
//           )}
//         </div>
//         <div className="font-semibold text-lg">✅ Payable: ₹{grandTotal}</div>
//       </div>
//     </motion.div>
//   );
// }

//..................

import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

export default function OrderTypeModal({
  onClose,
  onEmail,
  onRazorpay,
  onStripe,
  Shop,
  totalItems,
}) {
  let { cart, backendUrl, client, offerAmount, totalAmount,setCart } =
    useContext(AppContext);
  const [selected, setSelected] = useState("razorpay");
  const [stage, setStage] = useState("form");
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    line1: "",
    city: "",
    pincode: "",
  });
  const navigate = useNavigate();
  const { shopUsername } = useParams();

  // Delivery logic
  const DELIVERY_CHARGE = 49;
  const FREE_LIMIT = 250;
  const COD_CHARGE = 7;
  const GST_RATE = Number(Shop?.gst || 0);
  const gstAmount = Number((GST_RATE / 100) * totalAmount);
  const deliveryCharge = totalAmount >= FREE_LIMIT ? 0 : DELIVERY_CHARGE;
  const codCharge = selected === "cod" ? COD_CHARGE : 0;
  const grandTotal = Number(
    totalAmount + deliveryCharge + codCharge + gstAmount
  );
  const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);

  const methods = [
    { key: "cod", label: "Cash on Delivery", color: "green" },
    { key: "razorpay", label: "Pay with Razorpay", color: "indigo" },
  ];

  // ✅ Handle Continue Button
  //   const handleSubmit = async(e) => {
  //     e.preventDefault();

  //     if (!client) {
  //       // Redirect to signup if no client
  //       navigate(`/${shopUsername}/signup`);
  //       return;
  //     }

  //   if (selected === "cod") {
  //   try {
  //     const res = await fetch(`${backendUrl}/api/orders`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         clientId: client?._id,
  //         shopId: Shop?._id,
  //         shopUsername,
  //         items: cart,
  //         address,
  //         totalAmount: grandTotal,
  //         paymentMethod: "cod",
  //       }),
  //     });

  //     const data = await res.json();

  //     if (data.success) {
  //       alert("✅ Order placed successfully with Cash on Delivery!");
  //       // Optionally clear cart
  //       // dispatch({ type: "CLEAR_CART" });
  //       navigate(`/${shopUsername}`);
  //       onClose();
  //     } else {
  //       alert("❌ Failed to place order: " + data.message);
  //     }
  //   } catch (error) {
  //     alert("⚠️ Something went wrong while placing COD order");
  //     console.error(error);
  //   }
  // }
  // else if (selected === "razorpay") {
  //       onRazorpay({ cart, totalAmount: grandTotal, address });
  //     } else if (selected === "stripe") {
  //       onStripe({ cart, totalAmount: grandTotal, address });
  //     }
  //   };
  // ✅ Handle Continue Button
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!client) {
      // Redirect to signup if no client
      navigate(`/${shopUsername}/signup`);
      return;
    }

    if (selected === "cod") {
      // 🔹 COD flow → create order
      try {
        const res = await fetch(`${backendUrl}/api/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientId: client?._id,
            shopId: Shop?._id,
            shopUsername,
            items: cart,
            address,
            totalAmount: grandTotal,
            paymentMethod: "cod",
          }),
        });

        const data = await res.json();

        if (data.success) {
          toast.success("✅ Order placed successfully with Cash on Delivery!");
          // Optionally clear cart context here
          // setCart([]);
          navigate(`/${shopUsername}`);
          setCart([])
          onClose();
        } else {
          toast.error("❌ Failed to place order: " + data.message);
        }
      } catch (error) {
        toast.error("⚠️ Error while placing order");
        console.error(error);
      }
    } else if (selected === "razorpay") {
      onRazorpay({ cart, totalAmount: grandTotal, address });
    } else if (selected === "stripe") {
      onStripe({ cart, totalAmount: grandTotal, address });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50 rounded-xl shadow-lg"
    >
      {/* Free Delivery Progress */}
      <div className="mb-5">
        <div className="flex justify-between text-sm mb-1">
          {totalAmount >= FREE_LIMIT ? (
            <span className="text-green-600 font-medium">
              🎉Your order is eligible for FREE Delivery!
            </span>
          ) : (
            <span className="text-gray-600">
              Add ₹{FREE_LIMIT - totalAmount} more for Free Delivery
            </span>
          )}
          <span className="text-gray-600">{progress.toFixed(0)}%</span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6 }}
            className={`h-full bg-gradient-to-r from-green-400 to-green-600`}
          />
          <motion.div
            animate={{ x: ["0%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 h-full w-12 bg-white/30 blur-md"
          />
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="text-xs text-gray-500">Full Name</label>
        <input
          required
          value={address.name}
          onChange={(e) => setAddress({ ...address, name: e.target.value })}
          placeholder="Enter your full name"
          className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
        />
        <label className="text-xs text-gray-500">Mobile Number</label>
        <input
          required
          value={address.phone}
          onChange={(e) => setAddress({ ...address, phone: e.target.value })}
          placeholder="Phone"
          className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
        />
        <label className="text-xs text-gray-500">Delivery Address</label>
        <input
          required
          value={address.line1}
          onChange={(e) => setAddress({ ...address, line1: e.target.value })}
          placeholder="Address line"
          className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
        />
        <div className="flex gap-2">
          <input
            required
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
            placeholder="City"
            className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
          />
          <input
            required
            value={address.pincode}
            onChange={(e) =>
              setAddress({ ...address, pincode: e.target.value })
            }
            placeholder="Pincode"
            className="w-full px-4 py-2 rounded-md border text-sm border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-200 outline-none"
          />
        </div>

        {/* Payment Methods */}
        <div className="grid grid-cols-2 gap-3">
          {methods.map((m) => (
            <label
              key={m.key}
              className={`p-2 rounded-md border flex items-center text-sm gap-2 cursor-pointer transition ${
                selected === m.key
                  ? `border-${m.color}-600 bg-${m.color}-50`
                  : "border-gray-300 bg-white"
              }`}
            >
              <input
                type="radio"
                name="method"
                value={m.key}
                checked={selected === m.key}
                onChange={() => {
                  setSelected(m.key);
                  setStage("form");
                }}
                className="hidden"
              />
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  selected === m.key
                    ? `border-${m.color}-600 bg-${m.color}-600`
                    : "border-gray-400"
                }`}
              >
                {selected === m.key && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span className="text-gray-800 font-medium">{m.label}</span>
            </label>
          ))}
        </div>
        {/* Summary */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-700 space-y-1">
          <div className="flex justify-between">
            <span>🛒 Items ({cart.length})</span>
            <span>₹{totalAmount + offerAmount}</span>
          </div>

          <div className="flex justify-between text-red-500">
            <span>Discount</span>
            <span>-₹{offerAmount || 0}</span>
          </div>

          <div className="flex justify-between">
            <span>Sub-Total</span>
            <span>₹{totalAmount}</span>
          </div>

          <div className="flex justify-between">
            <span>GST (12%)</span>
            <span>₹{gstAmount.toFixed(2)}</span>
          </div>

          {/* Delivery + COD */}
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

          {selected === "cod" && (
            <div className="flex justify-between relative group">
              <span>💵 COD Charges</span>
              <span>₹{COD_CHARGE}</span>
              {/* Tooltip */}
              <div className="absolute -left-5 mt-5 w-64 p-2 text-xs text-gray-700 bg-white border border-gray-400 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                A fee of ₹{COD_CHARGE}.00 will be charged for Cash/Pay on
                Delivery orders to cover handling costs. Pay online to avoid
                this fee.
              </div>
            </div>
          )}

          <hr className="border-dashed my-2" />

          <div className="flex justify-between font-semibold text-lg">
            <span>Grand Total</span>
            <span className="text-green-600">
              ₹
              {(
                totalAmount +
                gstAmount +
                deliveryCharge +
                (selected === "cod" ? COD_CHARGE : 0)
              ).toFixed(2)}
            </span>
          </div>
        </div>
        {/* Buttons */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-1/2 px-3 py-2 rounded-md border border-gray-400 text-gray-700 hover:bg-gray-100 hover:text-red-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-1/2 px-3 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700"
          >
            Place Order
          </button>
        </div>
      </form>
    </motion.div>
  );
}
