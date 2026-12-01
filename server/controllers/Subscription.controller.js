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
import mongoose from "mongoose";
import { refreshUserSubscriptionAccess } from "../services/subscriptionAccess.service.js";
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
      },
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
      { new: true },
    );

    // ✅ Generate invoice path
    const invoicePath = await generateInvoice(subscription, user);

    await Subscription.findByIdAndUpdate(subscription._id, {
      receiptUrl: invoicePath,
    });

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
      return res.status(400).json({
        success: false,
        message: "Only Free Plan can be activated here",
      });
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

export const checkSubscription = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        hasActivePlan: false,
        hasActiveDemo: false,
        accessType: "none",
        message: "Authentication required",
      });
    }

    const now = new Date();

    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        hasActivePlan: false,
        hasActiveDemo: false,
        accessType: "none",
        message: "User not found",
      });
    }

    // 1. Expire ordinary paid subscriptions and demos.
    // Installment subscriptions are handled by the access service.
    await Subscription.updateMany(
      {
        userId,
        paymentMode: { $ne: "installment" },
        status: "active",
        endDate: {
          $ne: null,
          $lte: now,
        },
      },
      {
        $set: {
          status: "expired",
        },
      },
    );

    // 2. Refresh installment access and overdue status.
    const activeSubscription = await refreshUserSubscriptionAccess(userId, now);

    // 3. Find a valid active subscription.
    // The service returns the active subscription after checking
    // startDate, endDate and installment access.
    let subscription = activeSubscription;

    // 4. Determine access.
    let hasActivePlan = false;
    let hasActiveDemo = false;
    let demoExpired = false;
    let accessType = "none";

    if (subscription) {
      if (subscription.paymentMethod === "free-demo") {
        hasActiveDemo = true;
        accessType = "demo";
      } else {
        hasActivePlan = true;

        accessType =
          subscription.paymentMethod === "free" ? "free" : "subscription";
      }
    }

    // 5. If no active access, return the latest suspended
    // installment subscription for payment information.
    let pendingSubscription = null;

    if (!subscription) {
      pendingSubscription = await Subscription.findOne({
        userId,
        paymentMode: "installment",
        status: "suspended",
      }).sort({
        createdAt: -1,
      });

      // 6. Check expired demo.
      const expiredDemo = await Subscription.findOne({
        userId,
        paymentMethod: "free-demo",
        status: "expired",
      }).sort({
        endDate: -1,
      });

      demoExpired = Boolean(expiredDemo);
    }

    return res.status(200).json({
      success: true,

      hasActivePlan,
      hasActiveDemo,
      demoExpired,
      accessType,

      subscription: subscription || null,

      // Useful for displaying the outstanding balance/payment CTA.
      pendingSubscription,

      access: subscription
        ? {
            status: subscription.status,
            accessStartDate: subscription.accessStartDate,
            accessEndDate: subscription.accessEndDate,
            nextDueDate: subscription.nextDueDate,
          }
        : null,

      message:
        accessType === "free"
          ? "Free Plan Active"
          : hasActivePlan
            ? "Subscription Active"
            : hasActiveDemo
              ? "Free Demo Active"
              : pendingSubscription
                ? "Your installment is overdue. Pay to restore access."
                : demoExpired
                  ? "Your demo expired. Upgrade your plan."
                  : "No active subscription",
    });
  } catch (error) {
    console.error("checkSubscription error:", error);

    return res.status(500).json({
      success: false,
      hasActivePlan: false,
      hasActiveDemo: false,
      accessType: "none",
      message: "Unable to check subscription",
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

// ======================================================
// INSTALLMENT + BASE PURCHASE + RENEWAL
// ======================================================

const PLAN_PRICES = {
  Welcome: { monthly: 499, yearly: 3999 },
  Starter: { monthly: 999, yearly: 5999 },
  Business: { monthly: 1999, yearly: 9999 },
  Premium: { monthly: 2999, yearly: 14999 },
};

const GST_RATE = 18;
const INSTALLMENT_COUNT = 6;

const roundMoney = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;

const toPaise = (value) => Math.round(roundMoney(value) * 100);

const addMonths = (date, months) => {
  const result = new Date(date);
  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + months);

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0,
  ).getDate();

  result.setDate(Math.min(originalDay, lastDay));

  return result;
};

const normalizePlanName = (value) => {
  const normalized = String(value || "")
    .trim()
    .replace(/\s+plan$/i, "")
    .toLowerCase();

  const plans = {
    welcome: "Welcome",
    starter: "Starter",
    business: "Business",
    premium: "Premium",
  };

  return plans[normalized] || null;
};

const normalizeBillingCycle = (value) => {
  const cycle = String(value || "")
    .trim()
    .toLowerCase();

  if (["yearly", "annual", "annually", "1y", "12m"].includes(cycle)) {
    return "yearly";
  }

  if (["monthly", "month", "1m", "30 days"].includes(cycle)) {
    return "monthly";
  }

  return null;
};

const getPlanPrice = (planName, billingCycle) => {
  const normalizedPlan = normalizePlanName(planName);
  const normalizedCycle = normalizeBillingCycle(billingCycle);

  const plan = PLAN_PRICES[normalizedPlan];

  if (!plan || !normalizedCycle) {
    throw new Error(
      `Invalid plan or billing cycle. Received plan="${planName}", billingCycle="${billingCycle}"`,
    );
  }

  const basePrice = plan[normalizedCycle];
  const gst = roundMoney((basePrice * GST_RATE) / 100);

  return {
    planName: normalizedPlan,
    billingCycle: normalizedCycle,
    basePrice,
    gst,
    amount: roundMoney(basePrice + gst),
  };
};
const createInstallmentSchedule = (basePrice, totalGst, firstDueDate) => {
  const regularBase = Math.ceil(basePrice / INSTALLMENT_COUNT);

  let allocatedBase = 0;
  let allocatedGst = 0;

  return Array.from({ length: INSTALLMENT_COUNT }, (_, index) => {
    const number = index + 1;

    const baseAmount =
      number === INSTALLMENT_COUNT
        ? roundMoney(basePrice - allocatedBase)
        : regularBase;

    const gstAmount =
      number === INSTALLMENT_COUNT
        ? roundMoney(totalGst - allocatedGst)
        : roundMoney((baseAmount * GST_RATE) / 100);

    allocatedBase = roundMoney(allocatedBase + baseAmount);
    allocatedGst = roundMoney(allocatedGst + gstAmount);

    return {
      number,
      dueDate: addMonths(firstDueDate, index),
      baseAmount,
      gstAmount,
      totalAmount: roundMoney(baseAmount + gstAmount),
      status: "pending",
    };
  });
};

const createInvoiceNumber = () =>
  `SUB-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

// ======================================================
// CREATE INSTALLMENT ORDER
// POST /api/subscription/installments/create-order
// ======================================================

export const createInstallmentOrder = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const {
      subscriptionId,
      planName,
      billingCycle = "yearly",
      purchaseType = "base",
      renewalOf,
      installmentNumber = 1,
    } = req.body;

    const number = Number(installmentNumber);

    if (!Number.isInteger(number) || number < 1 || number > INSTALLMENT_COUNT) {
      return res.status(400).json({
        success: false,
        message: "Invalid installment number",
      });
    }

    let subscription;
    let installment;

    // ------------------------------------------
    // Existing subscription: create next payment
    // ------------------------------------------

    if (subscriptionId) {
      if (!mongoose.isValidObjectId(subscriptionId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid subscription ID",
        });
      }

      subscription = await Subscription.findOne({
        _id: subscriptionId,
        userId,
        paymentMode: "installment",
      });

      if (!subscription) {
        return res.status(404).json({
          success: false,
          message: "Installment subscription not found",
        });
      }

      installment = subscription.installments.find(
        (item) => item.number === number,
      );

      if (!installment) {
        return res.status(404).json({
          success: false,
          message: "Installment not found",
        });
      }

      if (installment.status === "paid") {
        return res.status(409).json({
          success: false,
          message: "Installment already paid",
        });
      }

      const previousUnpaid = subscription.installments.some(
        (item) => item.number < number && item.status !== "paid",
      );

      if (previousUnpaid) {
        return res.status(400).json({
          success: false,
          message: "Please pay previous installments first",
        });
      }

      if (installment.dueDate > new Date()) {
        return res.status(400).json({
          success: false,
          message: "This installment is not due yet",
        });
      }
    } else {
      // ------------------------------------------
      // First installment: create purchase record
      // ------------------------------------------

      if (billingCycle !== "yearly") {
        return res.status(400).json({
          success: false,
          message: "Installments are available only for yearly plans",
        });
      }

      if (number !== 1) {
        return res.status(400).json({
          success: false,
          message: "The first installment must be paid first",
        });
      }

      if (!["base", "renewal"].includes(purchaseType)) {
        return res.status(400).json({
          success: false,
          message: "Invalid purchase type",
        });
      }

      const user = await UserModel.findById(userId).select("username");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      let startDate = new Date();
      let previousSubscription = null;

      if (purchaseType === "base") {
        const activeSubscription = await Subscription.findOne({
          userId,
          status: "active",
          startDate: { $lte: new Date() },
          endDate: { $gte: new Date() },
        });

        if (activeSubscription) {
          return res.status(409).json({
            success: false,
            message: "You already have an active subscription. Choose renewal.",
          });
        }

        if (renewalOf) {
          return res.status(400).json({
            success: false,
            message: "renewalOf is not allowed for a base purchase",
          });
        }
      } else {
        if (!renewalOf || !mongoose.isValidObjectId(renewalOf)) {
          return res.status(400).json({
            success: false,
            message: "Previous subscription ID is required for renewal",
          });
        }

        previousSubscription = await Subscription.findOne({
          _id: renewalOf,
          userId,
        });

        if (!previousSubscription) {
          return res.status(404).json({
            success: false,
            message: "Previous subscription not found",
          });
        }

        if (
          previousSubscription.paymentStatus !== "paid" &&
          previousSubscription.paymentMethod !== "free"
        ) {
          return res.status(409).json({
            success: false,
            message: "Settle the previous subscription balance before renewal",
          });
        }

        // A renewal starts after the current plan expires.
        if (
          previousSubscription.status === "active" &&
          previousSubscription.endDate &&
          previousSubscription.endDate > new Date()
        ) {
          startDate = new Date(previousSubscription.endDate);
        }
      }

      const price = getPlanPrice(planName, billingCycle);

      // Create installment schedule from the subscription start date.
      const scheduleStart = new Date(startDate);

      const installments = createInstallmentSchedule(
        price.basePrice,
        price.gst,
        scheduleStart,
      );

      const contractEndDate = addMonths(scheduleStart, 12);

      // Reuse an existing unpaid subscription for retry.
      const existingPending = await Subscription.findOne({
        userId,
        planName: price.planName,
        billingCycle,
        purchaseType,
        renewalOf: purchaseType === "renewal" ? renewalOf : null,
        paymentMode: "installment",
        paymentStatus: "unpaid",
        status: "pending",
      }).sort({ createdAt: -1 });

      if (existingPending) {
        subscription = existingPending;
      } else {
        subscription = await Subscription.create({
          userId,
          username: user.username,

          planName: price.planName,
          duration: "1Y",

          purchaseType,
          renewalOf: purchaseType === "renewal" ? renewalOf : null,

          billingCycle,
          paymentMode: "installment",
          paymentMethod: "razorpay",

          basePrice: price.basePrice,
          gstRate: GST_RATE,
          gst: price.gst,
          amount: price.amount,

          paidAmount: 0,
          balanceAmount: price.amount,
          paymentStatus: "unpaid",

          status: "pending",

          installments,
          payments: [],

          startDate: scheduleStart,
          endDate: null,

          contractEndDate,

          accessStartDate: null,
          accessEndDate: null,

          nextDueDate: installments[0].dueDate,

          invoiceNumber: makeInvoiceNumber(),
        });
      }

      installment = subscription.installments.find(
        (item) => item.number === number,
      );

      if (!installment) {
        throw new Error("First installment not found");
      }
    }

    // ------------------------------------------
    // Create Razorpay order using DB amount
    // ------------------------------------------

    const order = await razorpay.orders.create({
      amount: toPaise(installment.totalAmount),
      currency: "INR",

      receipt: `SUB-${subscription._id}-I${number}`.slice(0, 40),

      notes: {
        subscriptionId: String(subscription._id),
        userId: String(userId),
        planName: subscription.planName,
        purchaseType: subscription.purchaseType,
        installmentNumber: String(number),
      },
    });

    installment.orderId = order.id;
    installment.status = "order_created";

    await subscription.save();

    return res.status(200).json({
      success: true,
      message: "Installment order created",

      order,

      razorpayKeyId: process.env.RAZORPAY_KEY_ID,

      subscriptionId: subscription._id,

      installment: {
        number: installment.number,
        baseAmount: installment.baseAmount,
        gstAmount: installment.gstAmount,
        totalAmount: installment.totalAmount,
        dueDate: installment.dueDate,
      },
    });
  } catch (error) {
    console.error("Installment order error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Unable to create installment order",
    });
  }
};

// ======================================================
// VERIFY INSTALLMENT PAYMENT
// POST /api/subscription/installments/verify-payment
// ======================================================

export const verifyInstallmentPayment = async (req, res) => {
  try {
    // ==========================================
    // 1. AUTHENTICATION
    // ==========================================

    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const {
      subscriptionId,
      installmentNumber,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // ==========================================
    // 2. VALIDATE REQUEST
    // ==========================================

    if (
      !subscriptionId ||
      !mongoose.isValidObjectId(subscriptionId) ||
      !Number.isInteger(Number(installmentNumber)) ||
      Number(installmentNumber) < 1 ||
      Number(installmentNumber) > 6 ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment details",
      });
    }

    const number = Number(installmentNumber);

    if (!/^[a-f0-9]{64}$/i.test(razorpay_signature)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Razorpay signature format",
      });
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      console.error("RAZORPAY_KEY_SECRET is missing");

      return res.status(500).json({
        success: false,
        message: "Payment configuration error",
      });
    }

    // ==========================================
    // 3. FIND CUSTOMER SUBSCRIPTION
    // ==========================================

    const subscription = await Subscription.findOne({
      _id: subscriptionId,
      userId,
      paymentMode: "installment",
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    if (
      ["cancelled", "failed", "expired", "suspended"].includes(
        subscription.status,
      )
    ) {
      return res.status(409).json({
        success: false,
        message: "This subscription cannot accept payments",
      });
    }

    const installment = subscription.installments.find(
      (item) => item.number === number,
    );

    if (!installment) {
      return res.status(404).json({
        success: false,
        message: "Installment not found",
      });
    }

    // ==========================================
    // 4. IDEMPOTENCY CHECK
    // ==========================================

    // Same verified payment retry should return success.
    if (
      installment.status === "paid" &&
      installment.paymentId === razorpay_payment_id &&
      installment.orderId === razorpay_order_id
    ) {
      return res.json({
        success: true,
        message: "Payment already verified",
        subscription,
        paymentStatus: subscription.paymentStatus,
      });
    }

    if (installment.status === "paid") {
      return res.status(409).json({
        success: false,
        message: "This installment has already been paid",
      });
    }

    if (installment.orderId !== razorpay_order_id) {
      return res.status(400).json({
        success: false,
        message: "Order does not match this installment",
      });
    }

    // ==========================================
    // 5. INSTALLMENT SEQUENCE VALIDATION
    // ==========================================

    const previousUnpaid = subscription.installments.some(
      (item) => item.number < number && item.status !== "paid",
    );

    if (previousUnpaid) {
      return res.status(400).json({
        success: false,
        message: "Please pay previous installments first",
      });
    }

    if (installment.dueDate && new Date(installment.dueDate) > new Date()) {
      return res.status(400).json({
        success: false,
        message: "This installment is not due yet",
      });
    }

    // ==========================================
    // 6. VERIFY RAZORPAY SIGNATURE
    // ==========================================

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const expectedBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(razorpay_signature, "hex");

    if (
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid Razorpay signature",
      });
    }

    // ==========================================
    // 7. VERIFY ACTUAL RAZORPAY ORDER
    // ==========================================

    const razorpayOrder = await razorpay.orders.fetch(razorpay_order_id);

    if (
      razorpayOrder.id !== razorpay_order_id ||
      Number(razorpayOrder.amount) !== toPaise(installment.totalAmount) ||
      razorpayOrder.currency !== "INR"
    ) {
      return res.status(400).json({
        success: false,
        message: "Razorpay order amount or currency mismatch",
      });
    }

    // Verify order belongs to this subscription and installment.
    if (
      razorpayOrder.notes?.subscriptionId &&
      String(razorpayOrder.notes.subscriptionId) !== String(subscription._id)
    ) {
      return res.status(400).json({
        success: false,
        message: "Razorpay order subscription mismatch",
      });
    }

    if (
      razorpayOrder.notes?.installmentNumber &&
      Number(razorpayOrder.notes.installmentNumber) !== number
    ) {
      return res.status(400).json({
        success: false,
        message: "Razorpay installment mismatch",
      });
    }

    // ==========================================
    // 8. VERIFY ACTUAL RAZORPAY PAYMENT
    // ==========================================

    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (
      payment.id !== razorpay_payment_id ||
      payment.order_id !== razorpay_order_id ||
      payment.status !== "captured" ||
      payment.currency !== "INR" ||
      Number(payment.amount) !== toPaise(installment.totalAmount)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment is not captured or payment amount mismatch",
      });
    }

    // ==========================================
    // 9. GLOBAL DUPLICATE PAYMENT CHECK
    // ==========================================

    const existingPayment = await Subscription.exists({
      "payments.paymentId": razorpay_payment_id,
    });

    if (existingPayment) {
      return res.status(409).json({
        success: false,
        message: "This payment has already been recorded",
      });
    }

    // ==========================================
    // 10. ATOMIC DATABASE UPDATE
    // ==========================================

    const paidAt = payment.created_at
      ? new Date(payment.created_at * 1000)
      : new Date();

    const installmentAmount = roundMoney(installment.totalAmount);

    const updated = await Subscription.findOneAndUpdate(
      {
        _id: subscription._id,
        userId,
        paymentMode: "installment",

        // Prevent duplicate payment IDs.
        "payments.paymentId": {
          $ne: razorpay_payment_id,
        },

        // Prevent two simultaneous requests paying the same installment.
        installments: {
          $elemMatch: {
            number,
            orderId: razorpay_order_id,
            status: { $ne: "paid" },
          },
        },

        // Never allow the balance to become negative.
        balanceAmount: {
          $gte: installmentAmount,
        },
      },
      {
        $set: {
          "installments.$.status": "paid",
          "installments.$.paymentId": razorpay_payment_id,
          "installments.$.paidAt": paidAt,
        },

        $inc: {
          paidAmount: installmentAmount,
          balanceAmount: -installmentAmount,
        },

        $push: {
          payments: {
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
            installmentNumber: number,
            amount: installmentAmount,
            currency: "INR",
            method: payment.method || "razorpay",
            paidAt,
          },
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updated) {
      // Re-fetch to distinguish a successful concurrent retry.
      const latest = await Subscription.findOne({
        _id: subscriptionId,
        userId,
      });

      const latestInstallment = latest?.installments.find(
        (item) => item.number === number,
      );

      if (
        latestInstallment?.status === "paid" &&
        latestInstallment?.paymentId === razorpay_payment_id
      ) {
        return res.json({
          success: true,
          message: "Payment already verified",
          subscription: latest,
          paymentStatus: latest.paymentStatus,
        });
      }

      return res.status(409).json({
        success: false,
        message:
          "Payment was received but could not be recorded. Please contact support before retrying.",
      });
    }

    // ==========================================
    // 11. UPDATE PAYMENT SUMMARY
    // ==========================================

    const paidAmount = roundMoney(updated.paidAmount);

    const balanceAmount = Math.max(0, roundMoney(updated.amount - paidAmount));

    const paymentStatus =
      balanceAmount === 0
        ? "paid"
        : paidAmount > 0
          ? "partially_paid"
          : "unpaid";

    const nextUnpaid = updated.installments.find(
      (item) => item.status !== "paid",
    );

    const now = new Date();

    const isSubscriptionStarted =
      updated.startDate && new Date(updated.startDate) <= now;

    const hasFirstInstallmentPaid = updated.installments.some(
      (item) => item.number === 1 && item.status === "paid",
    );

    const subscriptionStatus =
      isSubscriptionStarted && hasFirstInstallmentPaid ? "active" : "pending";

    await Subscription.updateOne(
      {
        _id: updated._id,
        userId,
      },
      {
        $set: {
          paidAmount,
          balanceAmount,
          paymentStatus,
          nextDueDate: nextUnpaid?.dueDate || null,
          status: subscriptionStatus,
        },
      },
    );

    const finalSubscription = await Subscription.findById(updated._id);

    // ==========================================
    // 12. UPDATE USER ACCESS
    // ==========================================

    // Do not replace the currently active subscription with
    // a renewal whose start date is still in the future.
    if (subscriptionStatus === "active" && hasFirstInstallmentPaid) {
      await UserModel.findByIdAndUpdate(userId, {
        $set: {
          subscription: {
            planName: finalSubscription.planName,
            duration: finalSubscription.duration,
            paymentMethod: "razorpay",
            paymentMode: "installment",
            startDate: finalSubscription.startDate,
            endDate: finalSubscription.endDate,
            status: "active",
            subscriptionId: finalSubscription._id,
          },
        },
      });
    }

    // ==========================================
    // 13. SUCCESS RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      message: "Installment payment verified successfully",

      subscription: finalSubscription,

      paymentStatus: finalSubscription.paymentStatus,

      paymentSummary: {
        totalAmount: finalSubscription.amount,
        paidAmount: finalSubscription.paidAmount,
        balanceAmount: finalSubscription.balanceAmount,
        nextDueDate: finalSubscription.nextDueDate,
      },
    });
  } catch (error) {
    console.error("Installment verification error:", error);

    // Unique index duplicate protection.
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This payment has already been recorded",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Installment payment verification failed",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

export const getSubscriptionHistory = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const subscriptions = await Subscription.find({ userId })
      .select(
        [
          "planName",
          "duration",
          "purchaseType",
          "renewalOf",
          "billingCycle",
          "paymentMode",
          "paymentStatus",
          "status",
          "basePrice",
          "gst",
          "amount",
          "paidAmount",
          "balanceAmount",
          "startDate",
          "endDate",
          "contractEndDate",
          "accessStartDate",
          "accessEndDate",
          "nextDueDate",
          "installments",
          "payments",
          "invoiceNumber",
          "createdAt",
        ].join(" "),
      )
      .populate("renewalOf", "planName startDate endDate contractEndDate")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: subscriptions.length,
      subscriptions,
    });
  } catch (error) {
    console.error("Subscription history error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch subscription history",
    });
  }
};
