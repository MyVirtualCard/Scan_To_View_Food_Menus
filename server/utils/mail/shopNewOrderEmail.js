// const money = (value = 0) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 2,
//   }).format(Number(value));

// const formatDate = (date) =>
//   new Date(date || Date.now()).toLocaleString("en-IN", {
//     dateStyle: "medium",
//     timeStyle: "short",
//   });

// export const shopNewOrderEmail = ({
//   order,
//   shop,
//   shopOwner,
// }) => {
// console.log(shop?.logo)
// const logo =
// shop?.logo?.url ||
// "https://dummyimage.com/150x150/22c55e/ffffff&text=SHOP";

// const statusColor={
// pending:"#f59e0b",
// confirmed:"#16a34a",
// processing:"#2563eb",
// shipped:"#8b5cf6",
// delivered:"#059669",
// cancelled:"#dc2626"
// };

// const paymentColor={
// paid:"#16a34a",
// pending:"#f59e0b",
// failed:"#dc2626",
// cod:"#2563eb"
// };

// const orderStatus=order.status || "pending";

// const paymentStatus=
// order.paymentMethod==="cod"
// ?"cod"
// :order.paymentInfo?.razorpay_payment_id
// ?"paid"
// :"pending";

// const productRows=(order.items||[])
// .map((item,index)=>`

// <tr>

// <td
// style="
// padding:8px;
// border-bottom:1px solid #ececec;
// ">

// <table width="100%" cellspacing="0" cellpadding="0">

// <tr>
// <td width="95" align="center" valign="top">

// <table
// cellpadding="0"
// cellspacing="0"
// style="
// width:82px;
// height:82px;
// background:#fff;
// border:1px solid #e5e7eb;
// border-radius:12px;
// ">

// <tr>

// <td align="center" valign="middle">

// <img
// src="${logo}"
// alt="${shop?.shopUsername}"
// width="70"
// height="70"
// style="
// display:block;
// width:70px;
// height:70px;
// border-radius:8px;
// border:0;
// outline:none;
// text-decoration:none;
// "
// />

// </td>

// </tr>

// </table>

// </td>

// <td
// style="
// padding-left:16px;
// vertical-align:top;
// ">

// <div
// style="
// font-size:16px;
// font-weight:700;
// color:#111827;
// margin-bottom:4px;
// ">

// ${item.productName}

// </div>

// <div
// style="
// font-size:13px;
// color:#6b7280;
// margin-bottom:8px;
// ">

// ${item.selectedVariant || "Default Variant"}

// </div>

// <div
// style="
// display:inline-block;
// background:#ecfdf5;
// color:#16a34a;
// padding:5px 10px;
// border-radius:20px;
// font-size:12px;
// ">

// Qty :
// <b>${item.quantity}</b>

// </div>

// </td>

// <td
// align="right"
// style="vertical-align:top;">

// <div
// style="
// font-size:15px;
// font-weight:700;
// color:#111827;
// ">

// ${money(item.finalPrice)}

// </div>

// <div
// style="
// font-size:12px;
// color:#9ca3af;
// margin-top:6px;
// ">

// Unit :
// ${money(item.unitPrice)}

// </div>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// `)
// .join("");

// return `

// <!DOCTYPE html>

// <html>

// <head>

// <meta charset="UTF-8">

// <meta
// name="viewport"
// content="width=device-width, initial-scale=1.0">

// <title>

// New Order

// </title>

// </head>

// <body
// style="
// margin:0;
// padding:0;
// background:#eef2f7;
// font-family:
// Arial,
// Helvetica,
// sans-serif;
// ">

// <table
// width="100%"
// cellpadding="0"
// cellspacing="0"
// style="
// background:#eef2f7;
// padding:40px 10px;
// ">

// <tr>

// <td align="center">

// <table
// width="720"
// cellpadding="0"
// cellspacing="0"
// style="
// max-width:720px;
// background:#ffffff;
// border-radius:18px;
// overflow:hidden;
// box-shadow:
// 0 10px 40px rgba(0,0,0,.08);
// ">

// <!-- ================= HERO ================= -->

// <tr>

// <td
// style="
// background:
// linear-gradient(
// 135deg,
// #16a34a,
// #22c55e,
// #4ade80
// );

// padding:45px;
// text-align:center;
// ">

// <img

// src="${logo}"

// width="110"

// height="110"

// style="
// background:#fff;
// padding:10px;
// border-radius:60px;
// border:5px solid rgba(255,255,255,.25);
// object-fit:cover;
// "

// />

// <h1
// style="
// margin:18px 0 8px;
// font-size:32px;
// font-weight:800;
// color:#fff;
// ">

// ${shop.shopName || shop.shopUsername}

// </h1>

// <p
// style="
// margin:0;
// font-size:17px;
// color:#dcfce7;
// ">

// 🎉 Congratulations!

// A new customer has placed an order.

// </p>

// <div
// style="
// margin-top:28px;
// display:inline-block;
// background:#fff;
// padding:12px 22px;
// border-radius:40px;
// font-size:14px;
// font-weight:700;
// color:#16a34a;
// ">

// 🛒 Order ID :
// ${order.orderId}

// </div>

// </td>

// </tr>

// <!-- ===== ORDER STATUS CARD ===== -->

// <tr>

// <td style="padding:35px;">

// <table
// width="100%"
// style="
// background:#f9fafb;
// border:1px solid #ececec;
// border-radius:14px;
// ">

// <tr>

// <td
// style="
// padding:25px;
// ">

// <table width="100%">

// <tr>

// <td>

// <div
// style="
// font-size:13px;
// color:#6b7280;
// ">

// Order Status

// </div>

// <div
// style="
// margin-top:8px;
// display:inline-block;
// background:${statusColor[orderStatus]};
// color:white;
// padding:8px 16px;
// border-radius:30px;
// font-weight:bold;
// ">

// ${orderStatus.toUpperCase()}

// </div>

// </td>

// <td align="right">

// <div
// style="
// font-size:13px;
// color:#6b7280;
// ">

// Payment

// </div>

// <div
// style="
// margin-top:8px;
// display:inline-block;
// background:${paymentColor[paymentStatus]};
// color:white;
// padding:8px 16px;
// border-radius:30px;
// font-weight:bold;
// ">

// ${paymentStatus.toUpperCase()}

// </div>

// </td>

// </tr>

// <tr>

// <td colspan="2">

// <hr
// style="
// margin:22px 0;
// border:none;
// border-top:1px solid #ececec;
// ">

// </td>

// </tr>

// <tr>

// <td>

// <div
// style="
// font-size:13px;
// color:#6b7280;
// ">

// Order Date

// </div>

// <div
// style="
// margin-top:6px;
// font-size:15px;
// font-weight:700;
// ">

// ${formatDate(order.createdAt)}

// </div>

// </td>

// <td align="right">

// <div
// style="
// font-size:13px;
// color:#6b7280;
// ">

// Grand Total

// </div>

// <div
// style="
// margin-top:6px;
// font-size:24px;
// font-weight:800;
// color:#16a34a;
// ">

// ${money(order.grandTotal)}

// </div>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// <!-- ================= CUSTOMER + DELIVERY ================= -->

// <table
// width="100%"
// cellpadding="0"
// cellspacing="0"
// style="margin-top:30px;">

// <tr>

// <!-- CUSTOMER -->

// <td
// width="50%"
// style="
// padding-right:10px;
// vertical-align:top;
// ">

// <table
// width="100%"
// style="
// background:#ffffff;
// border:1px solid #e5e7eb;
// border-radius:16px;
// ">

// <tr>

// <td
// style="
// padding:24px;
// ">

// <div
// style="
// font-size:18px;
// font-weight:700;
// color:#111827;
// margin-bottom:18px;
// ">

// 👤 Customer Information

// </div>

// <table width="100%">

// <tr>
// <td style="padding:8px 0;color:#6b7280;">Customer</td>
// </tr>

// <tr>
// <td
// style="
// font-size:16px;
// font-weight:700;
// color:#111827;
// ">

// ${order.deliveryAddress?.fullName || "-"}

// </td>
// </tr>

// <tr>

// <td
// style="
// padding-top:18px;
// color:#6b7280;
// ">

// Phone

// </td>

// </tr>

// <tr>

// <td
// style="
// font-size:15px;
// font-weight:600;
// ">

// ${order.deliveryAddress?.phone || "-"}

// </td>

// </tr>

// <tr>

// <td
// style="
// padding-top:18px;
// color:#6b7280;
// ">

// Email

// </td>

// </tr>

// <tr>

// <td
// style="
// font-size:15px;
// font-weight:600;
// word-break:break-all;
// ">

// ${order.deliveryAddress?.email || "Not Provided"}

// </td>

// </tr>

// <tr>

// <td
// style="
// padding-top:18px;
// color:#6b7280;
// ">

// Payment Method

// </td>

// </tr>

// <tr>

// <td>

// <div
// style="
// margin-top:8px;
// display:inline-block;
// background:#eff6ff;
// color:#2563eb;
// padding:8px 18px;
// border-radius:30px;
// font-weight:bold;
// ">

// ${order.paymentMethod?.toUpperCase()}

// </div>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// </td>

// <!-- ADDRESS -->

// <td
// width="50%"
// style="
// padding-left:10px;
// vertical-align:top;
// ">

// <table
// width="100%"
// style="
// background:#ffffff;
// border:1px solid #e5e7eb;
// border-radius:16px;
// ">

// <tr>

// <td
// style="
// padding:24px;
// ">

// <div
// style="
// font-size:18px;
// font-weight:700;
// color:#111827;
// margin-bottom:18px;
// ">

// 📍 Delivery Address

// </div>

// <div
// style="
// background:#f9fafb;
// border-radius:12px;
// padding:18px;
// ">

// <div
// style="
// font-size:16px;
// font-weight:700;
// color:#111827;
// ">

// ${order.deliveryAddress?.fullName}

// </div>

// <div
// style="
// margin-top:10px;
// font-size:14px;
// line-height:24px;
// color:#4b5563;
// ">

// ${order.deliveryAddress?.line1 || ""}

// ${order.deliveryAddress?.line2 ? "<br>"+order.deliveryAddress.line2 : ""}

// <br>

// ${order.deliveryAddress?.city || ""},

// ${order.deliveryAddress?.state || ""}

// -

// ${order.deliveryAddress?.pincode || ""}

// <br>

// ${order.deliveryAddress?.country || "India"}

// </div>

// </div>

// <table
// width="100%"
// style="margin-top:20px;">

// <tr>

// <td>

// <div
// style="
// background:#ecfdf5;
// padding:14px;
// border-radius:12px;
// text-align:center;
// ">

// <div
// style="
// font-size:12px;
// color:#6b7280;
// ">

// Delivery Type

// </div>

// <div
// style="
// margin-top:6px;
// font-weight:700;
// color:#16a34a;
// ">

// HOME DELIVERY

// </div>

// </div>

// </td>

// <td width="12"></td>

// <td>

// <div
// style="
// background:#fff7ed;
// padding:14px;
// border-radius:12px;
// text-align:center;
// ">

// <div
// style="
// font-size:12px;
// color:#6b7280;
// ">

// Delivery Charge

// </div>

// <div
// style="
// margin-top:6px;
// font-weight:700;
// color:#ea580c;
// ">

// ${money(order.deliveryCharge)}

// </div>

// </div>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// <!-- ================= QUICK SUMMARY ================= -->

// <table
// width="100%"
// style="
// margin-top:28px;
// background:#f9fafb;
// border:1px solid #e5e7eb;
// border-radius:16px;
// ">

// <tr>

// <td
// style="
// padding:24px;
// ">

// <table width="100%">

// <tr>

// <td align="center">

// <div
// style="
// font-size:12px;
// color:#6b7280;
// ">

// Products

// </div>

// <div
// style="
// font-size:28px;
// font-weight:800;
// color:#111827;
// ">

// ${order.items.length}

// </div>

// </td>

// <td align="center">

// <div
// style="
// font-size:12px;
// color:#6b7280;
// ">

// Quantity

// </div>

// <div
// style="
// font-size:28px;
// font-weight:800;
// color:#111827;
// ">

// ${order.items.reduce((a,b)=>a+b.quantity,0)}

// </div>

// </td>

// <td align="center">

// <div
// style="
// font-size:12px;
// color:#6b7280;
// ">

// Grand Total

// </div>

// <div
// style="
// font-size:28px;
// font-weight:800;
// color:#16a34a;
// ">

// ${money(order.grandTotal)}

// </div>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// <!-- ================= PRODUCT LIST START ================= -->

// <table
// width="100%"
// style="
// margin-top:35px;
// border:1px solid #e5e7eb;
// border-radius:18px;
// overflow:hidden;
// ">

// <tr>

// <td
// style="
// padding:22px;
// background:#16a34a;
// color:#fff;
// font-size:22px;
// font-weight:700;
// ">

// 🛒 Ordered Products

// </td>

// </tr>

// ${productRows}

// </table>

// <!-- ================= ORDER TOTALS ================= -->

// <table
// width="100%"
// cellpadding="0"
// cellspacing="0"
// style="
// margin-top:35px;
// ">

// <tr>

// <td width="55%" style="vertical-align:top;padding-right:12px;">

// <table
// width="100%"
// style="
// background:#ffffff;
// border:1px solid #e5e7eb;
// border-radius:16px;
// ">

// <tr>

// <td style="padding:24px;">

// <div
// style="
// font-size:22px;
// font-weight:700;
// margin-bottom:18px;
// color:#111827;
// ">

// 💳 Payment Summary

// </div>

// <table width="100%">

// <tr>

// <td style="padding:10px 0;color:#6b7280;">
// Payment Method
// </td>

// <td align="right">

// <span
// style="
// background:#ecfdf5;
// padding:8px 14px;
// border-radius:25px;
// color:#16a34a;
// font-weight:bold;
// ">

// ${order.paymentMethod?.toUpperCase()}

// </span>

// </td>

// </tr>

// <tr>

// <td style="padding:10px 0;color:#6b7280;">
// Transaction ID
// </td>

// <td
// align="right"
// style="
// font-weight:600;
// font-size:13px;
// ">

// ${order.paymentInfo?.razorpay_payment_id || "-"}

// </td>

// </tr>

// <tr>

// <td style="padding:10px 0;color:#6b7280;">
// Order Status
// </td>

// <td align="right">

// <span
// style="
// background:${statusColor[orderStatus]};
// color:white;
// padding:8px 14px;
// border-radius:25px;
// font-weight:bold;
// ">

// ${orderStatus.toUpperCase()}

// </span>

// </td>

// </tr>

// <tr>

// <td style="padding:10px 0;color:#6b7280;">
// Payment Status
// </td>

// <td align="right">

// <span
// style="
// background:${paymentColor[paymentStatus]};
// color:white;
// padding:8px 14px;
// border-radius:25px;
// font-weight:bold;
// ">

// ${paymentStatus.toUpperCase()}

// </span>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// </td>

// <!-- TOTAL CARD -->

// <td width="45%" style="vertical-align:top;">

// <table
// width="100%"
// style="
// background:#111827;
// color:white;
// border-radius:18px;
// ">

// <tr>

// <td style="padding:26px;">

// <div
// style="
// font-size:22px;
// font-weight:700;
// margin-bottom:20px;
// ">

// Order Total

// </div>

// <table width="100%">

// <tr>

// <td style="padding:10px 0;">
// Subtotal
// </td>

// <td align="right">

// ${money(order.subTotal)}

// </td>

// </tr>

// <tr>

// <td style="padding:10px 0;">
// Delivery Charge
// </td>

// <td align="right">

// ${money(order.deliveryCharge)}

// </td>

// </tr>

// <tr>

// <td style="padding:10px 0;">
// GST

// </td>

// <td align="right">

// ${money(order.gst)}

// </td>

// </tr>

// <tr>

// <td style="padding:10px 0;">
// Discount

// </td>

// <td align="right">

// -${money(order.discount || 0)}

// </td>

// </tr>

// <tr>

// <td colspan="2">

// <hr
// style="
// margin:18px 0;
// border:none;
// border-top:1px solid rgba(255,255,255,.15);
// ">

// </td>

// </tr>

// <tr>

// <td
// style="
// font-size:22px;
// font-weight:700;
// ">

// Grand Total

// </td>

// <td
// align="right"
// style="
// font-size:26px;
// font-weight:800;
// color:#4ade80;
// ">

// ${money(order.grandTotal)}

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// <!-- ================= ACTION BUTTON ================= -->

// <table
// width="100%"
// style="margin-top:40px;">

// <tr>

// <td align="center">

// <a
// href="${process.env.FRONTEND_URL}/${shop.shopUsername}/my-account/orders"

// style="
// display:inline-block;
// background:linear-gradient(90deg,#16a34a,#22c55e);
// color:white;
// padding:18px 36px;
// font-size:17px;
// font-weight:bold;
// border-radius:50px;
// text-decoration:none;
// ">

// 🛒 View Orders Dashboard

// </a>

// </td>

// </tr>

// </table>

// <!-- ================= SHOP DETAILS ================= -->

// <table
// width="100%"
// style="
// margin-top:35px;
// background:#f9fafb;
// border:1px solid #e5e7eb;
// border-radius:18px;
// ">

// <tr>

// <td style="padding:26px;">

// <div
// style="
// font-size:22px;
// font-weight:700;
// margin-bottom:16px;
// ">

// 🏪 Shop Information

// </div>

// <table width="100%">

// <tr>

// <td width="50%">

// <b>Shop</b><br>

// ${shop.shopName || shop.shopUsername}

// </td>

// <td>

// <b>Owner</b><br>

// ${shopOwner.name || "-"}

// </td>

// </tr>

// <tr>

// <td style="padding-top:18px;">

// <b>Email</b><br>

// ${shopOwner.email || "-"}

// </td>

// <td style="padding-top:18px;">

// <b>Phone</b><br>

// ${shop.phone || "-"}

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// <!-- ================= FOOTER ================= -->

// <table
// width="100%"
// style="
// margin-top:45px;
// background:#0f172a;
// color:white;
// border-radius:18px 18px 0 0;
// ">

// <tr>

// <td
// align="center"
// style="
// padding:45px 30px;
// ">

// <div
// style="
// font-size:30px;
// font-weight:800;
// margin-bottom:10px;
// ">

// ${shop.shopName || shop.shopUsername}

// </div>

// <div
// style="
// color:#cbd5e1;
// font-size:15px;
// line-height:28px;
// ">

// A new order has been received in your OnlineShop4U store.

// Please process this order as soon as possible.

// </div>

// <div
// style="
// margin-top:25px;
// font-size:13px;
// color:#94a3b8;
// ">

// Powered by <b>OnlineShop4U</b>

// </div>

// </td>

// </tr>

// </table>

// </td>

// </tr>

// </table>

// </body>

// </html>

// `;

// };

// export default shopNewOrderEmail;

const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const formatDate = (date) =>
  new Date(date || Date.now()).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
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

const safeUrl = (value = "") => {
  const url = String(value).trim();
  return /^https?:\/\//i.test(url) ? escapeHtml(url) : "";
};

const getStatusColor = (status) => {
  const colors = {
    pending: "#b45309",
    confirmed: "#15803d",
    processing: "#1d4ed8",
    shipped: "#6d28d9",
    out_for_delivery: "#0369a1",
    delivered: "#047857",
    cancelled: "#b91c1c",
  };

  return colors[String(status || "pending").toLowerCase()] || "#475569";
};

const getPaymentStatus = (order) => {
  if (String(order.paymentMethod).toLowerCase() === "cod") {
    return "COD";
  }

  if (order.paymentInfo?.razorpay_payment_id) return "PAID";

  return "PENDING";
};

const getPaymentColor = (status) => {
  const colors = {
    PAID: "#15803d",
    PENDING: "#b45309",
    FAILED: "#b91c1c",
    COD: "#1d4ed8",
  };

  return colors[status] || "#475569";
};

const getItemImage = (item) => {
  return (
    item.image?.url ||
    item.images?.[0]?.url ||
    item.productImage ||
    item.imageUrl ||
    item.ImageAddress?.[0] ||
    ""
  );
};

export const shopNewOrderEmail = ({ order, shop, shopOwner }) => {
  const shopName = shop?.shopName || shop?.shopUsername || "Your Store";

  const logo =
    safeUrl(shop?.logo?.url) ||
    "https://dummyimage.com/120x120/e8f0e5/527b40&text=SHOP";

  const frontendUrl = (
    process.env.FRONTEND_URL || "https://onlineshop4u.in"
  ).replace(/\/+$/, "");

  const dashboardUrl = safeUrl(
    `${frontendUrl}/${shop?.shopUsername || ""}/my-account/orders`,
  );

  const orderStatus = String(order?.status || "pending").toLowerCase();
  const paymentStatus = getPaymentStatus(order);

  const items = Array.isArray(order?.items) ? order.items : [];

  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  const subtotal = Number(order?.subTotal || 0);
  const delivery = Number(order?.deliveryCharge || 0);
  const gst = Number(order?.gst || 0);
  const discount = Number(order?.discount || 0);
  const grandTotal = Number(order?.grandTotal || 0);

  const productRows = items
    .map((item) => {
      const image = safeUrl(getItemImage(item));
      const productName = escapeHtml(item.productName || "Product");
      const variant = escapeHtml(item.selectedVariant || "Standard");

      const quantity = Number(item.quantity || 1);
      const unitPrice = Number(item.unitPrice || 0);
      const finalPrice = Number(item.finalPrice ?? unitPrice * quantity);

      return `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #edf0eb;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="68" valign="middle">
                  <table width="58" height="58" cellpadding="0" cellspacing="0" border="0"
                    style="background:#f5f7f3;border:1px solid #e8ece5;border-radius:9px;">
                    <tr>
                      <td align="center" valign="middle">
                        ${
                          image
                            ? `<img src="${image}" width="54" height="54" alt="${productName}" style="display:block;width:54px;height:54px;object-fit:contain;border-radius:8px;border:0;">`
                            : `<span style="font-size:10px;color:#94a3b8;">Product</span>`
                        }
                      </td>
                    </tr>
                  </table>
                </td>

                <td valign="middle" style="padding:0 10px;">
                  <div style="font-size:13px;line-height:19px;font-weight:700;color:#17251b;">
                    ${productName}
                  </div>
                  <div style="font-size:11px;line-height:17px;color:#849080;margin-top:3px;">
                    ${variant}
                  </div>
                  <div style="font-size:11px;color:#63854a;margin-top:4px;font-weight:600;">
                    Qty: ${quantity}
                  </div>
                </td>

                <td width="90" align="right" valign="middle">
                  <div style="font-size:13px;font-weight:700;color:#17251b;">
                    ${money(finalPrice)}
                  </div>
                  <div style="font-size:10px;color:#94a3b8;margin-top:4px;">
                    ${money(unitPrice)} / unit
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;
    })
    .join("");

  const address = order?.deliveryAddress || {};

  const fullAddress = [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.pincode,
    address.country || "India",
  ]
    .filter(Boolean)
    .map(escapeHtml)
    .join(", ");

  const customerName = escapeHtml(address.fullName || "-");
  const customerPhone = escapeHtml(address.phone || "-");
  const customerEmail = escapeHtml(address.email || "Not provided");

  const statusLabel = escapeHtml(orderStatus.replace(/_/g, " ").toUpperCase());

  const shopOwnerName = escapeHtml(shopOwner?.name || "-");
  const shopOwnerEmail = escapeHtml(shopOwner?.email || "-");
  const shopPhone = escapeHtml(shop?.phone || "-");

  const orderId = escapeHtml(order?.orderId || order?._id || "-");
  const paymentMethod = escapeHtml(
    String(order?.paymentMethod || "-").toUpperCase(),
  );

  const transactionId = escapeHtml(
    order?.paymentInfo?.razorpay_payment_id || "-",
  );

  const statusColor = getStatusColor(orderStatus);
  const paymentColor = getPaymentColor(paymentStatus);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>New Order - ${escapeHtml(shopName)}</title>
</head>

<body style="margin:0;padding:0;background:#f3f5f1;font-family:Arial,Helvetica,sans-serif;color:#17251b;">

<table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"
  style="background:#f3f5f1;padding:24px 10px;">
  <tr>
    <td align="center">

      <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation"
        style="max-width:620px;background:#ffffff;border:1px solid #e8ece5;border-radius:14px;overflow:hidden;">

        <!-- HEADER -->
        <tr>
          <td style="background:#17251b;padding:22px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="55" valign="middle">
                  <img src="${logo}" width="46" height="46" alt="${escapeHtml(shopName)}"
                    style="display:block;width:46px;height:46px;object-fit:cover;border-radius:10px;background:#ffffff;">
                </td>
                <td valign="middle" style="padding-left:12px;">
                  <div style="font-size:15px;font-weight:700;color:#ffffff;">
                    ${escapeHtml(shopName)}
                  </div>
                  <div style="font-size:11px;color:#bdcbb8;margin-top:4px;">
                    STORE ORDER NOTIFICATION
                  </div>
                </td>
                <td align="right" valign="middle">
                  <span style="display:inline-block;padding:6px 10px;border-radius:20px;background:#29412b;color:#c9efb5;font-size:10px;font-weight:700;">
                    NEW ORDER
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ORDER HERO -->
        <tr>
          <td style="padding:25px 24px 20px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:1.3px;color:#63854a;">
              ORDER RECEIVED
            </div>

            <div style="font-size:25px;line-height:32px;font-weight:800;color:#17251b;margin-top:7px;">
              You have a new order!
            </div>

            <div style="font-size:12px;line-height:20px;color:#7b8576;margin-top:5px;">
              A customer has successfully placed an order in your store.
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="margin-top:18px;background:#f5f8f2;border:1px solid #e5eddf;border-radius:10px;">
              <tr>
                <td style="padding:13px 15px;">
                  <div style="font-size:10px;color:#829078;font-weight:700;letter-spacing:.7px;">
                    ORDER NUMBER
                  </div>
                  <div style="font-size:16px;font-weight:800;color:#17251b;margin-top:5px;">
                    #${orderId}
                  </div>
                </td>
                <td align="right" style="padding:13px 15px;">
                  <div style="font-size:10px;color:#829078;font-weight:700;">
                    ORDER DATE
                  </div>
                  <div style="font-size:12px;font-weight:700;color:#17251b;margin-top:6px;">
                    ${formatDate(order?.createdAt)}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- STATUS -->
        <tr>
          <td style="padding:0 24px 20px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="background:#ffffff;border:1px solid #edf0eb;border-radius:10px;">
              <tr>
                <td width="50%" style="padding:13px 15px;">
                  <div style="font-size:10px;color:#899386;">ORDER STATUS</div>
                  <div style="margin-top:7px;">
                    <span style="display:inline-block;background:${statusColor};color:#ffffff;padding:5px 10px;border-radius:20px;font-size:10px;font-weight:700;">
                      ${statusLabel}
                    </span>
                  </div>
                </td>
                <td width="50%" style="padding:13px 15px;border-left:1px solid #edf0eb;">
                  <div style="font-size:10px;color:#899386;">PAYMENT STATUS</div>
                  <div style="margin-top:7px;">
                    <span style="display:inline-block;background:${paymentColor};color:#ffffff;padding:5px 10px;border-radius:20px;font-size:10px;font-weight:700;">
                      ${paymentStatus}
                    </span>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- PRODUCTS -->
        <tr>
          <td style="padding:0 24px 22px;">
            <div style="font-size:15px;font-weight:800;color:#17251b;margin-bottom:3px;">
              Order items
            </div>
            <div style="font-size:11px;color:#8a9484;margin-bottom:10px;">
              ${items.length} products · ${totalQuantity} total units
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              ${
                productRows ||
                `
                <tr>
                  <td style="padding:15px 0;color:#849080;font-size:12px;">
                    No product details available.
                  </td>
                </tr>
              `
              }
            </table>
          </td>
        </tr>

        <!-- CUSTOMER / DELIVERY -->
        <tr>
          <td style="padding:0 24px 22px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="50%" valign="top" style="padding:14px;background:#f7f9f5;border-radius:10px;">
                  <div style="font-size:10px;font-weight:700;color:#63854a;letter-spacing:.7px;">
                    CUSTOMER
                  </div>
                  <div style="font-size:13px;font-weight:700;color:#17251b;margin-top:10px;">
                    ${customerName}
                  </div>
                  <div style="font-size:11px;line-height:19px;color:#667363;margin-top:6px;">
                    ${customerPhone}<br>
                    ${customerEmail}
                  </div>
                </td>

                <td width="10"></td>

                <td width="50%" valign="top" style="padding:14px;background:#f7f9f5;border-radius:10px;">
                  <div style="font-size:10px;font-weight:700;color:#63854a;letter-spacing:.7px;">
                    DELIVERY ADDRESS
                  </div>
                  <div style="font-size:13px;font-weight:700;color:#17251b;margin-top:10px;">
                    ${customerName}
                  </div>
                  <div style="font-size:11px;line-height:19px;color:#667363;margin-top:6px;">
                    ${fullAddress || "Address not available"}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- PAYMENT SUMMARY -->
        <tr>
          <td style="padding:0 24px 22px;">
            <div style="font-size:15px;font-weight:800;color:#17251b;margin-bottom:12px;">
              Payment summary
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="border:1px solid #e9ede6;border-radius:10px;">
              <tr>
                <td style="padding:10px 13px;font-size:11px;color:#7c8777;">
                  Subtotal
                </td>
                <td align="right" style="padding:10px 13px;font-size:12px;font-weight:600;color:#17251b;">
                  ${money(subtotal)}
                </td>
              </tr>
              <tr>
                <td style="padding:10px 13px;font-size:11px;color:#7c8777;">
                  Delivery charge
                </td>
                <td align="right" style="padding:10px 13px;font-size:12px;font-weight:600;color:#17251b;">
                  ${money(delivery)}
                </td>
              </tr>
              <tr>
                <td style="padding:10px 13px;font-size:11px;color:#7c8777;">
                  GST
                </td>
                <td align="right" style="padding:10px 13px;font-size:12px;font-weight:600;color:#17251b;">
                  ${money(gst)}
                </td>
              </tr>
              <tr>
                <td style="padding:10px 13px;font-size:11px;color:#7c8777;">
                  Discount
                </td>
                <td align="right" style="padding:10px 13px;font-size:12px;font-weight:600;color:#15803d;">
                  -${money(discount)}
                </td>
              </tr>
              <tr>
                <td colspan="2" style="padding:0 13px;">
                  <div style="border-top:1px solid #e9ede6;"></div>
                </td>
              </tr>
              <tr>
                <td style="padding:14px 13px;font-size:14px;font-weight:800;color:#17251b;">
                  Grand total
                </td>
                <td align="right" style="padding:14px 13px;font-size:19px;font-weight:800;color:#63854a;">
                  ${money(grandTotal)}
                </td>
              </tr>
            </table>

            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;">
              <tr>
                <td style="font-size:11px;color:#7c8777;">
                  Payment method
                </td>
                <td align="right" style="font-size:11px;font-weight:700;color:#17251b;">
                  ${paymentMethod}
                </td>
              </tr>
              <tr>
                <td style="padding-top:8px;font-size:11px;color:#7c8777;">
                  Transaction ID
                </td>
                <td align="right" style="padding-top:8px;font-size:10px;color:#667363;word-break:break-all;">
                  ${transactionId}
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- DASHBOARD CTA -->
        <tr>
          <td align="center" style="padding:5px 24px 26px;">
            <a href="${dashboardUrl}"
              style="display:inline-block;background:#63854a;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:13px 25px;border-radius:8px;">
              View order in dashboard &rarr;
            </a>
            <div style="font-size:10px;color:#929c8e;margin-top:10px;">
              Review the order and start processing it.
            </div>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td style="background:#17251b;padding:19px 24px;">
            <div style="font-size:13px;font-weight:700;color:#ffffff;">
              ${escapeHtml(shopName)}
            </div>
            <div style="font-size:10px;line-height:18px;color:#bdcbb8;margin-top:5px;">
              ${shopOwnerName} · ${shopOwnerEmail}<br>
              Store contact: ${shopPhone}
            </div>
            <div style="border-top:1px solid #354437;margin-top:14px;padding-top:12px;font-size:10px;color:#9eae9b;">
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
};

export default shopNewOrderEmail;
