// import nodemailer from "nodemailer";

// export const transporter = nodemailer.createTransport({
//   host: "smtp.hostinger.com", // change to your SMTP
//   port: 465,
//   secure: true,
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASSWORD,
//   },
// });

// export const sendDeliveryOtpMail = async ({
//   email,
//   name,
//   orderId,
//   otp,
//   items,
//   shopUsername,
// }) => {
//   const itemsHtml = items
//     .map(
//       (item) => `
//         <tr>
//           <td style="padding:8px;border-bottom:1px solid #eee">${item.productName}</td>
//           <td style="padding:8px;border-bottom:1px solid #eee">${item.quantity}</td>
//           <td style="padding:8px;border-bottom:1px solid #eee">₹${item.finalPrice}</td>
//         </tr>
//       `,
//     )
//     .join("");

//   const html = `
//   <div style="font-family:Arial,sans-serif;background:#f6f7fb;padding:30px">
//     <div style="max-width:600px;margin:auto;background:white;border-radius:10px;padding:25px">

//       <h2 style="color:#333">Delivery Verification Required</h2>

//       <p>Hello <b>${name}</b>,</p>

//       <p>Your order is now <b>Out for Delivery</b>.
//       Please share the following OTP with the delivery partner to confirm delivery.</p>

//       <div style="
//         font-size:28px;
//         letter-spacing:5px;
//         font-weight:bold;
//         text-align:center;
//         margin:20px 0;
//         color:#2b6cb0;
//       ">
//         ${otp}
//       </div>

//       <p style="font-size:13px;color:#666">
//         This OTP is valid for delivery verification only. Do not share it with anyone else.
//       </p>

//       <hr/>

//       <h3>Order Summary</h3>

//       <p><b>Order ID:</b> ${orderId}</p>

//       <table style="width:100%;border-collapse:collapse">
//         <thead>
//           <tr style="background:#f1f3f7">
//             <th style="padding:8px;text-align:left">Item</th>
//             <th style="padding:8px;text-align:left">Qty</th>
//             <th style="padding:8px;text-align:left">Price</th>
//           </tr>
//         </thead>
//         <tbody>
//           ${itemsHtml}
//         </tbody>
//       </table>

//       <p style="margin-top:25px">
//         Thank you for shopping with <b>${process.env.PLATFORM_NAME || "OnlineShop4u"}</b>.
//       </p>

//       <p style="font-size:12px;color:#999;margin-top:20px">
//         If you did not place this order, please contact support immediately.
//       </p>

//     </div>
//   </div>
//   `;

//   await transporter.sendMail({
//     from: `"${shopUsername}" <${process.env.SMTP_USER}>`,
//     to: email,
//     subject: `Delivery OTP for Order ${orderId}`,
//     html,
//   });
// };

import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });

export const sendDeliveryOtpMail = async ({
  email,
  name,
  orderId,
  otp,
  items = [],
  shopUsername,
}) => {
  if (!email || !otp || !orderId) {
    throw new Error("Email, OTP and order ID are required.");
  }

  const safeName = escapeHtml(name || "Customer");
  const safeOrderId = escapeHtml(orderId);
  const safeShopName = escapeHtml(
    shopUsername || process.env.PLATFORM_NAME || "OnlineShop4U",
  );

  const safeOtp = escapeHtml(otp);

  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  const itemsHtml = items
    .map((item) => {
      const productName = escapeHtml(item.productName || "Product");
      const quantity = Number(item.quantity || 1);
      const finalPrice = Number(item.finalPrice || 0);

      return `
        <tr>
          <td style="padding:11px 10px;border-bottom:1px solid #edf0eb;">
            <div style="font-size:12px;font-weight:700;color:#17251b;">
              ${productName}
            </div>
          </td>
          <td align="center" style="padding:11px 6px;border-bottom:1px solid #edf0eb;font-size:12px;color:#647060;">
            ${quantity}
          </td>
          <td align="right" style="padding:11px 10px;border-bottom:1px solid #edf0eb;font-size:12px;font-weight:700;color:#17251b;">
            ${money(finalPrice)}
          </td>
        </tr>
      `;
    })
    .join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>Delivery verification - ${safeOrderId}</title>
</head>

<body style="margin:0;padding:0;background:#f3f5f1;font-family:Arial,Helvetica,sans-serif;color:#17251b;">

<table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"
  style="background:#f3f5f1;padding:24px 10px;">
  <tr>
    <td align="center">

      <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"
        style="max-width:560px;background:#ffffff;border:1px solid #e8ece5;border-radius:14px;overflow:hidden;">

        <!-- HEADER -->
        <tr>
          <td style="background:#17251b;padding:19px 23px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="middle">
                  <div style="font-size:15px;font-weight:800;color:#ffffff;">
                    ${safeShopName}
                  </div>
                  <div style="font-size:10px;color:#bdcbb8;margin-top:4px;letter-spacing:1px;">
                    DELIVERY NOTIFICATION
                  </div>
                </td>
                <td align="right" valign="middle">
                  <span style="display:inline-block;background:#29412b;color:#c9efb5;padding:6px 10px;border-radius:20px;font-size:10px;font-weight:700;">
                    OUT FOR DELIVERY
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- MAIN CONTENT -->
        <tr>
          <td align="center" style="padding:27px 24px 12px;">

            <div style="width:54px;height:54px;line-height:54px;border-radius:50%;background:#edf4e8;color:#63854a;font-size:25px;text-align:center;font-weight:700;">
              ✓
            </div>

            <div style="font-size:21px;font-weight:800;color:#17251b;margin-top:15px;">
              Your order is on its way!
            </div>

            <div style="font-size:12px;line-height:20px;color:#788474;margin-top:8px;max-width:390px;">
              Hello ${safeName}, your order is out for delivery. Use the verification code below when your delivery partner arrives.
            </div>

          </td>
        </tr>

        <!-- OTP CARD -->
        <tr>
          <td style="padding:15px 24px 20px;">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="background:#f5f8f2;border:1px solid #e1eadb;border-radius:12px;">
              <tr>
                <td align="center" style="padding:22px 15px;">

                  <div style="font-size:10px;font-weight:800;color:#63854a;letter-spacing:1.5px;">
                    YOUR DELIVERY VERIFICATION CODE
                  </div>

                  <div style="font-size:34px;line-height:44px;font-weight:800;letter-spacing:9px;color:#17251b;margin-top:12px;padding-left:9px;">
                    ${safeOtp}
                  </div>

                  <div style="font-size:11px;color:#7c8777;margin-top:10px;">
                    Share this code only with your delivery partner when receiving your order.
                  </div>

                </td>
              </tr>
            </table>

          </td>
        </tr>

        <!-- SECURITY NOTICE -->
        <tr>
          <td style="padding:0 24px 22px;">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="background:#fff8ed;border:1px solid #f4e3c6;border-radius:9px;">
              <tr>
                <td width="35" valign="top" style="padding:12px 0 12px 13px;font-size:17px;">
                  &#9888;
                </td>
                <td style="padding:12px 13px 12px 5px;">
                  <div style="font-size:11px;font-weight:800;color:#9a5b12;">
                    Important security reminder
                  </div>
                  <div style="font-size:11px;line-height:18px;color:#876b46;margin-top:4px;">
                    Never share this OTP over a phone call or message. Only provide it to the delivery partner when your order is physically delivered. Our support team will never ask for this code.
                  </div>
                </td>
              </tr>
            </table>

          </td>
        </tr>

        <!-- ORDER INFORMATION -->
        <tr>
          <td style="padding:0 24px 20px;">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="border:1px solid #e9ede6;border-radius:10px;">
              <tr>
                <td style="padding:13px 14px;border-bottom:1px solid #edf0eb;">
                  <div style="font-size:10px;color:#899386;">ORDER NUMBER</div>
                  <div style="font-size:13px;font-weight:800;color:#17251b;margin-top:5px;">
                    #${safeOrderId}
                  </div>
                </td>
                <td align="right" style="padding:13px 14px;border-bottom:1px solid #edf0eb;">
                  <div style="font-size:10px;color:#899386;">ORDER STATUS</div>
                  <div style="font-size:11px;font-weight:800;color:#63854a;margin-top:6px;">
                    OUT FOR DELIVERY
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:13px 14px;">
                  <div style="font-size:10px;color:#899386;">TOTAL PRODUCTS</div>
                  <div style="font-size:13px;font-weight:700;color:#17251b;margin-top:5px;">
                    ${items.length} items
                  </div>
                </td>
                <td align="right" style="padding:13px 14px;">
                  <div style="font-size:10px;color:#899386;">TOTAL QUANTITY</div>
                  <div style="font-size:13px;font-weight:700;color:#17251b;margin-top:5px;">
                    ${totalQuantity} units
                  </div>
                </td>
              </tr>
            </table>

          </td>
        </tr>

        <!-- PRODUCT SUMMARY -->
        <tr>
          <td style="padding:0 24px 24px;">

            <div style="font-size:14px;font-weight:800;color:#17251b;margin-bottom:11px;">
              Your order summary
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="border:1px solid #e9ede6;border-radius:10px;">

              <tr style="background:#f6f8f4;">
                <th align="left" style="padding:10px;font-size:10px;color:#788474;">
                  PRODUCT
                </th>
                <th align="center" style="padding:10px;font-size:10px;color:#788474;">
                  QTY
                </th>
                <th align="right" style="padding:10px;font-size:10px;color:#788474;">
                  PRICE
                </th>
              </tr>

              ${
                itemsHtml ||
                `
                <tr>
                  <td colspan="3" style="padding:15px;font-size:12px;color:#849080;">
                    Order items are not available.
                  </td>
                </tr>
              `
              }

            </table>

          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td align="center" style="background:#17251b;padding:19px 22px;">

            <div style="font-size:12px;font-weight:700;color:#ffffff;">
              Thank you for shopping with ${safeShopName}
            </div>

            <div style="font-size:10px;line-height:18px;color:#bdcbb8;margin-top:6px;">
              We appreciate your order. Have a great day!
            </div>

            <div style="border-top:1px solid #354437;margin-top:13px;padding-top:11px;font-size:10px;color:#9eae9b;">
              Powered by <strong style="color:#d9e9d2;">OnlineShop4U</strong>
            </div>

          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>

</body>
</html>
`;

  return transporter.sendMail({
    from: `"${safeShopName}" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `Your delivery OTP: ${otp} | Order #${orderId}`,
    html,
  });
};

export default sendDeliveryOtpMail;
