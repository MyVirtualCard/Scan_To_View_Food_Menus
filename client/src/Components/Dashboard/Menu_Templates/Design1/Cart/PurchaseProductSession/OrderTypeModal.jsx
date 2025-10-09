// import React, { useState, useContext, useEffect, useRef } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { IoMdClose } from "react-icons/io";
// import { FaArrowLeft, FaChevronDown, FaChevronUp } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";
// import EmptyCart from "../EmptyCart";
// import ShippingProgress from "./ShippingProgress";
// import { Mail, User, Phone, MapPin, Home } from "lucide-react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import Cookies from "js-cookie";
// import PayNowButton from "./PayNowButton";
// import { GoTrash } from "react-icons/go";
// import { RxCross2 } from "react-icons/rx";
// export default function OrderTypeModal({
//   setShowSuccess,
//   setshowBillModal,
//   setShowAddressInput,
//   getItemPrice,
//   handleQuantityChange,
//   Shop,
//   Items,
//   onClose,
//   handleRemoveItem,
// }) {
//   const formikRef = useRef();
//   const { cart, backendUrl, client, setCart, setClient, totalAmount,getItemQuantity,updateQuantity,removeFromCart } =
//     useContext(AppContext);
//   const navigate = useNavigate();
//   const { shopUsername } = useParams();
//   const [ordersToggle, setOrdersToggle] = useState(false);
//   const [apiKey, setApiKey] = useState(null);
//   const [isPlacingOrder, setIsPlacingOrder] = useState(false);
//   const [checkingEmail, setCheckingEmail] = useState(false);
//   const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
//   const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;
//   const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
//   // =====================================
//   // 1️⃣ Helper to calculate GST per product
//   // =====================================
//   const calculateItemGST = (item) => {
//     // For Clothing, get values from selectedSize
//     const data =
//       item.productType === "Clothing" && item.selectedSize
//         ? item.selectedSize
//         : item;

//     const price =
//       data.offerPrice != null ? Number(data.offerPrice) : Number(data.price);
//     const qty = item.quantity || 1;
//     const gstPercent = Number(data.gst) || 0;
//     let gstAmount = 0;
//     let totalPrice = 0;

//     if (data.gstType === "exclusive") {
//       gstAmount = (price * gstPercent) / 100;
//       totalPrice = (price + gstAmount) * qty;
//       gstAmount = gstAmount * qty;
//     } else if (data.gstType === "inclusive") {
//       gstAmount = (price * gstPercent) / (100 + gstPercent);
//       totalPrice = price * qty;
//       gstAmount = gstAmount * qty;
//     } else {
//       totalPrice = price * qty;
//     }

//     return { gstAmount, totalPrice };
//   };

//   // =====================================
//   // 2️⃣ Cart totals
//   // =====================================
//   const cartTotals = cart.reduce(
//     (acc, item) => {
//       const data =
//         item.productType === "Clothing" && item.selectedSize
//           ? item.selectedSize
//           : item;
//       const price =
//         data.offerPrice != null ? Number(data.offerPrice) : Number(data.price);
//       const qty = item.quantity || 1;
//       const gstPercent = Number(data.gst) || 0;
//       let gstAmount = 0;
//       let totalPrice = 0;

//       if (data.gstType === "exclusive") {
//         gstAmount = (price * gstPercent) / 100;
//         totalPrice = (price + gstAmount) * qty;
//         gstAmount = gstAmount * qty;
//         acc.exclusiveGST += gstAmount;
//       } else if (data.gstType === "inclusive") {
//         gstAmount = (price * gstPercent) / (100 + gstPercent);
//         totalPrice = price * qty;
//         gstAmount = gstAmount * qty;
//         acc.inclusiveGST += gstAmount;
//       } else {
//         totalPrice = price * qty;
//       }

//       acc.totalGST += gstAmount;
//       acc.subTotal += totalPrice - gstAmount; // base price without GST
//       acc.grandTotal += totalPrice; // total including GST
//       acc.totalItems += qty;
//       return acc;
//     },
//     {
//       subTotal: 0,
//       totalGST: 0,
//       grandTotal: 0,
//       totalItems: 0,
//       inclusiveGST: 0,
//       exclusiveGST: 0,
//     }
//   );

//   const deliveryCharge = (() => {
//     // If FREE_LIMIT is not set or zero, always apply DELIVERY_CHARGE
//     if (!FREE_LIMIT || FREE_LIMIT <= 0) {
//       return DELIVERY_CHARGE;
//     }

//     // If grandTotal >= free limit, delivery is free
//     if (cartTotals.grandTotal >= FREE_LIMIT) {
//       return 0;
//     }

//     // Otherwise, apply delivery charge
//     return DELIVERY_CHARGE;
//   })();

//   const finalGrandTotal = cartTotals.grandTotal + deliveryCharge;

//   // =====================================
//   // 3️⃣ Fetch Razorpay API Key
//   // =====================================
//   useEffect(() => {
//     if (!cart[0]?.shopId) return;
//     axios
//       .get(`${backendUrl}/api/payment-settings/${cart[0].shopId}`)
//       .then((res) => res.data.success && setApiKey(res.data.settings))
//       .catch(() => setApiKey(null));
//   }, [backendUrl, cart]);

//   // =====================================
//   // 4️⃣ Formik Setup
//   // =====================================
//   const validationSchema = Yup.object().shape({
//     fullName: Yup.string().required("Full Name is required!").min(3),
//     email: Yup.string().email("Invalid email").required("Email is required!"),
//     phone: Yup.string()
//       .required("Phone number is required!")
//       .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),
//     line1: Yup.string().required("Address is required!"),
//     city: Yup.string().required("City is required!"),
//     pincode: Yup.string()
//       .required("Pincode is required!")
//       .matches(/^[0-9]{6}$/, "Pincode must be exactly 6 digits"),
//   });

//   const initialValues = {
//     email: client?.email || "",
//     fullName: client?.fullName || "",
//     phone: client?.phone || "",
//     line1: client?.line1 || "",
//     line2: client?.line2 || "",
//     city: client?.city || "",
//     state: client?.state || "",
//     pincode: client?.pincode || "",
//   };

//   useEffect(() => {
//     if (!formikRef.current || !client) return;
//     formikRef.current.setValues(initialValues);
//   }, [client]);

// const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
//   try {
//     const subtotal = cartTotals.subTotal;
//     const discount = 0;

//     // 🔹 Close bill modal immediately
//     setshowBillModal(false);

//     // 🔹 Create Razorpay order
//     const { data } = await axios.post(`${backendUrl}/api/orders/razorpay/create`, {
//       clientId: client?._id,
//       shopId: Shop?._id,
//       shopUsername: Shop?.shopUsername,
//       items: cart,
//       address,
//       subTotal: subtotal,
//       discount,
//       deliveryCharge,
//       gst: cartTotals.totalGST,
//       grandTotal: finalGrandTotal,
//       totalAmount: finalGrandTotal,
//       email: client?.email,
//       isGuest: !client,
//     });

//     if (!data.success) {
//       toast.error(`❌ Failed to create order: ${data.message}`);
//       return;
//     }

//     const { razorpayOrder, key } = data;

//     // 🔹 Razorpay Checkout Options
//     const options = {
//       key,
//       amount: razorpayOrder.amount,
//       currency: razorpayOrder.currency,
//       order_id: razorpayOrder.id,
//       name: Shop?.shopName || "My Online Shop",
//       description: "Secure Payment for Your Order",
//       prefill: {
//         name: client?.name || "Guest User",
//         email: client?.email || "",
//         contact: client?.phone || "",
//       },
//       theme: { color: "#6366f1" },

//       handler: (response) => {
//         // ✅ Instantly show success + clear cart
//         setCart([]);
//         setShowSuccess(true);
//         toast.success("✅ Payment successful! Processing your order...");

//         // Navigate after short delay
//         setTimeout(() => {
//           onClose?.();
//           navigate(`/${Shop?.shopUsername}`);
//         }, 1500);

//         // 🔹 Verify payment in background (no delay for user)
//         setTimeout(async () => {
//           try {
//             const verifyRes = await axios.post(`${backendUrl}/api/orders/razorpay/verify`, {
//               ...response,
//               clientId: client?._id,
//               shopId: Shop?._id,
//               shopUsername: Shop?.shopUsername,
//               items: cart,
//               address,
//               subTotal: subtotal,
//               discount,
//               deliveryCharge,
//               gst: cartTotals.totalGST,
//               grandTotal: finalGrandTotal,
//               totalAmount: finalGrandTotal,
//               email: client?.email,
//               isGuest: !client,
//             });

//             if (verifyRes.data.success) {
//               console.log("✅ Order verified and saved successfully.");
//             } else {
//               console.warn("⚠️ Verification failed:", verifyRes.data.message);
//             }
//           } catch (err) {
//             console.error("Verification error (background):", err);
//           }
//         }, 500);
//       },

//       modal: {
//         ondismiss: () => {
//           toast.info("Payment cancelled by user.");
//           setshowBillModal(true);
//         },
//       },
//     };

//     // 🔹 Open Razorpay Checkout
//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   } catch (error) {
//     console.error("Payment initiation error:", error);
//     toast.error("⚠️ Failed to start Razorpay payment. Please try again.");
//   }
// };

//   const handleRazorpay = async (values) => {
//     setIsPlacingOrder(true);
//     toast.loading("Redirecting to Razorpay...");
//     let activeClient = client;

//     try {
//       // Auto-create guest client
//       if (!activeClient) {
//         const { data: guestRes } = await axios.post(
//           `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
//           { ...values, shopId: Shop._id },
//           { withCredentials: true }
//         );

//         if (!guestRes.success)
//           throw new Error(guestRes.message || "Guest login failed");

//         activeClient = guestRes.client;
//         setClient(activeClient);

//         if (guestRes.token)
//           Cookies.set("clientToken", guestRes.token, {
//             expires: 7,
//             path: "/",
//             sameSite: "strict",
//             secure: true,
//           });
//       }

//       await onRazorpay({
//         cart,
//         totalAmount: finalGrandTotal,
//         address: values,
//         client: activeClient,
//         Shop,
//       });
//     } catch (err) {
//       toast.error(err.message || "Razorpay initiation failed");
//     } finally {
//       setIsPlacingOrder(false);
//       toast.dismiss();
//     }
//   };

//   // =====================================
//   // 6️⃣ JSX
//   // =====================================

//   return (
//     <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
//       {/* Header */}
//       <div className="fixed top-0 left-0 w-full max-w-xl mx-auto flex items-center justify-between h-[10vh] px-3 py-2 bg-white z-50 shadow-md">
//         <FaArrowLeft
//           className="text-blue-500 cursor-pointer"
//           onClick={() => setShowAddressInput(false)}
//         />
//         <h2 className="text-lg font-semibold">Delivery & Payment</h2>
//         <IoMdClose
//           onClick={() => setshowBillModal(false)}
//           className="cursor-pointer text-gray-500 hover:text-red-500 transition"
//           size={22}
//         />
//       </div>
//       {cart.length > 0 ? (
//         <>
//           {/* Main Content */}
//           <div className="pt-[10vh] space-y-6">
//             {/* Order Summary Toggle */}
//             <div className="orders flex w-full justify-between place-items-center">
//               <p
//                 className="flex w-full text-sm justify-start gap-3 place-items-center text-blue-500 cursor-pointer"
//                 onClick={() => setOrdersToggle(!ordersToggle)}
//               >
//                 Order Summary{" "}
//                 {ordersToggle ? (
//                   <FaChevronUp className="text-sm" />
//                 ) : (
//                   <FaChevronDown className="text-sm" />
//                 )}
//               </p>
//               <div>₹{finalGrandTotal.toFixed(2)}</div>
//             </div>

//             {ordersToggle && (
//               <div className="flex-1 py-1">
//                 <AnimatePresence>
//                   <div className="header border-b border-gray-300 w-[95%] flex justify-between place-items-center mx-auto">
//                     <div className="left mb-3">
//                       <p className="text-gray-500">Product</p>
//                     </div>
//                     <div className="right mb-3">
//                       <p className="text-gray-500">Total</p>
//                     </div>
//                   </div>

//                                  {cart.map((item) => {
//                     // 🧮 Get final price depending on product type
//                     const price =
//                       item.productType === "Clothing"
//                         ? Number(item.selectedSize?.offerPrice ?? item.selectedSize?.price ?? 0)
//                         : Number(
//                             item.selectedVariant?.offerPrice ??
//                               item.selectedVariant?.price ??
//                               item.selectedSize?.offerPrice ??
//                               item.selectedSize?.price ??
//                               item.offerPrice ??
//                               item.price ??
//                               0
//                           );
//                     const total = Number(price * (item.quantity || 1));

//                     return (
//                       <motion.div
//                         key={`${item._id}-${item.selectedSize?._id || item.selectedVariant?._id || "default"}`}
//                         initial={{ opacity: 0, y: 15 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, scale: 0.9 }}
//                         className="flex w-full flex-col items-start justify-between mt-4 mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
//                       >
//                         <div className="row1 w-[100%] flex justify-between place-items-start">
//                           {/* 🖼️ Product Image */}
//                           <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center shadow-sm bg-green-500">
//                             {item.ImageType === "Upload_Image" && item?.image?.url && (
//                               <img
//                                 src={item.image.url}
//                                 alt={item.itemName}
//                                 className="w-full h-full object-cover"
//                               />
//                             )}
//                             {item.ImageType === "Paste_Image_Address" && item?.ImageAddress && (
//                               <img
//                                 src={item.ImageAddress}
//                                 alt={item.itemName}
//                                 className="w-full h-full object-cover"
//                               />
//                             )}
//                             {item.ImageType === "Icon_Link" && item?.IconLink && (
//                               <img
//                                 src={item.IconLink}
//                                 alt={item.itemName}
//                                 className="w-15 h-15 object-cover"
//                               />
//                             )}
//                           </div>

//                           {/* 🏷️ Product Info */}
//                           <div className="ml-2 flex-1 w-60">
//                             <h3 className="text-md font-semibold text-gray-800">
//                               {item.itemName}{" "}
//                               <span className="text-[#80AB5E]">
//                                 {item.productType === "Clothing" && item.selectedSize
//                                   ? `(${item.selectedSize.size})`
//                                   : item.productType === "Grocery" &&
//                                     (item.selectedVariant?.label || item.selectedSize?.label)
//                                   ? `(${item.selectedVariant?.label || item.selectedSize?.label})`
//                                   : ""}
//                               </span>
//                             </h3>
//                             <p className="text-xs text-gray-500">{item.productType}</p>

//                             {/* 🧾 Quantity × Price Display */}
//                             <p className="font-medium text-gray-500 pt-1">
//                               {item.productType === "Clothing" && item.selectedSize
//                                 ? `${item.quantity
//                                   } x ₹${
//                                     item.selectedSize?.offerPrice || item.selectedSize?.price
//                                   }`
//                                 : item.productType === "Grocery" &&
//                                   (item.selectedVariant || item.selectedSize)
//                                 ? `${item.quantity}
//                                   x ₹${
//                                     item.selectedVariant?.offerPrice ||
//                                     item.selectedVariant?.price ||
//                                     item.selectedSize?.offerPrice ||
//                                     item.selectedSize?.price
//                                   }`
//                                 : `${item?.quantity || ""}${item?.unit || ""} x ₹${price}`}
//                             </p>
//                           </div>

//                           {/* 💰 Total */}
//                           <div className="total w-20 text-[#616097] justify-end flex">
//                             <p>Rs.{total}</p>
//                           </div>
//                         </div>

//                      {/* ➕➖ Quantity Actions */}
//                   <div className="flex flex-1 w-full justify-between place-items-center gap-6 my-2">
//                     <div className="flex items-center border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
//                       <button
//                         disabled={item.quantity <= 1}
//                         // onClick={() =>
//                         //   handleQuantityChange(
//                         //     item._id,
//                         //     "dec",
//                         //     item.selectedSize,
//                         //     item.selectedVariant
//                         //   )
//                         // }
//                            onClick={(e) => {
//                                     e.preventDefault();
//                                     e.stopPropagation();

//                                     const quantity = getItemQuantity(item._id, item?.selectedSize?._id);

//                                     if (quantity > 1) {
//                                       updateQuantity(item._id, quantity - 1, item?.selectedSize?._id);
//                                     } else {
//                                       removeFromCart(item._id, item?.selectedSize?._id);
//                                     }
//                                   }}
//                         className="px-2 py-1 text-lg disabled:opacity-40"
//                       >
//                         −
//                       </button>
//                       <span className="px-2">{item.quantity}</span>
//                       <button
//                         // onClick={() =>
//                         //   handleQuantityChange(
//                         //     item._id,
//                         //     "inc",
//                         //     item.selectedSize,
//                         //     item.selectedVariant
//                         //   )
//                         // }
//                             onClick={(e) => {
//                                     e.preventDefault();
//                                     e.stopPropagation();
//                                     updateQuantity(
//                                       item._id,
//                                       getItemQuantity(item._id, item?.selectedSize?._id) + 1,
//                                       item?.selectedSize?._id
//                                     );
//                                   }}
//                         className="px-2 py-1 text-lg"
//                       >
//                         +
//                       </button>
//                     </div>

//                     {/* 🗑️ Remove Button */}
//                     <button
//                       onClick={(e) => {
//                         e.preventDefault();
//                         handleRemoveItem(item._id, item.selectedSize, item.selectedVariant);
//                       }}
//                     >
//                       <GoTrash className="text-lg hover:scale-110 transition text-red-500" />
//                     </button>
//                   </div>

//                       </motion.div>
//                     );
//                   })}

//                 </AnimatePresence>
//               </div>
//             )}

//             {/* Formik Delivery & Payment Form */}
//             <Formik
//               innerRef={formikRef}
//               initialValues={initialValues}
//               validationSchema={validationSchema}
//               onSubmit={handleRazorpay}
//             >
//               {({ values, isSubmitting }) => (
//                 <Form className="space-y-4">
//                   {/* Name Input */}
//                   <div className="grid grid-cols-1 gap-4">
//                     {["fullName"].map((field) => (
//                       <div className="relative" key={field}>
//                         <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                         <Field
//                           name={field}
//                           type="text"
//                           placeholder=" "
//                           className="peer w-full border rounded-sm pl-10 pr-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                         />
//                         <label
//                           className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//           peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//           peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//           ${values[field] ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
//         `}
//                         >
//                           Full Name
//                         </label>
//                         <ErrorMessage
//                           name={field}
//                           component="div"
//                           className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                         />
//                       </div>
//                     ))}
//                   </div>

//                   {/* Phone */}
//                   <div className="relative">
//                     <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                     <Field
//                       name="phone"
//                       type="text"
//                       placeholder=" "
//                       className="peer w-full border rounded-sm pl-10 pr-3 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                     />
//                     <label
//                       className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//       peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//       ${values.phone ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
//     `}
//                     >
//                       Phone
//                     </label>
//                     <ErrorMessage
//                       name="phone"
//                       component="div"
//                       className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                     />
//                   </div>
//                   {/** Email Input */}
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                     <Field
//                       name="email"
//                       type="email"
//                       placeholder=" "
//                       className="peer w-full border rounded-sm px-9 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                     />
//                     <label
//                       className={`absolute left-9 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//       peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//       ${values.email ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}`}
//                     >
//                       Email
//                     </label>

//                     {checkingEmail && (
//                       <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
//                         Checking...
//                       </span>
//                     )}

//                     <ErrorMessage
//                       name="email"
//                       component="div"
//                       className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                     />
//                   </div>

//                   <h4 className="font-semibold text-lg">Delivery</h4>

//                   {/* Address */}
//                   <div className="relative w-full">
//                     <Home className="absolute left-3 top-4 text-gray-400 w-4 h-4" />
//                     <Field
//                       as="textarea"
//                       rows={4}
//                       id="line1"
//                       name="line1"
//                       placeholder=" "
//                       className="peer w-full border rounded-sm pl-10 pr-3 py-4 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                     />
//                     <label
//                       htmlFor="line1"
//                       className={`absolute left-10 text-gray-400 text-sm transition-all
//       ${
//         values.line1
//           ? "top-0 text-xs text-blue-600"
//           : "top-2 peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm"
//       }
//       peer-focus:top-0 peer-focus:text-xs
//     `}
//                     >
//                       Address
//                     </label>
//                     <ErrorMessage
//                       name="line1"
//                       component="div"
//                       className="text-xs text-red-500 mt-1 absolute bottom-4 right-2"
//                     />
//                   </div>

//                   {/* City & Pincode */}
//                   <div className="grid grid-cols-1 gap-4">
//                     {["city", "pincode"].map((field) => (
//                       <div className="relative" key={field}>
//                         <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                         <Field
//                           name={field}
//                           type="text"
//                           placeholder=" "
//                           className="peer w-full border rounded-sm pl-10 pr-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                         />
//                         <label
//                           className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//           peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//           peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//           ${values[field] ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
//         `}
//                         >
//                           {field === "city" ? "City" : "Pincode"}
//                         </label>
//                         <ErrorMessage
//                           name={field}
//                           component="div"
//                           className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                         />
//                       </div>
//                     ))}
//                   </div>

//                   {/* Free Delivery Progress */}
//                   {Shop?.freeDeliveryLimit != null &&
//                     Shop?.deliveryType != "free" &&
//                     Shop?.deliveryPrice != null && (
//                       <div className="mb-0">
//                         <ShippingProgress
//                           totalAmount={totalAmount}
//                           progress={progress}
//                           Shop={Shop}
//                         />
//                       </div>
//                     )}

//                   {/* Bill Summary */}
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="bg-gray-50 rounded-xl p-4 mt-0 text-sm shadow-inner space-y-2"
//                   >
//                     {/* Items Count & Base Total */}
//                     <div className="flex justify-between">
//                       <span>Items ({cartTotals.totalItems})</span>
//                       <span>₹{cartTotals.subTotal.toFixed(2)}</span>
//                     </div>

//                     {/* Discount (if any) */}
//                     <div className="flex justify-between text-red-500">
//                       <span>Discount</span>
//                       <span>₹0</span>
//                     </div>

//                     {/* Subtotal */}
//                     <div className="flex justify-between font-medium">
//                       <span>Subtotal (without GST)</span>
//                       <span>₹{cartTotals.subTotal.toFixed(2)}</span>
//                     </div>

//                     {/* GST Breakdown */}
//                     <div className="border-t border-dashed pt-2 space-y-1">
//                       {/** Optional: Show inclusive vs exclusive split */}
//                       {/* <div className="flex justify-between text-gray-700 text-sm">
//                         <span>Inclusive GST</span>
//                         <span>₹{cartTotals.inclusiveGST?.toFixed(2) || 0}</span>
//                       </div> */}
//                       <div className="flex justify-between text-gray-700 text-sm">
//                         <span>Exclusive GST</span>
//                         <span>₹{cartTotals.exclusiveGST?.toFixed(2) || 0}</span>
//                       </div>
//                       <div className="flex justify-between font-medium text-gray-800">
//                         <span>Total GST</span>
//                         <span>₹{cartTotals.exclusiveGST.toFixed(2)}</span>
//                       </div>
//                     </div>

//                     {/* Delivery */}
//                     <div className="flex justify-between text-gray-700">
//                       <span>🚚 Delivery</span>
//                       <span>
//                         {deliveryCharge === 0 ? (
//                           <span className="text-green-600 font-medium">
//                             Free
//                           </span>
//                         ) : (
//                           `₹${deliveryCharge}`
//                         )}
//                       </span>
//                     </div>

//                     {/* Grand Total */}
//                     <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800 text-lg">
//                       <span>Grand Total</span>
//                       <span className="text-green-700">
//                         ₹{finalGrandTotal.toFixed(2)}
//                       </span>
//                     </div>
//                   </motion.div>

//                   <PayNowButton
//                     isSubmitting={isSubmitting}
//                     isPlacingOrder={isPlacingOrder}
//                   />
//                 </Form>
//               )}
//             </Formik>
//           </div>
//         </>
//       ) : (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="text-center text-gray-400 mt-0 pt-[10vh]"
//         >
//           <EmptyCart Items={Items} setshowBillModal={setshowBillModal} />
//         </motion.div>
//       )}
//     </div>
//   );
// }

import React, { useState, useContext, useEffect, useRef } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { IoMdClose } from "react-icons/io";
import { FaArrowLeft, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import EmptyCart from "../EmptyCart";
import ShippingProgress from "./ShippingProgress";
import { Mail, User, Phone, MapPin, Home } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Cookies from "js-cookie";
import PayNowButton from "./PayNowButton";
import { GoTrash } from "react-icons/go";

export default function OrderTypeModal({
  setShowSuccess,
  setshowBillModal,
  setShowAddressInput,
  handleRemoveItem,
  Shop,
  Items,
  onClose,
}) {
  const formikRef = useRef();
  const {
    cart,
    backendUrl,
    client,
    setCart,
    setClient,
    getItemQuantity,
    updateQuantity,
    removeFromCart,
  } = useContext(AppContext);
  const navigate = useNavigate();
  const { shopUsername } = useParams();
  const [ordersToggle, setOrdersToggle] = useState(false);
  const [apiKey, setApiKey] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);

  const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;

  // =========================
  // 🧮 CART TOTALS
  // =========================
  const cartTotals = cart.reduce(
    (acc, item) => {
      // Detect correct pricing source
      const baseData =
        item.productType === "Clothing"
          ? item.selectedSize
          : item.productType === "Grocery"
          ? item.selectedVariant || item.selectedSize || item
          : item;

      const basePrice = Number(baseData?.price ?? 0);
      const offerPrice = Number(baseData?.offerPrice ?? basePrice);
      const gstPercent = Number(baseData?.gst ?? 0);
      const gstType = baseData?.gstType || "exclusive";
      const qty = Number(item.quantity ?? 1);

      let gstAmount = 0;
      let totalPrice = 0;

      if (gstType === "exclusive") {
        gstAmount = ((offerPrice * gstPercent) / 100) * qty;
        totalPrice = (offerPrice + (offerPrice * gstPercent) / 100) * qty;
        acc.exclusiveGST += gstAmount;
      } else if (gstType === "inclusive") {
        gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
        totalPrice = offerPrice * qty;
        acc.inclusiveGST += gstAmount;
      } else {
        totalPrice = offerPrice * qty;
      }

      acc.totalGST += gstAmount;
      acc.subTotal += offerPrice * qty;
      acc.totalItems += qty;
      acc.grandTotal += totalPrice;

      return acc;
    },
    {
      subTotal: 0,
      totalGST: 0,
      grandTotal: 0,
      totalItems: 0,
      inclusiveGST: 0,
      exclusiveGST: 0,
    }
  );
  const progress = Math.min((cartTotals.grandTotal / FREE_LIMIT) * 100, 100);
  // 🚚 Delivery Charge Calculation
  const deliveryCharge =
    !FREE_LIMIT || FREE_LIMIT <= 0
      ? DELIVERY_CHARGE
      : cartTotals.grandTotal >= FREE_LIMIT
      ? 0
      : DELIVERY_CHARGE;

  const finalGrandTotal = cartTotals.grandTotal + deliveryCharge;

  // =========================
  // 🔑 FETCH RAZORPAY KEY
  // =========================
  useEffect(() => {
    if (!cart[0]?.shopId) return;
    axios
      .get(`${backendUrl}/api/payment-settings/${cart[0].shopId}`)
      .then((res) => res.data.success && setApiKey(res.data.settings))
      .catch(() => setApiKey(null));
  }, [backendUrl, cart]);

  // =========================
  // ✅ FORM SETUP
  // =========================
  const validationSchema = Yup.object().shape({
    fullName: Yup.string().required("Full Name is required!").min(3),
    email: Yup.string().email("Invalid email").required("Email is required!"),
    phone: Yup.string()
      .required("Phone number is required!")
      .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),
    line1: Yup.string().required("Address is required!"),
    city: Yup.string().required("City is required!"),
    pincode: Yup.string()
      .required("Pincode is required!")
      .matches(/^[0-9]{6}$/, "Pincode must be exactly 6 digits"),
  });

  const initialValues = {
    shopUsername:Shop?.shopUsername,
    email: client?.email || "",
    fullName: client?.fullName || "",
    phone: client?.phone || "",
    line1: client?.line1 || "",
    line2: client?.line2 || "",
    city: client?.city || "",
    state: client?.state || "",
    pincode: client?.pincode || "",
  };

  useEffect(() => {
    if (!formikRef.current || !client) return;
    formikRef.current.setValues(initialValues);
  }, [client]);

  // =========================
  // 💳 Razorpay Logic
  // =========================
  const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
    try {
      setshowBillModal(false);

      const { data } = await axios.post(
        `${backendUrl}/api/orders/razorpay/create`,
        {
          clientId: client?._id,
          shopId: Shop?._id,
          shopUsername: Shop?.shopUsername,
          items: cart,
          address,
          subTotal: cartTotals.subTotal,
          discount: 0,
          deliveryCharge,
          gst: cartTotals.totalGST,
          grandTotal: finalGrandTotal,
          totalAmount: finalGrandTotal,
          email: client?.email,
          isGuest: !client,
        }
      );

      if (!data.success) return toast.error(`❌ ${data.message}`);

      const { razorpayOrder, key } = data;

      const options = {
        key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: Shop?.shopName || "My Online Shop",
        description: "Secure Payment for Your Order",
        prefill: {
          name: client?.fullName || "Guest User",
          email: client?.email || "",
          contact: client?.phone || "",
        },
        theme: { color: "#6366f1" },
        handler: (response) => {
          setCart([]);
          setShowSuccess(true);
        
          setTimeout(() => {
            onClose?.();
       
          }, 1500);

          // Verify payment
          axios.post(`${backendUrl}/api/orders/razorpay/verify`, {
            ...response,
            clientId: client?._id,
            shopId: Shop?._id,
            items: cart,
            address,
            subTotal: cartTotals.subTotal,
            gst: cartTotals.totalGST,
            deliveryCharge,
            grandTotal: finalGrandTotal,
            email: client?.email,
            totalAmount: finalGrandTotal,
            shopUsername:Shop?.shopUsername,
          });
        },
        modal: {
          ondismiss: () => {
            toast.info("Payment cancelled by user.");
            setshowBillModal(true);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Razorpay payment failed.");
    }
  };

  const handleRazorpay = async (values) => {
    setIsPlacingOrder(true);
    toast.loading("Redirecting to Razorpay...");
    let activeClient = client;
    try {
      if (!activeClient) {
        const { data } = await axios.post(
          `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
          { ...values, shopId: Shop._id },
          { withCredentials: true }
        );
        if (!data.success) throw new Error(data.message);
        activeClient = data.client;
        setClient(activeClient);
        if (data.token)
          Cookies.set("clientToken", data.token, {
            expires: 7,
            path: "/",
            sameSite: "strict",
            secure: true,
          });
      }
      await onRazorpay({
        cart,
        totalAmount: finalGrandTotal,
        address: values,
        client: activeClient,
        Shop,
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      toast.dismiss();
      setIsPlacingOrder(false);
    }
  };

  // =========================
  // 🧾 JSX
  // =========================
  return (
    <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
      {/* Header */}
      <div className="fixed top-0 left-0 w-full max-w-xl mx-auto flex items-center justify-between h-[10vh] px-3 py-2 bg-white z-50 shadow-md">
        <FaArrowLeft
          className="text-blue-500 cursor-pointer"
          onClick={() => setShowAddressInput(false)}
        />
        <h2 className="text-lg font-semibold">Delivery & Payment</h2>
        <IoMdClose
          onClick={() => setshowBillModal(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>

      {cart.length > 0 ? (
        <>
          {/* Order Summary */}
          <div className="pt-[10vh] space-y-6">
            <div className="orders flex w-full justify-between place-items-center">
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
              <div>₹{finalGrandTotal.toFixed(2)}</div>
            </div>

            {ordersToggle && (
              <div className="flex-1 py-1">
                <AnimatePresence>
                  <div className="header border-b border-gray-300 w-[95%] flex justify-between place-items-center mx-auto">
                    <div className="left mb-3">
                      <p className="text-gray-500">Product</p>
                    </div>
                    <div className="right mb-3">
                      <p className="text-gray-500">Total</p>
                    </div>
                  </div>

                  {cart.map((item) => {
                    const data =
                      item.productType === "Clothing"
                        ? item.selectedSize
                        : item.productType === "Grocery"
                        ? item.selectedVariant || item.selectedSize || item
                        : item;

                    const price = Number(data?.offerPrice ?? data?.price ?? 0);
                    const total = price * (item.quantity || 1);

                    return (
                      <motion.div
                        key={`${item._id}-${data?._id || "default"}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex w-full flex-col items-start justify-between mt-4 mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
                      >
                        <div className="row1 w-[100%] flex justify-between place-items-start">
                          {/* Image */}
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
                            {item.ImageType === "Icon_Link" &&
                              item?.IconLink && (
                                <img
                                  src={item.IconLink}
                                  alt={item.itemName}
                                  className="w-15 h-15 object-cover"
                                />
                              )}
                          </div>

                          {/* Info */}
                          <div className="ml-2 flex-1 w-60">
                            <h3 className="text-md font-semibold text-gray-800">
                              {item.itemName}{" "}
                              <span className="text-[#80AB5E]">
                                {data?.label || data?.size
                                  ? `(${data.label || data.size})`
                                  : ""}
                              </span>
                            </h3>
                            <p className="text-xs text-gray-500">
                              {item.productType}
                            </p>
                            <p className="font-medium text-gray-500 pt-1">
                              {item.quantity} × ₹{price}
                            </p>
                          </div>

                          {/* Total */}
                          <div className="total w-20 text-[#616097] justify-end flex">
                            <p>₹{total}</p>
                          </div>
                        </div>

                        {/* Quantity Actions */}
                        <div className="flex flex-1 w-full justify-between place-items-center gap-6 my-2">
                          <div className="flex items-center border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
                            <button
                              disabled={item.quantity <= 1}
                              onClick={(e) => {
                                e.preventDefault();
                                const qty = getItemQuantity(
                                  item._id,
                                  data?._id
                                );
                                if (qty > 1)
                                  updateQuantity(item._id, qty - 1, data?._id);
                                else removeFromCart(item._id, data?._id);
                              }}
                              className="px-2 py-1 text-lg disabled:opacity-40"
                            >
                              −
                            </button>
                            <span className="px-2">{item.quantity}</span>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                updateQuantity(
                                  item._id,
                                  getItemQuantity(item._id, data?._id) + 1,
                                  data?._id
                                );
                              }}
                              className="px-2 py-1 text-lg"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove */}
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              handleRemoveItem(
                                item._id,
                                item.selectedSize,
                                item.selectedVariant
                              );
                            }}
                          >
                            <GoTrash className="text-lg hover:scale-110 transition text-red-500" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Form */}
            <Formik
              innerRef={formikRef}
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleRazorpay}
            >
              {({ values, isSubmitting }) => (
                <Form className="space-y-4">
                                    {/* Name Input */}
                  <div className="grid grid-cols-1 gap-4">
                    {["fullName"].map((field) => (
                      <div className="relative" key={field}>
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Field
                          name={field}
                          type="text"
                          placeholder=" "
                          className="peer w-full border rounded-sm pl-10 pr-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                        />
                        <label
                          className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
          peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
          peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
          ${values[field] ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
        `}
                        >
                          Full Name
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
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Field
                      name="phone"
                      type="text"
                      placeholder=" "
                      className="peer w-full border rounded-sm pl-10 pr-3 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                    <label
                      className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
      peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
      peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
      ${values.phone ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
    `}
                    >
                      Phone
                    </label>
                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
                    />
                  </div>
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
      ${values.email ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}`}
                    >
                      Email
                    </label>

                    {checkingEmail && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                        Checking...
                      </span>
                    )}

                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
                    />
                  </div>

                  <h4 className="font-semibold text-lg">Delivery</h4>

                  {/* Address */}
                  <div className="relative w-full">
                    <Home className="absolute left-3 top-4 text-gray-400 w-4 h-4" />
                    <Field
                      as="textarea"
                      rows={4}
                      id="line1"
                      name="line1"
                      placeholder=" "
                      className="peer w-full border rounded-sm pl-10 pr-3 py-4 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                    <label
                      htmlFor="line1"
                      className={`absolute left-10 text-gray-400 text-sm transition-all
      ${
        values.line1
          ? "top-0 text-xs text-blue-600"
          : "top-2 peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm"
      }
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
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Field
                          name={field}
                          type="text"
                          placeholder=" "
                          className="peer w-full border rounded-sm pl-10 pr-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                        />
                        <label
                          className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
          peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
          peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
          ${values[field] ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
        `}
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
                  {Shop?.freeDeliveryLimit != null &&
                    Shop?.deliveryType != "free" &&
                    Shop?.deliveryPrice != null && (
                      <div className="mb-0">
                        <ShippingProgress
                          totalAmount={finalGrandTotal}
                          progress={progress}
                          Shop={Shop}
                        />
                      </div>
                    )}

                  {/* Bill Summary */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 rounded-xl p-4 mt-0 text-sm shadow-inner space-y-2"
                  >
                    <div className="flex justify-between">
                      <span>Items ({cartTotals.totalItems})</span>
                      <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-red-500">
                      <span>Discount</span>
                      <span>₹0</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span>Subtotal (without GST)</span>
                      <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-dashed pt-2 space-y-1">
                      <div className="flex justify-between text-gray-700 text-sm">
                        <span>Exclusive GST</span>
                        <span>₹{cartTotals.exclusiveGST.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-medium text-gray-800">
                        <span>Total GST</span>
                        <span>₹{cartTotals.totalGST.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>🚚 Delivery</span>
                      <span>
                        {deliveryCharge === 0 ? (
                          <span className="text-green-600 font-medium">
                            Free
                          </span>
                        ) : (
                          `₹${deliveryCharge}`
                        )}
                      </span>
                    </div>
                    <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800 text-lg">
                      <span>Grand Total</span>
                      <span className="text-green-700">
                        ₹{finalGrandTotal.toFixed(2)}
                      </span>
                    </div>
                  </motion.div>

                  <PayNowButton
                    isSubmitting={isSubmitting}
                    isPlacingOrder={isPlacingOrder}
                  />
                </Form>
              )}
            </Formik>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-400 mt-0 pt-[10vh]"
        >
          <EmptyCart Items={Items} setshowBillModal={setshowBillModal} />
        </motion.div>
      )}
    </div>
  );
}
