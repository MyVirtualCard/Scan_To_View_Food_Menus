import React, { useContext } from "react";
import { AppContext } from "../Context/Global_Context";
import axios from "axios";

const CheckoutPage = () => {
  const { cart } = useContext(AppContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // 1. WhatsApp
  const handleWhatsAppOrder = () => {
    const orderText = cart.map(i => `${i.name} x ${i.qty} = ₹${i.price * i.qty}`).join("\n");
    const url = `https://wa.me/<YOUR_WHATSAPP_NUMBER>?text=Order%20Details:%0A${encodeURIComponent(orderText)}%0ATotal: ₹${total}`;
    window.open(url, "_blank");
  };

  // 2. Email Enquiry
  const handleEmailOrder = async () => {
    await axios.post("/api/order/email", { cart, total });
    alert("Order email sent!");
  };

  // 3. Online Payment (example with Razorpay)
  const handleOnlinePayment = async () => {
    const { data } = await axios.post("/api/order/create-order", { cart, total });
    const options = {
      key: "<RAZORPAY_KEY>",
      amount: data.amount,
      currency: "INR",
      name: "My Shop",
      description: "Order Payment",
      order_id: data.id,
      handler: function (response) {
        alert("Payment Successful!");
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {cart.map((item) => (
        <div key={item.id}>
          {item.name} x {item.qty} = ₹{item.price * item.qty}
        </div>
      ))}
      <h3>Total: ₹{total}</h3>

      <button onClick={handleWhatsAppOrder}>Order via WhatsApp</button>
      <button onClick={handleOnlinePayment}>Pay Online</button>
      <button onClick={handleEmailOrder}>Send Enquiry by Email</button>
    </div>
  );
};

export default CheckoutPage;
