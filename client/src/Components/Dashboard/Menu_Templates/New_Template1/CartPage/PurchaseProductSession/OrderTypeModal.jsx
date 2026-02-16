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
  setCartOpen,
  setShowAddressInput,
  handleRemoveItem,
  Shop,
  Items,
  onClose,
  latestOrder,
  setLatestOrder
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

  const cartTotals = cart.reduce(
    (acc, item) => {
      const activeOption = item.selectedOption || null;

      const mrp = Number(activeOption?.price ?? item.price ?? 0);

      const offerPrice = Number(
        activeOption?.offerPrice ?? item.offerPrice ?? mrp,
      );

      const gstPercent = Number(activeOption?.gst ?? item.gst ?? 0);

      const gstType = activeOption?.gstType ?? item.gstType ?? "exclusive";

      const qty = Number(item.quantity ?? 1);

      const itemMRPTotal = mrp * qty;
      const itemOfferTotal = offerPrice * qty;
      const itemSavings = (mrp - offerPrice) * qty;

      let gstAmount = 0;
      let totalPrice = 0;

      if (gstType === "exclusive") {
        gstAmount = ((offerPrice * gstPercent) / 100) * qty;
        totalPrice = itemOfferTotal + gstAmount;
        acc.exclusiveGST += gstAmount;
      } else if (gstType === "inclusive") {
        gstAmount = ((offerPrice * gstPercent) / (100 + gstPercent)) * qty;
        totalPrice = itemOfferTotal;
        acc.inclusiveGST += gstAmount;
      } else {
        totalPrice = itemOfferTotal;
      }

      acc.totalMRP += itemMRPTotal;
      acc.subTotal += itemOfferTotal;
      acc.totalSavings += itemSavings;
      acc.totalGST += gstAmount;
      acc.totalItems += qty;
      acc.grandTotal += totalPrice;

      return acc;
    },
    {
      totalMRP: 0,
      subTotal: 0,
      totalSavings: 0,
      totalGST: 0,
      grandTotal: 0,
      totalItems: 0,
      inclusiveGST: 0,
      exclusiveGST: 0,
    },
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
    shopUsername: Shop?.shopUsername,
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

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

  // =========================
  // 💳 Razorpay Logic
  // =========================
//   const onRazorpay = async ({ cart, totalAmount, address, client, Shop }) => {
//     try {
//       // setCartOpen(false);

//       const { data } = await axios.post(
//         `${backendUrl}/api/orders/razorpay/create`,
//         {
//           clientId: client?._id,
//           shopId: Shop?._id,
//           shopUsername: Shop?.shopUsername,
//           items: cart,
//           address,
//           subTotal: cartTotals.subTotal,
//           discount: 0,
//           deliveryCharge,
//           gst: cartTotals.totalGST,
//           grandTotal: finalGrandTotal,
//           totalAmount: finalGrandTotal,
//           email: client?.email,
//           isGuest: !client,
//         },
//       );

//       if (!data.success) return toast.error(`❌ ${data.message}`);

//       const { razorpayOrder, key } = data;

//       const options = {
//         key,
//         amount: razorpayOrder.amount,
//         currency: razorpayOrder.currency,
//         order_id: razorpayOrder.id,
//         name: Shop?.shopName || "My Online Shop",
//         description: "Secure Payment for Your Order",
//         prefill: {
//           name: client?.fullName || "Guest User",
//           email: client?.email || "",
//           contact: client?.phone || "",
//         },
//         theme: { color: "#6366f1" },
//       handler: async (response) => {
//   try {
//     const verifyRes = await axios.post(
//       `${backendUrl}/api/orders/razorpay/verify`,
//       {
//         ...response,
//         clientId: client?._id,
//         shopId: Shop?._id,
//         items: cart,
//         address,
//         subTotal: cartTotals.subTotal,
//         gst: cartTotals.totalGST,
//         deliveryCharge,
//         grandTotal: finalGrandTotal,
//         email: client?.email,
//         totalAmount: finalGrandTotal,
//         shopUsername: Shop?.shopUsername,
//       }
//     );

//     if (!verifyRes.data.success) {
//       toast.error("Payment verification failed.");
//       return;
//     }

//     const createdOrder = verifyRes.data.order;

//     // ✅ Only now clear cart
//     setCart([]);

//     // ✅ Store order info for popup
//     setLatestOrder({
//       id: createdOrder._id,
//       total: createdOrder.grandTotal,
//     });
// setCartOpen(false);

//     setShowSuccess(true);

//     setTimeout(() => {
//       onClose?.();
//     }, 1500);

//   } catch (error) {
//     console.error(error);
//     toast.error("Payment verification failed.");
//   }
// },

//         modal: {
//           ondismiss: () => {
//             toast.info("Payment cancelled by user.");
//             setCartOpen(true);
//           },
//         },
//       };
// const isLoaded = await loadRazorpayScript();

// if (!isLoaded) {
//   toast.error("Failed to load payment gateway.");
//   return;
// }

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (err) {
//       console.error(err);
//       toast.error("⚠️ Razorpay payment failed.");
//     }
//   };

const onRazorpay = async ({ cart, address, client, Shop }) => {
  try {
    // 1️⃣ Load Razorpay Script
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      toast.error("Payment gateway failed to load.");
      return;
    }

    // 2️⃣ Create Razorpay Order (pending order created in backend)
    const { data } = await axios.post(
      `${backendUrl}/api/orders`,
      {
        clientId: client?._id,
        shopId: Shop?._id,
        shopUsername: Shop?.shopUsername,
        items: cart, // keep for now (backend create uses it)
        address,
        subTotal: cartTotals.subTotal,
        discount: 0,
        deliveryCharge,
        gst: cartTotals.totalGST,
        grandTotal: finalGrandTotal,
        totalAmount: finalGrandTotal,
        paymentMethod: "razorpay",
        email: client?.email,
        isGuest: !client,
      }
    );

    if (!data.success) {
      toast.error(data.message);
      return;
    }

    const { razorpayOrder, key } = data;

    // 3️⃣ Razorpay Options
    const options = {
      key,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      order_id: razorpayOrder.id,
      name: Shop?.shopName || "Online Store",
      description: "Secure Payment",
      prefill: {
        name: client?.fullName || "",
        email: client?.email || "",
        contact: client?.phone || "",
      },
      theme: { color: "#4f46e5" },

      // 4️⃣ Payment Success Handler
      handler: async (response) => {
        try {
          toast.loading("Verifying payment...");

          const verifyRes = await axios.post(
            `${backendUrl}/api/orders/razorpay/verify`,
            {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }
          );

          toast.dismiss();

          if (!verifyRes.data.success) {
            toast.error("Payment verification failed.");
            return;
          }

          const confirmedOrder = verifyRes.data.order;

          // ✅ Success Flow
          setCart([]);
          setCartOpen(false);

          setLatestOrder({
            id: confirmedOrder._id,
            total: confirmedOrder.grandTotal,
          });

          setShowSuccess(true);

        } catch (error) {
          toast.dismiss();
          toast.error("Payment verification failed.");
        }
      },

      modal: {
        ondismiss: () => {
          toast.info("Payment cancelled.");
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

  } catch (error) {
    console.error(error);
    toast.error("Something went wrong.");
  }
};


  // const handleRazorpay = async (values) => {
  //   setIsPlacingOrder(true);
  //   toast.loading("Redirecting to Razorpay...");
  //   let activeClient = client;
  //   try {
  //     if (!activeClient) {
  //       const { data } = await axios.post(
  //         `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
  //         { ...values, shopId: Shop._id },
  //         { withCredentials: true },
  //       );
  //       if (!data.success) throw new Error(data.message);
  //       activeClient = data.client;
  //       setClient(activeClient);
  //       if (data.token)
  //         Cookies.set("clientToken", data.token, {
  //           expires: 7,
  //           path: "/",
  //           sameSite: "strict",
  //           secure: true,
  //         });
  //     }
  //     await onRazorpay({
  //       cart,
  //       totalAmount: finalGrandTotal,
  //       address: values,
  //       client: activeClient,
  //       Shop,
  //     });
  //   } catch (err) {
  //     toast.error(err.message);
  //   } finally {
  //     toast.dismiss();
  //     setIsPlacingOrder(false);
  //   }
  // };

  // =========================
  // 🧾 JSX
  // =========================
const handleRazorpay = async (values) => {
  if (isPlacingOrder) return; // 🔒 prevent double click

  if (!cart || cart.length === 0) {
    toast.error("Your cart is empty.");
    return;
  }

  if (!Shop?._id) {
    toast.error("Shop information missing.");
    return;
  }

  setIsPlacingOrder(true);

  let activeClient = client;
  const loadingToast = toast.loading("Preparing secure payment...");

  try {
    // 1️⃣ Create guest client if needed
    if (!activeClient) {
      const { data } = await axios.post(
        `${backendUrl}/api/clientAuth/guest/${shopUsername}`,
        { ...values, shopId: Shop._id },
        { withCredentials: true }
      );

      if (!data.success) {
        throw new Error(data.message || "Guest login failed.");
      }

      activeClient = data.client;
      setClient(activeClient);
    }

    // 2️⃣ Close loading toast BEFORE opening Razorpay
    toast.dismiss(loadingToast);

    // 3️⃣ Trigger Razorpay
    await onRazorpay({
      cart,
      address: values,
      client: activeClient,
      Shop,
    });

  } catch (err) {
    toast.dismiss(loadingToast);
    toast.error(err?.message || "Something went wrong.");
  } finally {
    setIsPlacingOrder(false);
  }
};


  return (
    <div className="w-full max-w-xl mx-auto bg-white p-0 space-y-6 min-h-screen">
      {/* Header */}
      <div className="fixed top-0 left-0 w-full max-w-xl mx-auto flex items-center justify-between h-[10vh] px-3 py-2 bg-white z-50 shadow-md">
        <FaArrowLeft
          className="text-gray-500 cursor-pointer"
          onClick={() => setShowAddressInput(false)}
        />
        <h2 className="text-lg font-semibold">Delivery & Payment</h2>
        <IoMdClose
          onClick={() => setCartOpen(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>

      {cart.length > 0 ? (
        <>
          {/* Order Summary */}
          <div className="pt-[10vh] space-y-3">
            <div className="orders flex w-full justify-between place-items-center">
              <p
                className="flex w-full text-sm justify-start gap-3 place-items-center text-green-700 cursor-pointer"
                onClick={() => setOrdersToggle(!ordersToggle)}
              >
                Order Summary{" "}
                {ordersToggle ? (
                  <FaChevronUp className="text-sm" />
                ) : (
                  <FaChevronDown className="text-sm" />
                )}
              </p>
              <div>₹{cartTotals.subTotal?.toFixed(2)}</div>
            </div>

            {ordersToggle && (
              <div className="flex-1">
                <AnimatePresence>
                  {cart.map((item) => {
                    const activeOption = item.selectedOption || null;
                    const imageSourceObject = activeOption || item;

                    let imageSrc = "/placeholder.png";

                    if (imageSourceObject?.ImageType === "Upload_Image") {
                      imageSrc =
                        imageSourceObject?.images?.[0]?.url ||
                        imageSourceObject?.image?.url ||
                        "/placeholder.png";
                    } else if (
                      imageSourceObject?.ImageType === "Paste_Image_Address"
                    ) {
                      imageSrc =
                        imageSourceObject?.ImageAddress?.[0] ||
                        imageSourceObject?.ImageAddress ||
                        "/placeholder.png";
                    } else if (imageSourceObject?.ImageType === "Icon_Link") {
                      imageSrc =
                        imageSourceObject?.IconLink || "/placeholder.png";
                    }

                    const selectedOption = item.selectedOption || null;

                    const price = Number(
                      selectedOption?.offerPrice ??
                        selectedOption?.price ??
                        item.offerPrice ??
                        item.price ??
                        0,
                    );

                    const originalPrice = Number(
                      selectedOption?.price ?? item.price ?? 0,
                    );

                    const total = price * item.quantity;

                    // 🔥 Slice product name (production safe)
                    const productName =
                      item.itemName?.length > 45
                        ? item.itemName.slice(0, 45) + "..."
                        : item.itemName;

                    // 🔥 Variant label builder
                    const variantDetails = [
                      selectedOption?.size,
                      selectedOption?.label,
                      selectedOption?.variantName,
                      selectedOption?.color,
                    ]
                      .filter(Boolean)
                      .join(" • ");

                    const variantData = {
                      Size: selectedOption.size,
                      Color: selectedOption.color,
                      Variant:
                        selectedOption.label || selectedOption.variantName,
                    };
                    const formattedVariants = Object.entries(variantData)
                      .filter(([_, value]) => value)
                      .map(([key, value]) => ({ key, value }));

                    return (
                      <motion.div
                        key={`${item._id}-${selectedOption?._id || "base"}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col w-full mt-4 mb-4 px-3 py-2 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                      >
                        <div className="flex justify-between items-start gap-3">
                          {/* 🖼 Image */}
                          <div className="w-20 h-20 flex-shrink-0 rounded-lg border border-gray-200 bg-white flex items-center justify-center p-1">
                            <img
                              src={imageSrc}
                              alt={item.itemName}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>

                          {/* 📦 Product Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-md font-semibold text-gray-800 truncate line-clamp-1">
                              {productName}
                            </h3>

                            {formattedVariants.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {formattedVariants.map(({ key, value }) => (
                                  <span
                                    key={key}
                                    className="text-xs bg-gray-100 text-gray-700 px-0 py-1 rounded-md"
                                  >
                                    <span className="font-medium">{key}:</span>{" "}
                                    {value}
                                  </span>
                                ))}
                              </div>
                            )}

                            <p className="text-xs text-gray-400 mt-1">
                              {item.productType}
                            </p>

                            {/* 💰 Price display */}
                            <div className="mt-2 flex items-center gap-2">
                              <span className="text-sm font-semibold text-gray-800">
                                ₹{price}
                              </span>

                              {originalPrice > price && (
                                <span className="text-xs text-gray-400 line-through">
                                  ₹{originalPrice}
                                </span>
                              )}
                            </div>

                            {/* Quantity x price */}
                            <p className="text-xs text-gray-500 mt-1">
                              {item.quantity} × ₹{price}
                            </p>
                          </div>

                          {/* 🧮 Total */}
                          {/* <div className="text-sm font-semibold text-indigo-600">
                                       ₹{total}
                                     </div> */}
                        </div>

                        {/* ➕➖ Quantity Controls */}
                        <div className="flex justify-between items-center mt-3">
                          <div className="flex items-center border border-gray-300 rounded-full px-3 py-1 text-sm">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item._id,
                                  item.quantity - 1,
                                  selectedOption,
                                )
                              }
                              className="px-2 text-lg"
                            >
                              −
                            </button>

                            <span className="px-3">{item.quantity}</span>

                            <button
                              onClick={() =>
                                updateQuantity(
                                  item._id,
                                  item.quantity + 1,
                                  selectedOption,
                                )
                              }
                              className="px-2 text-lg"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() =>
                              removeFromCart(item._id, selectedOption)
                            }
                            className="text-red-500 hover:scale-110 transition"
                          >
                            <GoTrash />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Contact Information
              </h3>
              {/* <User className="w-5 h-5 text-gray-600" /> */}
            </div>

            {/* Form */}
            <Formik
              innerRef={formikRef}
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleRazorpay}
            >
              {({ values, isSubmitting }) => (
                <Form className="space-y-6">
                  {/* Name Input */}
                  {/* <div className="grid grid-cols-1 gap-4">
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
                  </div> */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-500" />
                      Full Name
                    </label>

                    <Field
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full border rounded-lg px-3 py-3 outline-none text-sm border-gray-300 focus:border-indigo-500 transition"
                    />

                    <ErrorMessage
                      name="fullName"
                      component="div"
                      className="text-xs text-red-500"
                    />
                  </div>

                  {/* Phone */}
                  {/* <div className="relative">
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
                  </div> */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      Phone Number
                    </label>

                    <Field
                      name="phone"
                      type="text"
                      placeholder="Enter your phone number"
                      className="w-full border rounded-lg px-3 py-3 outline-none text-sm border-gray-300 focus:border-indigo-500 transition"
                    />

                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="text-xs text-red-500"
                    />
                  </div>

                  {/** Email Input */}
                  {/* <div className="relative">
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
                  </div> */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      Email Address
                    </label>

                    <Field
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full border rounded-lg px-3 py-3  outline-none text-sm border-gray-300 focus:border-indigo-500 transition"
                    />

                    {checkingEmail && (
                      <p className="text-xs text-gray-500">
                        Checking email availability...
                      </p>
                    )}

                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-xs text-red-500"
                    />
                  </div>
                  <div className="bg-white rounded-xl p-0 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Home className="w-5 h-5 text-indigo-600" />
                      <h3 className="text-lg font-semibold text-gray-800">
                        Delivery Address
                      </h3>
                    </div>

                    {/* Address */}
                    {/* <div className="relative w-full">
                    <Home className="absolute left-3 top-4 text-gray-400 w-4 h-4" />
                    <Field
                      as="textarea"
                      rows={4}
                      id="line1"
                      name="line1"
                      placeholder=" "
                      className="peer w-full border border-gray-400 rounded-sm pl-10 pr-3 py-4 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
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
                  </div> */}
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Home className="w-4 h-4 text-gray-500" />
                        Full Address
                      </label>

                      <Field
                        as="textarea"
                        rows={3}
                        name="line1"
                        placeholder="House no, Street, Area..."
                        className="w-full border rounded-lg px-3 py-3 outline-none text-sm border-gray-300 focus:border-indigo-500 transition"
                      />

                      <ErrorMessage
                        name="line1"
                        component="div"
                        className="text-xs text-red-500"
                      />
                    </div>

                    {/* City & Pincode */}
                    {/* <div className="grid grid-cols-1 gap-4">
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
                  </div> */}
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">
                          City
                        </label>
                        <Field
                          name="city"
                          type="text"
                          placeholder="Enter city"
                          className="w-full border rounded-lg px-3 py-3 outline-none text-sm border-gray-300 focus:border-indigo-500 transition"
                        />
                        <ErrorMessage
                          name="city"
                          component="div"
                          className="text-xs text-red-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">
                          Pincode
                        </label>
                        <Field
                          name="pincode"
                          type="text"
                          placeholder="Enter pincode"
                          className="w-full border rounded-lg px-3 py-3 outline-none text-sm border-gray-300  focus:border-indigo-500 transition"
                        />
                        <ErrorMessage
                          name="pincode"
                          component="div"
                          className="text-xs text-red-500"
                        />
                      </div>
                    </div>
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
                  {/* <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 rounded-xl p-0 mt-0 text-sm shadow-inner space-y-2"
                  >
                    <div className="flex justify-between">
                      <span>Items ({cartTotals.totalItems})</span>
                      <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-red-500">
                      <span>Discount (%)</span>
                      <span>₹{cartTotals.totalSavings.toFixed(2)}</span>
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
                      <span> Delivery 🚚</span>
                      <span>
                        {deliveryCharge === 0 ? (
                          <span className="text-green-600 font-medium">
                            Free Delivery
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
                  </motion.div> */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl p-2 mt-4 text-sm shadow-sm border border-gray-100 space-y-3"
                  >
                    <h4 className="font-semibold text-gray-800 text-base">
                      Order Summary
                    </h4>

                    {/* MRP */}
                    <div className="flex justify-between text-gray-600">
                      <span>MRP Total</span>
                      <span>₹{cartTotals.totalMRP.toFixed(2)}</span>
                    </div>

                    {/* Discount */}
                    {cartTotals.totalSavings > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount Applied</span>
                        <span>- ₹{cartTotals.totalSavings.toFixed(2)}</span>
                      </div>
                    )}

                    {/* Subtotal */}
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span>₹{cartTotals.subTotal.toFixed(2)}</span>
                    </div>

                    {/* GST */}
                    {cartTotals.totalGST > 0 && (
                      <div className="flex justify-between text-gray-600">
                        <span>GST</span>
                        <span>₹{cartTotals.totalGST.toFixed(2)}</span>
                      </div>
                    )}

                    {/* Delivery */}
                    <div className="flex justify-between text-gray-700">
                      <span>Delivery Charges</span>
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

                    <div className="border-t border-gray-400 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                      <span>Total Payable</span>
                      <span className="text-green-700">
                        ₹{finalGrandTotal.toFixed(2)}
                      </span>
                    </div>

                    {cartTotals.totalSavings > 0 && (
                      <div className="bg-green-50 text-green-700 text-xs p-2 rounded text-center">
                        🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on
                        this order
                      </div>
                    )}
                  </motion.div>

                  <PayNowButton
                    isSubmitting={isSubmitting}
                    isPlacingOrder={isPlacingOrder}
                    finalGrandTotal={finalGrandTotal}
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
          <EmptyCart Items={Items} setCartOpen={setCartOpen} />
        </motion.div>
      )}
    </div>
  );
}
