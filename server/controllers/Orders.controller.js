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
const generateInvoicePDF = async (
  orderData,
  shopLogoUrl = null,
  clientData
) => {
  console.log(clientData);
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50, size: "A4" });
      const chunks = [];
      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));

      // --- Logo & Header ---
      let headerY = 50;
      if (shopLogoUrl) {
        try {
          const response = await axios.get(shopLogoUrl, {
            responseType: "arraybuffer",
          });
          const imgBuffer = Buffer.from(response.data, "binary");
          doc.image(imgBuffer, 50, headerY, { width: 80 });
        } catch (e) {
          console.error("Logo fetch failed:", e.message);
        }
      }

      // Shop Name & Invoice Title
      doc
        .fontSize(20)
        .fillColor("#2c3e50")
        .text(`${orderData.shopUsername} - Invoice`, 0, headerY, {
          align: "right",
        });

      doc.moveDown(2);

      // --- Shop Info & Invoice Meta ---
      const shopInfoX = 50;
      const invoiceMetaX = 350;
      const infoY = doc.y;

      doc
        .fontSize(10)
        .fillColor("#444")
        .text(
          `Shop Address:\n${orderData?.address?.addressLine1}, ${orderData?.address?.pincode}\n${orderData?.address?.city}, ${orderData?.address?.state}\n${orderData?.address?.country}\nPhone: ${orderData?.address?.phone}`,
          shopInfoX,
          infoY
        );

      doc
        .fontSize(10)
        .fillColor("#333")
        .text(
          `Invoice Date: ${new Date().toLocaleString()}\nOrder ID: ${
            orderData.paymentInfo.razorpay_order_id
          }\nPayment ID: ${orderData.paymentInfo.razorpay_payment_id}`,
          invoiceMetaX,
          infoY,
          { align: "right" }
        );

      doc.moveDown(2);
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke("#ccc");

      // --- Customer Info ---
      const customerX = 50; // left margin
      doc
        .moveDown(1)
        .fontSize(12)
        .fillColor("#222")
        .text("Billing Address", customerX, doc.y, { underline: true });

      doc
        .fontSize(10)
        .fillColor("#444")
        .text(clientData?.fullName || "Customer Name", customerX)
        .text(orderData?.address?.line1 || "", customerX)
        .text(
          `${orderData?.address?.city || ""}, ${
            orderData?.address?.state || ""
          } - ${orderData?.address?.pincode || ""}`,
          customerX
        )
        .text(`Phone: ${orderData?.address?.phone || ""}`, customerX);

      doc.moveDown(1.5);

      // --- Items Table ---
      const tableTop = doc.y;
      const colWidths = [30, 180, 50, 50, 70, 70];
      const tableWidth = colWidths.reduce((a, b) => a + b, 0);
      const headers = ["#", "Item", "Size", "Qty", "Price", "Total"];
      let y = tableTop;

      const drawTableHeader = () => {
        let x = 50;
        headers.forEach((header, i) => {
          doc
            .rect(x, y, colWidths[i], 25)
            .fill("#007bff")
            .stroke()
            .fillColor("white")
            .fontSize(11)
            .text(header, x, y + 7, { width: colWidths[i], align: "center" });
          x += colWidths[i];
        });
        y += 25;
      };

      drawTableHeader();

      // Rows with page break support
      orderData.clothItems.forEach((item, i) => {
        if (y + 25 > doc.page.height - 100) {
          doc.addPage();
          y = 50;
          drawTableHeader();
        }

        const row = [
          i + 1,
          item.itemName,
          item.size || "-",
          item.quantity,
          `Rs ${item.price}`,
          `Rs ${item.total}`,
        ];
        let x = 50;

        row.forEach((text, j) => {
          if (i % 2 === 0)
            doc.rect(x, y, colWidths[j], 25).fill("#f9f9f9").stroke();
          else doc.rect(x, y, colWidths[j], 25).stroke();

          doc
            .fillColor("#333")
            .fontSize(10)
            .text(text.toString(), x, y + 7, {
              width: colWidths[j],
              align: "center",
            });
          x += colWidths[j];
        });

        y += 25;
      });

      doc.moveDown(2);

      // --- Summary ---
      const summaryX = 380;
      const summaryY = y + 10;
      doc.fontSize(11).fillColor("#333");
      doc.text(`Subtotal: Rs ${orderData.subTotal}`, summaryX, summaryY);
      doc.text(`Discount: Rs ${orderData.discount}`, summaryX, summaryY + 15);
      doc.text(
        `Delivery: Rs ${orderData.deliveryCharge}`,
        summaryX,
        summaryY + 30
      );
      doc.text(`GST: Rs ${orderData.gst}`, summaryX, summaryY + 45);

      // Grand Total Box
      const totalY = summaryY + 70;
      doc.rect(summaryX, totalY, 170, 35).fill("#f2f2f2").stroke();
      doc
        .fontSize(11)
        .fillColor("#000")
        .text(
          `Grand Total: Rs ${orderData.grandTotal}`,
          summaryX,
          totalY + 10,
          { width: 170, align: "center" }
        );

      doc.moveDown(4);

      // --- Footer ---
      doc
        .fontSize(9)
        .fillColor("#777")
        .text("Thank you for shopping with us!", { align: "center" })
        .fontSize(8)
        .fillColor("#999")
        .text(`${orderData.shopUsername} | Powered by onlineshop4u.in`, {
          align: "center",
          oblique: true,
        });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

const htmlInvoiceEmail = (orderData, clientData) => `
  <div style="font-family: Arial, sans-serif; color:#333; padding:20px; max-width:600px; margin:auto;">
    <h2 style="color:#2c3e50; margin-bottom:20px;">Thank you for your order!</h2>

    <p>
      Hi ${clientData?.fullName || "Customer"},
    </p>

    <p>
      Your payment was successfully received. Please find your invoice attached.
    </p>

    <p style="margin:20px 0; font-size:15px;">
      <b>Grand Total:</b> ₹${orderData.grandTotal}<br/>
      <b>Delivery OTP:</b> ${orderData.deliveryOtp}
    </p>

    <p>
      We’ll notify you once your order is out for delivery.
    </p>

    <p style="margin-top:30px;">
      Best regards,<br/>
      <b>${orderData.shopUsername}</b>
    </p>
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
    if (!shopData) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });
    }

    const paymentSettings = await PaymentSettingModel.findOne({
      shopId: new mongoose.Types.ObjectId(shopId),
    });
    if (!paymentSettings) {
      return res
        .status(404)
        .json({ success: false, message: "Payment settings not found" });
    }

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

    if (generatedSignature !== razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid payment signature" });
    }

    // ---------------------------------------------------------
    // 3. Prepare Items & Generate Delivery OTP
    // ---------------------------------------------------------
    const deliveryOtp = crypto.randomInt(100000, 999999).toString();

    const sanitizedItems = items.map((item) => ({
      _id: item._id,
      itemName: item.itemName,
      quantity: item.quantity,
      unit: item.unit,
      packOf: item.packOf,
      size: item.selectedSize?.size || null,
      price: item.selectedSize?.offerPrice || item.finalPrice,
      total: (item.selectedSize?.offerPrice || item.finalPrice) * item.quantity,
      image:
        item.ImageType === "Paste_Image_Address"
          ? item.ImageAddress
          : item?.image?.url || null,
      outofStock: item.outofStock || false,
    }));

    // ---------------------------------------------------------
    // 4. Save Confirmed Order
    // ---------------------------------------------------------
    const newOrder = await new Order({
      clientId,
      shopId,
      shopUsername,
      items,
      clothItems: sanitizedItems,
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
    // 5. Generate Invoice PDF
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
    // 6. Send Invoice Email
    // ---------------------------------------------------------
    if (email) {
      await transporter.sendMail({
        from: `"${shopData.shopName}" <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Order Confirmation & Invoice - ${shopData.shopName}`,
        html: htmlInvoiceEmail(newOrder, clientData), // inline invoice
        attachments: [
          {
            filename: `invoice_${razorpay_order_id}.pdf`,
            content: pdfBuffer,
          },
        ],
      });
    }

    // ---------------------------------------------------------
    // 7. Respond to Frontend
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
