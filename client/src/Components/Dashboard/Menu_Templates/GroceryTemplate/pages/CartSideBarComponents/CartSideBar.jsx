// src/components/Cart/CartSideBar.jsx
import React, { useContext, useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import OrderTypeModal from "./PurchaseProductSession/OrderTypeModal"; // or path used above
import FirstCartUI from "./FirstCartUI";
import { AppContext } from "../../../../../../../Context/Global_Context";

const CartSideBar = ({
  Shop,
  setCartOpen,
  Items,
  showSuccess,
  setShowSuccess,
  Categories,
  latestOrder,
  setLatestOrder,
}) => {
  let navigate = useNavigate();
  const { cart, setCart, totalItems, totalAmount, offerAmount } =
    useContext(AppContext);

  const [showAddressInput, setShowAddressInput] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setShowAddressInput(false);
  }, []);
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
      }),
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
          ),
      ),
    );
  };

  // ✅ Get item price
  const getItemPrice = (item) => {
    if (item.finalPrice) return Number(item.finalPrice);
    if (item.productType === "Clothing" && item.selectedSize) {
      const sizeData = item.sizes?.find(
        (s) => s.size === item.selectedSize?.size,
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
        `${it.itemName}${sizeText} x ${it.quantity} = ₹${price * it.quantity}`,
      );
    });
    lines.push("");
    lines.push(`Subtotal: ₹${totalAmount}`);
    lines.push(`GST (${GST_RATE}%): ₹${gstAmount.toFixed(2)}`);
    lines.push(`Grand Total: ₹${grandTotal.toFixed(2)}`);
    lines.push("");
    lines.push(
      `Deliver to: ${address.name}, ${address.phone}, ${address.line1}, ${address.city} - ${address.pincode}`,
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
    setCartOpen(false);
  };

  // Email flow
  const handleEmail = ({ address }) => {
    const subject = encodeURIComponent(
      `Order Enquiry for ${Shop?.shopName || ""}`,
    );
    const body = encodeURIComponent(
      `Order details:\n\n${cart
        .map((it) => `${it.itemName} x ${it.quantity}`)
        .join("\n")}\n\nDeliver to: ${address.name}, ${address.phone}, ${
        address.line1
      }, ${address.city} - ${address.pincode}\n\nTotal: ₹${grandTotal.toFixed(
        2,
      )}`,
    );
    const to = Shop?.email || "";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setCartOpen(false);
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
      setCartOpen(false);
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
      setCartOpen(false);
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
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-white to-gray-50 z-[1000] ">
      {!showAddressInput && (
        <FirstCartUI
          getItemPrice={getItemPrice}
          cart={cart}
          totalAmount={totalAmount}
          // grandTotal={grandTotal.toFixed(2)}
          onClose={() => setShowAddressInput(false)}
          onWhatsApp={onWhatsApp}
          onEmail={onEmail}
          onRazorpay={onRazorpay}
          onStripe={onStripe}
          Shop={Shop}
          totalItems={totalItems}
          setCartOpen={setCartOpen}
          showSuccess={showSuccess}
          setShowSuccess={setShowSuccess}
          gstAmount={gstAmount}
          grandTotal={grandTotal}
          offerAmount={offerAmount}
          handleRemoveItem={handleRemoveItem}
          handleQuantityChange={handleQuantityChange}
          setShowAddressInput={setShowAddressInput}
          Items={Items}
          Categories={Categories}
        />
      )}

      {/* Address + Order Method */}
      {showAddressInput && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="sm:p-2 p-2"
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
            setCartOpen={setCartOpen}
            showSuccess={showSuccess}
            setShowSuccess={setShowSuccess}
            setShowAddressInput={setShowAddressInput}
            getItemPrice={getItemPrice}
            handleQuantityChange={handleQuantityChange}
            gstAmount={gstAmount}
            offerAmount={offerAmount}
            handleRemoveItem={handleRemoveItem}
            Items={Items}
            latestOrder={latestOrder}
            setLatestOrder={setLatestOrder}
          />
          {loading && <div className="text-sm mt-2">Processing...</div>}
        </motion.div>
      )}
    </div>
  );
};

export default CartSideBar;
