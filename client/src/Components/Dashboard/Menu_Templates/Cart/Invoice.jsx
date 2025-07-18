// Invoice.jsx
import React, { forwardRef } from "react";

const Invoice = forwardRef(({ Shop, RecentOrder }, ref) => {
  return (
    <div
      ref={ref}
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "30px",
        backgroundColor: "#fff",
        width: "100%",
        maxWidth: "700px",
        margin: "0 auto",
        color: "#000",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>INVOICE</h2>
      <p><strong>Shop:</strong> {Shop?.shopName}</p>
      <p><strong>Address:</strong> {Shop?.addressLine1}</p>
      <p><strong>Order ID:</strong> {RecentOrder?.orderId}</p>
      <p><strong>Date:</strong> {RecentOrder?.date} | <strong>Time:</strong> {RecentOrder?.time}</p>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #000" }}>
            <th align="left">Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th align="right">Total</th>
          </tr>
        </thead>
        <tbody>
          {RecentOrder?.items[0]?.map((item, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #ccc" }}>
              <td>{item.itemName}</td>
              <td align="center">{item.quantity}</td>
              <td align="center">₹{item.price}</td>
              <td align="right">₹{item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <p><strong>Subtotal:</strong> ₹{RecentOrder?.subTotal}</p>
        <p><strong>GST:</strong> ₹{RecentOrder?.tax?.gst}</p>
        <p><strong>CGST:</strong> ₹{RecentOrder?.tax?.cgst}</p>
        <p><strong>SGST:</strong> ₹{RecentOrder?.tax?.sgst}</p>
        <p><strong>Total:</strong> ₹{RecentOrder?.totalAmount}</p>
      </div>
    </div>
  );
});

export default Invoice;
