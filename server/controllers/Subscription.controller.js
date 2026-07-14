
// import Razorpay from "razorpay";
// import crypto from "crypto";
// import Subscription from "../models/Subscription.model.js";
// import { calculateExpiry } from "../utils/subscriptionHelper.js";
// import {
//   generateInvoice,
//   sendEmailWithInvoice,
// } from "../utils/invoiceHelper.js";
// import UserModel from "../models/UserAuth.model.js";
// import SubscriptionModel from "../models/Subscription.model.js";
// // controllers/subscription.controller.js
// import { applyCouponLogic } from "../utils/applyCoupon.js";

// export const applyCoupon = async (req, res) => {
//   try {
//     const { code, userId, totalAmount } = req.body;
//     const { discount, finalAmount, coupon } = await applyCouponLogic(code, userId, totalAmount);

//     res.json({ success: true, discount, finalAmount, coupon });
//   } catch (err) {
//     res.status(400).json({ success: false, message: err.message });
//   }
// };

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// // 🔹 Create Razorpay Order
// export const createOrder = async (req, res) => {
//   try {
//     const { planName, amount, duration, gst, basePrice, username } = req.body;

//     const options = {
//       amount: amount * 100, // amount in paise
//       currency: "INR",
//       receipt: `${planName}-${Date.now()}`,
//       notes: {
//         Plan: planName,
//         username: username,
//         "Base Price": `₹${basePrice}`,
//         "GST (18%)": `₹${gst}`,
//         Total: `₹${amount}`,
//         Duration: duration,
//       },
//     };

//     const order = await razorpay.orders.create(options);
//     res.json({ success: true, order });
//   } catch (err) {
//     console.error("❌ createOrder error:", err);
//     res.status(500).json({ success: false, message: "Order creation failed" });
//   }
// };

// // 🔹 Verify Razorpay Payment
// // export const verifyPayment = async (req, res) => {
// //   try {
// //     const {
// //       razorpay_order_id,
// //       razorpay_payment_id,
// //       razorpay_signature,
// //       username,
// //       planName,
// //       basePrice,
// //       gst,
// //       amount,
// //       duration,
// //     } = req.body;

// //     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Missing Razorpay payment fields" });
// //     }

// //     // ✅ Verify signature
// //     const hmac = crypto
// //       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
// //       .update(razorpay_order_id + "|" + razorpay_payment_id)
// //       .digest("hex");

// //     if (hmac !== razorpay_signature) {
// //       console.error("❌ Signature mismatch!");
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Invalid signature" });
// //     }

// //     // ✅ Calculate subscription dates
// //     const { start, end } = calculateExpiry(duration);

// //     // ✅ Generate invoice number
// //     const invoiceNumber = `INV-${Date.now()}`;

// //     // ✅ Save subscription
// //     const subscription = new Subscription({
// //       userId: req.user.id,
// //       planName,
// //       duration,
// //       basePrice,
// //       gst,
// //       username: req.user?.username,
// //       amount, // ✅ total (base + gst)
// //       orderId: razorpay_order_id,
// //       paymentId: razorpay_payment_id,
// //       paymentMethod: "online",
// //       status: "active",
// //       startDate: start,
// //       endDate: end,
// //       invoiceNumber,
// //     });

// //     await subscription.save();

// //     // ✅ Generate invoice PDF
// //     const user = await UserModel.findById(req.user.id);
// //     const invoicePath = await generateInvoice(subscription, user);

// //     subscription.receiptUrl = invoicePath;
// //     await subscription.save();
// //     // ✅ Update user with plan details
// //     await UserModel.findByIdAndUpdate(req.user.id, {
// //       subscription: {
// //         planName,
// //         paymentMethod: "online",
// //         duration,
// //         startDate: start,
// //         endDate: end,
// //         status: "active",
// //       },
// //     });

// //     // ✅ Send invoice to user
// //     await sendEmailWithInvoice(user, invoicePath);

// //     return res.json({ success: true, subscription });
// //   } catch (err) {
// //     console.error("❌ verifyPayment error:", err);
// //     res.status(500).json({
// //       success: false,
// //       message: "Verification failed",
// //       error: err.message,
// //     });
// //   }
// // };

// export const verifyPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       username,
//       planName,
//       basePrice,
//       gst,
//       amount,
//       duration,
//       couponCode,   // 👈 take coupon from frontend
//     } = req.body;

//     // (existing Razorpay signature verification code...)

//     let finalAmount = amount;
//     let discount = 0;

//     // ✅ If coupon applied
//     if (couponCode) {
//       const result = await applyCouponLogic(couponCode, req.user.id, amount);
//       discount = result.discount;
//       finalAmount = result.finalAmount;
//     }

//     const { start, end } = calculateExpiry(duration);
//     const invoiceNumber = `INV-${Date.now()}`;

//     const subscription = new Subscription({
//       userId: req.user.id,
//       planName,
//       duration,
//       basePrice,
//       gst,
//       username: req.user?.username,
//       amount: finalAmount, // ✅ store discounted total
//       discount,            // ✅ keep record of discount
//       orderId: razorpay_order_id,
//       paymentId: razorpay_payment_id,
//       paymentMethod: "online",
//       status: "active",
//       startDate: start,
//       endDate: end,
//       invoiceNumber,
//       couponCode: couponCode || null, // ✅ store applied coupon
//     });

//     await subscription.save();

//     // (generate invoice + update user + send email...)

//     return res.json({ success: true, subscription, discount });
//   } catch (err) {
//     console.error("❌ verifyPayment error:", err);
//     res.status(500).json({ success: false, message: "Verification failed", error: err.message });
//   }
// };


// // 🔹 Create Offline Subscription (Manual by Super Admin)
// // export const createOfflineSubscription = async (req, res) => {
// //   try {
// //     const {
// //       userId,
// //       planName,
// //       basePrice,
// //       gst,
// //       amount,
// //       duration,
// //       referenceId,
// //       username,
// //     } = req.body;

// //     if (!userId || !planName || !amount || !duration) {
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Missing required fields" });
// //     }

// //     // ✅ Calculate subscription validity
// //     const { start, end } = calculateExpiry(duration);

// //     // ✅ Generate invoice number
// //     const invoiceNumber = `INV-${Date.now()}`;

// //     // ✅ Save subscription entry
// //     let subscription = new Subscription({
// //       userId,
// //       planName,
// //       duration,
// //       basePrice,
// //       gst,
// //       amount, // total (base + gst)
// //       username, // for record keeping
// //       paymentId: referenceId || `offline_${Date.now()}`,
// //       paymentMethod: "offline",
// //       status: "active",
// //       startDate: start,
// //       endDate: end,
// //       invoiceNumber,
// //     });

// //     await subscription.save();

// //     // ✅ Generate invoice PDF
// //     const user = await UserModel.findById(userId);
// //     const invoicePath = await generateInvoice(subscription, user);

// //     subscription.receiptUrl = invoicePath;
// //     await subscription.save();

// //     // ✅ Update user subscription
// //     await UserModel.findByIdAndUpdate(userId, {
// //       subscription: {
// //         planName,
// //         duration,
// //         paymentMethod: "offline",
// //         startDate: start,
// //         endDate: end,
// //         status: "active",
// //       },
// //     });

// //     // ✅ Send invoice email
// //     await sendEmailWithInvoice(user, invoicePath);

// //     res.json({ success: true, subscription });
// //   } catch (err) {
// //     console.error("❌ createOfflineSubscription error:", err);
// //     res
// //       .status(500)
// //       .json({
// //         success: false,
// //         message: "Offline subscription failed",
// //         error: err.message,
// //       });
// //   }
// // };
// export const createOfflineSubscription = async (req, res) => {
//   try {
//     const {
//       userId,
//       planName,
//       basePrice,
//       gst,
//       amount,
//       duration,
//       referenceId,
//       username,
//       couponCode,   // 👈 added
//     } = req.body;

//     if (!userId || !planName || !amount || !duration) {
//       return res.status(400).json({ success: false, message: "Missing required fields" });
//     }

//     let finalAmount = amount;
//     let discount = 0;

//     // ✅ Apply coupon if provided
//     if (couponCode) {
//       const result = await applyCouponLogic(couponCode, userId, amount);
//       discount = result.discount;
//       finalAmount = result.finalAmount;
//     }

//     const { start, end } = calculateExpiry(duration);
//     const invoiceNumber = `INV-${Date.now()}`;

//     let subscription = new Subscription({
//       userId,
//       planName,
//       duration,
//       basePrice,
//       gst,
//       amount: finalAmount, // ✅ store discounted
//       discount,
//       username,
//       paymentId: referenceId || `offline_${Date.now()}`,
//       paymentMethod: "offline",
//       status: "active",
//       startDate: start,
//       endDate: end,
//       invoiceNumber,
//       couponCode: couponCode || null,
//     });

//     await subscription.save();

//     // (generate invoice + update user + send email...)

//     res.json({ success: true, subscription, discount });
//   } catch (err) {
//     console.error("❌ createOfflineSubscription error:", err);
//     res.status(500).json({ success: false, message: "Offline subscription failed", error: err.message });
//   }
// };

// // 🔹 Check Active Subscription
// export const checkSubscription = async (req, res) => {
//   try {
//     const sub = await Subscription.findOne({
//       userId: req.user?.id,
//       status: "active",
//       endDate: { $gte: new Date() },
//     });
//     res.json({ hasActivePlan: !!sub, subscription: sub });
//   } catch (err) {
//     console.error("❌ checkSubscription error:", err);
//     res.status(500).json({ hasActivePlan: false });
//   }
// };

// // 🔹 Fetch All Receipts
// export const getReceipts = async (req, res) => {
//   try {
//     const receipts = await Subscription.find({ userId: req.user.id }).sort({
//       createdAt: -1,
//     });
//     res.json(receipts);
//   } catch (err) {
//     console.error("❌ getReceipts error:", err);
//     res
//       .status(500)
//       .json({ success: false, message: "Failed to fetch receipts" });
//   }
// };
// export const GetAllSubscribedUsers = async (req, res) => {
//   try {
//     let { page = 1, limit = 10 } = req.query;
//     page = parseInt(page);
//     limit = parseInt(limit);

//     const skip = (page - 1) * limit;

//     // Fetch users with pagination
//     const users = await SubscriptionModel.find()
//       .sort({ createdAt: -1 }) // latest first
//       .skip(skip)
//       .limit(limit)
//       .lean();

//     // Count total documents
//     const totalUsers = await SubscriptionModel.countDocuments();
//     const totalPages = Math.ceil(totalUsers / limit);

//     res.json({
//       users,
//       page,
//       totalPages,
//       totalUsers,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching users:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// controllers/subscription.controller.js
import Razorpay from "razorpay";
import crypto from "crypto";
import Subscription from "../models/Subscription.model.js";
import { calculateExpiry } from "../utils/subscriptionHelper.js";
import {
  generateInvoice,
  sendEmailWithInvoice,
} from "../utils/invoiceHelper.js";
import UserModel from "../models/UserAuth.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
import { applyCouponLogic } from "../utils/applyCoupon.js";
import Coupon from "../models/Coupon.model.js";

// ✅ Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 🔹 Validate Coupon (Preview Only)
export const applyCoupon = async (req, res) => {
  try {
    const { code, userId, totalAmount } = req.body;

    const result = await applyCouponLogic(code, userId, totalAmount);

    if (!result.success) {
      return res.status(400).json(result); // ❌ invalid coupon
    }

    return res.json(result); // ✅ success
  } catch (err) {
    console.error("Coupon apply error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🔹 Create Razorpay Order
export const createOrder = async (req, res) => {
  try {
    const { planName, amount, duration, gst, basePrice, username } = req.body;

    const options = {
      amount: amount * 100, // amount in paise
      currency: "INR",
      receipt: `${planName}-${Date.now()}`,
      notes: {
        Plan: planName,
        username: username,
        "Base Price": `₹${basePrice}`,
        "GST (18%)": `₹${gst}`,
        Total: `₹${amount}`,
        Duration: duration,
      },
    };

    const order = await razorpay.orders.create(options);
    res.json({ success: true, order });
  } catch (err) {
    console.error("❌ createOrder error:", err);
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

// 🔹 Verify Razorpay Payment
// export const verifyPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       username,
//       planName,
//       basePrice,
//       gst,
//       amount,
//       duration,
//       couponCode, // 👈 from frontend
//     } = req.body;

//     // ✅ Verify signature
//     const hmac = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(razorpay_order_id + "|" + razorpay_payment_id)
//       .digest("hex");

//     if (hmac !== razorpay_signature) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid signature" });
//     }

//     let finalAmount = amount;
//     let discount = 0;

//     // ✅ Apply coupon if provided
//     let appliedCoupon = null;
//     if (couponCode) {
//       const result = await applyCouponLogic(couponCode, req.user.id, amount);
//       discount = result.discount;
//       finalAmount = result.finalAmount;
//       appliedCoupon = result.coupon;
//     }

//     // ✅ Calculate subscription dates
//     const { start, end } = calculateExpiry(duration);
//     const invoiceNumber = `INV-${Date.now()}`;

//     // ✅ Save subscription
//     const subscription = new Subscription({
//       userId: req.user.id,
//       planName,
//       duration,
//       basePrice,
//       gst,
//       username: req.user?.username,
//       amount: finalAmount, // ✅ discounted total
//       discount,
//       orderId: razorpay_order_id,
//       paymentId: razorpay_payment_id,
//       paymentMethod: "online",
//       status: "active",
//       startDate: start,
//       endDate: end,
//       invoiceNumber,
//       couponCode: couponCode || null,
//     });

//     await subscription.save();

//     // ✅ Increment coupon usage (only now after successful payment)
//     if (appliedCoupon) {
//       appliedCoupon.usedCount += 1;
//       await appliedCoupon.save();
//     }

//     // ✅ Generate invoice + update user + send email
//     const user = await UserModel.findById(req.user.id);
//     const invoicePath = await generateInvoice(subscription, user);
//     subscription.receiptUrl = invoicePath;
//     await subscription.save();

//     await UserModel.findByIdAndUpdate(req.user.id, {
//       subscription: {
//         planName,
//         paymentMethod: "online",
//         duration,
//         startDate: start,
//         endDate: end,
//         status: "active",
//       },
//     });

//     await sendEmailWithInvoice(user, invoicePath);

//     return res.json({ success: true, subscription, discount });
//   } catch (err) {
//     console.error("❌ verifyPayment error:", err);
//     res.status(500).json({
//       success: false,
//       message: "Verification failed",
//       error: err.message,
//     });
//   }
// };
// 🔹 Verify Razorpay Payment
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      username,
      planName,
      basePrice,
      gst,
      amount,
      duration,
      couponCode,
    } = req.body;

    // ✅ Verify signature
    const hmac = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (hmac !== razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }

    let finalAmount = amount;
    let discount = 0;
    let appliedCoupon = null;

    // ✅ Apply coupon if provided
    if (couponCode) {
      const result = await applyCouponLogic(couponCode, req.user.id, amount);
      discount = result.discount;
      finalAmount = result.finalAmount;
      appliedCoupon = result.coupon;
    }

    // ✅ Calculate subscription dates
    const { start, end } = calculateExpiry(duration);
    const invoiceNumber = `INV-${Date.now()}`;

    // ✅ Save subscription
  //   const subscription = new Subscription({
  //     userId: req.user.id,
  //     planName,
  //     duration,
  //     basePrice,
  //     gst,
  //     username: req.user?.username,
  //     amount: finalAmount,
  //     discount,
  //     orderId: razorpay_order_id,
  //     paymentId: razorpay_payment_id,
  //     paymentMethod: "online",
  //     status: "active",
  //     startDate: start,
  //     endDate: end,
  //     invoiceNumber,
  //     couponCode: couponCode || null,
  //   },
  // {
  //   new: true,
  //   upsert: true,
  // });
const subscription = await Subscription.findOneAndUpdate(
  { userId: req.user.id }, // Find existing subscription for this user
  {
    userId: req.user.id,
    username: req.user.username,
    planName,
    duration,
    basePrice,
    gst,
    amount: finalAmount,
    discount,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    paymentMethod: "online",
    status: "active",
    startDate: start,
    endDate: end,
    invoiceNumber,
    couponCode: couponCode || null,
  },
  {
    new: true,
    upsert: true,
    runValidators: true,
    setDefaultsOnInsert: true,
  }
);
    await subscription.save();

    // ✅ Increment coupon usage only after successful payment
    if (appliedCoupon) {
      appliedCoupon.usedCount += 1;
      await appliedCoupon.save();
    }

    // ✅ Update user subscription
    const user = await UserModel.findByIdAndUpdate(
      req.user.id,
      {
        subscription: {
          planName,
          paymentMethod: "online",
          duration,
          startDate: start,
          endDate: end,
          status: "active",
        },
      },
      { new: true }
    );

    // ✅ Generate invoice path
const invoicePath = await generateInvoice(subscription, user);

await Subscription.findByIdAndUpdate(subscription._id, {
  receiptUrl: invoicePath,
});
    // subscription.receiptUrl = invoicePath;
    // await subscription.save();

    // ✅ Respond immediately (don’t wait for email)
    res.json({ success: true, subscription, discount });

    // 🔹 Send invoice email in background (non-blocking)
    setImmediate(async () => {
      try {
        await sendEmailWithInvoice(user, invoicePath);
        console.log("✅ Invoice email sent successfully in background");
      } catch (emailErr) {
        console.error("❌ Email send error:", emailErr);
      }
    });
  } catch (err) {
    console.error("❌ verifyPayment error:", err);
    res.status(500).json({
      success: false,
      message: "Verification failed",
      error: err.message,
    });
  }
};

// 🔹 Create Offline Subscription (Manual by Super Admin)
export const createOfflineSubscription = async (req, res) => {
  try {
    const {
      userId,
      planName,
      basePrice,
      gst,
      amount,
      duration,
      referenceId,
      username,
      couponCode, // 👈 optional
    } = req.body;

    if (!userId || !planName || !amount || !duration) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    let finalAmount = amount;
    let discount = 0;

    // ✅ Apply coupon if provided
    let appliedCoupon = null;
    if (couponCode) {
      const result = await applyCouponLogic(couponCode, userId, amount);
      discount = result.discount;
      finalAmount = result.finalAmount;
      appliedCoupon = result.coupon;
    }

    const { start, end } = calculateExpiry(duration);
    const invoiceNumber = `INV-${Date.now()}`;

    let subscription = new Subscription({
      userId,
      planName,
      duration,
      basePrice,
      gst,
      amount: finalAmount,
      discount,
      username,
      paymentId: referenceId || `offline_${Date.now()}`,
      paymentMethod: "offline",
      status: "active",
      startDate: start,
      endDate: end,
      invoiceNumber,
      couponCode: couponCode || null,
    });

    await subscription.save();

    // ✅ Increment coupon usage
    if (appliedCoupon) {
      appliedCoupon.usedCount += 1;
      await appliedCoupon.save();
    }

    // ✅ Generate invoice + update user + send email
    const user = await UserModel.findById(userId);
    const invoicePath = await generateInvoice(subscription, user);
    subscription.receiptUrl = invoicePath;
    await subscription.save();

    await UserModel.findByIdAndUpdate(userId, {
      subscription: {
        planName,
        duration,
        paymentMethod: "offline",
        startDate: start,
        endDate: end,
        status: "active",
      },
    });

    await sendEmailWithInvoice(user, invoicePath);

    res.json({ success: true, subscription, discount });
  } catch (err) {
    console.error("❌ createOfflineSubscription error:", err);
    res.status(500).json({
      success: false,
      message: "Offline subscription failed",
      error: err.message,
    });
  }
};

// 🔹 Create Free Subscription (Manual by Super Admin or User Signup)
export const createFreeSubscription = async (req, res) => {
  try {
    const { userId, planName, duration, username } = req.body;

    if (!userId || !planName || !duration) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    // Ensure only Free Plan can be activated here
    if (planName !== "Free Plan") {
      return res
        .status(400)
        .json({ success: false, message: "Only Free Plan can be activated here" });
    }

    const { start, end } = calculateExpiry(duration);
    const invoiceNumber = `FREE-${Date.now()}`;

    let subscription = new Subscription({
      userId,
      planName,
      duration,
      basePrice: 0,
      gst: 0,
      amount: 0,
      discount: 0,
      username,
      paymentId: `free_${Date.now()}`,
      paymentMethod: "free",
      status: "active",
      startDate: start,
        endDate: null, // 👈 allowed now
      invoiceNumber,
      couponCode: null,
    });

    await subscription.save();

    // ✅ Generate free invoice + update user
    const user = await UserModel.findById(userId);
    const invoicePath = await generateInvoice(subscription, user); // invoice will show ₹0
    subscription.receiptUrl = invoicePath;
    await subscription.save();

    await UserModel.findByIdAndUpdate(userId, {
      subscription: {
        planName,
        duration,
        paymentMethod: "free",
        startDate: start,
        endDate: end,
        status: "active",
      },
    });

    await sendEmailWithInvoice(user, invoicePath);

    res.json({ success: true, subscription });
  } catch (err) {
    console.error("❌ createFreeSubscription error:", err);
    res.status(500).json({
      success: false,
      message: "Free plan activation failed",
      error: err.message,
    });
  }
};

export const createFreeDemoSubscription = async (req, res) => {
  try {
    const { userId, username } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Already has paid subscription
    if (user.subscription?.status === "active") {
      return res.status(400).json({
        success: false,
        message: "You already have an active subscription.",
      });
    }

    // Demo can only be used once
    if (user.freeDemo?.used) {
      return res.status(400).json({
        success: false,
        message: "Free Demo has already been used.",
      });
    }

const startDate = new Date();

const endDate = new Date(startDate);
endDate.setDate(startDate.getDate() + 30);

const subscription = await Subscription.create({
  userId,
  username,
  planName: "Free Demo",
  duration: "30 Days",
  basePrice: 0,
  gst: 0,
  amount: 0,
  discount: 0,
  paymentId: `demo_${Date.now()}`,
  paymentMethod: "free-demo",
  status: "active",
  startDate,
  endDate,
  invoiceNumber: `DEMO-${Date.now()}`,
  couponCode: null,
});


user.subscription = {
  planName: "Free Demo",
  duration: "30 Days",
  paymentMethod: "free-demo",
  startDate,
  endDate,
  status: "active",
};


user.freeDemo = {
  used: true,
  activatedAt: startDate,
  expiresAt: endDate,
};

    await user.save();

    res.json({
      success: true,
      message: "Free Demo Activated Successfully",
      subscription,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to activate Free Demo",
    });
  }
};
// 🔹 Check Active Subscription
// export const checkSubscription = async (req, res) => {
//   try {
//     const sub = await Subscription.findOne({
//       userId: req.user?.id,
//       status: "active",
//       endDate: { $gte: new Date() },
//     });
//     res.json({ hasActivePlan: !!sub, subscription: sub });
//   } catch (err) {
//     console.error("❌ checkSubscription error:", err);
//     res.status(500).json({ hasActivePlan: false });
//   }
// };
// 🔹 Check Active Subscription (Free, Online, Offline)
// export const checkSubscription = async (req, res) => {
//   try {
//     const now = new Date();

//     // Find any active subscription (paid or free)
//     const sub = await Subscription.findOne({
//       userId: req.user?.id,
//       $or: [
//         { paymentMethod: "free", status: "active" }, // Free Plan may not have endDate
//         { paymentMethod: { $in: ["online", "offline"] }, status: "active", endDate: { $gte: now } },
//       ],
//     });

//     res.json({ hasActivePlan: !!sub, subscription: sub });
//   } catch (err) {
//     console.error("❌ checkSubscription error:", err);
//     res.status(500).json({ hasActivePlan: false });
//   }
// };
// export const checkSubscription = async (req, res) => {
//   try {
//     const now = new Date();

//     const user = await UserModel.findById(req.user.id);

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         hasActivePlan: false,
//         hasActiveDemo: false,
//         demoExpired: false,
//         accessType: "none",
//         message: "User not found!",
//       });
//     }

//     // Auto-expire all subscriptions (paid + demo)
//     await Subscription.updateMany(
//       {
//         userId: req.user.id,
//         status: "active",
//         endDate: { $lt: now },
//       },
//       {
//         $set: { status: "expired" },
//       }
//     );

//     // Find current active subscription
//     const subscription = await Subscription.findOne({
//       userId: req.user.id,
//       status: "active",
//       endDate: { $gte: now },
//     }).sort({ endDate: -1 });

//     let hasActivePlan = false;
//     let hasActiveDemo = false;
//     let demoExpired = false;
//     let accessType = "none";

//     if (subscription) {
//       if (subscription.paymentMethod === "free-demo") {
//         hasActiveDemo = true;
//         accessType = "demo";
//       } else {
//         hasActivePlan = true;
//         accessType = "subscription";
//       }
//     }

//     // Check if demo expired
//     if (!subscription) {
//       const expiredDemo = await Subscription.findOne({
//         userId: req.user.id,
//         paymentMethod: "free-demo",
//         status: "expired",
//       });

//       if (expiredDemo) {
//         demoExpired = true;
//       }
//     }

//     return res.json({
//       success: true,
//       hasActivePlan,
//       hasActiveDemo,
//       demoExpired,
//       accessType,
//       subscription,
//       message: hasActivePlan
//         ? "Subscription Active"
//         : hasActiveDemo
//         ? "Free Demo Active"
//         : demoExpired
//         ? "Your Free Demo has expired. Subscribe to continue."
//         : "No active subscription found.",
//     });
//   } catch (err) {
//     console.error("❌ checkSubscription error:", err);

//     return res.status(500).json({
//       success: false,
//       hasActivePlan: false,
//       hasActiveDemo: false,
//       demoExpired: false,
//       accessType: "none",
//       message: "Server Error",
//     });
//   }
// };
export const checkSubscription = async (req, res) => {
  try {

    const now = new Date();


    const user = await UserModel.findById(req.user.id);


    if (!user) {
      return res.status(404).json({
        success:false,
        hasActivePlan:false,
        hasActiveDemo:false,
        accessType:"none",
        message:"User not found"
      });
    }



    // expire only plans having endDate
    await Subscription.updateMany(
      {
        userId:req.user.id,
        status:"active",
        endDate:{
          $ne:null,
          $lt:now
        }
      },
      {
        $set:{
          status:"expired"
        }
      }
    );





    // find active subscription
    const subscription =
      await Subscription.findOne({

        userId:req.user.id,

        status:"active",

        $or:[

          // paid/demo date based
          {
            endDate:{
              $gte:now
            }
          },


          // free unlimited
          {
            paymentMethod:"free",
            endDate:null
          }

        ]


      }).sort({
        createdAt:-1
      });





    let hasActivePlan=false;
    let hasActiveDemo=false;
    let demoExpired=false;
    let accessType="none";




    if(subscription){


      if(subscription.paymentMethod==="free-demo"){


        hasActiveDemo=true;

        accessType="demo";


      }


      else{


        hasActivePlan=true;

        accessType =
          subscription.paymentMethod==="free"
          ?"free"
          :"subscription";

      }


    }





    // expired demo check

    if(!subscription){


      const expiredDemo =
      await Subscription.findOne({

        userId:req.user.id,

        paymentMethod:"free-demo",

        status:"expired"

      });



      if(expiredDemo){

        demoExpired=true;

      }


    }






    return res.json({

      success:true,

      hasActivePlan,

      hasActiveDemo,

      demoExpired,

      accessType,

      subscription,


      message:

      accessType==="free"

      ?"Free Plan Active"


      :hasActivePlan

      ?"Subscription Active"


      :hasActiveDemo

      ?"Free Demo Active"


      :demoExpired

      ?"Your demo expired. Upgrade your plan."


      :"No active subscription"


    });



  } catch(error){

    console.log(error);


    res.status(500).json({

      success:false,

      message:"Server Error"

    });


  }
};
// 🔹 Fetch All Receipts
export const getReceipts = async (req, res) => {
  try {
    const receipts = await Subscription.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(receipts);
  } catch (err) {
    console.error("❌ getReceipts error:", err);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch receipts" });
  }
};

// 🔹 Fetch All Subscribed Users (Admin)
export const GetAllSubscribedUsers = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const users = await SubscriptionModel.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalUsers = await SubscriptionModel.countDocuments();
    const totalPages = Math.ceil(totalUsers / limit);

    res.json({
      users,
      page,
      totalPages,
      totalUsers,
    });
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


