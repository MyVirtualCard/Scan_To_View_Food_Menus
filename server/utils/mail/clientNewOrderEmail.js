const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value));

const formatDate = (date) =>
  new Date(date || Date.now()).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

export const clientNewOrderEmail = ({ order, shop, shopOwner }) => {
  const logo =
    shop?.logo?.url ||
    "https://dummyimage.com/150x150/22c55e/ffffff&text=SHOP";

  const statusColor = {
    pending: "#f59e0b",
    confirmed: "#16a34a",
    processing: "#2563eb",
    shipped: "#8b5cf6",
    delivered: "#059669",
    cancelled: "#dc2626",
  };

  const paymentColor = {
    paid: "#16a34a",
    pending: "#f59e0b",
    failed: "#dc2626",
    cod: "#2563eb",
  };

  const orderStatus = order.status || "pending";

  const paymentStatus =
    order.paymentMethod === "cod"
      ? "cod"
      : order.paymentInfo?.razorpay_payment_id
        ? "paid"
        : "pending";

  const productRows = (order.items || [])
    .map(
      (item, index) => `

<tr>

<td
style="
padding:18px;
border-bottom:1px solid #ececec;
">

<table width="100%" cellspacing="0" cellpadding="0">

<tr>

<td width="90">

<img
src="${item.image || "https://dummyimage.com/90x90/f4f4f4/999999&text=Product"}"
width="80"
height="80"
style="
display:block;
border-radius:12px;
object-fit:cover;
border:1px solid #e5e7eb;
"
/>

</td>

<td
style="
padding-left:16px;
vertical-align:top;
">

<div
style="
font-size:16px;
font-weight:700;
color:#111827;
margin-bottom:4px;
">

${item.productName}

</div>

<div
style="
font-size:13px;
color:#6b7280;
margin-bottom:8px;
">

${item.selectedVariant || "Default Variant"}

</div>

<div
style="
display:inline-block;
background:#ecfdf5;
color:#16a34a;
padding:5px 10px;
border-radius:20px;
font-size:12px;
">

Qty :
<b>${item.quantity}</b>

</div>

</td>

<td
align="right"
style="vertical-align:top;">

<div
style="
font-size:15px;
font-weight:700;
color:#111827;
">

${money(item.finalPrice)}

</div>

<div
style="
font-size:12px;
color:#9ca3af;
margin-top:6px;
">

Unit :
${money(item.unitPrice)}

</div>

</td>

</tr>

</table>

</td>

</tr>

`,
    )
    .join("");

  return `

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<meta
name="viewport"
content="width=device-width, initial-scale=1.0">

<title>

New Order

</title>

</head>

<body
style="
margin:0;
padding:0;
background:#eef2f7;
font-family:
Arial,
Helvetica,
sans-serif;
">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
background:#eef2f7;
padding:40px 10px;
">

<tr>

<td align="center">

<table
width="720"
cellpadding="0"
cellspacing="0"
style="
max-width:720px;
background:#ffffff;
border-radius:18px;
overflow:hidden;
box-shadow:
0 10px 40px rgba(0,0,0,.08);
">

<!-- ================= HERO ================= -->
<tr>

<td
style="
background:linear-gradient(135deg,#1e3a8a,#2563eb,#60a5fa);
padding:20px 15px;
text-align:center;
">

<!-- Shop Name -->

<h1
style="
margin:22px 0 6px;
font-size:25px;
font-weight:800;
color:#ffffff;
">

${shop.shopName || shop.shopUsername}

</h1>

<!-- Success Badge -->

<div
style="
display:inline-block;
margin-top:12px;
background:rgba(255,255,255,.18);
color:#ffffff;
padding:8px 18px;
border-radius:30px;
font-size:14px;
font-weight:700;
">

✅ Order Confirmed

</div>

<!-- Heading -->

<h2
style="
margin:28px 0 12px;
font-size:28px;
font-weight:700;
color:#ffffff;
">

🎉 Thank You For Your Order!

</h2>

<!-- Greeting -->

<p
style="
margin:0 auto;
max-width:540px;
font-size:16px;
line-height:28px;
color:#ecfdf5;
">

Hi
<b>${order.deliveryAddress?.fullName}</b>,

Thank you for shopping with
<b>${shop.shopName || shop.shopUsername}</b>.

We've successfully received your order and our team has started preparing it.

We'll notify you as your order moves through each stage until it reaches your doorstep.

</p>

<!-- Order ID Card -->

<table
align="center"
cellpadding="0"
cellspacing="0"
style="
margin-top:30px;
background:#ffffff;
border-radius:14px;
padding:18px 24px;
">

<tr>

<td align="center">

<div
style="
font-size:12px;
color:#6b7280;
letter-spacing:1px;
text-transform:uppercase;
">

Order Number

</div>

<div
style="
margin-top:6px;
font-size:20px;
font-weight:800;
color:#16a34a;
">

${order.orderId}

</div>

<div
style="
margin-top:10px;
font-size:13px;
color:#6b7280;
">

Placed on ${formatDate(order.createdAt)}

</div>

</td>

</tr>

</table>

<!-- Small Trust Message -->

<p
style="
margin-top:28px;
font-size:14px;
color:#dcfce7;
line-height:24px;
">

📦 Estimated delivery updates will be shared by email as your order is packed, shipped, and out for delivery.

</p>

</td>

</tr>
<!-- ================= ORDER SUMMARY ================= -->

<tr>

<td style="padding:35px;">

<table
width="100%"
style="
background:#ffffff;
border:1px solid #e5e7eb;
border-radius:18px;
box-shadow:0 8px 20px rgba(0,0,0,.04);
">

<tr>

<td style="padding:28px;">

<h2
style="
margin:0 0 24px;
font-size:24px;
font-weight:800;
color:#111827;
">

📋 Order Summary

</h2>

<table width="100%">

<tr>

<td align="center" width="25%">

<div
style="
width:64px;
height:64px;
line-height:64px;
margin:auto;
background:#ecfdf5;
border-radius:50%;
font-size:30px;
">

📦

</div>

<div
style="
margin-top:12px;
font-size:13px;
color:#6b7280;
">

Order Status

</div>

<div
style="
margin-top:8px;
display:inline-block;
background:${statusColor[orderStatus]};
color:#fff;
padding:8px 18px;
border-radius:30px;
font-size:13px;
font-weight:700;
">

${orderStatus.toUpperCase()}

</div>

</td>

<td align="center" width="25%">

<div
style="
width:64px;
height:64px;
line-height:64px;
margin:auto;
background:#eff6ff;
border-radius:50%;
font-size:30px;
">

💳

</div>

<div
style="
margin-top:12px;
font-size:13px;
color:#6b7280;
">

Payment

</div>

<div
style="
margin-top:8px;
display:inline-block;
background:${paymentColor[paymentStatus]};
color:white;
padding:8px 18px;
border-radius:30px;
font-size:13px;
font-weight:700;
">

${paymentStatus.toUpperCase()}

</div>

</td>

<td align="center" width="25%">

<div
style="
width:64px;
height:64px;
line-height:64px;
margin:auto;
background:#fef3c7;
border-radius:50%;
font-size:30px;
">

📅

</div>

<div
style="
margin-top:12px;
font-size:13px;
color:#6b7280;
">

Order Date

</div>

<div
style="
margin-top:8px;
font-size:15px;
font-weight:700;
color:#111827;
">

${formatDate(order.createdAt)}

</div>

</td>

<td align="center" width="25%">

<div
style="
width:64px;
height:64px;
line-height:64px;
margin:auto;
background:#dcfce7;
border-radius:50%;
font-size:30px;
">

💰

</div>

<div
style="
margin-top:12px;
font-size:13px;
color:#6b7280;
">

Amount Paid

</div>

<div
style="
margin-top:8px;
font-size:22px;
font-weight:800;
color:#2563eb;
">

${money(order.grandTotal)}

</div>

</td>

</tr>

</table>

<!-- Divider -->

<hr
style="
margin:28px 0;
border:none;
border-top:1px solid #e5e7eb;
">

<!-- Timeline -->

<table width="100%">

<tr>

<td align="center">

<div style="font-size:32px;">✅</div>

<div
style="
margin-top:8px;
font-size:14px;
font-weight:700;
color:#16a34a;
">

Order Confirmed

</div>

</td>

<td align="center">

<div style="font-size:32px;">📦</div>

<div
style="
margin-top:8px;
font-size:14px;
color:#6b7280;
">

Preparing

</div>

</td>

<td align="center">

<div style="font-size:32px;">🚚</div>

<div
style="
margin-top:8px;
font-size:14px;
color:#6b7280;
">

Shipped

</div>

</td>

<td align="center">

<div style="font-size:32px;">🏠</div>

<div
style="
margin-top:8px;
font-size:14px;
color:#6b7280;
">

Delivered

</div>

</td>

</tr>

</table>

<div
style="
margin-top:30px;
background:#eff6ff;
border-left:5px solid #2563eb;
color:#1e3a8a;
padding:18px;
border-radius:12px;
font-size:15px;
color:#166534;
line-height:26px;
">

<b>What's Next?</b><br>

Our team is preparing your order.
You'll receive another email when your order has been packed and shipped.

</div>

</td>

</tr>

</table>

</td>

</tr>
<!-- ================= CUSTOMER + DELIVERY ================= -->

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="margin-top:30px;">

<tr>

<!-- CUSTOMER -->

<td
width="50%"
style="
padding-right:10px;
vertical-align:top;
">

<table
width="100%"
style="
background:#ffffff;
border:1px solid #e5e7eb;
border-radius:16px;
">

<tr>

<td
style="
padding:24px;
">

<div
style="
font-size:18px;
font-weight:700;
color:#111827;
margin-bottom:18px;
">

👤 Customer Information

</div>

<table width="100%">

<tr>
<td style="padding:8px 0;color:#6b7280;">Customer</td>
</tr>

<tr>
<td
style="
font-size:16px;
font-weight:700;
color:#111827;
">

${order.deliveryAddress?.fullName || "-"}

</td>
</tr>

<tr>

<td
style="
padding-top:18px;
color:#6b7280;
">

Phone

</td>

</tr>

<tr>

<td
style="
font-size:15px;
font-weight:600;
">

${order.deliveryAddress?.phone || "-"}

</td>

</tr>

<tr>

<td
style="
padding-top:18px;
color:#6b7280;
">

Email

</td>

</tr>

<tr>

<td
style="
font-size:15px;
font-weight:600;
word-break:break-all;
">

${order.deliveryAddress?.email || "Not Provided"}

</td>

</tr>

<tr>

<td
style="
padding-top:18px;
color:#6b7280;
">

Payment Method

</td>

</tr>

<tr>

<td>

<div
style="
margin-top:8px;
display:inline-block;
background:#dbeafe;
color:#1d4ed8;
padding:8px 18px;
border-radius:30px;
font-weight:bold;
">

${order.paymentMethod?.toUpperCase()}

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

<!-- ADDRESS -->

<td
width="50%"
style="
padding-left:10px;
vertical-align:top;
">

<table
width="100%"
style="
background:#ffffff;
border:1px solid #e5e7eb;
border-radius:16px;
">

<tr>

<td
style="
padding:24px;
">

<div
style="
font-size:18px;
font-weight:700;
color:#111827;
margin-bottom:18px;
">

📍 Delivery Address

</div>

<div
style="
background:#f9fafb;
border-radius:12px;
padding:18px;
">

<div
style="
font-size:16px;
font-weight:700;
color:#111827;
">

${order.deliveryAddress?.fullName}

</div>

<div
style="
margin-top:10px;
font-size:14px;
line-height:24px;
color:#4b5563;
">

${order.deliveryAddress?.line1 || ""}

${order.deliveryAddress?.line2 ? "<br>" + order.deliveryAddress.line2 : ""}

<br>

${order.deliveryAddress?.city || ""},

${order.deliveryAddress?.state || ""}

-

${order.deliveryAddress?.pincode || ""}

<br>

${order.deliveryAddress?.country || "India"}

</div>

</div>

<table
width="100%"
style="margin-top:20px;">

<tr>

<td>

<div
style="
background:#ecfdf5;
padding:14px;
border-radius:12px;
text-align:center;
">

<div
style="
font-size:12px;
color:#6b7280;
">

Delivery Type

</div>

<div
style="
margin-top:6px;
font-weight:700;
color:#16a34a;
">

HOME DELIVERY

</div>

</div>

</td>

<td width="12"></td>

<td>

<div
style="
background:#fff7ed;
padding:14px;
border-radius:12px;
text-align:center;
">

<div
style="
font-size:12px;
color:#6b7280;
">

Delivery Charge

</div>

<div
style="
margin-top:6px;
font-weight:700;
color:#ea580c;
">

${money(order.deliveryCharge)}

</div>

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

</table>

<!-- ================= QUICK SUMMARY ================= -->

<table
width="100%"
style="
margin-top:28px;
background:#f9fafb;
border:1px solid #e5e7eb;
border-radius:16px;
">

<tr>

<td
style="
padding:24px;
">

<table width="100%">

<tr>

<td align="center">

<div
style="
font-size:12px;
color:#6b7280;
">

Products

</div>

<div
style="
font-size:28px;
font-weight:800;
color:#111827;
">

${order.items.length}

</div>

</td>

<td align="center">

<div
style="
font-size:12px;
color:#6b7280;
">

Quantity

</div>

<div
style="
font-size:28px;
font-weight:800;
color:#111827;
">

${order.items.reduce((a, b) => a + b.quantity, 0)}

</div>

</td>

<td align="center">

<div
style="
font-size:12px;
color:#6b7280;
">

Grand Total

</div>

<div
style="
font-size:28px;
font-weight:800;
color:#16a34a;
">

${money(order.grandTotal)}

</div>

</td>

</tr>

</table>

</td>

</tr>

</table>

<!-- ================= PRODUCT LIST START ================= -->

<table
width="100%"
style="
margin-top:35px;
border:1px solid #e5e7eb;
border-radius:18px;
overflow:hidden;
">

<tr>

<td
style="
padding:22px;
background:#2563eb;
color:#fff;
font-size:22px;
font-weight:700;
">

🛒 Ordered Products

</td>

</tr>

${productRows}

</table>

<!-- ================= ORDER TOTALS ================= -->

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="
margin-top:35px;
">

<tr>

<td width="55%" style="vertical-align:top;padding-right:12px;">

<table
width="100%"
style="
background:#ffffff;
border:1px solid #e5e7eb;
border-radius:16px;
">

<tr>

<td style="padding:24px;">

<div
style="
font-size:22px;
font-weight:700;
margin-bottom:18px;
color:#111827;
">

💳 Payment Summary

</div>

<table width="100%">

<tr>

<td style="padding:10px 0;color:#6b7280;">
Payment Method
</td>

<td align="right">

<span
style="
background:#ecfdf5;
padding:8px 14px;
border-radius:25px;
color:#16a34a;
font-weight:bold;
">

${order.paymentMethod?.toUpperCase()}

</span>

</td>

</tr>

<tr>

<td style="padding:10px 0;color:#6b7280;">
Transaction ID
</td>

<td
align="right"
style="
font-weight:600;
font-size:13px;
">

${order.paymentInfo?.razorpay_payment_id || "-"}

</td>

</tr>

<tr>

<td style="padding:10px 0;color:#6b7280;">
Order Status
</td>

<td align="right">

<span
style="
background:${statusColor[orderStatus]};
color:white;
padding:8px 14px;
border-radius:25px;
font-weight:bold;
">

${orderStatus.toUpperCase()}

</span>

</td>

</tr>

<tr>

<td style="padding:10px 0;color:#6b7280;">
Payment Status
</td>

<td align="right">

<span
style="
background:${paymentColor[paymentStatus]};
color:white;
padding:8px 14px;
border-radius:25px;
font-weight:bold;
">

${paymentStatus.toUpperCase()}

</span>

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

<!-- TOTAL CARD -->

<td width="45%" style="vertical-align:top;">

<table
width="100%"
style="
background:linear-gradient(145deg,#0f172a,#1e3a8a);
color:white;
border-radius:18px;
">

<tr>

<td style="padding:26px;">

<div
style="
font-size:22px;
font-weight:700;
margin-bottom:20px;
">

Order Total

</div>

<table width="100%">

<tr>

<td style="padding:10px 0;">
Subtotal
</td>

<td align="right">

${money(order.subTotal)}

</td>

</tr>

<tr>

<td style="padding:10px 0;">
Delivery Charge
</td>

<td align="right">

${money(order.deliveryCharge)}

</td>

</tr>

<tr>

<td style="padding:10px 0;">
GST

</td>

<td align="right">

${money(order.gst)}

</td>

</tr>

<tr>

<td style="padding:10px 0;">
Discount

</td>

<td align="right">

-${money(order.discount || 0)}

</td>

</tr>

<tr>

<td colspan="2">

<hr
style="
margin:18px 0;
border:none;
border-top:1px solid rgba(255,255,255,.15);
">

</td>

</tr>

<tr>

<td
style="
font-size:22px;
font-weight:700;
">

Grand Total

</td>

<td
align="right"
style="
font-size:26px;
font-weight:800;
color:#93c5fd;
">

${money(order.grandTotal)}

</td>

</tr>

</table>

</td>

</tr>

</table>

</td>

</tr>

</table>

<!-- ================= ACTION BUTTON ================= -->

<table
width="100%"
style="margin-top:40px;">

<tr>

<td align="center">

<a
href="${process.env.FRONTEND_URL}/${shop.shopUsername}/my-account/orders"

style="
display:inline-block;
background:linear-gradient(90deg,#2563eb,#3b82f6);
color:white;
padding:18px 36px;
font-size:17px;
font-weight:bold;
border-radius:50px;
text-decoration:none;
">

📦 Track My Order

</a>

</td>

</tr>

</table>




<!-- ================= PREMIUM FOOTER ================= -->

<table
width="100%"
style="
margin-top:45px;
background:linear-gradient(135deg,#0f172a,#1d4ed8);
color:white;
border-radius:18px 18px 0 0;
">

<tr>

<td
align="center"
style="
padding:20px 15px;
">

<!-- Shop Name -->

<div
style="
font-size:25px;
font-weight:800;
margin-bottom:12px;
letter-spacing:.5px;
">

${shop?.shopName || shop?.shopUsername}

</div>

<!-- Thank You -->

<div
style="
font-size:18px;
font-weight:600;
color:#4ade80;
margin-bottom:18px;
">

🎉 Thank You For Your Order!

</div>

<!-- Message -->

<div
style="
color:#cbd5e1;
font-size:15px;
line-height:28px;
max-width:560px;
margin:0 auto;
">

Hi <b style="color:#fff;">${order.deliveryAddress?.fullName}</b>,

Thank you for shopping with
<b style="color:#ffffff;">
${shop?.shopName || shop?.shopUsername}
</b>.

We've successfully received your order and our team has started preparing it.

You'll receive another email as your order progresses through each stage—from confirmation to delivery.

We truly appreciate your trust and hope you enjoy your purchase. ❤️

</div>

<!-- Divider -->

<div
style="
margin:30px auto;
width:80%;
height:1px;
background:rgba(255,255,255,.12);
">

</div>

<!-- Support -->

<table
width="100%"
style="
max-width:550px;
margin:auto;
font-size:14px;
color:#cbd5e1;
">

<tr>

<td align="center">

📞<br>

<b style="color:white;">
${shop?.phone || "-"}
</b>

</td>

<td align="center">

✉️<br>

<b style="color:#fff;">
${shopOwner?.email || "support@onlineshop4u.in"}
</b>

</td>

</tr>

</table>

<!-- Small Note -->

<div
style="
margin-top:28px;
font-size:13px;
color:#94a3b8;
line-height:24px;
">

Need help with your order?

Simply reply to this email or contact our customer support team.

</div>

<!-- Copyright -->

<div
style="
margin-top:35px;
padding-top:20px;
border-top:1px solid rgba(255,255,255,.08);
font-size:12px;
color:#64748b;
line-height:22px;
">

© ${new Date().getFullYear()}
<b style="color:white;">
${shop?.shopName || shop?.shopUsername}
</b>

<br>

Powered by
<b style="color:#4ade80;">
OnlineShop4U
</b>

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

export default clientNewOrderEmail;
