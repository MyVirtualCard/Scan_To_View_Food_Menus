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

const formatMoney = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

export const sendDeliveryCompletedMail = async ({
  email,
  name,
  orderId,
  items = [],
  grandTotal,
  shopUsername,
}) => {
  if (!email) {
    throw new Error("Customer email is required for delivery confirmation");
  }

  const safeName = escapeHtml(name || "Customer");
  const safeOrderId = escapeHtml(orderId);
  const safeShop = escapeHtml(shopUsername || "OnlineShop4U");

  const itemsHtml = items
    .map(
      (item) => `
        <tr>
          <td style="padding:11px 10px;border-bottom:1px solid #edf0eb;font-size:12px;font-weight:600;color:#17251b;">
            ${escapeHtml(item.productName || "Product")}
          </td>
          <td align="center" style="padding:11px 6px;border-bottom:1px solid #edf0eb;font-size:12px;color:#647060;">
            ${Number(item.quantity || 1)}
          </td>
          <td align="right" style="padding:11px 10px;border-bottom:1px solid #edf0eb;font-size:12px;font-weight:700;color:#17251b;">
            ${formatMoney(item.finalPrice || 0)}
          </td>
        </tr>
      `,
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>Order Delivered Successfully</title>
</head>

<body style="margin:0;padding:0;background:#f3f5f1;font-family:Arial,Helvetica,sans-serif;color:#17251b;">

<table width="100%" cellpadding="0" cellspacing="0" border="0"
  style="background:#f3f5f1;padding:24px 10px;">
  <tr>
    <td align="center">

      <table width="100%" cellpadding="0" cellspacing="0" border="0"
        style="max-width:560px;background:#ffffff;border:1px solid #e8ece5;border-radius:14px;overflow:hidden;">

        <!-- HEADER -->
        <tr>
          <td style="background:#17251b;padding:20px 24px;">
            <div style="font-size:16px;font-weight:800;color:#ffffff;">
              ${safeShop}
            </div>
            <div style="font-size:10px;color:#bdcbb8;margin-top:4px;letter-spacing:1px;">
              DELIVERY UPDATE
            </div>
          </td>
        </tr>

        <!-- SUCCESS -->
        <tr>
          <td align="center" style="padding:30px 24px 12px;">

            <div style="width:62px;height:62px;line-height:62px;border-radius:50%;background:#eaf5e5;color:#43852e;font-size:34px;font-weight:bold;text-align:center;">
              &#10003;
            </div>

            <div style="font-size:23px;font-weight:800;color:#17251b;margin-top:17px;">
              Your order has been delivered!
            </div>

            <div style="font-size:12px;line-height:21px;color:#788474;margin-top:9px;max-width:380px;">
              Hi ${safeName}, your delivery has been successfully completed.
              Thank you for shopping with us!
            </div>

          </td>
        </tr>

        <!-- ORDER ID -->
        <tr>
          <td style="padding:18px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0"
              style="background:#f5f8f2;border:1px solid #e1eadb;border-radius:10px;">
              <tr>
                <td style="padding:14px;">
                  <div style="font-size:10px;color:#829078;font-weight:700;">
                    ORDER NUMBER
                  </div>
                  <div style="font-size:16px;font-weight:800;color:#17251b;margin-top:5px;">
                    #${safeOrderId}
                  </div>
                </td>
                <td align="right" style="padding:14px;">
                  <span style="background:#15803d;color:#ffffff;padding:7px 11px;border-radius:20px;font-size:10px;font-weight:700;">
                    DELIVERED
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ITEMS -->
        <tr>
          <td style="padding:4px 24px 20px;">
            <div style="font-size:14px;font-weight:800;color:#17251b;margin-bottom:11px;">
              Delivered items
            </div>

            <table width="100%" cellpadding="0" cellspacing="0"
              style="border:1px solid #e9ede6;border-radius:10px;">
              <tr style="background:#f6f8f4;">
                <th align="left" style="padding:10px;font-size:10px;color:#788474;">PRODUCT</th>
                <th align="center" style="padding:10px;font-size:10px;color:#788474;">QTY</th>
                <th align="right" style="padding:10px;font-size:10px;color:#788474;">PRICE</th>
              </tr>
              ${
                itemsHtml ||
                `
                <tr>
                  <td colspan="3" style="padding:14px;font-size:12px;color:#849080;">
                    Order details unavailable.
                  </td>
                </tr>
              `
              }
            </table>
          </td>
        </tr>

        <!-- TOTAL -->
        <tr>
          <td style="padding:0 24px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0"
              style="background:#17251b;border-radius:10px;">
              <tr>
                <td style="padding:15px;color:#d0ddca;font-size:12px;">
                  Order total
                </td>
                <td align="right" style="padding:15px;color:#c9efb5;font-size:20px;font-weight:800;">
                  ${formatMoney(grandTotal)}
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td align="center" style="background:#f7f9f5;padding:20px 24px;">
            <div style="font-size:12px;font-weight:700;color:#17251b;">
              Thank you for choosing ${safeShop}!
            </div>
            <div style="font-size:10px;color:#8a9484;margin-top:7px;line-height:18px;">
              We hope you enjoy your purchase.<br>
              Powered by <strong>OnlineShop4U</strong>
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
    from: `"${safeShop}" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `Your order #${orderId} has been delivered successfully!`,
    html,
  });
};
