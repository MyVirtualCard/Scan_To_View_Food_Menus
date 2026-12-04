// import React, { useContext, useEffect, useRef, useState } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context";
// import { useNavigate, useOutletContext } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { IoMdClose } from "react-icons/io";
// import { GoTrash } from "react-icons/go";
// import EmptyCartPage from "./EmptyCartPage";
// import WishList from "./WishList";
// import { ArrowLeft, ListOrdered } from "lucide-react";
// import "./styles/CheckOutPage.scss";
// import { Mail, User, Phone, MapPin, Home } from "lucide-react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import toast from "react-hot-toast";
// import axios from "axios";
// import * as Yup from "yup";
// import CheckOutForm from "./CheckoutForm";
// const CheckOutPage = () => {
//   let {
//     backendUrl,
//     client,
//     cart,
//     setCart,
//     setClient,
//     updateQuantity,
//     removeFromCart,
//     moveToWishlist,
//     toggleWishlist,
//     isInWishlist,
//     fetchWishlist,
//   } = useContext(AppContext);
//   let navigate = useNavigate();
//   const formikRef = useRef();
//   const [isPlacingOrder, setIsPlacingOrder] = useState(false);
//   let { Shop, Items, Categories } = useOutletContext();
//   const [apiKey, setApiKey] = useState(null);
//   const FREE_LIMIT = Shop?.freeDeliveryLimit || 0;
//   const DELIVERY_CHARGE = Shop?.deliveryPrice || 0;

//   const cartTotals = cart.reduce(
//     (acc, item) => {
//       const activeOption = item.selectedOption || {};

//       const mrp = Number(
//         activeOption.originalPrice ??
//           item.originalPrice ??
//           activeOption.price ??
//           item.price ??
//           0,
//       );

//       const offerPrice = Number(
//         activeOption.offerPrice ??
//           item.offerPrice ??
//           activeOption.price ??
//           item.price ??
//           0,
//       );

//       const gstPercent = Number(activeOption.gst ?? item.gst ?? 0);

//       const gstType = (
//         activeOption.gstType ??
//         item.gstType ??
//         "exclusive"
//       ).toLowerCase();

//       const qty = Number(item.quantity ?? 1);

//       const itemMRPTotal = mrp * qty;
//       const itemOfferTotal = offerPrice * qty;
//       const itemSavings = itemMRPTotal - itemOfferTotal;

//       let gstAmount = 0;
//       let totalPrice = itemOfferTotal;

//       if (gstPercent > 0) {
//         if (gstType === "exclusive") {
//           gstAmount = Number(((itemOfferTotal * gstPercent) / 100).toFixed(2));
//           totalPrice += gstAmount;
//           acc.exclusiveGST += gstAmount;
//         } else if (gstType === "inclusive") {
//           gstAmount = (itemOfferTotal * gstPercent) / (100 + gstPercent);
//           acc.inclusiveGST += gstAmount;
//         }
//       }

//       acc.totalMRP += itemMRPTotal;
//       acc.subTotal += itemOfferTotal;
//       acc.totalSavings += itemSavings;
//       acc.totalGST += gstAmount;
//       acc.totalItems += qty;
//       acc.grandTotal += totalPrice;

//       return acc;
//     },
//     {
//       totalMRP: 0,
//       subTotal: 0,
//       totalSavings: 0,
//       totalGST: 0,
//       grandTotal: 0,
//       totalItems: 0,
//       inclusiveGST: 0,
//       exclusiveGST: 0,
//     },
//   );

//   // =========================
//   // 🔑 FETCH RAZORPAY KEY
//   // =========================
//   useEffect(() => {
//     if (!cart[0]?.shopId) return;
//     axios
//       .get(`${backendUrl}/api/payment-settings/${cart[0].shopId}`)
//       .then((res) => res.data.success && setApiKey(res.data.settings))
//       .catch(() => setApiKey(null));
//   }, [backendUrl, cart]);

//   // =========================
//   // ✅ FORM SETUP
//   // =========================

//   const initialValues = {
//     shopUsername: Shop?.shopUsername,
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

//   const loadRazorpayScript = () => {
//     return new Promise((resolve) => {
//       if (window.Razorpay) return resolve(true);

//       const script = document.createElement("script");
//       script.src = "https://checkout.razorpay.com/v1/checkout.js";
//       script.async = true;

//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);

//       document.body.appendChild(script);
//     });
//   };

//   const onRazorpay = async ({ addressId, contact }) => {
//     if (isPlacingOrder) return;

//     if (!cart?.length) {
//       toast.error("Cart is empty!");
//       return;
//     }

//     setIsPlacingOrder(true);

//     try {
//       const isLoaded = await loadRazorpayScript();
//       if (!isLoaded) {
//         toast.error("Payment gateway failed to load.");
//         return;
//       }

//       const createToast = toast.loading("Creating secure payment...");
//       // 🔥 STEP 1 — Create Razorpay Order
//       const { data } = await axios.post(
//         `${backendUrl}/api/orders/razorpay/create`,
//         {
//           shopId: Shop._id,
//           shopUsername: Shop.shopUsername,
//           items: cart.map((item) => ({
//             productId: item.productId,
//             variantId: item.variantId ?? item.colorId ?? null,
//             quantity: item.quantity,

//             // optional
//             colorId: item.colorId,
//             sizeId: item.sizeId,
//           })),
//           addressId: addressId,
//           isGuest: !client,
//         },
//         { withCredentials: true },
//       );

//       toast.dismiss(createToast);

//       if (!data?.success) {
//         toast.error(data?.message || "Failed to create order.");
//         return;
//       }

//       const { razorpayOrder, key } = data;
//       console.log(data.razorpayOrder);
//       const rzp = new window.Razorpay({
//         key,
//         amount: razorpayOrder.amount,
//         currency: razorpayOrder.currency,
//         order_id: razorpayOrder.id,
//         name: Shop?.shopName || "Online Store",
//         description: "Secure Payment",
//         prefill: {
//           name: contact?.fullName || "",
//           contact: contact?.phone || "",
//         },
//         theme: { color: "#4f46e5" },

//         handler: async (response) => {
//           try {
//             const verifyToast = toast.loading("Verifying payment...");

//             // 🔥 STEP 2 — Verify (ONLY send payment response)
//             const verifyRes = await axios.post(
//               `${backendUrl}/api/orders/razorpay/verify`,
//               {
//                 razorpay_order_id: response.razorpay_order_id,
//                 razorpay_payment_id: response.razorpay_payment_id,
//                 razorpay_signature: response.razorpay_signature,
//               },
//               { withCredentials: true },
//             );

//             toast.dismiss(verifyToast);

//             if (!verifyRes.data?.success) {
//               toast.error("Payment verification failed.");
//               return;
//             }

//             setCart([]);
//             toast.success("Order placed successfully!");

//             const basePath = Shop?.customDomain
//               ? "/"
//               : `/${Shop?.shopUsername}`;

//             navigate(basePath, { replace: true });
//           } catch (err) {
//             toast.error("Payment verification failed.");
//           }
//         },

//         modal: {
//           ondismiss: () => {
//             toast.info("Payment cancelled.");
//             setIsPlacingOrder(false);
//           },
//         },
//       });

//       rzp.open();
//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Something went wrong.");
//     } finally {
//       setIsPlacingOrder(false);
//     }
//   };
//   const handleRazorpay = async (payload) => {
//     if (isPlacingOrder) return;

//     if (!cart?.length) {
//       toast.error("Your cart is empty.");
//       return;
//     }

//     if (!Shop?._id) {
//       toast.error("Shop information missing.");
//       return;
//     }

//     setIsPlacingOrder(true);
//     const loadingToast = toast.loading("Preparing secure payment...");

//     try {
//       await onRazorpay({
//         addressId: payload.addressId || null,
//         contact: {
//           fullName: payload.fullName,
//           phone: payload.phone,
//           email: payload.email,
//         },
//       });
//     } catch (err) {
//       toast.error(err?.response?.data?.message || "Something went wrong.");
//     } finally {
//       toast.dismiss(loadingToast);
//       setIsPlacingOrder(false);
//     }
//   };

//   const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
//   const isMainDomain =
//     hostname === "onlineshop4u.in" || hostname === "localhost";
//   const productsPath = isMainDomain ? `/${Shop?.shopUsername}` : `/`;

//   const calculateDeliveryCharge = (cartItems, shop) => {
//     let hasFree = false;
//     let maxCharge = 0;

//     for (const item of cartItems) {
//       const v = item;
//       // 🔹 VARIANT OVERRIDE
//       if (v.deliveryType === "free") {
//         hasFree = true;
//         continue;
//       }

//       if (v.deliveryType === "custom") {
//         maxCharge = Math.max(maxCharge, v.deliveryCharge || 0);
//         continue;
//       }

//       // 🔹 SHOP RULE
//       if (shop.deliveryType === "free") {
//         hasFree = true;
//       } else if (shop.deliveryType === "custom") {
//         maxCharge = Math.max(maxCharge, shop.deliveryPrice || 0);
//       }
//     }

//     // 🔥 FINAL DECISION
//     return hasFree ? 0 : maxCharge;
//   };

//   const isFreeDelivery =
//     Shop?.freeDeliveryLimit > 0 &&
//     cartTotals.subTotal >= Shop.freeDeliveryLimit;

//   const deliveryCharge = isFreeDelivery ? 0 : Number(Shop?.deliveryPrice || 0);

//   const finalGrandTotal = Number(
//     (cartTotals.subTotal + cartTotals.totalGST + deliveryCharge).toFixed(2),
//   );
//   const freeDeliveryEligible =
//     Shop?.freeDeliveryLimit > 0 &&
//     cartTotals.subTotal >= Shop.freeDeliveryLimit;

//   return (
//     <>
//       <div
//         className="cart_product w-full max-w-7xl mx-auto sm:my-0
//      "
//       >
//         {/* Cart Items */}
//         {cart.length > 0 ? (
//           <>
//             <div className="back p-2">
//               <button
//                 onClick={() =>
//                   navigate(
//                     `${productsPath}/view-cart?marketplace=${Shop?.shopName}`,
//                   )
//                 }
//                 className="flex place-items-center justify-start gap-1"
//               >
//                 <ArrowLeft /> Back
//               </button>
//             </div>
//             <div className="flex flex-col sm:flex-row justify-between gap-4 w-full  min-h-screen relative p-2 ">
//               <div className="left flex-8  sm:p-1 pb-4  w-full h-full relative ">
//                 <CheckOutForm
//                   handleRazorpay={handleRazorpay}
//                   cartTotals={cartTotals}
//                   deliveryCharge={deliveryCharge}
//                   finalGrandTotal={finalGrandTotal}
//                   isPlacingOrder={isPlacingOrder}
//                 />
//               </div>

//               <div className="hidden sm:block right flex-4 sticky top-20 right-0">
//                 {/* Bill Summary */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="bg-white rounded-md p-0 mt-0 text-sm shadow-sm border border-gray-100 space-y-3"
//                 >
//                   <h4 className="font-semibold text-gray-800 text-base">
//                     Price Details
//                   </h4>

//                   {/* MRP */}
//                   <div className="flex justify-between text-gray-600">
//                     <span>MRP Total</span>
//                     <span>₹{cartTotals.totalMRP.toFixed(2)}</span>
//                   </div>

//                   {/* Discount */}
//                   {cartTotals.totalSavings > 0 && (
//                     <div className="flex justify-between text-green-600">
//                       <span>Discount Applied</span>
//                       <span>- ₹{cartTotals.totalSavings.toFixed(2)}</span>
//                     </div>
//                   )}

//                   {/* Subtotal */}
//                   <div className="flex justify-between text-gray-700">
//                     <span>Subtotal</span>
//                     <span>₹{cartTotals.subTotal.toFixed(2)}</span>
//                   </div>

//                   {/* GST */}
//                   {cartTotals.totalGST > 0 && (
//                     <div className="flex justify-between text-gray-600">
//                       <span>GST</span>
//                       <span>₹{cartTotals.totalGST.toFixed(2)}</span>
//                     </div>
//                   )}

//                   {/* Delivery */}
//                   <div className="flex justify-between items-start text-gray-700">
//                     <span>Delivery Charges</span>

//                     <div className="text-right">
//                       {freeDeliveryEligible || deliveryCharge === 0 ? (
//                         <>
//                           <span className="text-green-600 font-semibold">
//                             Free
//                           </span>

//                           {Shop?.freeDeliveryLimit > 0 && (
//                             <div className="text-[10px] text-green-600">
//                               Free delivery unlocked 🎉
//                             </div>
//                           )}
//                         </>
//                       ) : (
//                         <>
//                           <span className="font-medium">₹{deliveryCharge}</span>

//                           {Shop?.freeDeliveryLimit > 0 && (
//                             <div className="text-[10px] text-gray-500">
//                               Add ₹
//                               {Math.max(
//                                 0,
//                                 Shop.freeDeliveryLimit - cartTotals.subTotal,
//                               ).toFixed(0)}{" "}
//                               more for free delivery
//                             </div>
//                           )}
//                         </>
//                       )}
//                     </div>
//                   </div>

//                   <div className="border-t border-gray-400 pt-3 flex justify-between font-bold text-gray-900 text-lg">
//                     <span>Total Payable</span>
//                     <span className="text-green-700">
//                       ₹{finalGrandTotal.toFixed(2)}
//                     </span>
//                   </div>

//                   {cartTotals.totalSavings > 0 && (
//                     <div className="bg-green-50 text-green-700 text-xs p-2 rounded text-center">
//                       🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on this
//                       order
//                     </div>
//                   )}
//                 </motion.div>
//               </div>
//             </div>
//           </>
//         ) : (
//           <>
//             <div className="flex-1">
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className="text-center text-gray-400 mt-0"
//               >
//                 <EmptyCartPage
//                   Items={Items}
//                   Categories={Categories}
//                   Shop={Shop}
//                 />
//                 {/* <WishList Categories={Categories} /> */}
//               </motion.div>
//             </div>
//           </>
//         )}
//       </div>
//     </>
//   );
// };

// export default CheckOutPage;

import React, { useContext, useMemo, useState } from "react";
import { AppContext } from "../../../../../../../Context/Global_Context";
import { useNavigate, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  ShoppingBag,
  Tag,
  Truck,
  Receipt,
  CreditCard,
  CheckCircle2,
  PackageCheck,
  MapPin,
  UserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";

import EmptyCartPage from "./EmptyCartPage";
import CheckOutForm from "./CheckoutForm";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const currency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const CheckOutPage = () => {
  const { backendUrl, client, cart = [], setCart } = useContext(AppContext);

  const navigate = useNavigate();
  const { Shop, Items, Categories } = useOutletContext();

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // ------------------------------------------------
  // Cart calculations
  // ------------------------------------------------

  const cartTotals = useMemo(() => {
    return cart.reduce(
      (acc, item) => {
        const option = item.selectedOption || {};

        const mrp = Number(
          option.originalPrice ??
            item.originalPrice ??
            option.price ??
            item.price ??
            0,
        );

        const offerPrice = Number(
          option.offerPrice ??
            item.offerPrice ??
            option.price ??
            item.price ??
            0,
        );

        const gstPercent = Number(option.gst ?? item.gst ?? 0);

        const gstType = String(
          option.gstType ?? item.gstType ?? "exclusive",
        ).toLowerCase();

        const quantity = Number(item.quantity || 1);

        const itemMRP = mrp * quantity;
        const itemSubtotal = offerPrice * quantity;
        const itemSavings = Math.max(0, itemMRP - itemSubtotal);

        let gstAmount = 0;
        let exclusiveGST = 0;
        let inclusiveGST = 0;

        if (gstPercent > 0) {
          if (gstType === "exclusive") {
            gstAmount = Number(((itemSubtotal * gstPercent) / 100).toFixed(2));
            exclusiveGST = gstAmount;
          } else if (gstType === "inclusive") {
            gstAmount = Number(
              ((itemSubtotal * gstPercent) / (100 + gstPercent)).toFixed(2),
            );
            inclusiveGST = gstAmount;
          }
        }

        acc.totalMRP += itemMRP;
        acc.subTotal += itemSubtotal;
        acc.totalSavings += itemSavings;
        acc.totalGST += gstAmount;
        acc.exclusiveGST += exclusiveGST;
        acc.inclusiveGST += inclusiveGST;
        acc.totalItems += quantity;

        return acc;
      },
      {
        totalMRP: 0,
        subTotal: 0,
        totalSavings: 0,
        totalGST: 0,
        exclusiveGST: 0,
        inclusiveGST: 0,
        totalItems: 0,
      },
    );
  }, [cart]);

  // ------------------------------------------------
  // Delivery calculation
  // ------------------------------------------------

  const freeDeliveryLimit = Number(Shop?.freeDeliveryLimit || 0);
  const shopDeliveryCharge = Number(Shop?.deliveryPrice || 0);

  const freeDeliveryEligible =
    freeDeliveryLimit > 0 && cartTotals.subTotal >= freeDeliveryLimit;

  const deliveryCharge = freeDeliveryEligible ? 0 : shopDeliveryCharge;

  const remainingForFreeDelivery = Math.max(
    0,
    freeDeliveryLimit - cartTotals.subTotal,
  );

  // Inclusive GST is already part of the product price.
  // Only exclusive GST is added to the payable amount.
  const finalGrandTotal = Number(
    (cartTotals.subTotal + cartTotals.exclusiveGST + deliveryCharge).toFixed(2),
  );

  const savingsPercentage =
    cartTotals.totalMRP > 0
      ? Math.round((cartTotals.totalSavings / cartTotals.totalMRP) * 100)
      : 0;

  // ------------------------------------------------
  // Razorpay loader
  // ------------------------------------------------

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // ------------------------------------------------
  // Razorpay payment
  // ------------------------------------------------

  const handleRazorpay = async (payload) => {
    if (isPlacingOrder) return;

    if (!cart.length) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!Shop?._id) {
      toast.error("Shop information is missing.");
      return;
    }

    setIsPlacingOrder(true);

    let paymentOpened = false;

    try {
      const isLoaded = await loadRazorpayScript();

      if (!isLoaded) {
        throw new Error("Payment gateway failed to load.");
      }

      const loadingToast = toast.loading("Creating secure payment...");

      let data;

      try {
        const response = await axios.post(
          `${backendUrl}/api/orders/razorpay/create`,
          {
            shopId: Shop._id,
            shopUsername: Shop.shopUsername,
            items: cart.map((item) => ({
              productId: item.productId,
              variantId: item.variantId ?? item.colorId ?? null,
              quantity: item.quantity,
              colorId: item.colorId,
              sizeId: item.sizeId,
            })),
            addressId: payload.addressId || null,
            isGuest: !client,
          },
          { withCredentials: true },
        );

        data = response.data;
      } finally {
        toast.dismiss(loadingToast);
      }

      if (!data?.success) {
        throw new Error(data?.message || "Failed to create order.");
      }

      const { razorpayOrder, key } = data;

      if (!razorpayOrder?.id || !key) {
        throw new Error("Invalid payment gateway response.");
      }

      const options = {
        key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: Shop?.shopName || "Online Store",
        description: "Secure Order Payment",

        prefill: {
          name: payload.fullName || "",
          email: payload.email || "",
          contact: payload.phone || "",
        },

        theme: {
          color: "#63854a",
        },

        handler: async (response) => {
          const verifyToast = toast.loading("Verifying payment...");

          try {
            const verifyRes = await axios.post(
              `${backendUrl}/api/orders/razorpay/verify`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              { withCredentials: true },
            );

            if (!verifyRes.data?.success) {
              throw new Error("Payment verification failed.");
            }

            setCart([]);
            toast.success("Order placed successfully!");

            const hostname = window.location.hostname
              .replace(/^www\./, "")
              .toLowerCase();

            const isMainDomain =
              hostname === "onlineshop4u.in" ||
              hostname === "localhost" ||
              hostname === "127.0.0.1";

            const basePath = isMainDomain ? `/${Shop.shopUsername}` : "/";

            navigate(basePath, { replace: true });
          } catch (error) {
            toast.error(
              error?.response?.data?.message ||
                error.message ||
                "Payment verification failed.",
            );
          } finally {
            toast.dismiss(verifyToast);
            setIsPlacingOrder(false);
          }
        },

        modal: {
          ondismiss: () => {
            toast.info("Payment cancelled.");
            setIsPlacingOrder(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      paymentOpened = true;
      razorpay.open();
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Something went wrong.",
      );
    } finally {
      if (!paymentOpened) {
        setIsPlacingOrder(false);
      }
    }
  };

  // ------------------------------------------------
  // Navigation
  // ------------------------------------------------

  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();

  const isMainDomain =
    hostname === "onlineshop4u.in" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1";

  const productsPath = isMainDomain ? `/${Shop?.shopUsername || ""}` : "";

  // ------------------------------------------------
  // Order Summary
  // ------------------------------------------------

  const OrderSummary = ({ compact = false }) => (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            Order Summary
          </h3>
          <p className="mt-1 text-[11px] text-slate-500">
            {cartTotals.totalItems} items in your cart
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4e8] text-[#63854a]">
          <ShoppingBag size={19} />
        </div>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        {/* Items preview */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600">
            Items total
          </span>
          <span className="text-xs font-bold text-slate-800">
            {cartTotals.totalItems}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">MRP total</span>
          <span className="font-medium text-slate-700">
            {currency(cartTotals.totalMRP)}
          </span>
        </div>

        {cartTotals.totalSavings > 0 && (
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <Tag size={13} />
              Product discount
            </span>
            <span className="font-bold text-emerald-700">
              - {currency(cartTotals.totalSavings)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Subtotal</span>
          <span className="font-semibold text-slate-800">
            {currency(cartTotals.subTotal)}
          </span>
        </div>

        {cartTotals.exclusiveGST > 0 && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">GST (additional)</span>
            <span className="font-medium text-slate-700">
              {currency(cartTotals.exclusiveGST)}
            </span>
          </div>
        )}

        {cartTotals.inclusiveGST > 0 && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">GST (included in prices)</span>
            <span className="font-medium text-slate-700">
              {currency(cartTotals.inclusiveGST)}
            </span>
          </div>
        )}

        {/* Delivery */}
        <div className="flex items-start justify-between gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-slate-500">
            <Truck size={14} />
            Delivery charges
          </span>

          {deliveryCharge === 0 ? (
            <span className="font-bold text-emerald-600">FREE</span>
          ) : (
            <span className="font-semibold text-slate-800">
              {currency(deliveryCharge)}
            </span>
          )}
        </div>

        {/* Free delivery progress */}
        {freeDeliveryLimit > 0 && !freeDeliveryEligible && (
          <div className="rounded-xl bg-[#f3f7ef] p-3">
            <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-[#63854a]">
              <span>Add more for free delivery</span>
              <span>{currency(remainingForFreeDelivery)}</span>
            </div>

            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#dce8d2]">
              <div
                className="h-full rounded-full bg-[#63854a] transition-all"
                style={{
                  width: `${Math.min(
                    (cartTotals.subTotal / freeDeliveryLimit) * 100,
                    100,
                  )}%`,
                }}
              />
            </div>
          </div>
        )}

        {freeDeliveryEligible && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 size={15} />
            Free delivery unlocked!
          </div>
        )}

        {/* Final amount */}
        <div className="border-t border-dashed border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-slate-900">
              Total payable
            </span>
            <span className="text-xl font-black tracking-tight text-[#63854a]">
              {currency(finalGrandTotal)}
            </span>
          </div>

          {cartTotals.totalSavings > 0 && (
            <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-center text-[11px] font-bold text-emerald-700">
              <PackageCheck size={15} />
              You're saving {currency(cartTotals.totalSavings)}
              {savingsPercentage > 0 && ` (${savingsPercentage}%)`}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ------------------------------------------------
  // Empty Cart
  // ------------------------------------------------

  if (!cart.length) {
    return (
      <div className="min-h-screen bg-[#f7f9f6]">
        <EmptyCartPage Items={Items} Categories={Categories} Shop={Shop} />
      </div>
    );
  }

  // ------------------------------------------------
  // Main UI
  // ------------------------------------------------

  return (
    <div className="min-h-screen w-full bg-[#f7f9f6] pb-10">
      <div className="mx-auto max-w-[1350px] px-1 py-2 sm:px-6 sm:py-2 lg:px-2">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              navigate(
                `${productsPath}/view-cart?marketplace=${encodeURIComponent(
                  Shop?.shopName || "",
                )}`,
              )
            }
            className="group flex items-center gap-2 rounded-xl border border-slate-400 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-[#63854a] hover:text-[#63854a]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to cart
          </button>

          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
            <ShieldCheck size={15} className="text-emerald-600" />
            <span className="text-[10px] font-bold text-emerald-700">
              Secure checkout
            </span>
          </div>
        </div>

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#63854a] text-white shadow-sm">
              <LockKeyhole size={19} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                Checkout
              </h1>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Complete your details and place your order
              </p>
            </div>
          </div>
        </motion.div>
        {/* Checkout Progress */}
        <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:mb-6 sm:p-4">
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Step 1 - Cart Completed */}
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#63854a] text-white shadow-sm shadow-[#63854a]/20">
                <CheckCircle2 size={17} />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-800 sm:text-sm">
                  Cart
                </p>
                <p className="hidden text-[10px] text-slate-400 sm:block">
                  Items selected
                </p>
              </div>
            </div>

            {/* Progress Line */}
            <div className="relative h-1 min-w-5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-y-0 left-0 rounded-full bg-[#63854a]"
              />
            </div>

            {/* Step 2 - Combined Checkout */}
            <div className="flex min-w-0 shrink-0 items-center gap-2.5">
              <motion.div
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#63854a] text-white shadow-md shadow-[#63854a]/20"
              >
                <span className="text-xs font-extrabold">2</span>

                <span className="absolute inset-0 animate-ping rounded-full border border-[#63854a]/30 opacity-40" />
              </motion.div>

              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-[#63854a] sm:text-sm">
                  Checkout
                </p>

                <p className="hidden text-[10px] text-slate-400 sm:block">
                  Details & payment
                </p>
              </div>
            </div>
          </div>

          {/* Combined checkout details */}
          <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 sm:mt-4">
            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#63854a]/[0.07] px-2 py-2">
              <UserRound size={13} className="shrink-0 text-[#63854a]" />
              <span className="truncate text-[10px] font-semibold text-slate-600">
                Contact
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#63854a]/[0.07] px-2 py-2">
              <MapPin size={13} className="shrink-0 text-[#63854a]" />
              <span className="truncate text-[10px] font-semibold text-slate-600">
                Delivery
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#63854a]/[0.07] px-2 py-2">
              <LockKeyhole size={13} className="shrink-0 text-[#63854a]" />
              <span className="truncate text-[10px] font-semibold text-slate-600">
                Payment
              </span>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-7">
          {/* LEFT: Checkout Form */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-w-0"
          >
            <div className="mb-4 flex items-center gap-2">
              <Receipt size={17} className="text-[#63854a]" />
              <h2 className="text-sm font-extrabold text-slate-900">
                Delivery & Contact Details
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 shadow-sm sm:p-2 lg:p-6">
              <CheckOutForm
                handleRazorpay={handleRazorpay}
                cartTotals={cartTotals}
                deliveryCharge={deliveryCharge}
                finalGrandTotal={finalGrandTotal}
                isPlacingOrder={isPlacingOrder}
              />
            </div>
          </motion.section>

          {/* RIGHT: Order Summary */}
          <aside className="min-w-0 hidden lg:sticky lg:top-24 sm:block">
            <div className="mb-4 flex items-center gap-2">
              <ShoppingBag size={17} className="text-[#63854a]" />
              <h2 className="text-sm font-extrabold text-slate-900">
                Your Order
              </h2>
            </div>

            <OrderSummary />

            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2">
                <Truck size={17} className="text-[#63854a]" />
                <p className="text-xs font-bold text-slate-800">
                  Delivery information
                </p>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-500">
                Your order will be delivered to the address provided during
                checkout. Please verify your contact details before proceeding.
              </p>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <div className="mt-1 border-t border-slate-200 pt-1 text-center">
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
            <LockKeyhole size={12} />
            Your checkout information is securely processed.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOutPage;
