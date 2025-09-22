// import React, { useContext } from "react";
// import { IoMdClose } from "react-icons/io";
// import { FcFullTrash } from "react-icons/fc";
// import { FaArrowLeft, FaWhatsapp, FaEnvelope } from "react-icons/fa";
// import { PiContactlessPayment } from "react-icons/pi";
// import { AppContext } from "../../../../../../Context/Global_Context";
// import { motion, AnimatePresence } from "framer-motion";
// import { GoTrash } from "react-icons/go";

// import { useNavigate } from "react-router-dom";
// import EmptyCart from "./EmptyCart";
// import { Trash } from "lucide-react";
// import OrderTypeModal from "./PurchaseProductSession/OrderTypeModal";
// import CheckoutOptions from "./PurchaseProductSession/OrderTypeModal";

// const CartSideBar = ({
//   Shop,
//   setShowAddressInput,
//   showAddressInput,
//   setshowBillModal,
//   Items
// }) => {
//   let navigate = useNavigate();
//   const { cart, setCart, totalItems, totalAmount, offerAmount } =
//     useContext(AppContext);

//   const GST_RATE = Number(Shop?.gst || 0);
//   const gstAmount = Number((GST_RATE / 100) * totalAmount);
//   const grandTotal = Number(totalAmount + gstAmount);

//   // ✅ Update quantity
//   const handleQuantityChange = (id, selectedSize, action) => {
//     setCart((prev) =>
//       prev.map((item) => {
//         if (
//           item._id === id &&
//           (item.productType === "Clothing"
//             ? item.selectedSize?._id === selectedSize?._id
//             : true)
//         ) {
//           const newQty =
//             action === "inc" ? item.quantity + 1 : item.quantity - 1;
//           return { ...item, quantity: Math.max(newQty, 1) };
//         }
//         return item;
//       })
//     );
//   };

//   // ✅ Remove item
//   const handleRemoveItem = (id, selectedSize) => {
//     setCart((prev) =>
//       prev.filter(
//         (i) =>
//           !(
//             i._id === id &&
//             (i.productType === "Clothing"
//               ? i.selectedSize?._id === selectedSize?._id
//               : true)
//           )
//       )
//     );
//   };

//   // ✅ Get item price
//   const getItemPrice = (item) => {
//     if (item.finalPrice) return Number(item.finalPrice);
//     if (item.productType === "Clothing" && item.selectedSize) {
//       const sizeData = item.sizes?.find(
//         (s) => s.size === item.selectedSize?.size
//       );
//       if (sizeData) return Number(sizeData.offerPrice ?? sizeData.price);
//     }
//     return Number(item.offerPrice ?? item.price ?? 0);
//   };

//   return (
//     <div className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50  rounded-xl shadow-lg">
//       {/* Header */}
//       <div className="flex items-center justify-between px-1 py-4 border-b border-gray-300 bg-white rounded-t-xl">
//         <h4 className="font-semibold text-lg text-gray-800">🛒 My Cart</h4>
//         <IoMdClose
//           onClick={() => setshowBillModal(false)}
//           className="cursor-pointer text-gray-500 hover:text-red-500 transition"
//           size={22}
//         />
//       </div>
//     {/* Cart Items */}
//       {!showAddressInput && (
//         <div className="flex-1 overflow-y-auto py-2">
//           <AnimatePresence>
//             {cart.length > 0 ? (
//               <>
//                 {cart.map((item) => {
//                   const price = getItemPrice(item);
//                   const total = Number(price * item.quantity);

//                   return (
//                     <motion.div
//                       key={`${item._id}-${item.selectedSize?._id || "default"}`}
//                       initial={{ opacity: 0, y: 15 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, scale: 0.9 }}
//                       className="flex items-start justify-between mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
//                     >
//                       {/* Image */}
//                       <div className="w-20 h-20 flex-shrink-0 rounded-xs overflow-hidden border border-gray-200">
//                         {item.ImageType === "Upload_Image" && item?.image?.url && (
//                           <img
//                             src={item.image.url}
//                             className="w-full h-full object-cover"
//                             alt={item.itemName}
//                           />
//                         )}
//                         {item.ImageType === "Paste_Image_Address" && item?.ImageAddress && (
//                           <img
//                             src={item.ImageAddress}
//                             className="w-full h-full object-cover"
//                             alt={item.itemName}
//                           />
//                         )}
//                         {item.ImageType === "Icon_Link" && item?.IconLink && (
//                           <img
//                             src={item.IconLink}
//                             className="w-full h-full object-cover"
//                             alt={item.itemName}
//                           />
//                         )}
//                       </div>

//                       {/* Info */}
//                       <div className="flex-1 ml-2">
//                         <h3 className="text-md font-semibold text-gray-800">
//                           {item.itemName}{" "}
//                           <span className="text-[#80AB5E]">
//   {item.productType === "Clothing" && item.selectedSize
//                             ? `(${item.selectedSize.size})`
//                             : ""}
//                           </span>

//                         </h3>
//                         <p className="text-xs text-gray-500">{item.categoryName}</p>
//                         <p className="font-medium text-[#80AB5E] pt-1">
//                           ₹{price} × {item.quantity} = ₹{total}
//                         </p>
//                       </div>

//                       {/* Actions */}
//                       <div className="flex flex-col items-end">
//                         <button
//                           onClick={(e) => {
//                             e.preventDefault();
//                             handleRemoveItem(item._id, item.selectedSize);
//                           }}
//                         >
//                           <GoTrash className="text-2xl hover:scale-110 transition text-red-500" />
//                         </button>
//                         <div className="flex items-center mt-2 bg-[#80AB5E] rounded-xs text-white text-sm overflow-hidden shadow">
//                           <button
//                             disabled={item.quantity <= 1}
//                             onClick={() =>
//                               handleQuantityChange(item._id, item.selectedSize, "dec")
//                             }
//                             className="px-2 py-1 hover:bg-red-500 disabled:opacity-90"
//                           >
//                             −
//                           </button>
//                           <span className="px-2">{item.quantity}</span>
//                           <button
//                             onClick={() =>
//                               handleQuantityChange(item._id, item.selectedSize, "inc")
//                             }
//                             className="px-2 py-1 hover:bg-green-700"
//                           >
//                             +
//                           </button>
//                         </div>
//                       </div>
//                     </motion.div>
//                   );
//                 })}

//                 {/* Bill Summary */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="bg-gray-100 rounded-xl p-4 mt-10 text-sm shadow-inner"
//                 >
//                   <div className="flex justify-between mb-1">
//                     <span>Items ({totalItems})</span>
//                     <span>₹{totalAmount + offerAmount}</span>
//                   </div>
//                   <div className="flex justify-between text-red-500 mb-1">
//                     <span>Discount</span>
//                     <span>-₹{offerAmount}</span>
//                   </div>
//                   <div className="flex justify-between mb-1">
//                     <span>Sub-Total</span>
//                     <span>₹{totalAmount}</span>
//                   </div>
//                   <div className="flex justify-between mb-1">
//                     <span>GST ({Shop?.gst}%)</span>
//                     <span>₹{gstAmount.toFixed(2)}</span>
//                   </div>
//                   <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800">
//                     <span>Grand Total</span>
//                     <span className="text-green-700">₹{grandTotal.toFixed(2)}</span>
//                   </div>
//                 </motion.div>
//               </>
//             ) : (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className="text-center text-gray-400 mt-0"
//               >
//                 <EmptyCart Items={Items} setshowBillModal={setshowBillModal} />
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       )}

//       {/* Sticky Footer */}
//       {!showAddressInput && cart.length > 0 && (
//         <motion.div
//           initial={{ y: 100 }}
//           animate={{ y: 0 }}
//           className="sticky bottom-0 w-full bg-gradient-to-r from-[#80AB5E] to-green-500 text-white px-5 py-2 flex items-center justify-between rounded-t-xl shadow-lg"
//         >
//           <div>

//             <p className="text-sm opacity-90">Total</p>
//               <p className="font-medium text-md">₹{grandTotal.toFixed(2)}</p>
//           </div>
//           <button
//             type="button"
//             onClick={() => setShowAddressInput(true)}
//             className="bg-white text-[#80AB5E] px-4 py-1 rounded-xs font-semibold shadow hover:shadow-md transition"
//           >
//             Proceed →
//           </button>
//         </motion.div>
//       )}

//       {/* Address + Order Method */}
//       {showAddressInput && (
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="p-5"
//         >

//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default CartSideBar;

//..................................

// src/components/Cart/CartSideBar.jsx
import React, { useContext, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";
import { AppContext } from "../../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import EmptyCart from "./EmptyCart";
import OrderTypeModal from "./PurchaseProductSession/OrderTypeModal"; // or path used above

const CartSideBar = ({ Shop, setshowBillModal, Items,showSuccess,setShowSuccess }) => {
  let navigate = useNavigate();
  const { cart, setCart, totalItems, totalAmount, offerAmount } =
    useContext(AppContext);

  const [showAddressInput, setShowAddressInput] = useState(false);
  const [loading, setLoading] = useState(false);

  const GST_RATE = Number(Shop?.gst || 0);
  const gstAmount = Number((GST_RATE / 100) * totalAmount);
  const grandTotal = Number(totalAmount + gstAmount);
  // ✅ Update quantity
  const handleQuantityChange = (id, selectedSize, action) => {
    setCart((prev) =>
      prev.map((item) => {
        if (
          item._id === id &&
          (item.productType === "Clothing"
            ? item.selectedSize?._id === selectedSize?._id
            : true)
        ) {
          const newQty =
            action === "inc" ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: Math.max(newQty, 1) };
        }
        return item;
      })
    );
  };

  // ✅ Remove item
  const handleRemoveItem = (id, selectedSize) => {
    setCart((prev) =>
      prev.filter(
        (i) =>
          !(
            i._id === id &&
            (i.productType === "Clothing"
              ? i.selectedSize?._id === selectedSize?._id
              : true)
          )
      )
    );
  };

  // ✅ Get item price
  const getItemPrice = (item) => {
    if (item.finalPrice) return Number(item.finalPrice);
    if (item.productType === "Clothing" && item.selectedSize) {
      const sizeData = item.sizes?.find(
        (s) => s.size === item.selectedSize?.size
      );
      if (sizeData) return Number(sizeData.offerPrice ?? sizeData.price);
    }
    return Number(item.offerPrice ?? item.price ?? 0);
  };

  // Helper: build order summary text for WhatsApp
  const buildWhatsAppText = (address) => {
    const lines = [];
    lines.push(`Order from ${Shop?.shopName || "Shop"}`);
    lines.push("");
    cart.forEach((it) => {
      const sizeText =
        it.productType === "Clothing" && it.selectedSize
          ? ` (${it.selectedSize.size})`
          : "";
      const price = getItemPrice(it);
      lines.push(
        `${it.itemName}${sizeText} x ${it.quantity} = ₹${price * it.quantity}`
      );
    });
    lines.push("");
    lines.push(`Subtotal: ₹${totalAmount}`);
    lines.push(`GST (${GST_RATE}%): ₹${gstAmount.toFixed(2)}`);
    lines.push(`Grand Total: ₹${grandTotal.toFixed(2)}`);
    lines.push("");
    lines.push(
      `Deliver to: ${address.name}, ${address.phone}, ${address.line1}, ${address.city} - ${address.pincode}`
    );
    return encodeURIComponent(lines.join("\n"));
  };

  // WhatsApp flow
  const handleWhatsApp = ({ address }) => {
    const text = buildWhatsAppText(address);
    // shop phone number if you have it - fallback to generic
    const phone = Shop?.whatsAppNumber || ""; // include country code without +
    const url = phone
      ? `https://wa.me/${phone}?text=${text}`
      : `https://wa.me/?text=${text}`;
    window.open(url, "_blank");
    setshowBillModal(false);
  };

  // Email flow
  const handleEmail = ({ address }) => {
    const subject = encodeURIComponent(
      `Order Enquiry for ${Shop?.shopName || ""}`
    );
    const body = encodeURIComponent(
      `Order details:\n\n${cart
        .map((it) => `${it.itemName} x ${it.quantity}`)
        .join("\n")}\n\nDeliver to: ${address.name}, ${address.phone}, ${
        address.line1
      }, ${address.city} - ${address.pincode}\n\nTotal: ₹${grandTotal.toFixed(
        2
      )}`
    );
    const to = Shop?.email || "";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setshowBillModal(false);
  };

  // Razorpay flow: call backend to create order, then open Razorpay checkout
  const handleRazorpay = async ({ address }) => {
    try {
      setLoading(true);
      const res = await fetch("/api/checkout/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cart,
          amount: Math.round(grandTotal * 100), // paise
          address,
          shopId: Shop?._id,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Razorpay init failed");

      // open razorpay using returned payload from server
      const options = {
        key: data.key, // razorpay key id (from server)
        amount: data.order.amount,
        currency: data.order.currency,
        name: Shop?.shopName || "Shop",
        description: `Order #${data.order.id}`,
        order_id: data.order.id,
        handler: function (response) {
          // success - you should verify payment on server
          // optionally call /api/checkout/razorpay/verify with response
          window.location.href = `/order/success?orderId=${data.order.id}`;
        },
        prefill: {
          name: address.name,
          contact: address.phone,
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setshowBillModal(false);
    } catch (err) {
      console.error(err);
      alert("Payment failed: " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  };

  // Stripe flow: create a Checkout Session server-side, then redirect
  const handleStripe = async ({ address }) => {
    try {
      setLoading(true);
      const res = await fetch("/api/checkout/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cart,
          amount: Math.round(grandTotal * 100), // in paise/cents depending on currency
          address,
          shopId: Shop?._id,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Stripe init failed");

      // data.session.url should contain Stripe Checkout redirect URL
      window.location.href = data.sessionUrl || data.url || "/";
      setshowBillModal(false);
    } catch (err) {
      console.error(err);
      alert("Stripe payment failed: " + (err.message || ""));
    } finally {
      setLoading(false);
    }
  };

  // pass to OrderTypeModal
  const onWhatsApp = (payload) => handleWhatsApp(payload);
  const onEmail = (payload) => handleEmail(payload);
  const onRazorpay = (payload) => handleRazorpay(payload);
  const onStripe = (payload) => handleStripe(payload);

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50  z-1000">
      {/* Header */}
      <div className="flex items-center place-items-center justify-between h-[10vh] border-b border-gray-300   bg-white px-2">
        {showAddressInput ? (
          <h4 className="font-semibold text-lg text-gray-800">
            Delivery & Payment
          </h4>
        ) : (
          <h4 className="font-semibold text-lg text-gray-800">🛒 My Cart</h4>
        )}
        <IoMdClose
          onClick={() => setshowBillModal(false)}
          className="cursor-pointer text-gray-500 hover:text-red-500 transition"
          size={22}
        />
      </div>

      {/* Cart Items (same as your earlier code) */}
      {!showAddressInput && (
        <div className="flex-1 overflow-y-auto py-2">
          <AnimatePresence>
            {cart.length > 0 ? (
              <>
                {cart.map((item) => {
                  const price = getItemPrice(item);
                  const total = Number(price * item.quantity);

                  return (
                    <motion.div
                      key={`${item._id}-${item.selectedSize?._id || "default"}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-start justify-between mb-4 px-2 py-1 bg-white rounded-xl shadow hover:shadow-md transition"
                    >
                      {/* Image */}
                      <div className="w-20 h-20 flex-shrink-0 rounded-xs overflow-hidden border border-gray-200">
                        {item.ImageType === "Upload_Image" &&
                          item?.image?.url && (
                            <img
                              src={item.image.url}
                              className="w-full h-full object-cover"
                              alt={item.itemName}
                            />
                          )}
                        {item.ImageType === "Paste_Image_Address" &&
                          item?.ImageAddress && (
                            <img
                              src={item.ImageAddress}
                              className="w-full h-full object-cover"
                              alt={item.itemName}
                            />
                          )}
                        {item.ImageType === "Icon_Link" && item?.IconLink && (
                          <img
                            src={item.IconLink}
                            className="w-full h-full object-cover"
                            alt={item.itemName}
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 ml-2">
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
                          {item.categoryName}
                        </p>
                        <p className="font-medium text-[#80AB5E] pt-1">
                          ₹{price} × {item.quantity} = ₹{total}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-end">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleRemoveItem(item._id, item.selectedSize);
                          }}
                        >
                          <GoTrash className="text-2xl hover:scale-110 transition text-red-500" />
                        </button>
                        <div className="flex items-center mt-2 bg-[#80AB5E] rounded-xs text-white text-sm overflow-hidden shadow">
                          <button
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              handleQuantityChange(
                                item._id,
                                item.selectedSize,
                                "dec"
                              )
                            }
                            className="px-2 py-1 hover:bg-red-500 disabled:opacity-90"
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
                            className="px-2 py-1 hover:bg-green-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Bill Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-100 rounded-xl p-4 mt-10 text-sm shadow-inner"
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
                    <span>GST ({Shop?.gst}%)</span>
                    <span>₹{gstAmount.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-dashed mt-2 pt-2 flex justify-between font-bold text-gray-800">
                    <span>Grand Total</span>
                    <span className="text-green-700">
                      ₹{grandTotal.toFixed(2)}
                    </span>
                  </div>
                </motion.div>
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

      {/* Sticky Footer */}
      {!showAddressInput && cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="sticky bottom-0 w-full bg-gradient-to-r from-[#80AB5E] to-green-500 text-white px-5 py-2 flex items-center justify-between rounded-t-xl shadow-lg"
        >
          <div>
            <p className="text-sm opacity-90">Total</p>
            <p className="font-medium text-md">₹{grandTotal.toFixed(2)}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddressInput(true)}
            className="bg-white text-[#80AB5E] px-4 py-1 rounded-xs font-semibold shadow hover:shadow-md transition"
          >
            Proceed →
          </button>
        </motion.div>
      )}

      {/* Address + Order Method */}
      {showAddressInput && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5"
        >
          <OrderTypeModal
            cart={cart}
            totalAmount={totalAmount}
            grandTotal={grandTotal.toFixed(2)}
            onClose={() => setShowAddressInput(false)}
            onWhatsApp={onWhatsApp}
            onEmail={onEmail}
            onRazorpay={onRazorpay}
            onStripe={onStripe}
            Shop={Shop}
            totalItems={totalItems}
            setshowBillModal={setshowBillModal}
              showSuccess={showSuccess} setShowSuccess={setShowSuccess}

          />
          {loading && <div className="text-sm mt-2">Processing...</div>}
        </motion.div>
      )}
    </div>
  );
};

export default CartSideBar;
