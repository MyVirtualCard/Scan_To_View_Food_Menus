import Razorpay from "razorpay";
import crypto from "crypto";
import Subscription from "../models/Subscription.model.js";
import { calculateExpiry } from "../utils/subscriptionHelper.js";
import {
  generateInvoice,
  sendEmailWithInvoice,
} from "../utils/invoiceHelper.js";

import UserModel from "../models/UserAuth.model.js";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 🔹 Online Order
export const createOrder = async (req, res) => {
  try {
    const { planName, amount, duration } = req.body;
    const options = {
      amount: amount * 100,
      currency: "INR",
      // receipt: `receipt_${Date.now()}`,
    receipt: `${planName}-${Date.now()}`, // 👈 custom receipt
      notes: { planName, duration },       // 👈 extra data
    };
    const order = await razorpay.orders.create(options);
    res.json({ success: true, order });
  } catch {
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

// 🔹 Verify Online Payment
// export const verifyPayment = async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planName, amount, duration } = req.body;
//     const user = req.user;

//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(razorpay_order_id + "|" + razorpay_payment_id)
//       .digest("hex");

//     if (razorpay_signature !== expectedSign) {
//       return res.status(400).json({ success: false, message: "Invalid signature" });
//     }

//     const { start, end } = calculateExpiry(duration);

//     let subscription = new Subscription({
//       userId: user.id,
//       planName, duration, amount,
//       paymentId: razorpay_payment_id,
//       orderId: razorpay_order_id,
//       paymentMethod: "online",
//       status: "active", startDate: start, endDate: end,
//     });

//     await subscription.save();
//     const invoicePath = await generateInvoice(subscription, user);
//     subscription.receiptUrl = invoicePath;
//     await subscription.save();
//     await sendEmailWithInvoice(user, invoicePath);

//     res.json({ success: true, subscription });
//   } catch {
//     res.status(500).json({ success: false, message: "Verification failed" });
//   }
// };

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      planName,
      amount,
      duration,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Missing Razorpay payment fields" });
    }

    // ✅ Verify signature
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const hmac = crypto
      .createHmac("sha256", keySecret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (hmac !== razorpay_signature) {
      console.error("❌ Signature mismatch!");
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }

    // ✅ Save subscription
    const { start, end } = calculateExpiry(duration);
    const subscription = new Subscription({
      userId: req.user.id,
      planName,
      duration,
      amount,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      paymentMethod: "razorpay",
      status: "active",
      startDate: start,
      endDate: end,
    });

    await subscription.save();

    const user = await UserModel.findById(req.user.id);
    const invoicePath = await generateInvoice(subscription, user);
    subscription.receiptUrl = invoicePath;
    await subscription.save();

    await sendEmailWithInvoice(user, invoicePath);

    return res.json({ success: true, subscription });
  } catch (e) {
    console.error("❌ verifyPayment error:", e);
    res
      .status(500)
      .json({
        success: false,
        message: "Verification failed",
        error: e.message,
      });
  }
};
// 🔹 Offline Manual Subscription
export const createOfflineSubscription = async (req, res) => {
  try {
    const { userId, planName, amount, duration, referenceId } = req.body;
    const { start, end } = calculateExpiry(duration);

    let subscription = new Subscription({
      userId,
      planName,
      duration,
      amount,
      paymentId: referenceId || `offline_${Date.now()}`,
      paymentMethod: "offline",
      status: "active",
      startDate: start,
      endDate: end,
    });

    await subscription.save();
    const user = await UserModel.findById(userId);
    const invoicePath = await generateInvoice(subscription, user);
    subscription.receiptUrl = invoicePath;
    await subscription.save();
    await sendEmailWithInvoice(user, invoicePath);

    res.json({ success: true, subscription });
  } catch {
    res
      .status(500)
      .json({ success: false, message: "Offline subscription failed" });
  }
};

// 🔹 Check Subscription
export const checkSubscription = async (req, res) => {
  try {
    const sub = await Subscription.findOne({
      userId: req.user?.id,
      status: "active",
      endDate: { $gte: new Date() },
    });
    res.json({ hasActivePlan: !!sub, subscription: sub });
  } catch {
    res.status(500).json({ hasActivePlan: false });
  }
};

// 🔹 Fetch Receipts
export const getReceipts = async (req, res) => {
  const receipts = await Subscription.find({ userId: req.user.id });
  res.json(receipts);
};
