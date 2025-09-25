// import Order from "../models/Orders.model.js";
// import crypto from "crypto";
// import nodemailer from "nodemailer";
// import Razorpay from "razorpay";
// import PaymentSettingModel from "../models/PaymentSetting.model.js";
// import mongoose from "mongoose";
// // ✅ setup mail transporter (example with Gmail SMTP, better to use SendGrid/Mailgun in prod)
// // Create a transporter using SMTP details from cPanel
// const transporter = nodemailer.createTransport({
//   host: "smtp.hostinger.com", // Your SMTP host
//   port: 465, // Use 465 for SSL or 587 for TLS
//   secure: true, // true for 465, false for 587
//   auth: {
//     user: process.env.SMTP_USER, // Your email address
//     pass: process.env.SMTP_PASSWORD, // Your email password
//   },
// });


// // 🔹 Create order (COD or initiate Razorpay)
// export const createOrder = async (req, res) => {
//   try {
//     const {
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       address,
//       totalAmount,
//       paymentMethod,
//       email,
//     } = req.body;

//     if (!items || items.length === 0)
//       return res
//         .status(400)
//         .json({ success: false, message: "No items in order" });

//     // COD Flow
//     if (paymentMethod === "cod") {
//       const otp = crypto.randomInt(100000, 999999).toString();

//       const newOrder = new Order({
//         clientId,
//         shopId,
//         shopUsername,
//         items,
//         address,
//         totalAmount,
//         paymentMethod,
//         deliveryOtp: otp,
//         status: "pending",
//       });

//       await newOrder.save();

//       // Send OTP email
//       const shopUrl = `${process.env.FRONTEND_URL}/${shopUsername}`;
//       const itemsHtml = items
//         .map(
//           (it) => `
//         <tr>
//           <td style="padding:8px;border:1px solid #ddd;text-align:center">${it.itemName}</td>
//           <td style="padding:8px;border:1px solid #ddd;text-align:center">${it.qty}${it.unit}</td>
//           <td style="padding:8px;border:1px solid #ddd;text-align:center">₹${it.price}</td>
//         </tr>`
//         )
//         .join("");

//       const mailHtml = `
//         <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #eee;padding:20px;border-radius:10px;">
//           <h2>Thank you for your order 🎉</h2>
//           <p>Hello <b>${address?.name || "Customer"}</b>,</p>
//           <p>Use the OTP below when receiving delivery:</p>
//           <div style="font-size:24px;font-weight:bold;color:#e74c3c;margin:20px 0;">${otp}</div>
//           <h3>Order Details</h3>
//           <table style="border-collapse:collapse;width:100%;margin-bottom:20px;">
//             <thead>
//               <tr style="background:#f4f4f4;">
//                 <th>Product</th>
//                 <th>Qty</th>
//                 <th>Price</th>
//               </tr>
//             </thead>
//             <tbody>${itemsHtml}</tbody>
//           </table>
//           <p><b>Total Amount:</b> ₹${totalAmount}</p>
//           <a href="${shopUrl}" style="background:#3498db;color:white;padding:10px 20px;border-radius:5px;text-decoration:none;">Visit Shop</a>
//         </div>
//       `;

//       if (!email && !address?.email) {
//         return res
//           .status(400)
//           .json({ success: false, message: "Customer email missing!" });
//       }

//       await transporter.sendMail({
//         from: `"${shopUsername}" <${process.env.SMTP_USER}>`,
//         to: email || address?.email,
//         subject: `Order Confirmation - ${shopUsername}`,
//         html: mailHtml,
//       });

//       return res
//         .status(201)
//         .json({
//           success: true,
//           message: "Order placed (COD)",
//           order: newOrder,
//         });
//     }

//     // 🔹 Online Payment (Razorpay)
//     if (paymentMethod === "razorpay") {
//       const otp = crypto.randomInt(100000, 999999).toString();
//       const shopObjectId = new mongoose.Types.ObjectId(shopId);
//       const paymentSettings = await PaymentSettingModel.findOne({
//         shopId: shopObjectId,
//       });
//       if (!paymentSettings)
//         return res
//           .status(404)
//           .json({ success: false, message: "Payment settings not found!" });

//       const credentials =
//         paymentSettings.mode === "live"
//           ? paymentSettings.liveCredentials
//           : paymentSettings.testCredentials;

//       const razorpay = new Razorpay({
//         key_id: credentials.apiKey,
//         key_secret: credentials.secretKey,
//       });

//       const options = {
//         amount: Math.round(totalAmount * 100),
//         currency: "INR",
//         receipt: `rcpt_${Date.now()}`,
//         notes: { clientId, shopId, shopUsername, email },
//       };

//       const razorpayOrder = await razorpay.orders.create(options);

//       const newOrder = new Order({
//         clientId,
//         shopId,
//         shopUsername,
//         items,
//         address,
//         totalAmount,
//         paymentMethod,
//         deliveryOtp: otp,
//         status: "pending",
//         razorpayOrderId: razorpayOrder.id,
//       });

//       await newOrder.save();

//       return res.status(201).json({
//         success: true,
//         message: "Razorpay order created",
//         order: newOrder,
//         razorpayOrder,
//         key: credentials.apiKey,
//       });
//     }

//     return res
//       .status(400)
//       .json({ success: false, message: "Invalid payment method" });
//   } catch (error) {
//     console.error("Create order error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// export const createRazorpayOrder = async (req, res) => {
//   try {
//     const {
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       address,
//       totalAmount,
//       email,
//     } = req.body;

//     if (!items || items.length === 0) {
//       return res
//         .status(400)
//         .json({ success: false, message: "No items in order" });
//     }
//      const otp = crypto.randomInt(100000, 999999).toString();
//     const shopObjectId = new mongoose.Types.ObjectId(shopId);
//     const checkPaymentData = await PaymentSettingModel.findOne({
//       shopId: shopObjectId,
//     });

//     if (!checkPaymentData) {
//       return res.status(404).json({
//         success: false,
//         message: "Payment settings not found for this shop!",
//       });
//     }

//     // Pick test or live creds
//     const credentials =
//       checkPaymentData.mode === "live"
//         ? checkPaymentData.liveCredentials
//         : checkPaymentData.testCredentials;

//     const razorpay = new Razorpay({
//       key_id: credentials.apiKey,
//       key_secret: credentials.secretKey,
//     });

//     // 🔹 Create Razorpay order
//     const options = {
//       amount: Math.round(totalAmount * 100), // amount in paise
//       currency: "INR",
//       receipt: `rcpt_${Date.now()}`,
//       notes: { clientId, shopId, shopUsername, email },
//     };

//     const razorpayOrder = await razorpay.orders.create(options);

//     // Save pending order in DB
//     const newOrder = new Order({
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       address,
//       totalAmount,
//         deliveryOtp: otp,
//       paymentMethod: "razorpay",
//       status: "pending",
//       razorpayOrderId: razorpayOrder.id,
//     });

//     await newOrder.save();

//     return res.status(201).json({
//       success: true,
//       message: "Razorpay order created",
//       order: newOrder,
//       razorpayOrder,
//       key: credentials.apiKey, // frontend needs this
//     });
//   } catch (error) {
//     console.error("Create Razorpay order error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// // 🔹 Verify Razorpay Payment
// export const verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       orderId,
//     } = req.body;

//     const order = await Order.findById(orderId);
//     if (!order)
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });

//     const paymentSettings = await PaymentSettingModel.findOne({
//       shopId: order.shopId,
//     });
//     if (!paymentSettings)
//       return res
//         .status(404)
//         .json({ success: false, message: "Payment settings not found" });

//     const credentials =
//       paymentSettings.mode === "live"
//         ? paymentSettings.liveCredentials
//         : paymentSettings.testCredentials;

//     const generatedSignature = crypto
//       .createHmac("sha256", credentials.secretKey)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (generatedSignature !== razorpay_signature)
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid payment signature" });

//     order.status = "Paid"; // ✅ make sure this matches enum in Mongoose schema
//     order.razorpayPaymentId = razorpay_payment_id;
//     await order.save();

//     // Optional: send confirmation email
//     const shopUrl = `${process.env.FRONTEND_URL}/${order.shopUsername}`;
//     const itemsHtml = order.items
//       .map(
//         (it) => `
//       <tr>
//         <td>${it.itemName}</td>
//         <td>${it.qty}${it.unit}</td>
//         <td>₹${it.price}</td>
//       </tr>`
//       )
//       .join("");

//     const mailHtml = `
//       <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #eee;padding:20px;border-radius:10px;">
//         <h2>Payment Successful 🎉</h2>
//         <p>Hello <b>${order.address?.name || "Customer"}</b>,</p>
//         <p>Your payment has been received and your order is confirmed.</p>
//             <p>Use the OTP below when receiving delivery:</p>
//           <div style="font-size:24px;font-weight:bold;color:#e74c3c;margin:20px 0;">${order.deliveryOtp}</div>
//         <table>${itemsHtml}</table>
//         <p><b>Total:</b> ₹${order.totalAmount}</p>
//         <a href="${shopUrl}">Visit Shop</a>
//       </div>`;

//     if (order.address?.email || order.email) {
//       await transporter.sendMail({
//         from: `"${order.shopUsername}" <${process.env.SMTP_USER}>`,
//         to: order.email || order.address?.email,
//         subject: `Payment Received - ${order.shopUsername}`,
//         html: mailHtml,
//       });
//     }

//     res.status(200).json({ success: true, message: "Payment verified", order });
//   } catch (error) {
//     console.error("Verify Razorpay Payment error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // 🔹 Verify COD OTP
// export const verifyCodOtp = async (req, res) => {
//   try {
//     const { orderId, otp } = req.body;
//     const order = await Order.findById(orderId);
//     if (!order)
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });

//     if (order.paymentMethod !== "cod")
//       return res
//         .status(400)
//         .json({ success: false, message: "Not a COD order" });

//     if (order.deliveryOtp !== otp)
//       return res.status(400).json({ success: false, message: "Invalid OTP" });

//     order.status = "Delivered";
//     await order.save();

//     res
//       .status(200)
//       .json({ success: true, message: "Order delivered successfully", order });
//   } catch (error) {
//     console.error("Verify COD OTP error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // 🔹 Get all orders (Admin/Shop)
// export const getOrders = async (req, res) => {
//   try {
//     const orders = await Order.find().populate("clientId shopId");
//     res.json({ success: true, orders });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getOrderById = async (req, res) => {
//   try {
//     const order = await Order.findOne({ shopId: req.params.id }).populate(
//       "clientId shopId"
//     );

//     // ✅ Always return success, even if no order
//     if (!order) {
//       return res.json({ success: true, order: null, message: "No order found" });
//     }

//     res.json({ success: true, order });
//   } catch (error) {
//     console.error("getOrderById Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // 🔹 Update order status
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

// // 🔹 Confirm delivery with OTP
// export const confirmDelivery = async (req, res) => {
//   try {
//     const { otp, deliveryPerson, note } = req.body;

//     const order = await Order.findById(req.params.id);

//     if (!order)
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });

//     if (order.deliveryOtp !== otp) {
//       return res.status(400).json({ success: false, message: "Invalid OTP!" });
//     }

//     order.status = "delivered";
//     order.deliveryLog.push({
//       deliveredAt: new Date(),
//       deliveryPerson,
//       note,
//     });

//     await order.save();

//     res.json({ success: true, message: "Order delivered successfully", order });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // controllers/orderController.js
// export const verifyOrderOtp = async (req, res) => {
//   try {
//     const { orderId, otp } = req.body;

//     const order = await Order.findById({ _id: orderId });
//     if (!order)
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });

//     if (order.deliveryOtp === otp) {
//       order.status = "Delivered";
//       order.deliveryOtp = null; // clear otp after success
//       await order.save();
//       return res.json({
//         success: true,
//         message: "OTP Verified, Order Delivered",
//         order,
//       });
//     } else {
//       return res.status(400).json({ success: false, message: "Invalid OTP" });
//     }
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };


//.................................................................

import Order from "../models/Orders.model.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import Razorpay from "razorpay";
import PaymentSettingModel from "../models/PaymentSetting.model.js";
import mongoose from "mongoose";

// ✅ Mail transporter
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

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
      return res.status(400).json({ success: false, message: "No items in order" });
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
        const itemsHtml = items.map(
          (it) => `
          <tr>
            <td>${it.itemName}</td>
            <td>${it.qty}${it.unit}</td>
            <td>₹${it.price}</td>
          </tr>`
        ).join("");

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

      return res.status(201).json({ success: true, message: "Order placed (COD)", order: newOrder });
    }

    // Razorpay flow
    if (paymentMethod === "razorpay") {
      const shopObjectId = new mongoose.Types.ObjectId(shopId);
      const paymentSettings = await PaymentSettingModel.findOne({ shopId: shopObjectId });
      if (!paymentSettings) return res.status(404).json({ success: false, message: "Payment settings not found!" });

      const credentials =
        paymentSettings.mode === "live" ? paymentSettings.liveCredentials : paymentSettings.testCredentials;

      const razorpay = new Razorpay({ key_id: credentials.apiKey, key_secret: credentials.secretKey });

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

    return res.status(400).json({ success: false, message: "Invalid payment method" });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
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
      amount: Math.round(totalAmount * 100), // amount in paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
      notes: { clientId, shopId, shopUsername, email },
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Save pending order in DB
 // createRazorpayOrder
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
  paymentInfo: { razorpay_order_id: razorpayOrder.id }, // ✅ fix
});

    await newOrder.save();

    return res.status(201).json({
      success: true,
      message: "Razorpay order created",
      order: newOrder,
      razorpayOrder,
      key: credentials.apiKey, // frontend needs this
    });
  } catch (error) {
    console.error("Create Razorpay order error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// 🔹 Verify Razorpay Payment
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    const paymentSettings = await PaymentSettingModel.findOne({ shopId: order.shopId });
    if (!paymentSettings) return res.status(404).json({ success: false, message: "Payment settings not found" });

    const credentials =
      paymentSettings.mode === "live" ? paymentSettings.liveCredentials : paymentSettings.testCredentials;

    const generatedSignature = crypto
      .createHmac("sha256", credentials.secretKey)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Invalid payment signature" });
    }

    order.status = "Paid";
    order.paymentInfo = {
      ...order.paymentInfo,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    };

    await order.save();

    res.status(200).json({ success: true, message: "Payment verified", order });
  } catch (error) {
    console.error("Verify Razorpay Payment error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Verify COD OTP
export const verifyCodOtp = async (req, res) => {
  try {
    const { orderId, otp } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (order.paymentMethod !== "cod") return res.status(400).json({ success: false, message: "Not a COD order" });

    if (order.deliveryOtp !== otp) return res.status(400).json({ success: false, message: "Invalid OTP" });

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
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get Single Order
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("clientId shopId");
    if (!order) return res.json({ success: true, order: null, message: "No order found" });
    res.json({ success: true, order });
  } catch (error) {
    console.error("getOrderById Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Update Order Status
// export const updateOrderStatus = async (req, res) => {
//   try {
//     const { status, otp } = req.body;
//     const order = await Order.findById(req.params.id);
//     if (!order) return res.status(404).json({ success: false, message: "Order not found" });

//     const STATUS_FLOW = ["pending", "Paid", "Confirmed", "Shipped", "Delivered", "Cancelled"];
//     const currentIndex = STATUS_FLOW.indexOf(order.status);
//     const nextIndex = STATUS_FLOW.indexOf(status);

//     if (nextIndex === -1 || nextIndex < currentIndex) {
//       return res.status(400).json({ success: false, message: `Invalid status transition from ${order.status} to ${status}` });
//     }

//     if (status === "Delivered") {
//       if (!otp || otp !== order.deliveryOtp) {
//         return res.status(400).json({ success: false, message: "Invalid or missing OTP" });
//       }
//       order.deliveryOtp = null;
//       order.deliveryLog.push({ deliveredAt: new Date() });
//     }

//     order.status = status;
//     await order.save();

//     res.json({ success: true, message: `Order marked as ${status}`, order });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// 🔹 Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, otp } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
    const currentIndex = STATUS_FLOW.indexOf(order.status);
    const nextIndex = STATUS_FLOW.indexOf(status);

    // ❌ Validate status transition
    if (nextIndex === -1 || nextIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from ${order.status} to ${status}`,
      });
    }

    // 🔹 OTP check for Delivered status
    if (status === "Delivered") {
      if (!otp) {
        return res.status(400).json({
          success: false,
          message: "OTP is required to mark as Delivered",
        });
      }
      if (otp !== order.deliveryOtp) {
        return res.status(400).json({ success: false, message: "Invalid OTP" });
      }
    }

    order.status = status;
    // Clear OTP if delivered
    if (status === "Delivered") order.deliveryOtp = null;

    await order.save();

    res.json({ success: true, message: `Order marked as ${status}`, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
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