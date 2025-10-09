import Order from "../models/Orders.model.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import Razorpay from "razorpay";
import PaymentSettingModel from "../models/PaymentSetting.model.js";
import mongoose from "mongoose";
import PDFDocument from "pdfkit";

import ClientsAuthModel from "../models/ClientsAuth.model.js";
import ShopModel from "../models/Shop.model.js";
import axios from "axios";

// 🔹 Create Order (COD or Razorpay)
export const createOrder = async (req, res) => {
  try {
    const {
      clientId,
      shopId,
      shopUsername,
      items,
      address,
      subTotal,
      discount,
      deliveryCharge,
      gst,
      grandTotal,
      totalAmount,
      paymentMethod,
      email,
      isGuest,
    } = req.body;

    if (!items || items.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No items in order" });
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    // COD flow
    if (paymentMethod === "cod") {
      const newOrder = new Order({
        clientId,
        shopId,
        shopUsername,
        items,
        address,
        subTotal,
        discount,
        deliveryCharge,
        gst,
        grandTotal,
        totalAmount,
        paymentMethod,
        deliveryOtp: otp,
        status: "pending",
        isGuest,
      });

      await newOrder.save(); // ✅ orderId auto-generated

      // Email OTP
      if (email || address?.email) {
        const shopUrl = `${process.env.FRONTEND_URL}/${shopUsername}`;
        const itemsHtml = items
          .map(
            (it) => `
          <tr>
            <td>${it.itemName}</td>
            <td>${it.qty}${it.unit}</td>
            <td>₹${it.price}</td>
          </tr>`
          )
          .join("");

        const mailHtml = `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:20px;">
            <h2>Thank you for your order 🎉</h2>
            <p>Hello <b>${address?.name || "Customer"}</b>,</p>
            <p>Use the OTP below for delivery confirmation:</p>
            <div style="font-size:24px;font-weight:bold;color:#e74c3c;">${otp}</div>
            <h3>Order Details</h3>
            <table style="border-collapse:collapse;width:100%">
              <thead><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead>
              <tbody>${itemsHtml}</tbody>
            </table>
            <p><b>Grand Total:</b> ₹${grandTotal || totalAmount}</p>
            <a href="${shopUrl}">Visit Shop</a>
          </div>`;

        await transporter.sendMail({
          from: `"${shopUsername}" <${process.env.SMTP_USER}>`,
          to: email || address?.email,
          subject: `Order Confirmation - ${shopUsername}`,
          html: mailHtml,
        });
      }

      return res.status(201).json({
        success: true,
        message: "Order placed (COD)",
        order: newOrder,
      });
    }

    // Razorpay flow
    if (paymentMethod === "razorpay") {
      const shopObjectId = new mongoose.Types.ObjectId(shopId);
      const paymentSettings = await PaymentSettingModel.findOne({
        shopId: shopObjectId,
      });
      if (!paymentSettings)
        return res
          .status(404)
          .json({ success: false, message: "Payment settings not found!" });

      const credentials =
        paymentSettings.mode === "live"
          ? paymentSettings.liveCredentials
          : paymentSettings.testCredentials;

      const razorpay = new Razorpay({
        key_id: credentials.apiKey,
        key_secret: credentials.secretKey,
      });

      const options = {
        amount: Math.round((grandTotal || totalAmount) * 100),
        currency: "INR",
        receipt: `rcpt_${Date.now()}`,
        notes: { clientId, shopId, shopUsername, email },
      };

      const razorpayOrder = await razorpay.orders.create(options);

      const newOrder = new Order({
        clientId,
        shopId,
        shopUsername,
        items,
        address,
        subTotal,
        discount,
        deliveryCharge,
        gst,
        grandTotal,
        totalAmount,
        deliveryOtp: otp,
        paymentMethod: "razorpay",
        status: "pending",
        isGuest,
        paymentInfo: { razorpay_order_id: razorpayOrder.id },
      });

      await newOrder.save();

      return res.status(201).json({
        success: true,
        message: "Razorpay order created",
        order: newOrder,
        razorpayOrder,
        key: credentials.apiKey,
      });
    }

    return res
      .status(400)
      .json({ success: false, message: "Invalid payment method" });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Create Razorpay Order (No DB insert here)
export const createRazorpayOrder = async (req, res) => {
  try {
    const {
      clientId,
      shopId,
      shopUsername,
      items,
      address,
      subTotal,
      discount,
      deliveryCharge,
      gst,
      grandTotal,
      totalAmount,
      email,
      isGuest,
    } = req.body;

    if (!items || items.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No items in order" });
    }

    const shopObjectId = new mongoose.Types.ObjectId(shopId);
    const checkPaymentData = await PaymentSettingModel.findOne({
      shopId: shopObjectId,
    });

    if (!checkPaymentData) {
      return res.status(404).json({
        success: false,
        message: "Payment settings not found for this shop!",
      });
    }

    // Pick test or live creds
    const credentials =
      checkPaymentData.mode === "live"
        ? checkPaymentData.liveCredentials
        : checkPaymentData.testCredentials;

    const razorpay = new Razorpay({
      key_id: credentials.apiKey,
      key_secret: credentials.secretKey,
    });

    // 🔹 Create Razorpay order
    const options = {
      amount: Math.round(totalAmount * 100), // paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
      notes: { clientId, shopId, shopUsername, email },
    };

    const razorpayOrder = await razorpay.orders.create(options);

    return res.status(201).json({
      success: true,
      message: "Razorpay order created",
      razorpayOrder,
      key: credentials.apiKey, // frontend needs this
    });
  } catch (error) {
    console.error("Create Razorpay order error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// ✅ Utility: Generate Professional Paid Invoice PDF

export const generateInvoicePDF = async (
  orderData,
  shopLogoUrl = null,
  clientData
) => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margin: 20,
        size: "A4",
        bufferPages: true,
      });
      const chunks = [];
      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));

      const pageWidth = doc.page.width - 100;
      const pageHeight = doc.page.height;

      // --- HEADER ---
      let headerY = 30;
      if (shopLogoUrl) {
        try {
          const res = await axios.get(shopLogoUrl, {
            responseType: "arraybuffer",
          });
          const imgBuffer = Buffer.from(res.data, "binary");
          doc.image(imgBuffer, doc.page.width / 2 - 60, headerY, { width: 80 });
          headerY += 85;
        } catch {
          console.log("Logo load failed");
        }
      }

      doc
        .fontSize(18)
        .fillColor("#1f2937")
        .text("ORDER INVOICE", 0, headerY, { align: "center" });
      doc.moveDown(1);

      // --- SHOP INFO & INVOICE META ---
      const startY = doc.y + 10;
      const leftX = 50;
      const rightX = pageWidth / 2 + 50;

      doc.fontSize(9).fillColor("#444");
      doc.text(
        `Shop:\n${orderData?.address?.addressLine1 || ""}\n${
          orderData?.address?.city || ""
        }, ${orderData?.address?.state || ""} - ${
          orderData?.address?.pincode || ""
        }\n${orderData?.address?.country || ""}\nPhone: ${
          orderData?.address?.phone || ""
        }`,
        leftX,
        startY
      );

      doc.text(
        `Invoice Date: ${new Date().toLocaleString()}\nOrder ID: ${
          orderData?.paymentInfo?.razorpay_order_id
        }\nPayment ID: ${orderData?.paymentInfo?.razorpay_payment_id}`,
        rightX,
        startY,
        { align: "right" }
      );

      // --- CUSTOMER INFO ---
      doc.moveDown(3);
      doc
        .fontSize(10)
        .fillColor("#222")
        .text("Billing Address", 50, doc.y, { underline: true });
      doc.fontSize(9).fillColor("#444");
      doc.text(clientData?.fullName || "Customer Name", 50);
      doc.text(orderData?.address?.line1 || "", 50);
      doc.text(
        `${orderData?.address?.city || ""}, ${
          orderData?.address?.state || ""
        } - ${orderData?.address?.pincode || ""}`,
        50
      );
      doc.text(`Phone: ${orderData?.address?.phone || ""}`, 50);

      // --- ITEMS TABLE FUNCTION ---
      const drawTable = async (items, title) => {
        if (!items?.length) return doc.y;

        doc.moveDown(1);

        const startX = 50; // reset X for table title
        const startY = doc.y; // current Y
        doc
          .fontSize(10)
          .fillColor("#222")
          .text(title, startX, startY, { underline: true });

        doc.moveDown(0.3);

        const colPercents = [0.05, 0.1, 0.35, 0.15, 0.1, 0.12, 0.13];
        const colWidths = colPercents.map((p) => p * pageWidth);
        const headers = [
          "#",
          "Img",
          "Item",
          "Size/Var",
          "Qty",
          "Price",
          "Offer",
        ];
        let y = doc.y;

        // Table header
        let x = 50;
        headers.forEach((h, i) => {
          doc.rect(x, y, colWidths[i], 18).fill("#007bff").stroke();
          doc
            .fillColor("white")
            .fontSize(8)
            .text(h, x + 2, y + 5, {
              width: colWidths[i] - 4,
              align: "center",
            });
          x += colWidths[i];
        });
        y += 18;

        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          x = 50;
          const rowH = 38;

          doc.fillColor("#000");
          for (let j = 0; j < colWidths.length; j++) {
            doc
              .rect(x, y, colWidths[j], rowH)
              .fill(i % 2 === 0 ? "#f9f9f9" : "#fff")
              .stroke();
            x += colWidths[j];
          }

          x = 50;
          doc
            .fillColor("#333")
            .fontSize(8)
            .text(i + 1, x, y + 14, { width: colWidths[0], align: "center" });
          x += colWidths[0];

          // Image cell
          if (item.image) {
            try {
              const res = await axios.get(item.image, {
                responseType: "arraybuffer",
              });
              const imgBuffer = Buffer.from(res.data, "binary");
              const img = doc.openImage(imgBuffer);
              const maxW = colWidths[1] - 6;
              const maxH = rowH - 6;
              const ratio = Math.min(maxW / img.width, maxH / img.height);
              doc.image(imgBuffer, x + 3, y + 3, {
                width: img.width * ratio,
                height: img.height * ratio,
              });
            } catch {
              doc.rect(x + 3, y + 3, colWidths[1] - 6, rowH - 6).stroke();
            }
          }
          x += colWidths[1];

          const fields = [
            item.itemName || "-",
            item.size || item.label || "-",
            item.quantity?.toString() || "-",
            item.price?.toString() || "-",
            item.offerPrice?.toString() || "-",
          ];

          fields.forEach((text, idx) => {
            doc
              .fontSize(8)
              .fillColor("#333")
              .text(text, x + 2, y + 14, {
                width: colWidths[idx + 2] - 4,
                align: "center",
              });
            x += colWidths[idx + 2];
          });

          y += rowH;
        }

        doc.moveDown(0.5);
        return y + 10;
      };

      // --- DRAW ALL PRODUCT TYPES DYNAMICALLY ---
      const productTypes = [
        { items: orderData.groceryItems, title: "Grocery Items" },
        { items: orderData.clothItems, title: "Clothing Items" },
        { items: orderData.electronicsItems, title: "Electronics Items" }, // add more if needed
      ];

      let tableEndY = doc.y;
      for (const type of productTypes) {
        if (type.items?.length) {
          tableEndY = await drawTable(type.items, type.title);
          doc.y = tableEndY; // ensure Y is updated for next table
        }
      }

      // --- SUMMARY (RIGHT-ALIGNED BOX) ---
      const summaryX = pageWidth - 40;
      const summaryY = Math.min(tableEndY + 10, pageHeight - 120);

      doc.fontSize(9).fillColor("#333");
      doc.text(`Subtotal: ${orderData.subTotal}`, summaryX, summaryY);
      doc.text(
        `Delivery: ${
          orderData.deliveryCharge != 0 ? orderData.deliveryCharge : "Free"
        }`,
        summaryX,
        summaryY + 12
      );
      doc.text(`GST: ${orderData.gst}`, summaryX, summaryY + 24);
      doc
        .font("Helvetica-Bold")
        .text(`Grand Total: ${orderData.grandTotal}`, summaryX, summaryY + 36);
      doc.font("Helvetica");

      // --- FOOTER ---
      doc.moveDown(2);
      doc
        .moveTo(50, doc.y)
        .lineTo(doc.page.width - 50, doc.y)
        .strokeColor("#ddd")
        .stroke();
      doc.moveDown(1);

      const footerWidth = doc.page.width - 100;
      doc
        .fontSize(8)
        .fillColor("#555")
        .text("Thank you for shopping with us!", 50, doc.y, {
          width: footerWidth,
          align: "center",
        });
      doc
        .fontSize(7)
        .fillColor("#999")
        .text(
          `${orderData.shopUsername} | Powered by OnlineShop4U.in`,
          50,
          doc.y + 12,
          { width: footerWidth, align: "center" }
        );

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

const htmlInvoiceEmail = (orderData, shopLogoUrl, shopData, clientData) => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color:#333; max-width:600px; margin:auto; border:1px solid #e0e0e0; border-radius:8px; overflow:hidden; background:#fafafa;">

  <!-- Gradient Header -->
  <div style="background: linear-gradient(90deg, #3498db, #2ecc71); padding:5px; text-align:center; color:#fff;">
    <img src="${shopLogoUrl || "https://via.placeholder.com/150"}" alt="${
  orderData.shopUsername
}" style="max-width:200px; height:auto; display:block; margin:0 auto 10px;" />
    <h1 style="margin:0; font-size:24px;">${orderData.shopUsername}</h1>
    <p style="margin:5px 0 0; font-size:14px;">Your trusted online store</p>
  </div>

  <!-- Greeting -->
  <div style="padding:20px;">
    <p style="font-size:16px;">Hi <b>${
      clientData?.fullName || "Valued Customer"
    }</b>,</p>
    <p style="font-size:15px; line-height:1.6; color:#555;">
      Thank you for your order! We have successfully received your payment. Below are the details of your purchase:
    </p>

    <!-- Order Table -->
    <table style="width:100%; border-collapse:collapse; margin-top:15px;">
      <thead>
        <tr style="background:#ecf0f1; text-align:left;">
          <th style="padding:10px; border-bottom:1px solid #ddd;">Product</th>
          <th style="padding:10px; border-bottom:1px solid #ddd;">Qty</th>
          <th style="padding:10px; border-bottom:1px solid #ddd;">Price</th>
          <th style="padding:10px; border-bottom:1px solid #ddd;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${orderData.items
          .map(
            (item) => `
          <tr>
            <td style="padding:10px; border-bottom:1px solid #ddd;">${
              item.itemName
            }</td>
            <td style="padding:10px; border-bottom:1px solid #ddd;">${
              item.quantity
            }</td>
            <td style="padding:10px; border-bottom:1px solid #ddd;">₹${
              item.price
            }</td>
            <td style="padding:10px; border-bottom:1px solid #ddd;">₹${
              item.price * item.quantity
            }</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>

    <!-- Summary & OTP -->
    <div style="margin-top:20px; padding:15px; background:#f9f9f9; border-radius:6px; border:1px solid #ddd;">
      <p style="margin:5px 0; font-size:15px;"><b>Grand Total:</b> ₹${
        orderData?.grandTotal
      }</p>
      <p style="margin:5px 0; font-size:15px;"><b>Delivery OTP:</b> ${
        orderData?.deliveryOtp
      }</p>
      <p style="margin:5px 0; font-size:15px;"><b>Order ID:</b> ${
        orderData?.orderId || "N/A"
      }</p>
      <p style="margin:5px 0; font-size:15px;"><b>Payment Status:</b> Paid ✅</p>
    </div>

    <!-- CTA Buttons -->
    <div style="text-align:center; margin:25px 0;">
    <a href="${
      process.env.FRONTEND_URL
        ? `${process.env.FRONTEND_URL}/${shopData?.shopUsername}/orders`
        : "#"
    }" 
   style="display:inline-block; margin:5px; padding:12px 25px; font-size:15px; color:#fff; 
          background: linear-gradient(90deg, #3498db, #2980b9); border-radius:6px; 
          text-decoration:none; font-weight:600;">
  View Your Order
</a>

      <a href="${
        process.env.FRONTEND_URL
          ? `${process.env.FRONTEND_URL}/${shopData?.shopUsername}`
          : "#"
      }"  style="display:inline-block; margin:5px; padding:12px 25px; font-size:15px; color:#fff; background: linear-gradient(90deg, #2ecc71, #27ae60); border-radius:6px; text-decoration:none; font-weight:600;">
        Visit Our Site
      </a>
    </div>

    <p style="font-size:15px; line-height:1.6; color:#555;">
      We’ll notify you as soon as your order is out for delivery. Once received, please verify your order with the OTP provided above.
    </p>

    <!-- Footer -->
    <div style="margin-top:30px; text-align:center; font-size:14px; color:#777;">
      <p>Thank you for shopping with <b>${orderData?.shopUsername}</b>!</p>
      <p style="margin:5px 0;">Need help? Contact us at <a href="tel:${
        shopData?.phone
      }" style="color:#3498db;">${
  "+91-" + shopData?.phone || "support@example.com"
}</a></p>
    </div>
  </div>
</div>
`;

// ✅ Email Transporter (Hostinger SMTP)
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// export const verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       address,
//       subTotal,
//       discount,
//       deliveryCharge,
//       gst,
//       grandTotal,
//       totalAmount,
//       email,
//       isGuest,
//     } = req.body;

//     const paymentSettings = await PaymentSettingModel.findOne({
//       shopId: new mongoose.Types.ObjectId(shopId),
//     });

//     if (!paymentSettings) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Payment settings not found" });
//     }

//     const credentials =
//       paymentSettings.mode === "live"
//         ? paymentSettings.liveCredentials
//         : paymentSettings.testCredentials;

//     // 🔹 Verify Razorpay signature
//     const generatedSignature = crypto
//       .createHmac("sha256", credentials.secretKey)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (generatedSignature !== razorpay_signature) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid payment signature" });
//     }

//     // 🔹 Generate OTP for delivery
//     const otp = crypto.randomInt(100000, 999999).toString();

//     // 🛑 Sanitize items
//     const sanitizedItems = items.map((item) => ({
//       _id: item._id,
//       itemName: item.itemName,
//       quantity: item.quantity,
//       unit: item.unit,
//       packOf: item.packOf,
//       size: item.selectedSize?.size || null,
//       price: item.selectedSize?.offerPrice || item.finalPrice,
//       total: (item.selectedSize?.offerPrice || item.finalPrice) * item.quantity,
//       image:
//         item.ImageType === "Paste_Image_Address"
//           ? item.ImageAddress
//           : item?.image?.url || null,
//       outofStock: item.outofStock || false,
//     }));

//     // 🔹 Save confirmed order
//     const newOrder = new Order({
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       clothItems: sanitizedItems,
//       address,
//       subTotal,
//       discount,
//       deliveryCharge,
//       gst,
//       grandTotal,
//       totalAmount,
//       deliveryOtp: otp,
//       paymentMethod: "razorpay",
//       status: "pending",
//       isGuest,
//       email,
//       paymentInfo: {
//         razorpay_order_id,
//         razorpay_payment_id,
//         razorpay_signature,
//         status: "paid",
//       },
//     });

//     await newOrder.save();
// // Example: if you store logo URL in shop settings
// const shopLogoUrl = paymentSettings.logoUrl || null;

// // Generate Invoice
// const pdfBuffer = await generateInvoicePDF(newOrder, shopLogoUrl);

// // Send email with invoice
// await transporter.sendMail({
//   from: `"${shopUsername}" <${process.env.SMTP_USER}>`,
//   to: email,
//   subject: `Order Confirmation & Invoice - ${shopUsername}`,
//   html: `
//     <h2>Thank you for your order!</h2>
//     <p>Hi <b>${email}</b>,</p>
//     <p>Your payment was successfully received. Please find your invoice attached.</p>
//     <p><b>Grand Total:</b> ₹${grandTotal}</p>
//     <p><b>Delivery OTP:</b> ${otp}</p>
//     <br/>
//     <p>We’ll notify you once your order is out for delivery.</p>
//     <p>Best regards,<br/><b>${shopUsername}</b></p>
//   `,
//   attachments: [
//     {
//       filename: `invoice_${razorpay_order_id}.pdf`,
//       content: pdfBuffer,
//     },
//   ],
// });

//     res.status(200).json({
//       success: true,
//       message: "Payment verified, order created & invoice sent",
//       order: newOrder,
//     });
//   } catch (error) {
//     console.error("Verify Razorpay Payment error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// ✅ Verify Razorpay Payment

// export const verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       address,
//       subTotal,
//       discount,
//       deliveryCharge,
//       gst,
//       grandTotal,
//       totalAmount,
//       email,
//       isGuest,
//     } = req.body;

//     // ---------------------------------------------------------
//     // 1. Validate Shop + Payment Settings
//     // ---------------------------------------------------------
//     const shopData = await ShopModel.findById(shopId).lean();
//     if (!shopData) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }

//     const paymentSettings = await PaymentSettingModel.findOne({
//       shopId: new mongoose.Types.ObjectId(shopId),
//     });
//     if (!paymentSettings) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Payment settings not found" });
//     }

//     const credentials =
//       paymentSettings.mode === "live"
//         ? paymentSettings.liveCredentials
//         : paymentSettings.testCredentials;

//     // ---------------------------------------------------------
//     // 2. Verify Razorpay Signature
//     // ---------------------------------------------------------
//     const generatedSignature = crypto
//       .createHmac("sha256", credentials.secretKey)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (generatedSignature !== razorpay_signature) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid payment signature" });
//     }

//     // ---------------------------------------------------------
//     // 3. Prepare Items & Generate Delivery OTP
//     // ---------------------------------------------------------
//     const deliveryOtp = crypto.randomInt(100000, 999999).toString();

//     const sanitizedItems = items.map((item) => ({
//       _id: item._id,
//       itemName: item.itemName,
//       quantity: item.quantity,
//       unit: item.unit,
//       packOf: item.packOf,
//       size: item.selectedSize?.size || null,
//       price: item.selectedSize?.offerPrice || item.finalPrice,
//       total: (item.selectedSize?.offerPrice || item.finalPrice) * item.quantity,
//       image:
//         item.ImageType === "Paste_Image_Address"
//           ? item.ImageAddress
//           : item?.image?.url || null,
//       outofStock: item.outofStock || false,
//     }));

//     // ---------------------------------------------------------
//     // 4. Save Confirmed Order
//     // ---------------------------------------------------------
//     const newOrder = await new Order({
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       clothItems: sanitizedItems,
//       address,
//       subTotal,
//       discount,
//       deliveryCharge,
//       gst,
//       grandTotal,
//       totalAmount,
//       deliveryOtp,
//       paymentMethod: "razorpay",
//       status: "pending",
//       isGuest,
//       email,
//       paymentInfo: {
//         razorpay_order_id,
//         razorpay_payment_id,
//         razorpay_signature,
//         status: "paid",
//       },
//     }).save();
//     let clientData = null;
//     if (clientId) {
//       clientData = await ClientsAuthModel.findById(clientId)
//         .select("fullName email phone")
//         .lean();
//     }
//     // ---------------------------------------------------------
//     // 5. Generate Invoice PDF
//     // ---------------------------------------------------------
//     const shopLogoUrl = shopData?.logo?.url || paymentSettings.logoUrl || null;

//     const orderDataForInvoice = {
//       ...newOrder.toObject(),
//       shopUsername: shopData.shopName || shopUsername,
//       ...address,
//       address: {
//         addressLine1: shopData.addressLine1 || "N/A",
//         pincode: shopData.pincode || "000000",
//         phone: shopData.phone || "N/A",
//         city: shopData.city || "N/A",
//         state: shopData.state || "N/A",
//         country: shopData.country || "N/A",
//       },
//     };

//     const pdfBuffer = await generateInvoicePDF(
//       orderDataForInvoice,
//       shopLogoUrl,
//       clientData
//     );

//     // ---------------------------------------------------------
//     // 6. Send Invoice Email
//     // ---------------------------------------------------------
//     if (email) {
//       await transporter.sendMail({
//         from: `"${shopData.shopName}" <${process.env.SMTP_USER}>`,
//         to: email,
//         subject: `Order Confirmation & Invoice - ${shopData.shopName}`,
//         html: htmlInvoiceEmail(newOrder, clientData), // inline invoice
//         attachments: [
//           {
//             filename: `invoice_${razorpay_order_id}.pdf`,
//             content: pdfBuffer,
//           },
//         ],
//       });
//     }

//     // ---------------------------------------------------------
//     // 7. Respond to Frontend
//     // ---------------------------------------------------------
//     return res.status(200).json({
//       success: true,
//       message: "✅ Payment verified, order created & invoice sent",
//       order: newOrder,
//     });
//   } catch (error) {
//     console.error("Verify Razorpay Payment error:", error);
//     return res
//       .status(500)
//       .json({ success: false, message: "Server error: " + error.message });
//   }
// };
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      clientId,
      shopId,
      shopUsername,
      items,
      address,
      subTotal,
      discount,
      deliveryCharge,
      gst,
      grandTotal,
      totalAmount,
      email,
      isGuest,
    } = req.body;

    // ---------------------------------------------------------
    // 1. Validate Shop + Payment Settings
    // ---------------------------------------------------------
    const shopData = await ShopModel.findById(shopId).lean();
    if (!shopData)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    const paymentSettings = await PaymentSettingModel.findOne({
      shopId: new mongoose.Types.ObjectId(shopId),
    });
    if (!paymentSettings)
      return res
        .status(404)
        .json({ success: false, message: "Payment settings not found" });

    const credentials =
      paymentSettings.mode === "live"
        ? paymentSettings.liveCredentials
        : paymentSettings.testCredentials;

    // ---------------------------------------------------------
    // 2. Verify Razorpay Signature
    // ---------------------------------------------------------
    const generatedSignature = crypto
      .createHmac("sha256", credentials.secretKey)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature)
      return res
        .status(400)
        .json({ success: false, message: "Invalid payment signature" });

    // ---------------------------------------------------------
    // 3. Generate Delivery OTP
    // ---------------------------------------------------------
    const deliveryOtp = crypto.randomInt(100000, 999999).toString();

    // ---------------------------------------------------------
    // 4. Separate Cloth & Grocery Items
    // ---------------------------------------------------------
    const clothItems = [];
    const groceryItems = [];

    items.forEach((item) => {
      const sanitizedItem = {
        _id: item._id,
        itemName: item.itemName,
        quantity: item.quantity,
        unit: item.unit,
        packOf: item.packOf,
        size: item.selectedSize?.size || null,
        price: item.selectedSize?.price || item.selectedVariant?.price,
        offerPrice:
          item.selectedSize?.offerPrice || item.selectedVariant?.offerPrice,
        total: (item.selectedSize?.offerPrice || item.price) * item.quantity,
        label: item.selectedVariant?.label,
        gst: item.selectedVariant?.gst,
        image:
          item.ImageType === "Paste_Image_Address"
            ? item.ImageAddress
            : item?.image?.url || null,
        outofStock: item.outofStock || false,
      };

      if (item.productType === "Clothing") {
        clothItems.push(sanitizedItem);
      } else {
        groceryItems.push(sanitizedItem);
      }
    });

    // ---------------------------------------------------------
    // 5. Save Confirmed Order
    // ---------------------------------------------------------
    const newOrder = await new Order({
      clientId,
      shopId,
      shopUsername,
      items,
      clothItems,
      groceryItems,
      address,
      subTotal,
      discount,
      deliveryCharge,
      gst,
      grandTotal,
      totalAmount,
      deliveryOtp,
      paymentMethod: "razorpay",
      status: "pending",
      isGuest,
      email,
      paymentInfo: {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        status: "paid",
      },
    }).save();

    let clientData = null;
    if (clientId) {
      clientData = await ClientsAuthModel.findById(clientId)
        .select("fullName email phone")
        .lean();
    }

    // ---------------------------------------------------------
    // 6. Generate Invoice PDF
    // ---------------------------------------------------------
    const shopLogoUrl = shopData?.logo?.url || paymentSettings.logoUrl || null;

    const orderDataForInvoice = {
      ...newOrder.toObject(),
      shopUsername: shopData.shopName || shopUsername,
      ...address,
      address: {
        addressLine1: shopData.addressLine1 || "N/A",
        pincode: shopData.pincode || "000000",
        phone: shopData.phone || "N/A",
        city: shopData.city || "N/A",
        state: shopData.state || "N/A",
        country: shopData.country || "N/A",
      },
    };

    const pdfBuffer = await generateInvoicePDF(
      orderDataForInvoice,
      shopLogoUrl,
      clientData
    );

    // ---------------------------------------------------------
    // 7. Send Invoice Email
    // ---------------------------------------------------------
    if (email) {
      await transporter.sendMail({
        from: `"${shopData.shopName}" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Order Confirmation & Invoice - ${shopData.shopName}`,
        html: htmlInvoiceEmail(newOrder, shopLogoUrl, shopData, clientData),
        attachments: [
          {
            filename: `invoice_${razorpay_order_id}.pdf`,
            content: pdfBuffer,
          },
        ],
      });
    }

    // ---------------------------------------------------------
    // 8. Respond to Frontend
    // ---------------------------------------------------------
    return res.status(200).json({
      success: true,
      message: "✅ Payment verified, order created & invoice sent",
      order: newOrder,
    });
  } catch (error) {
    console.error("Verify Razorpay Payment error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error: " + error.message });
  }
};

export const verifyCodOtp = async (req, res) => {
  try {
    const { orderId, otp } = req.body;
    const order = await Order.findById(orderId);
    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    if (order.paymentMethod !== "cod")
      return res
        .status(400)
        .json({ success: false, message: "Not a COD order" });

    if (order.deliveryOtp !== otp)
      return res.status(400).json({ success: false, message: "Invalid OTP" });

    order.status = "Delivered";
    order.deliveryOtp = null;
    order.deliveryLog.push({ deliveredAt: new Date() });
    await order.save();

    res.json({ success: true, message: "Order delivered successfully", order });
  } catch (error) {
    console.error("Verify COD OTP error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get Orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("clientId shopId");

    // Calculate totals
    let totalAmount = 0;
    let grandTotal = 0;

    orders.forEach((order) => {
      totalAmount += order.totalAmount || 0; // assuming you have a field totalAmount
      grandTotal += order.grandTotal || order.totalAmount || 0;
      // if grandTotal is stored, use it, else fallback to totalAmount
    });

    res.json({
      success: true,
      orders,
      totalAmount,
      grandTotal,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get Single Order
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById({ shopId: req.params.shopId }).populate(
      "clientId shopId"
    );
    if (!order)
      return res.json({
        success: true,
        order: null,
        message: "No orders found!",
      });
    res.json({ success: true, order });
  } catch (error) {
    console.error("getOrderById Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// export const getOrdersByShopId = async (req, res) => {
//   try {
//     const orders = await Order.find({ shopId: req.params.shopId }).populate(
//       "clientId shopId"
//     );

//     if (!orders || orders.length === 0) {
//       return res.json({
//         success: true,
//         orders: [],
//         message: "No orders found for this shop!",
//       });
//     }

//     res.json({ success: true, orders });
//   } catch (error) {
//     console.error("getOrdersByShopId Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// 🔹 Update order status
// export const updateOrderStatus = async (req, res) => {
//   try {
//     const { status, otp } = req.body;
//     const order = await Order.findById(req.params.id);

//     if (!order)
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });

//     const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
//     const currentIndex = STATUS_FLOW.indexOf(order.status);
//     const nextIndex = STATUS_FLOW.indexOf(status);

//     // ❌ Validate status transition
//     if (nextIndex === -1 || nextIndex !== currentIndex + 1) {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid status transition from ${order.status} to ${status}`,
//       });
//     }

//     // 🔹 OTP check for Delivered status
//     if (status === "Delivered") {
//       if (!otp) {
//         return res.status(400).json({
//           success: false,
//           message: "OTP is required to mark as Delivered",
//         });
//       }
//       if (otp !== order.deliveryOtp) {
//         return res.status(400).json({ success: false, message: "Invalid OTP" });
//       }
//     }

//     order.status = status;
//     // Clear OTP if delivered
//     if (status === "Delivered") order.deliveryOtp = null;

//     await order.save();

//     res.json({ success: true, message: `Order marked as ${status}`, order });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// 🔹 Update order status controller
export const getOrdersByShopId = async (req, res) => {
  try {
    const orders = await Order.find({ shopId: req.params.shopId });

    if (!orders || orders.length === 0) {
      return res.json({
        success: true,
        orders: [],
        message: "No orders found for this shop!",
      });
    }

    // Fetch all client details and map by ID
    const clientIds = orders.map((o) => o.clientId);
    const clients = await ClientsAuthModel.find({ _id: { $in: clientIds } });

    const clientMap = clients.reduce((acc, client) => {
      acc[client._id] = client;
      return acc;
    }, {});

    // Merge client details into each order
    const ordersWithClient = orders.map((order) => ({
      ...order.toObject(),
      clientDetails: clientMap[order.clientId] || null,
    }));

    res.json({ success: true, orders: ordersWithClient });
  } catch (error) {
    console.error("getOrdersByShopId Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status, otp } = req.body;
    const { id } = req.params;

    // 🔍 Fetch order
    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
    const currentIndex = STATUS_FLOW.indexOf(order.status);
    const nextIndex = STATUS_FLOW.indexOf(status);

    // ❌ Invalid transition
    if (nextIndex === -1 || nextIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from "${order.status}" to "${status}"`,
      });
    }

    // 🔐 OTP validation for Delivered status
    if (status === "Delivered") {
      if (!otp) {
        return res.status(400).json({
          success: false,
          message: "OTP is required to mark as Delivered",
        });
      }
      if (otp !== order.deliveryOtp) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
        });
      }
      order.deliveryOtp = null; // Clear OTP after delivery
    }

    // ✅ Update status
    order.status = status;
    await order.save();

    // 🔔 Emit event via socket.io if integrated
    if (req.io) {
      req.io.to(order.userId.toString()).emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
      });
    }

    return res.json({
      success: true,
      message: `Order marked as ${status}`,
      order,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating order status",
      error: error.message,
    });
  }
};

export const confirmDelivery = async (req, res) => {
  try {
    const { otp, deliveryPerson, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    if (order.deliveryOtp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP!" });
    }

    order.status = "Delivered";
    order.deliveryLog.push({
      deliveredAt: new Date(),
      deliveryPerson,
      note,
    });

    await order.save();

    res.json({ success: true, message: "Order delivered successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
export const verifyOrderOtp = async (req, res) => {
  try {
    const { orderId, otp } = req.body;

    const order = await Order.findById({ _id: orderId });
    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    if (order.deliveryOtp === otp) {
      order.status = "Delivered";
      order.deliveryOtp = null; // clear otp after success
      await order.save();
      return res.json({
        success: true,
        message: "OTP Verified, Order Delivered",
        order,
      });
    } else {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
