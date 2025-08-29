// import { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { AppContext } from "../../../../Context/Global_Context";
// import { useContext } from "react";
// import { RiSecurePaymentLine } from "react-icons/ri";
// import { FaArrowLeft } from "react-icons/fa6";
// import { NavLink, useNavigate } from "react-router-dom";
// import logo from "../../../assets/logo/shop4ufav.png";
// export default function CheckoutPage() {
//   let navigate = useNavigate();
//   const [checkoutData, setCheckoutData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   let { user, backendUrl, shop } = useContext(AppContext);
//   useEffect(() => {
//     const saved = localStorage.getItem("checkoutPlan");
//     if (saved) setCheckoutData(JSON.parse(saved));
//   }, []);

//   if (!checkoutData) {
//     return <p className="text-center mt-20 text-gray-500">No plan selected.</p>;
//   }

//   const { planName, basePrice, gst, total, duration } = checkoutData; // ✅ include duration

//   // ✅ Handle Razorpay Payment
//   const handlePayment = async () => {
//     try {
//       setLoading(true);

//       // 1️⃣ Create order from backend
//       const { data } = await axios.post(
//         `${backendUrl}/api/subscription/create-order`,
//         { planName, basePrice, gst, amount: total, duration }, // ✅ send duration
//         { withCredentials: true }
//       );

//       const { order } = data;

//       // 2️⃣ Setup Razorpay
//       const options = {
//         key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//     image: "https://onlineshop4u.in/shop4ufav.png",  // replace with your actual logo URL
//         amount: order.amount,
//         currency: "INR",
//         name: `${user?.firstname} ${user?.lastname}`,
//         description: `${planName} Subscription`,
//         order_id: order.id,

//         handler: async (response) => {
//           // 3️⃣ Verify payment
//           await axios.post(
//             `${backendUrl}/api/subscription/verify-payment`,
//             { ...response, planName, basePrice, gst, amount: total, duration }, // ✅ include duration
//             { withCredentials: true }
//           );
//           toast.success("✅ Payment successful!");
//           navigate("/admin/My-Shop");
//         },
//         prefill: {
//           name: `${user?.firstname}`,
//           email: `${user?.email}`,
//           contact: `${user?.mobilenumber}`,
//         },
//         theme: { color: "#600697" },
//       };

//       new window.Razorpay(options).open();
//       navigate("/admin/My-Shop");
//     } catch (err) {
//       toast.error("❌ Payment failed, try again!");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white py-10 px-1 sm:px-1 lg:px-3">
//       <NavLink
//         to={"/admin/My-Shop"}
//         className="back flex gap-3 place-items-center justify-start text-blue-600 cursor-pointer"
//       >
//         <FaArrowLeft />
//         Back
//       </NavLink>
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Billing Info */}
//         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6">
//             Billing Information
//           </h2>
//           <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <input
//               type="text"
//               placeholder="Full Name"
//               value={`${user?.firstname} ${user?.lastname}`}
//               className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
//             />
//             <input
//               type="text"
//               placeholder="Mobile Number"
//               value={user?.mobilenumber}
//               className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
//             />
//             <input
//               type="email"
//               placeholder="Email Address"
//               value={user?.email}
//               className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
//             ></input>
//             <input
//               type="text"
//               placeholder="State"
//               value={"TamilNadu"}
//               className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
//             />
//             <textarea
//               placeholder="Address (optional)"
//               rows={3}
//               className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400 grid-cols-1/2"
//             ></textarea>
//           </form>
//         </div>

//         {/* Order Summary */}
//         <div className="bg-white rounded-md shadow-xl px-3 py-1 h-fit border border-gray-300">
//           {/* Discount Input */}
//           {/* <div className="mt-5 flex gap-2">
//             <input
//               type="text"
//               placeholder="Discount Code"
//               className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
//             />
//             <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg">
//               Redeem
//             </button>
//           </div> */}
//           <h2 className="text-2xl font-bold text-gray-800 my-3">Summary</h2>
//           <div className="space-y-3 text-gray-700">
//             <div className="flex justify-between">
//               <span>Plan</span>
//               <span className="font-medium">{planName}</span>
//             </div>

//             <div className="flex justify-between">
//               <span>Sub Total</span>
//               <span>₹{basePrice}</span>
//             </div>

//             <div className="flex justify-between">
//               <span>GST (18%)</span>
//               <span>₹{gst}</span>
//             </div>
//             {/* <div className="flex justify-between">
//               <span>Discount</span>
//               <span>₹0</span>
//             </div> */}
//             <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-xl text-gray-700">
//               <span>Total</span>
//               <span>₹{total}</span>
//             </div>
//           </div>

//           {/* Payment Button */}
//           <div className="mt-6">
//             <button
//               onClick={handlePayment}
//               disabled={loading}
//               className={`w-full flex place-items-center justify-center gap-3 py-3 rounded-lg font-semibold shadow-md text-white transition ${
//                 loading
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-indigo-600 hover:bg-indigo-700"
//               }`}
//             >
//               <RiSecurePaymentLine className="text-2xl" />
//               {loading ? "Processing..." : "Pay Now"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Tailwind custom input style */}
//       <style>{`
//         .input {
//           @apply border rounded-lg p-3 w-full text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition;
//         }
//       `}</style>
//     </div>
//   );
// }
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import { RiSecurePaymentLine } from "react-icons/ri";
import { FaArrowLeft } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { SiGooglepay, SiPhonepe, SiPaytm, SiAmazonpay } from "react-icons/si";
  const icons = [
    <SiGooglepay key="gpay" className="text-blue-700" size={35} />,
    <SiPhonepe key="phonepe" className="text-green-800" size={25} />,
    <SiPaytm key="paytm" className="text-purple-800" size={35} />,
    <SiAmazonpay key="amazonpay" className="text-orange-600" size={25} />,

  ];
export default function CheckoutPage() {
  let navigate = useNavigate();
  const [checkoutData, setCheckoutData] = useState(null);
  const [loading, setLoading] = useState(false);
  let { user, backendUrl } = useContext(AppContext);

  // ✅ Animate total count
  const [animatedTotal, setAnimatedTotal] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("checkoutPlan");
    if (saved) {
      const parsed = JSON.parse(saved);
      setCheckoutData(parsed);

      // animate counter
      let start = 0;
      const end = parsed.total;
      const duration = 1000;
      const stepTime = 20;
      let increment = (end - start) / (duration / stepTime);

      let current = start;
      const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          current = end;
          clearInterval(timer);
        }
        setAnimatedTotal(Math.floor(current));
      }, stepTime);
    }
  }, []);

  if (!checkoutData) {
    return (
      <p className="text-center mt-20 text-gray-500">
        No plan selected.
      </p>
    );
  }

  const { planName, basePrice, gst, total, duration } = checkoutData;

  // ✅ Handle Razorpay Payment
  const handlePayment = async () => {
    try {
      setLoading(true);

      // 1️⃣ Create order from backend
      const { data } = await axios.post(
        `${backendUrl}/api/subscription/create-order`,
        { planName, basePrice, gst, amount: total, duration },
        { withCredentials: true }
      );

      const { order } = data;

      // 2️⃣ Setup Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        image: "https://onlineshop4u.in/shop4ufav.png",
        amount: order.amount,
        currency: "INR",
        name: `${user?.firstname} ${user?.lastname}`,
        description: `${planName} Subscription`,
        order_id: order.id,
        handler: async (response) => {
          await axios.post(
            `${backendUrl}/api/subscription/verify-payment`,
            { ...response, planName, basePrice, gst, amount: total, duration },
            { withCredentials: true }
          );
           navigate("/admin/My-Shop");
          toast.success("✅ Payment successful!");
         
          
        },
        prefill: {
          name: `${user?.firstname}`,
          email: `${user?.email}`,
          contact: `${user?.mobilenumber}`,
        },
        theme: { color: "#600697" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      toast.error("❌ Payment failed, try again!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white py-10 px-2 sm:px-4">
      <NavLink
        to={"/admin/My-Shop"}
        className="flex gap-3 items-center text-blue-600 font-medium mb-6 hover:underline"
      >
        <FaArrowLeft /> Back
      </NavLink>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Billing Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Billing Information
          </h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={`${user?.firstname} ${user?.lastname}`}
              className="input-style"
              readOnly
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={user?.mobilenumber}
              className="input-style"
              readOnly
            />
            <input
              type="email"
              placeholder="Email Address"
              value={user?.email}
              className="input-style"
              readOnly
            />
            <input
              type="text"
              placeholder="State"
              value={"TamilNadu"}
              className="input-style"
              readOnly
            />
            <textarea
              placeholder="Address (optional)"
              rows={3}
              className="input-style sm:col-span-2"
            ></textarea>
          </form>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 h-fit overflow-hidden"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Summary</h2>
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span>Plan</span>
              <span className="font-medium">{planName}</span>
            </div>
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>₹{basePrice}</span>
            </div>
            <div className="flex justify-between">
              <span>GST (18%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="border-t border-gray-300 pt-3 flex justify-between font-bold text-xl text-gray-800">
              <span>Total</span>
              <motion.span
                key={animatedTotal}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                ₹{animatedTotal}
              </motion.span>
            </div>
          </div>
    {/* Sliding Icons */}
      <motion.div
        className="relative  right-0 flex gap-8 justify-center items-center opacity-100 mx-5"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        {[...icons, ...icons].map((icon, i) => (
          <div key={i}>{icon}</div>
        ))}

      </motion.div>
      {/* Payment Button */}
<div className="mt-1 relative">
  {/* Progress bar when loading */}
  {loading && (
    <motion.div
      initial={{ width: "0%" }}
      animate={{ width: "100%" }}
      transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
      className="absolute top-0 left-0 h-1 bg-indigo-500 rounded-t-lg"
    />
  )}

  <motion.button
    whileTap={{ scale: 0.95 }}
    onClick={handlePayment}
    disabled={loading}
    className={`w-full flex items-center justify-center gap-3 py-3 rounded-lg font-semibold shadow-md text-white transition ${
      loading
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-indigo-600 hover:bg-indigo-700"
    }`}
  >
    <RiSecurePaymentLine className="text-2xl" />
    {loading ? "Processing..." : "Pay Now"}
    
  </motion.button>

</div>


        </motion.div>
      </div>

      {/* Tailwind custom input style */}
      <style>{`
        .input-style {
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          color: #374151;
          transition: all 0.2s ease;
        }
        .input-style:focus {
          outline: none;
          border-color: #a78bfa;
          box-shadow: 0 0 0 2px #ddd6fe;
        }
      `}</style>
    </div>
  );
}
