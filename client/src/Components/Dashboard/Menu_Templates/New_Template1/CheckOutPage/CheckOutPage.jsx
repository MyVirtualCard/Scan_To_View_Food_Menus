import React, { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../../../../../../Context/Global_Context";
import { useNavigate, useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import EmptyCartPage from "./EmptyCartPage";
import WishList from "./WishList";
import { ArrowLeft, ListOrdered } from "lucide-react";
import "./styles/CheckOutPage.scss";
import { Mail, User, Phone, MapPin, Home } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import toast from "react-hot-toast";
import axios from "axios";
import * as Yup from "yup";
import CheckOutForm from "./CheckoutForm";
const CheckOutPage = () => {
  let {
    backendUrl,
    client,
    cart,
    setCart,
    setClient,
    updateQuantity,
    removeFromCart,
    moveToWishlist,
    toggleWishlist,
    isInWishlist,
    fetchWishlist,
  } = useContext(AppContext);
  let navigate = useNavigate();
  const formikRef = useRef();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  let { Shop, Items, Categories } = useOutletContext();
  const [apiKey, setApiKey] = useState(null);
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

  // const onRazorpay = async ({ addressId, contact }) => {
  //   try {
  //     const isLoaded = await loadRazorpayScript();
  //     if (!isLoaded) {
  //       toast.error("Payment gateway failed to load.");
  //       return;
  //     }

  //     const { data } = await axios.post(
  //       `${backendUrl}/api/orders`,
  //       {
  //         shopId: Shop._id,
  //         shopUsername: Shop.shopUsername,
  //         items: cart,
  //         addressId,
  //         subTotal: cartTotals.subTotal,
  //         discount: 0,
  //         deliveryCharge,
  //         gst: cartTotals.totalGST,
  //         grandTotal: finalGrandTotal,
  //         totalAmount: finalGrandTotal,
  //         paymentMethod: "razorpay",
  //         isGuest: !client,
  //         contact,
  //       },
  //       { withCredentials: true },
  //     );

  //     if (!data.success) {
  //       toast.error(data.message);
  //       return;
  //     }

  //     const { razorpayOrder, key } = data;

  //     // 3️⃣ Razorpay Options
  //     const options = {
  //       key,
  //       amount: razorpayOrder.amount,
  //       currency: razorpayOrder.currency,
  //       order_id: razorpayOrder.id,
  //       name: Shop?.shopName || "Online Store",
  //       description: "Secure Payment",
  //       prefill: {
  //         name: contact.fullName,
  //         email: contact.email,
  //         contact: contact.phone,
  //       },
  //       theme: { color: "#4f46e5" },

  //       // 4️⃣ Payment Success Handler
  //       //         handler: async (response) => {
  //       //           try {
  //       //             toast.loading("Verifying payment...");

  //       //             const verifyRes = await axios.post(
  //       //               `${backendUrl}/api/orders/razorpay/verify`,
  //       //               {
  //       //                 razorpay_order_id: response.razorpay_order_id,
  //       //                 razorpay_payment_id: response.razorpay_payment_id,
  //       //                 razorpay_signature: response.razorpay_signature,
  //       //               },
  //       //             );

  //       //             toast.dismiss();

  //       //             if (!verifyRes.data.success) {
  //       //               toast.error("Payment verification failed.");
  //       //               return;
  //       //             }

  //       //             const confirmedOrder = verifyRes.data.order;
  //       // // Resolve base path
  //       // const basePath = Shop?.customDomain
  //       //   ? "/"
  //       //   : `/${Shop?.shopUsername}`;

  //       // navigate(basePath, { replace: true });

  //       //             // ✅ Success Flow
  //       //             setCart([]);
  //       //           } catch (error) {
  //       //             toast.dismiss();
  //       //             toast.error("Payment verification failed.");
  //       //           }
  //       //         },
  //       handler: async (response) => {
  //         try {
  //           const verifyToast = toast.loading("Verifying payment...");

  //           const verifyRes = await axios.post(
  //             `${backendUrl}/api/orders/razorpay/verify`,
  //             {
  //               razorpay_order_id: response.razorpay_order_id,
  //               razorpay_payment_id: response.razorpay_payment_id,
  //               razorpay_signature: response.razorpay_signature,
  //             },
  //             { withCredentials: true },
  //           );

  //           toast.dismiss(verifyToast);

  //           if (!verifyRes.data.success) {
  //             toast.error("Payment verification failed.");
  //             return;
  //           }

  //           setCart([]);
  //           toast.success("Order placed successfully!");

  //           const basePath = Shop?.customDomain
  //             ? "/"
  //             : `/${Shop?.shopUsername}`;

  //           navigate(basePath, { replace: true });
  //         } catch {
  //           toast.error("Payment verification failed.");
  //         }
  //       },
  //       modal: {
  //         ondismiss: () => {
  //           toast.info("Payment cancelled.");
  //         },
  //       },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();
  //   } catch (error) {
  //     console.error(error);
  //     toast.error(error?.response.data?.message ||"Something went wrong.");
  //   }
  // };

  // const onRazorpay = async ({ addressId, contact }) => {
  //   setIsPlacingOrder(true);
  //   try {
  //     if (!cart?.length) {
  //       toast.error("Cart is empty.");
  //       return;
  //     }

  //     const isLoaded = await loadRazorpayScript();
  //     if (!isLoaded) {
  //       toast.error("Payment gateway failed to load.");
  //       return;
  //     }

  //     const createToast = toast.loading("Creating order...");

  //     const { data } = await axios.post(
  //       `${backendUrl}/api/orders/razorpay/create`,
  //       {
  //         shopId: Shop._id,
  //         shopUsername: Shop.shopUsername,
  //         items: cart, // backend will sanitize
  //         addressId,
  //         subTotal: cartTotals.subTotal,
  //         discount: 0,
  //         deliveryCharge,
  //         gst: cartTotals.totalGST,
  //         grandTotal: finalGrandTotal,
  //         totalAmount: finalGrandTotal,
  //         paymentMethod: "razorpay",
  //         isGuest: !client,
  //         contact,
  //       },
  //       { withCredentials: true },
  //     );

  //     toast.dismiss(createToast);

  //     if (!data?.success || !data?.razorpayOrder) {
  //       toast.error(data?.message || "Failed to create order.");
  //       return;
  //     }

  //     const { razorpayOrder, key } = data;

  //     const options = {
  //       key,
  //       amount: razorpayOrder.amount,
  //       currency: razorpayOrder.currency,
  //       order_id: razorpayOrder.id,
  //       name: Shop?.shopName || "Online Store",
  //       description: "Secure Payment",
  //       prefill: {
  //         name: contact?.fullName || "",
  //         email: contact?.email || "",
  //         contact: contact?.phone || "",
  //       },
  //       theme: { color: "#4f46e5" },

  //       handler: async (response) => {
  //         try {
  //           const verifyToast = toast.loading("Verifying payment...");

  //           const verifyRes = await axios.post(
  //             `${backendUrl}/api/orders/razorpay/verify`,
  //             {
  //               razorpay_order_id: response.razorpay_order_id,
  //               razorpay_payment_id: response.razorpay_payment_id,
  //               razorpay_signature: response.razorpay_signature,
  //               shopId: Shop?._id,
  //               items: cart,
  //             },
  //             { withCredentials: true },
  //           );
  //           console.log(verifyRes);

  //           toast.dismiss(verifyToast);

  //           if (!verifyRes.data?.success) {
  //             toast.error("Payment verification failed.");
  //             return;
  //           }

  //           // 🔥 Clear cart ONLY after verification success
  //           setCart([]);

  //           toast.success("Order placed successfully!");

  //           const basePath = Shop?.customDomain
  //             ? "/"
  //             : `/${Shop?.shopUsername}`;

  //           navigate(basePath, { replace: true });
  //         } catch (err) {
  //           toast.error("Payment verification failed.");
  //         } finally {
  //           setIsPlacingOrder(false);
  //         }
  //       },

  //       modal: {
  //         ondismiss: () => {
  //           toast.info("Payment cancelled.");
  //         },
  //       },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();
  //   } catch (error) {
  //     console.error("Razorpay Error:", error);
  //     toast.error(error?.response?.data?.message || "Something went wrong.");
  //   } finally {
  //     setIsPlacingOrder(false);
  //   }
  // };


  const onRazorpay = async ({ addressId, contact }) => {
    if (isPlacingOrder) return;

    if (!cart?.length) {
      toast.error("Cart is empty!");
      return;
    }

    setIsPlacingOrder(true);

    try {
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        toast.error("Payment gateway failed to load.");
        return;
      }

      const createToast = toast.loading("Creating secure payment...");

      // 🔥 STEP 1 — Create Razorpay Order
      const { data } = await axios.post(
        `${backendUrl}/api/orders/razorpay/create`,
        {
          shopId: Shop._id,
          shopUsername: Shop.shopUsername,
          items: cart.map((item) => ({
            productId: item.productId,
            variantId: item.variantId ?? null,
            quantity: item.quantity,
          })),
          addressId: addressId,
          isGuest: !client,
        },
        { withCredentials: true },
      );

      toast.dismiss(createToast);

      if (!data?.success) {
        toast.error(data?.message || "Failed to create order.");
        return;
      }

      const { razorpayOrder, key } = data;

      const rzp = new window.Razorpay({
        key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: Shop?.shopName || "Online Store",
        description: "Secure Payment",
        prefill: {
          name: contact?.fullName || "",
          contact: contact?.phone || "",
        },
        theme: { color: "#4f46e5" },

        handler: async (response) => {
          try {
            const verifyToast = toast.loading("Verifying payment...");

            // 🔥 STEP 2 — Verify (ONLY send payment response)
            const verifyRes = await axios.post(
              `${backendUrl}/api/orders/razorpay/verify`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              { withCredentials: true },
            );

            toast.dismiss(verifyToast);

            if (!verifyRes.data?.success) {
              toast.error("Payment verification failed.");
              return;
            }

            setCart([]);
            toast.success("Order placed successfully!");

            const basePath = Shop?.customDomain
              ? "/"
              : `/${Shop?.shopUsername}`;

            navigate(basePath, { replace: true });
          } catch (err) {
            toast.error("Payment verification failed.");
          }
        },

        modal: {
          ondismiss: () => {
            toast.info("Payment cancelled.");
            setIsPlacingOrder(false);
          },
        },
      });

      rzp.open();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong.");
    } finally {
      setIsPlacingOrder(false);
    }
  };
  const handleRazorpay = async (payload) => {
    if (isPlacingOrder) return;

    if (!cart?.length) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!Shop?._id) {
      toast.error("Shop information missing.");
      return;
    }

    setIsPlacingOrder(true);
    const loadingToast = toast.loading("Preparing secure payment...");

    try {
      await onRazorpay({
        addressId: payload.addressId || null,
        contact: {
          fullName: payload.fullName,
          phone: payload.phone,
          email: payload.email,
        },
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong.");
    } finally {
      toast.dismiss(loadingToast);
      setIsPlacingOrder(false);
    }
  };

  // const deliveryCharge =
  //   !FREE_LIMIT || FREE_LIMIT <= 0
  //     ? DELIVERY_CHARGE
  //     : cartTotals.grandTotal >= FREE_LIMIT
  //       ? 0
  //       : DELIVERY_CHARGE;

  // const finalGrandTotal =
  //   cartTotals.grandTotal + cartTotals.totalGST + deliveryCharge;
  const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const isMainDomain =
    hostname === "onlineshop4u.in" || hostname === "localhost";
  const productsPath = isMainDomain ? `/${Shop?.shopUsername}` : `/`;

  const calculateDeliveryCharge = (cartItems, shop) => {
  let hasFree = false;
  let maxCharge = 0;

  for (const item of cartItems) {
    const v = item;
console.log(v)
    // 🔹 VARIANT OVERRIDE
    if (v.deliveryType === "free") {
      hasFree = true;
      continue;
    }

    if (v.deliveryType === "custom") {
      maxCharge = Math.max(maxCharge, v.deliveryCharge || 0);
      continue;
    }

    // 🔹 SHOP RULE
    if (shop.deliveryType === "free") {
      hasFree = true;
    } else if (shop.deliveryType === "custom") {
      maxCharge = Math.max(maxCharge, shop.deliveryPrice || 0);
    }
  }

  // 🔥 FINAL DECISION
  return hasFree ? 0 : maxCharge;
};
const deliveryCharge = calculateDeliveryCharge(cart, Shop);

const finalGrandTotal =
  cartTotals.subTotal +
  cartTotals.totalGST +
  deliveryCharge;
  return (
    <>
      <div
        className="cart_product w-full max-w-7xl mx-auto sm:my-5 sm:pt-[10vh]
     "
      >
        {/* Cart Items */}
        {cart.length > 0 ? (
          <>
            <div className="back p-2">
              <button
                onClick={() =>
                  navigate(
                    `${productsPath}/view-cart?marketplace=${Shop?.shopName}`,
                  )
                }
                className="flex place-items-center justify-start gap-1"
              >
                <ArrowLeft /> Back
              </button>
            </div>
            <div className="flex flex-col sm:flex-row justify-between gap-4 w-full  min-h-screen relative p-2 ">
              <div className="left flex-8  sm:p-1 pb-4  w-full h-full relative ">
                <CheckOutForm
                  handleRazorpay={handleRazorpay}
                  cartTotals={cartTotals}
                  deliveryCharge={deliveryCharge}
                  finalGrandTotal={finalGrandTotal}
                  isPlacingOrder={isPlacingOrder}
                />
              </div>

              <div className="hidden sm:block right flex-4 sticky top-20 right-0">
                {/* Bill Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-md p-0 mt-0 text-sm shadow-sm border border-gray-100 space-y-3"
                >
                  <h4 className="font-semibold text-gray-800 text-base">
                    Price Details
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
                        <span className="text-green-600 font-medium">Free</span>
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
                      🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on this
                      order
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400 mt-0"
              >
                <EmptyCartPage
                  Items={Items}
                  Categories={Categories}
                  Shop={Shop}
                />
                {/* <WishList Categories={Categories} /> */}
              </motion.div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CheckOutPage;
