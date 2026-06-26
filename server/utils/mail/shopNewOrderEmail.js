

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

export const shopNewOrderEmail = ({
  order,
  shop,
  shopOwner,
}) => {
console.log(shop?.logo)
const logo =
shop?.logo?.url ||
"https://dummyimage.com/150x150/22c55e/ffffff&text=SHOP";

const statusColor={
pending:"#f59e0b",
confirmed:"#16a34a",
processing:"#2563eb",
shipped:"#8b5cf6",
delivered:"#059669",
cancelled:"#dc2626"
};

const paymentColor={
paid:"#16a34a",
pending:"#f59e0b",
failed:"#dc2626",
cod:"#2563eb"
};

const orderStatus=order.status || "pending";

const paymentStatus=
order.paymentMethod==="cod"
?"cod"
:order.paymentInfo?.razorpay_payment_id
?"paid"
:"pending";

const productRows=(order.items||[])
.map((item,index)=>`

<tr>

<td
style="
padding:8px;
border-bottom:1px solid #ececec;
">

<table width="100%" cellspacing="0" cellpadding="0">

<tr>
<td width="95" align="center" valign="top">

<table
cellpadding="0"
cellspacing="0"
style="
width:82px;
height:82px;
background:#fff;
border:1px solid #e5e7eb;
border-radius:12px;
">

<tr>

<td align="center" valign="middle">

<img
src="${logo}"
alt="${shop?.shopUsername}"
width="70"
height="70"
style="
display:block;
width:70px;
height:70px;
border-radius:8px;
border:0;
outline:none;
text-decoration:none;
"
/>

</td>

</tr>

</table>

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

`)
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
background:
linear-gradient(
135deg,
#16a34a,
#22c55e,
#4ade80
);

padding:45px;
text-align:center;
">

<img

src="${logo}"

width="110"

height="110"

style="
background:#fff;
padding:10px;
border-radius:60px;
border:5px solid rgba(255,255,255,.25);
object-fit:cover;
"

/>

<h1
style="
margin:18px 0 8px;
font-size:32px;
font-weight:800;
color:#fff;
">

${shop.shopName || shop.shopUsername}

</h1>

<p
style="
margin:0;
font-size:17px;
color:#dcfce7;
">

🎉 Congratulations!

A new customer has placed an order.

</p>

<div
style="
margin-top:28px;
display:inline-block;
background:#fff;
padding:12px 22px;
border-radius:40px;
font-size:14px;
font-weight:700;
color:#16a34a;
">

🛒 Order ID :
${order.orderId}

</div>

</td>

</tr>

<!-- ===== ORDER STATUS CARD ===== -->

<tr>

<td style="padding:35px;">

<table
width="100%"
style="
background:#f9fafb;
border:1px solid #ececec;
border-radius:14px;
">

<tr>

<td
style="
padding:25px;
">

<table width="100%">

<tr>

<td>

<div
style="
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
color:white;
padding:8px 16px;
border-radius:30px;
font-weight:bold;
">

${orderStatus.toUpperCase()}

</div>

</td>

<td align="right">

<div
style="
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
padding:8px 16px;
border-radius:30px;
font-weight:bold;
">

${paymentStatus.toUpperCase()}

</div>

</td>

</tr>

<tr>

<td colspan="2">

<hr
style="
margin:22px 0;
border:none;
border-top:1px solid #ececec;
">

</td>

</tr>

<tr>

<td>

<div
style="
font-size:13px;
color:#6b7280;
">

Order Date

</div>

<div
style="
margin-top:6px;
font-size:15px;
font-weight:700;
">

${formatDate(order.createdAt)}

</div>

</td>

<td align="right">

<div
style="
font-size:13px;
color:#6b7280;
">

Grand Total

</div>

<div
style="
margin-top:6px;
font-size:24px;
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
background:#eff6ff;
color:#2563eb;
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

${order.deliveryAddress?.line2 ? "<br>"+order.deliveryAddress.line2 : ""}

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

${order.items.reduce((a,b)=>a+b.quantity,0)}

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
background:#16a34a;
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
background:#111827;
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
color:#4ade80;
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
background:linear-gradient(90deg,#16a34a,#22c55e);
color:white;
padding:18px 36px;
font-size:17px;
font-weight:bold;
border-radius:50px;
text-decoration:none;
">

🛒 View Orders Dashboard

</a>

</td>

</tr>

</table>

<!-- ================= SHOP DETAILS ================= -->

<table
width="100%"
style="
margin-top:35px;
background:#f9fafb;
border:1px solid #e5e7eb;
border-radius:18px;
">

<tr>

<td style="padding:26px;">

<div
style="
font-size:22px;
font-weight:700;
margin-bottom:16px;
">

🏪 Shop Information

</div>

<table width="100%">

<tr>

<td width="50%">

<b>Shop</b><br>

${shop.shopName || shop.shopUsername}

</td>

<td>

<b>Owner</b><br>

${shopOwner.name || "-"}

</td>

</tr>

<tr>

<td style="padding-top:18px;">

<b>Email</b><br>

${shopOwner.email || "-"}

</td>

<td style="padding-top:18px;">

<b>Phone</b><br>

${shop.phone || "-"}

</td>

</tr>

</table>

</td>

</tr>

</table>

<!-- ================= FOOTER ================= -->

<table
width="100%"
style="
margin-top:45px;
background:#0f172a;
color:white;
border-radius:18px 18px 0 0;
">

<tr>

<td
align="center"
style="
padding:45px 30px;
">

<div
style="
font-size:30px;
font-weight:800;
margin-bottom:10px;
">

${shop.shopName || shop.shopUsername}

</div>

<div
style="
color:#cbd5e1;
font-size:15px;
line-height:28px;
">

A new order has been received in your OnlineShop4U store.

Please process this order as soon as possible.

</div>

<div
style="
margin-top:25px;
font-size:13px;
color:#94a3b8;
">

Powered by <b>OnlineShop4U</b>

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