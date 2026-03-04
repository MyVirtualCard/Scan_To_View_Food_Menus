import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com", // change to your SMTP
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});
// const transporter = nodemailer.createTransport({
//   host: "smtp.hostinger.com",
//   port: 465,
//   secure: true, // true for 465
//   pool: true, // reuse connections
//   maxConnections: 5,
//   maxMessages: 100,
//   connectionTimeout: 60000,
//   greetingTimeout: 60000,
//   socketTimeout: 60000,
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASSWORD,
//   },
// });
export const sendDeliveryOtpMail = async ({ email, name, orderId, otp, items,shopUsername }) => {
  const itemsHtml = items
    .map(
      (item) => `
        <tr>
          <td style="padding:8px;border-bottom:1px solid #eee">${item.productName}</td>
          <td style="padding:8px;border-bottom:1px solid #eee">${item.quantity}</td>
          <td style="padding:8px;border-bottom:1px solid #eee">₹${item.finalPrice}</td>
        </tr>
      `,
    )
    .join("");

  const html = `
  <div style="font-family:Arial,sans-serif;background:#f6f7fb;padding:30px">
    <div style="max-width:600px;margin:auto;background:white;border-radius:10px;padding:25px">

      <h2 style="color:#333">Delivery Verification Required</h2>

      <p>Hello <b>${name}</b>,</p>

      <p>Your order is now <b>Out for Delivery</b>.  
      Please share the following OTP with the delivery partner to confirm delivery.</p>

      <div style="
        font-size:28px;
        letter-spacing:5px;
        font-weight:bold;
        text-align:center;
        margin:20px 0;
        color:#2b6cb0;
      ">
        ${otp}
      </div>

      <p style="font-size:13px;color:#666">
        This OTP is valid for delivery verification only. Do not share it with anyone else.
      </p>

      <hr/>

      <h3>Order Summary</h3>

      <p><b>Order ID:</b> ${orderId}</p>

      <table style="width:100%;border-collapse:collapse">
        <thead>
          <tr style="background:#f1f3f7">
            <th style="padding:8px;text-align:left">Item</th>
            <th style="padding:8px;text-align:left">Qty</th>
            <th style="padding:8px;text-align:left">Price</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <p style="margin-top:25px">
        Thank you for shopping with <b>${process.env.PLATFORM_NAME || "OnlineShop4u"}</b>.
      </p>

      <p style="font-size:12px;color:#999;margin-top:20px">
        If you did not place this order, please contact support immediately.
      </p>

    </div>
  </div>
  `;

  await transporter.sendMail({
    from: `"${shopUsername}" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `Delivery OTP for Order ${orderId}`,
    html,
  });
};