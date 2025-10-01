// import React, { useState, useContext, useEffect, useRef } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { IoIosLogOut, IoMdClose } from "react-icons/io";
// import { FaArrowLeft, FaChevronDown, FaChevronUp } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";
// import EmptyCart from "../EmptyCart";
// import ShippingProgress from "./ShippingProgress";
// import { Mail } from "lucide-react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { CiMenuKebab } from "react-icons/ci";
// import Cookies from "js-cookie";
// import { HiOutlineLogin } from "react-icons/hi";
// import PayNowButton from "./PayNowButton";
// import { User, Phone, MapPin, Home } from "lucide-react";
// export default function OrderTypeModal({
//   setShowSuccess,
//   setshowBillModal,
//   setShowAddressInput,
//   getItemPrice,
//   handleQuantityChange,
//   offerAmount,
//   totalAmount,
//   totalItems,
//   Shop,
//   Items,
//   onClose,
// }) {
//   const formikRef = useRef();
//   const { cart, backendUrl, client, setCart, setClient } =
//     useContext(AppContext);
//   const navigate = useNavigate();
//   const { shopUsername } = useParams();
//   const [ordersToggle, setOrdersToggle] = useState(false);
//   const [apiKey, setApiKey] = useState(null);
//   const [isPlacingOrder, setIsPlacingOrder] = useState(false);
//   const [showMenu, setShowMenu] = useState(false);
//   const FREE_LIMIT = 250;
//   const DELIVERY_CHARGE = 49;
//   const deliveryCharge = totalAmount >= FREE_LIMIT ? 0 : DELIVERY_CHARGE;
//   const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
//   const GST_RATE = Shop?.gst || 12;
//   const gstAmount = Number((GST_RATE / 100) * totalAmount);
//   const grandTotal = Number(totalAmount + deliveryCharge + gstAmount);

//   useEffect(() => {
//     axios
//       .get(`${backendUrl}/api/payment-settings/${cart[0]?.shopId}`)
//       .then((res) => {
//         if (res.data.success) setApiKey(res.data.settings);
//       })
//       .catch(() => setApiKey(null));
//   }, [backendUrl, cart]);

//   const validationSchema = Yup.object().shape({
//     fullName: Yup.string()
//       .required("Full Name is required!")
//       .min(3, "Full Name must be at least 3 characters"),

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

//     // Set Formik values based on client info
//     formikRef.current.setValues({
//       email: client.email || "",
//       fullName: client.fullName || "",
//       phone: client.phone || "",
//       line1: client.line1 || "",
//       line2: client.line2 || "",
//       city: client.city || "",
//       state: client.state || "",
//       pincode: client.pincode || "",
//     });
//   }, [client]);
//   // 🔹 Razorpay Checkout
//   const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
//     try {
//       // Calculate amounts
//       const subtotal = cart.reduce(
//         (acc, item) => acc + item.price * item.quantity,
//         0
//       );
//       const discount = 0; // or apply coupon logic
//       const deliveryCharge = Shop?.deliveryCharge || 0;
//       // const gst = parseFloat(((subtotal - discount) * 0.05).toFixed(2)); // Example 5%
//       // const grandTotal = subtotal - discount + deliveryCharge + gst;

//       // 1️⃣ Create only Razorpay order (no DB order yet)
//       const { data } = await axios.post(
//         `${backendUrl}/api/orders/razorpay/create`,
//         {
//           clientId: client?._id,
//           shopId: Shop?._id,
//           shopUsername: Shop?.shopUsername,
//           items: cart,
//           address,
//           subTotal: subtotal,
//           discount,
//           deliveryCharge,
//           gst: gstAmount,
//           grandTotal,
//           totalAmount: grandTotal,
//           email: client?.email,
//           isGuest: !client,
//         }
//       );

//       if (!data.success) {
//         return toast.error("Failed to create Razorpay order: " + data.message);
//       }

//       const { razorpayOrder, key } = data;

//       const options = {
//         key,
//         amount: razorpayOrder.amount,
//         currency: razorpayOrder.currency,
//         order_id: razorpayOrder.id,
//         name: Shop?.shopName || "My Online Shop",
//         description: "Order Payment",
//         handler: async function (response) {
//           try {
//             // 2️⃣ Verify + Place order in DB
//             const verifyRes = await axios.post(
//               `${backendUrl}/api/orders/razorpay/verify`,
//               {
//                 ...response,
//                 clientId: client?._id,
//                 shopId: Shop?._id,
//                 shopUsername: Shop?.shopUsername,
//                 items: cart,
//                 address,
//                 subTotal: subtotal,
//                 discount,
//                 deliveryCharge,
//                 gst: gstAmount,
//                 grandTotal,
//                 totalAmount: grandTotal,
//                 email: client?.email,
//                 isGuest: !client,
//               }
//             );

//             if (verifyRes.data.success) {
//               toast.success("✅ Payment successful! Order placed.");
//               setshowBillModal(false);
//               setCart([]);
//               onClose();
//               setShowSuccess(true);

//               const hostname = window.location.hostname
//                 .replace(/^www\./, "")
//                 .toLowerCase();
//               if (hostname === "localhost" || hostname === "onlineshop4u.in") {
//                 navigate(`/${Shop?.shopUsername}`);
//               } else {
//                 navigate(`/`);
//               }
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
//         theme: { color: "#3399cc" },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (error) {
//       console.error("Razorpay checkout error:", error);
//       toast.error("⚠️ Failed to initiate Razorpay payment");
//     }
//   };

//   const handleRazorpay = async (values) => {
//     setIsPlacingOrder(true);
//     toast.loading("Redirecting to Razorpay...");

//     try {
//       let activeClient = client;

//       // Auto-create guest client if not logged in
//       if (!activeClient) {
//         const { data: guestRes } = await axios.post(
//           `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
//           {
//             shopId: Shop._id,
//             email: values.email || undefined,
//             phone: values.phone,
//             fullName: values.fullName,
//             pincode: values.pincode,
//             city: values.city,
//             line1: values.line1,
//             line2: values.line2,
//           },
//           { withCredentials: true }
//         );

//         if (!guestRes.success) {
//           toast.error(guestRes.message || "Guest registration/login failed");
//           setIsPlacingOrder(false);
//           toast.dismiss();
//           return;
//         }

//         activeClient = guestRes.client;
//         setClient(activeClient);

//         // Save token in cookie
//         if (guestRes.token) {
//           Cookies.set("clientToken", guestRes.token, {
//             expires: 7,
//             path: "/",
//             sameSite: "strict",
//             secure: true,
//           });
//         }
//       }

//       // ✅ Open Razorpay
//       await onRazorpay({
//         cart,
//         totalAmount: grandTotal, // or let onRazorpay recalc
//         address: {
//           email: values.email || undefined,
//           phone: values.phone,
//           fullName: values.fullName,
//           pincode: values.pincode,
//           city: values.city,
//           line1: values.line1,
//           line2: values.line2,
//         },
//         client: activeClient,
//         Shop,
//       });
//     } catch (err) {
//       console.error("❌ Razorpay initiation error:", err);
//       toast.error("⚠️ Razorpay initiation failed");
//     } finally {
//       setIsPlacingOrder(false);
//       toast.dismiss();
//     }
//   };

//   const [emailClient, setEmailClient] = useState(null);
//   const [checkingEmail, setCheckingEmail] = useState(false);
//   const [loginEmail, setLoginEmail] = useState(false);
//   const [emailError, setEmailError] = useState(""); // New state for error

//   useEffect(() => {
//     if (!formikRef.current) return;

//     const email = formikRef.current.values.email;
//     if (!email) {
//       setEmailClient(null);
//       setEmailError(""); // clear error if email field is empty
//       return;
//     }

//     // debounce function
//     const timeout = setTimeout(async () => {
//       setCheckingEmail(true);

//       try {
//         const { data } = await axios.get(
//           `${backendUrl}/api/clientAuth/byEmail/${email}`,
//           { withCredentials: true }
//         );

//         if (data.success && data.client) {
//           setEmailClient(data.client); // store client info
//           setClient(data.client); // set global client
//           setEmailError(""); // clear error since user exists
//           if (data.token) {
//             Cookies.set("clientToken", data.token, {
//               expires: 7,
//               path: "/",
//               sameSite: "strict",
//               secure: true,
//             });
//           }
//         } else {
//           setEmailClient(null); // user not found
//           setEmailError("User not found with this email"); // 🚨 show error
//         }
//       } catch (err) {
//         console.log(err);
//         setEmailClient(null);
//         setEmailError(err.response.data.message); // optional
//       } finally {
//         setCheckingEmail(false);
//       }
//     }, 500); // 500ms debounce

//     return () => clearTimeout(timeout); // cleanup previous timeout
//   }, [formikRef.current?.values.email, loginEmail]);

//   return (
//     <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
//       {/* Header (Fixed) */}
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

//       {/* Main Content (pushed down) */}
//       <div className="pt-[10vh] space-y-6">
//         {/* Order Summary */}
//         <div className="orders flex w-full justify-between place-items-center">
//           <div className="left">
//             <p
//               className="flex w-full text-sm justify-start gap-3 place-items-center text-blue-500 cursor-pointer"
//               onClick={() => setOrdersToggle(!ordersToggle)}
//             >
//               Order Summary{" "}
//               {ordersToggle ? (
//                 <FaChevronUp className="text-sm" />
//               ) : (
//                 <FaChevronDown className="text-sm" />
//               )}
//             </p>
//           </div>
//           <div className="right">₹{grandTotal.toFixed(2)}</div>
//         </div>

//         {ordersToggle && (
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
//                   {cart.map((item) => {
//                     const price = getItemPrice(item);
//                     const total = Number(price * item.quantity);
//                     return (
//                       <motion.div
//                         key={`${item._id}-${
//                           item.selectedSize?._id || "default"
//                         }`}
//                         initial={{ opacity: 0, y: 15 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, scale: 0.9 }}
//                         className="flex w-full flex-col items-start justify-between mt-4 mb-0 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
//                       >
//                         <div className="row1 w-[100%] flex justify-between place-items-start">
//                           <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center shadow-sm bg-green-500">
//                             {item.ImageType === "Upload_Image" &&
//                               item?.image?.url && (
//                                 <img
//                                   src={item.image.url}
//                                   alt={item.itemName}
//                                   className="w-full h-full object-cover"
//                                 />
//                               )}
//                             {item.ImageType === "Paste_Image_Address" &&
//                               item?.ImageAddress && (
//                                 <img
//                                   src={item.ImageAddress}
//                                   alt={item.itemName}
//                                   className="w-full h-full object-cover"
//                                 />
//                               )}
//                             {item.ImageType === "Icon_Link" &&
//                               item?.IconLink && (
//                                 <img
//                                   src={item.IconLink}
//                                   alt={item.itemName}
//                                   className="w-15 h-15 object-cover"
//                                 />
//                               )}
//                           </div>
//                           <div className="ml-2 flex-1 w-60">
//                             <h3 className="text-md font-semibold text-gray-800">
//                               {item.itemName}{" "}
//                               <span className="text-[#80AB5E]">
//                                 {item.productType === "Clothing" &&
//                                 item.selectedSize
//                                   ? `(${item.selectedSize.size})`
//                                   : ""}
//                               </span>
//                             </h3>
//                             <p className="text-xs text-gray-500">
//                               {item.productType}
//                             </p>
//                             <p className="font-medium text-gray-500 pt-1">
//                               {item?.quantity} {item?.unit} x {price}
//                             </p>
//                           </div>

//                           <div className="total w-20 text-[#616097] justify-start place-items-end flex flex-col">
//                             <p>Rs.{total}</p>
//                             <div className="flex flex-1 w-full justify-end place-items-center gap-6 my-2">
//                               <div className="flex items-center border border-gray-400 rounded-full px-2 text-gray-600 text-sm overflow-hidden shadow">
//                                 <button
//                                   disabled={item.quantity <= 1}
//                                   onClick={() =>
//                                     handleQuantityChange(
//                                       item._id,
//                                       item.selectedSize,
//                                       "dec"
//                                     )
//                                   }
//                                   className="px-2 py-1 text-lg disabled:opacity-40"
//                                 >
//                                   −
//                                 </button>
//                                 <span className="px-2">{item.quantity}</span>
//                                 <button
//                                   onClick={() =>
//                                     handleQuantityChange(
//                                       item._id,
//                                       item.selectedSize,
//                                       "inc"
//                                     )
//                                   }
//                                   className="px-2 py-1 text-lg"
//                                 >
//                                   +
//                                 </button>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </motion.div>
//                     );
//                   })}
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
//         )}

//         {/* Formik Delivery & Contact Form */}
//         <Formik
//           innerRef={formikRef}
//           initialValues={initialValues}
//           validationSchema={validationSchema}
//           onSubmit={handleRazorpay}
//         >
//           {({ isSubmitting, values }) => (
//             <Form className="space-y-4">
//               {/* Name Input */}
//               <div className="grid grid-cols-1 gap-4">
//                 {["fullName"].map((field) => (
//                   <div className="relative" key={field}>
//                     <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                     <Field
//                       name={field}
//                       type="text"
//                       placeholder=" "
//                       className="peer w-full border rounded-sm pl-10 pr-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                     />
//                     <label
//                       className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//           peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//           peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//           ${values[field] ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
//         `}
//                     >
//                       Full Name
//                     </label>
//                     <ErrorMessage
//                       name={field}
//                       component="div"
//                       className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                     />
//                   </div>
//                 ))}
//               </div>

//               {/* Phone */}
//               <div className="relative">
//                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Field
//                   name="phone"
//                   type="text"
//                   placeholder=" "
//                   className="peer w-full border rounded-sm pl-10 pr-3 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                 />
//                 <label
//                   className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//       peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//       ${values.phone ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
//     `}
//                 >
//                   Phone
//                 </label>
//                 <ErrorMessage
//                   name="phone"
//                   component="div"
//                   className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                 />
//               </div>
//               {/** Email Input */}
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                 <Field
//                   name="email"
//                   type="email"
//                   placeholder=" "
//                   className="peer w-full border rounded-sm px-9 py-3 text-sm border-gray-400 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                 />
//                 <label
//                   className={`absolute left-9 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//       peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//       peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//       ${values.email ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}`}
//                 >
//                   Email
//                 </label>

//                 {checkingEmail && (
//                   <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
//                     Checking...
//                   </span>
//                 )}

//                 <ErrorMessage
//                   name="email"
//                   component="div"
//                   className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                 />
//               </div>

//               <h4 className="font-semibold text-lg">Delivery</h4>

//               {/* Address */}
//               <div className="relative w-full">
//                 <Home className="absolute left-3 top-4 text-gray-400 w-4 h-4" />
//                 <Field
//                   as="textarea"
//                   rows={4}
//                   id="line1"
//                   name="line1"
//                   placeholder=" "
//                   className="peer w-full border rounded-sm pl-10 pr-3 py-4 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                 />
//                 <label
//                   htmlFor="line1"
//                   className={`absolute left-10 text-gray-400 text-sm transition-all
//       ${
//         values.line1
//           ? "top-0 text-xs text-blue-600"
//           : "top-2 peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm"
//       }
//       peer-focus:top-0 peer-focus:text-xs
//     `}
//                 >
//                   Address
//                 </label>
//                 <ErrorMessage
//                   name="line1"
//                   component="div"
//                   className="text-xs text-red-500 mt-1 absolute bottom-4 right-2"
//                 />
//               </div>

//               {/* City & Pincode */}
//               <div className="grid grid-cols-1 gap-4">
//                 {["city", "pincode"].map((field) => (
//                   <div className="relative" key={field}>
//                     <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//                     <Field
//                       name={field}
//                       type="text"
//                       placeholder=" "
//                       className="peer w-full border rounded-sm pl-10 pr-3 py-3 border-gray-400 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
//                     />
//                     <label
//                       className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 text-sm transition-all
//           peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
//           peer-focus:top-2 peer-focus:text-xs peer-focus:text-blue-600
//           ${values[field] ? "top-2 text-xs text-blue-600 -translate-y-0" : ""}
//         `}
//                     >
//                       {field === "city" ? "City" : "Pincode"}
//                     </label>
//                     <ErrorMessage
//                       name={field}
//                       component="div"
//                       className="text-xs text-red-500 mt-1 absolute bottom-0 right-2"
//                     />
//                   </div>
//                 ))}
//               </div>
//               {/* Free Delivery Progress */}
//               <div className="mb-0">
//                 <ShippingProgress
//                   totalAmount={totalAmount}
//                   progress={progress}
//                 />
//               </div>

//               {/* Bill Summary */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="bg-gray-100 rounded-xl p-3 mt-0 text-sm shadow-inner"
//               >
//                 <div className="flex justify-between mb-1">
//                   <span>Items ({totalItems})</span>
//                   <span>₹{totalAmount + offerAmount}</span>
//                 </div>
//                 <div className="flex justify-between text-red-500 mb-1">
//                   <span>Discount</span>
//                   <span>-₹{offerAmount}</span>
//                 </div>
//                 <div className="flex justify-between mb-1">
//                   <span>Sub-Total</span>
//                   <span>₹{totalAmount}</span>
//                 </div>
//                 <div className="flex justify-between mb-1">
//                   <span>GST ({GST_RATE}%)</span>
//                   <span>₹{gstAmount.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>🚚 Delivery</span>
//                   <span>
//                     {deliveryCharge === 0 ? (
//                       <span className="text-green-600 font-medium">Free</span>
//                     ) : (
//                       `₹${deliveryCharge}`
//                     )}
//                   </span>
//                 </div>
//                 <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800">
//                   <span>Grand Total</span>
//                   <span className="text-green-700">
//                     ₹{grandTotal.toFixed(2)}
//                   </span>
//                 </div>
//               </motion.div>
//               <PayNowButton
//                 isSubmitting={isSubmitting}
//                 isPlacingOrder={isPlacingOrder}
//               />
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// }

//...................................................................................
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
  getItemPrice,
  handleQuantityChange,
  Shop,
  Items,
  onClose,
  handleRemoveItem,
}) {
  const formikRef = useRef();
  const { cart, backendUrl, client, setCart, setClient, totalAmount } =
    useContext(AppContext);
  const navigate = useNavigate();
  const { shopUsername } = useParams();
  const [ordersToggle, setOrdersToggle] = useState(false);
  const [apiKey, setApiKey] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
  const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;
  const progress = Math.min((totalAmount / FREE_LIMIT) * 100, 100);
  // =====================================
  // 1️⃣ Helper to calculate GST per product
  // =====================================
  const calculateItemGST = (item) => {
    // For Clothing, get values from selectedSize
    const data =
      item.productType === "Clothing" && item.selectedSize
        ? item.selectedSize
        : item;

    const price =
      data.offerPrice != null ? Number(data.offerPrice) : Number(data.price);
    const qty = item.quantity || 1;
    const gstPercent = Number(data.gst) || 0;
    let gstAmount = 0;
    let totalPrice = 0;

    if (data.gstType === "exclusive") {
      gstAmount = (price * gstPercent) / 100;
      totalPrice = (price + gstAmount) * qty;
      gstAmount = gstAmount * qty;
    } else if (data.gstType === "inclusive") {
      gstAmount = (price * gstPercent) / (100 + gstPercent);
      totalPrice = price * qty;
      gstAmount = gstAmount * qty;
    } else {
      totalPrice = price * qty;
    }

    return { gstAmount, totalPrice };
  };


  // =====================================
  // 2️⃣ Cart totals
  // =====================================
  const cartTotals = cart.reduce(
    (acc, item) => {
      const data =
        item.productType === "Clothing" && item.selectedSize
          ? item.selectedSize
          : item;
      const price =
        data.offerPrice != null ? Number(data.offerPrice) : Number(data.price);
      const qty = item.quantity || 1;
      const gstPercent = Number(data.gst) || 0;
      let gstAmount = 0;
      let totalPrice = 0;

      if (data.gstType === "exclusive") {
        gstAmount = (price * gstPercent) / 100;
        totalPrice = (price + gstAmount) * qty;
        gstAmount = gstAmount * qty;
        acc.exclusiveGST += gstAmount;
      } else if (data.gstType === "inclusive") {
        gstAmount = (price * gstPercent) / (100 + gstPercent);
        totalPrice = price * qty;
        gstAmount = gstAmount * qty;
        acc.inclusiveGST += gstAmount;
      } else {
        totalPrice = price * qty;
      }

      acc.totalGST += gstAmount;
      acc.subTotal += totalPrice - gstAmount; // base price without GST
      acc.grandTotal += totalPrice; // total including GST
      acc.totalItems += qty;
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

 const deliveryCharge = (() => {
  // If FREE_LIMIT is not set or zero, always apply DELIVERY_CHARGE
  if (!FREE_LIMIT || FREE_LIMIT <= 0) {
    return DELIVERY_CHARGE;
  }

  // If grandTotal >= free limit, delivery is free
  if (cartTotals.grandTotal >= FREE_LIMIT) {
    return 0;
  }

  // Otherwise, apply delivery charge
  return DELIVERY_CHARGE;
})();


  const finalGrandTotal = cartTotals.grandTotal + deliveryCharge;

  // =====================================
  // 3️⃣ Fetch Razorpay API Key
  // =====================================
  useEffect(() => {
    if (!cart[0]?.shopId) return;
    axios
      .get(`${backendUrl}/api/payment-settings/${cart[0].shopId}`)
      .then((res) => res.data.success && setApiKey(res.data.settings))
      .catch(() => setApiKey(null));
  }, [backendUrl, cart]);

  // =====================================
  // 4️⃣ Formik Setup
  // =====================================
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

  // =====================================
  // 5️⃣ Razorpay Checkout
  // =====================================
  const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
    try {
      const subtotal = cartTotals.subTotal;
      const discount = 0;

      const { data } = await axios.post(
        `${backendUrl}/api/orders/razorpay/create`,
        {
          clientId: client?._id,
          shopId: Shop?._id,
          shopUsername: Shop?.shopUsername,
          items: cart,
          address,
          subTotal: subtotal,
          discount,
          deliveryCharge,
          gst: cartTotals.totalGST,
          grandTotal: finalGrandTotal,
          totalAmount: finalGrandTotal,
          email: client?.email,
          isGuest: !client,
        }
      );

      if (!data.success)
        return toast.error("Failed to create Razorpay order: " + data.message);

      const { razorpayOrder, key } = data;

      const options = {
        key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: Shop?.shopName || "My Online Shop",
        description: "Order Payment",
        handler: async (response) => {
          try {
            const verifyRes = await axios.post(
              `${backendUrl}/api/orders/razorpay/verify`,
              {
                ...response,
                clientId: client?._id,
                shopId: Shop?._id,
                shopUsername: Shop?.shopUsername,
                items: cart,
                address,
                subTotal: subtotal,
                discount,
                deliveryCharge,
                gst: cartTotals.totalGST,
                grandTotal: finalGrandTotal,
                totalAmount: finalGrandTotal,
                email: client?.email,
                isGuest: !client,
              }
            );

            if (verifyRes.data.success) {
              toast.success("✅ Payment successful! Order placed.");
              setshowBillModal(false);
              setCart([]);
              onClose();
              setShowSuccess(true);
              navigate(`/${Shop?.shopUsername}`);
            } else {
              toast.error("❌ Payment verification failed");
            }
          } catch (err) {
            toast.error("⚠️ Payment verification failed");
          }
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error("⚠️ Failed to initiate Razorpay payment");
      console.error(error);
    }
  };

  const handleRazorpay = async (values) => {
    setIsPlacingOrder(true);
    toast.loading("Redirecting to Razorpay...");
    let activeClient = client;

    try {
      // Auto-create guest client
      if (!activeClient) {
        const { data: guestRes } = await axios.post(
          `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
          { ...values, shopId: Shop._id },
          { withCredentials: true }
        );

        if (!guestRes.success)
          throw new Error(guestRes.message || "Guest login failed");

        activeClient = guestRes.client;
        setClient(activeClient);

        if (guestRes.token)
          Cookies.set("clientToken", guestRes.token, {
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
      toast.error(err.message || "Razorpay initiation failed");
    } finally {
      setIsPlacingOrder(false);
      toast.dismiss();
    }
  };
  //   useEffect(() => {
  //     if (!formikRef.current) return;

  //     const email = formikRef.current.values.email;
  //     if (!email) {
  //       setEmailClient(null);
  //       setEmailError(""); // clear error if email field is empty
  //       return;
  //     }

  //     // debounce function
  //     const timeout = setTimeout(async () => {
  //       setCheckingEmail(true);

  //       try {
  //         const { data } = await axios.get(
  //           `${backendUrl}/api/clientAuth/byEmail/${email}`,
  //           { withCredentials: true }
  //         );

  //         if (data.success && data.client) {
  //           setEmailClient(data.client); // store client info
  //           setClient(data.client); // set global client
  //           setEmailError(""); // clear error since user exists
  //           if (data.token) {
  //             Cookies.set("clientToken", data.token, {
  //               expires: 7,
  //               path: "/",
  //               sameSite: "strict",
  //               secure: true,
  //             });
  //           }
  //         } else {
  //           setEmailClient(null); // user not found
  //           setEmailError("User not found with this email"); // 🚨 show error
  //         }
  //       } catch (err) {
  //         console.log(err);
  //         setEmailClient(null);
  //         setEmailError(err.response.data.message); // optional
  //       } finally {
  //         setCheckingEmail(false);
  //       }
  //     }, 500); // 500ms debounce

  //     return () => clearTimeout(timeout); // cleanup previous timeout
  //   }, [formikRef.current?.values.email, loginEmail]);

  // =====================================
  // 6️⃣ JSX
  // =====================================
  console.log(cart)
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
          {/* Main Content */}
          <div className="pt-[10vh] space-y-6">
            {/* Order Summary Toggle */}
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
                    const price = getItemPrice(item);
                    const total = Number(price * item.quantity);
                    return (
                      <motion.div
                        key={`${item._id}-${
                          item.selectedSize?._id || "default"
                        }`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex relative w-full flex-col items-start justify-between mt-4 mb-0 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
                      >
                        <div className="remove absolute right-0 -top-2">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              handleRemoveItem(item._id, item.selectedSize);
                            }}
                          >
                            <GoTrash className="text-md hover:scale-110 transition text-red-500" />
                          </button>
                        </div>
                        <div className="row1 w-[100%] flex justify-between place-items-start">
                          <div className="w-20 h-15 flex-shrink-0 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center place-items-center shadow-sm bg-white-500">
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
                </AnimatePresence>
              </div>
            )}

            {/* Formik Delivery & Payment Form */}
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
{(Shop?.freeDeliveryLimit != null && Shop?.deliveryType != 'free' && Shop?.deliveryPrice !=null) && (
  <div className="mb-0">
    <ShippingProgress
      totalAmount={totalAmount}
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
                    {/* Items Count & Base Total */}
                    <div className="flex justify-between">
                      <span>Items ({cartTotals.totalItems})</span>
                      <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                    </div>

                    {/* Discount (if any) */}
                    <div className="flex justify-between text-red-500">
                      <span>Discount</span>
                      <span>₹0</span>
                    </div>

                    {/* Subtotal */}
                    <div className="flex justify-between font-medium">
                      <span>Subtotal (without GST)</span>
                      <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                    </div>

                    {/* GST Breakdown */}
                    <div className="border-t border-dashed pt-2 space-y-1">
                      {/** Optional: Show inclusive vs exclusive split */}
                      {/* <div className="flex justify-between text-gray-700 text-sm">
                        <span>Inclusive GST</span>
                        <span>₹{cartTotals.inclusiveGST?.toFixed(2) || 0}</span>
                      </div> */}
                      <div className="flex justify-between text-gray-700 text-sm">
                        <span>Exclusive GST</span>
                        <span>₹{cartTotals.exclusiveGST?.toFixed(2) || 0}</span>
                      </div>
                      <div className="flex justify-between font-medium text-gray-800">
                        <span>Total GST</span>
                        <span>₹{cartTotals.exclusiveGST.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Delivery */}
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

                    {/* Grand Total */}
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
