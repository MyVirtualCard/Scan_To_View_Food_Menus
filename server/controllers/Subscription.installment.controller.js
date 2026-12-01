import mongoose from "mongoose";
import crypto from "crypto";
import Razorpay from "razorpay";

import Subscription from "../models/Subscription.model.js";
import UserModel from "../models/UserAuth.model.js";

// ------------------------------------------------------
// RAZORPAY
// ------------------------------------------------------

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ------------------------------------------------------
// CONFIGURATION
// ------------------------------------------------------

const INSTALLMENT_COUNT = 6;
const GST_RATE = 18;
const GRACE_DAYS = 3;

const PLAN_CATALOG = {
  Welcome: 3999,
  Starter: 5999,
  Business: 9999,
  Premium: 14999,
};

// ------------------------------------------------------
// HELPERS
// ------------------------------------------------------

const roundMoney = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;

const toPaise = (amount) => Math.round(roundMoney(amount) * 100);

const addMonths = (dateValue, months) => {
  const date = new Date(dateValue);
  const originalDay = date.getDate();

  date.setDate(1);
  date.setMonth(date.getMonth() + months);

  const lastDay = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0,
  ).getDate();

  date.setDate(Math.min(originalDay, lastDay));

  return date;
};

const addDays = (dateValue, days) => {
  const date = new Date(dateValue);
  date.setDate(date.getDate() + days);
  return date;
};

const getGraceCutoff = (now = new Date()) => addDays(now, -GRACE_DAYS);

const normalizePlanName = (value) => {
  const normalized = String(value || "")
    .trim()
    .replace(/\s+Plan$/i, "");

  const match = Object.keys(PLAN_CATALOG).find(
    (name) => name.toLowerCase() === normalized.toLowerCase(),
  );

  return match || null;
};

const getPlanPrice = (planName, billingCycle) => {
  if (billingCycle !== "yearly") {
    const error = new Error("Installments are available only for yearly plans");
    error.statusCode = 400;
    throw error;
  }

  const canonicalPlanName = normalizePlanName(planName);

  if (!canonicalPlanName) {
    const error = new Error("Invalid subscription plan");
    error.statusCode = 400;
    throw error;
  }

  const basePrice = PLAN_CATALOG[canonicalPlanName];
  const gst = roundMoney((basePrice * GST_RATE) / 100);
  const amount = roundMoney(basePrice + gst);

  return {
    planName: canonicalPlanName,
    basePrice,
    gst,
    amount,
  };
};

// ------------------------------------------------------
// SIX INSTALLMENT SCHEDULE
// ------------------------------------------------------

const createInstallmentSchedule = (basePrice, totalGst, startDate) => {
  const basePerInstallment =
    Math.floor((basePrice / INSTALLMENT_COUNT) * 100) / 100;

  const installments = [];

  let allocatedBase = 0;
  let allocatedGst = 0;

  for (let index = 0; index < INSTALLMENT_COUNT; index++) {
    const number = index + 1;

    const baseAmount =
      number === INSTALLMENT_COUNT
        ? roundMoney(basePrice - allocatedBase)
        : basePerInstallment;

    const gstAmount =
      number === INSTALLMENT_COUNT
        ? roundMoney(totalGst - allocatedGst)
        : roundMoney((baseAmount / basePrice) * totalGst);

    const totalAmount = roundMoney(baseAmount + gstAmount);

    allocatedBase = roundMoney(allocatedBase + baseAmount);
    allocatedGst = roundMoney(allocatedGst + gstAmount);

    installments.push({
      number,

      dueDate: addMonths(startDate, index),

      accessStartDate: null,
      accessEndDate: null,

      baseAmount,
      gstAmount,
      totalAmount,

      status: "pending",

      orderId: null,
      paymentId: null,
      paidAt: null,
      failureReason: null,
    });
  }

  return installments;
};

// ------------------------------------------------------
// INVOICE NUMBER
// ------------------------------------------------------

const makeInvoiceNumber = () => {
  const date = new Date();

  const datePart = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("");

  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();

  return `SUB-${datePart}-${randomPart}`;
};

// ------------------------------------------------------
// ACCESS WINDOW
// Each successful installment grants 2 months.
// Installments are sequential, not overlapping.
// ------------------------------------------------------

const calculateInstallmentAccess = (
  subscription,
  installmentNumber,
  paidAt,
) => {
  const previousPaid = subscription.installments
    .filter(
      (item) =>
        item.number < installmentNumber &&
        item.status === "paid" &&
        item.accessEndDate,
    )
    .sort((a, b) => b.number - a.number);

  const previousAccessEnd = previousPaid[0]?.accessEndDate;

  const contractStart = subscription.startDate
    ? new Date(subscription.startDate)
    : new Date(paidAt);

  let accessStart;

  if (previousAccessEnd) {
    accessStart =
      new Date(previousAccessEnd) > paidAt
        ? new Date(previousAccessEnd)
        : new Date(paidAt);
  } else {
    accessStart = contractStart > paidAt ? contractStart : new Date(paidAt);
  }

  const accessEnd = addMonths(accessStart, 2);

  return {
    accessStart,
    accessEnd,
  };
};

// ------------------------------------------------------
// SUBSCRIPTION STATUS
// ------------------------------------------------------

const calculateSubscriptionStatus = (subscription, now = new Date()) => {
  const firstInstallmentPaid = subscription.installments.some(
    (item) => item.number === 1 && item.status === "paid",
  );

  if (!firstInstallmentPaid) {
    return "pending";
  }

  const graceCutoff = getGraceCutoff(now);

  const hasOverdue = subscription.installments.some(
    (item) =>
      item.status !== "paid" &&
      item.dueDate &&
      new Date(item.dueDate) < graceCutoff,
  );

  if (hasOverdue) {
    return "suspended";
  }

  const accessEnd = subscription.accessEndDate
    ? new Date(subscription.accessEndDate)
    : null;

  const startDate = subscription.startDate
    ? new Date(subscription.startDate)
    : null;

  if (accessEnd && startDate && startDate <= now && accessEnd > now) {
    return "active";
  }

  if (accessEnd && accessEnd <= now) {
    return "expired";
  }

  return "pending";
};

// ------------------------------------------------------
// SYNC USER SUBSCRIPTION
// Do not overwrite a different active subscription.
// ------------------------------------------------------

const syncUserSubscription = async (subscription) => {
  const userId = subscription.userId;

  const latestPayment = [...(subscription.payments || [])].sort(
    (a, b) => new Date(b.paidAt || 0) - new Date(a.paidAt || 0),
  )[0];

  const subscriptionSummary = {
    subscriptionId: subscription._id,

    planName: subscription.planName,
    purchaseType: subscription.purchaseType || "base",
    billingCycle: subscription.billingCycle || "yearly",
    duration: subscription.duration,

    paymentMode: subscription.paymentMode,
    paymentMethod: subscription.paymentMethod,

    basePrice: subscription.basePrice,
    gstRate: subscription.gstRate,
    gst: subscription.gst,

    amount: subscription.amount,
    paidAmount: subscription.paidAmount,
    balanceAmount: subscription.balanceAmount,

    paymentStatus: subscription.paymentStatus,

    startDate: subscription.startDate,
    endDate: subscription.endDate,

    accessStartDate: subscription.accessStartDate,
    accessEndDate: subscription.accessEndDate,

    contractEndDate: subscription.contractEndDate,
    nextDueDate: subscription.nextDueDate,

    lastPaymentDate: latestPayment?.paidAt || null,

    invoiceNumber: subscription.invoiceNumber,

    status: subscription.status,
  };

  const user = await UserModel.findById(userId).select("subscription");

  if (!user) {
    throw new Error("User not found while syncing subscription");
  }

  const currentSubscriptionId = user.subscription?.subscriptionId?.toString();

  const newSubscriptionId = subscription._id.toString();

  // Check whether the user currently has another active subscription.
  if (
    subscription.status === "active" &&
    currentSubscriptionId &&
    currentSubscriptionId !== newSubscriptionId
  ) {
    const currentSubscription = await Subscription.findOne({
      _id: currentSubscriptionId,
      userId,
    });

    const currentIsActive =
      currentSubscription?.status === "active" &&
      currentSubscription.accessEndDate &&
      new Date(currentSubscription.accessEndDate) > new Date();

    if (currentIsActive) {
      return;
    }
  }

  // For non-active subscriptions, only update the matching
  // subscription summary. Never replace a different subscription.
  if (subscription.status !== "active") {
    if (currentSubscriptionId !== newSubscriptionId) {
      return;
    }
  }

  await UserModel.updateOne(
    { _id: userId },
    {
      $set: {
        subscription: subscriptionSummary,
      },
    },
    {
      runValidators: true,
    },
  );
};

// ======================================================
// CREATE INSTALLMENT ORDER
// POST /api/subscription/installments/create-order
// ======================================================

export const createInstallmentOrder = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Payment configuration is missing",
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

    // --------------------------------------------------
    // EXISTING INSTALLMENT SUBSCRIPTION
    // --------------------------------------------------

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

      if (["cancelled", "failed"].includes(subscription.status)) {
        return res.status(409).json({
          success: false,
          message: "This subscription cannot accept payments",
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
          message: "This installment has already been paid",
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

      // First installment of a renewal may be paid early.
      // const allowEarlyRenewalFirstPayment =
      //   number === 1 && subscription.purchaseType === "renewal";

      // if (
      //   !allowEarlyRenewalFirstPayment &&
      //   installment.dueDate &&
      //   new Date(installment.dueDate) > new Date()
      // ) {
      //   return res.status(400).json({
      //     success: false,
      //     message: "This installment is not due yet",
      //     dueDate: installment.dueDate,
      //   });
      // }

      // Reuse a valid existing Razorpay order instead of
      // generating another order on every retry.
      if (installment.orderId) {
        try {
          const existingOrder = await razorpay.orders.fetch(
            installment.orderId,
          );

          if (
            existingOrder.id === installment.orderId &&
            ["created", "attempted"].includes(existingOrder.status)
          ) {
            return res.status(200).json({
              success: true,
              message: "Existing installment order returned",
              order: existingOrder,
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
          }
        } catch (error) {
          console.warn(
            "Existing Razorpay order could not be fetched:",
            error.message,
          );
        }
      }
    } else {
      // ------------------------------------------------
      // CREATE A NEW YEARLY INSTALLMENT SUBSCRIPTION
      // ------------------------------------------------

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

      if (purchaseType === "base") {
        if (renewalOf) {
          return res.status(400).json({
            success: false,
            message: "renewalOf is not allowed for a base purchase",
          });
        }

        const activeSubscription = await Subscription.findOne({
          userId,
          status: "active",
          startDate: { $lte: new Date() },
          endDate: { $gt: new Date() },
        });

        if (activeSubscription) {
          return res.status(409).json({
            success: false,
            message: "You already have an active subscription. Choose renewal.",
          });
        }
      } else {
        if (!renewalOf || !mongoose.isValidObjectId(renewalOf)) {
          return res.status(400).json({
            success: false,
            message: "Previous subscription ID is required for renewal",
          });
        }

        const previousSubscription = await Subscription.findOne({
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

        const previousEnd =
          previousSubscription.accessEndDate || previousSubscription.endDate;

        if (previousEnd && new Date(previousEnd) > startDate) {
          startDate = new Date(previousEnd);
        }
      }

      const price = getPlanPrice(planName, billingCycle);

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
        const schedule = createInstallmentSchedule(
          price.basePrice,
          price.gst,
          startDate,
        );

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

          installments: schedule,
          payments: [],

          startDate,
          endDate: null,

          contractEndDate: addMonths(startDate, 12),

          accessStartDate: null,
          accessEndDate: null,

          nextDueDate: schedule[0].dueDate,

          invoiceNumber: makeInvoiceNumber(),
        });
      }

      installment = subscription.installments.find((item) => item.number === 1);
    }

    if (!installment) {
      return res.status(404).json({
        success: false,
        message: "Installment schedule not found",
      });
    }

    // --------------------------------------------------
    // CREATE RAZORPAY ORDER USING DATABASE AMOUNT
    // --------------------------------------------------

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
    installment.failureReason = null;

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
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// ======================================================
// VERIFY INSTALLMENT PAYMENT
// POST /api/subscription/installments/verify-payment
// ======================================================

export const verifyInstallmentPayment = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Payment configuration is missing",
      });
    }

    const {
      subscriptionId,
      installmentNumber,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const number = Number(installmentNumber);

    if (
      !subscriptionId ||
      !mongoose.isValidObjectId(subscriptionId) ||
      !Number.isInteger(number) ||
      number < 1 ||
      number > INSTALLMENT_COUNT ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment details",
      });
    }

    if (!/^[a-f0-9]{64}$/i.test(razorpay_signature)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Razorpay signature format",
      });
    }

    // --------------------------------------------------
    // FIND SUBSCRIPTION
    // --------------------------------------------------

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

    // Suspended and expired subscriptions must be able
    // to settle valid outstanding installments.
    if (["cancelled", "failed"].includes(subscription.status)) {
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

    // --------------------------------------------------
    // IDEMPOTENCY
    // --------------------------------------------------

    if (
      installment.status === "paid" &&
      installment.paymentId === razorpay_payment_id &&
      installment.orderId === razorpay_order_id
    ) {
      return res.status(200).json({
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

    const previousUnpaid = subscription.installments.some(
      (item) => item.number < number && item.status !== "paid",
    );

    if (previousUnpaid) {
      return res.status(400).json({
        success: false,
        message: "Please pay previous installments first",
      });
    }

    // const allowEarlyRenewalFirstPayment =
    //   number === 1 && subscription.purchaseType === "renewal";

    // if (
    //   !allowEarlyRenewalFirstPayment &&
    //   installment.dueDate &&
    //   new Date(installment.dueDate) > new Date()
    // ) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "This installment is not due yet",
    //   });
    // }

    // --------------------------------------------------
    // VERIFY RAZORPAY SIGNATURE
    // --------------------------------------------------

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

    // --------------------------------------------------
    // VERIFY RAZORPAY ORDER
    // --------------------------------------------------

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

    if (
      String(razorpayOrder.notes?.subscriptionId) !==
        String(subscription._id) ||
      String(razorpayOrder.notes?.userId) !== String(userId) ||
      Number(razorpayOrder.notes?.installmentNumber) !== number
    ) {
      return res.status(400).json({
        success: false,
        message: "Razorpay order ownership or installment mismatch",
      });
    }

    // --------------------------------------------------
    // VERIFY CAPTURED PAYMENT
    // --------------------------------------------------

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

    // --------------------------------------------------
    // GLOBAL DUPLICATE PAYMENT CHECK
    // --------------------------------------------------

    const existingPayment = await Subscription.exists({
      "payments.paymentId": razorpay_payment_id,
    });

    if (existingPayment) {
      return res.status(409).json({
        success: false,
        message: "This payment has already been recorded",
      });
    }

    // --------------------------------------------------
    // CALCULATE TWO-MONTH ACCESS
    // --------------------------------------------------

    const paidAt = payment.created_at
      ? new Date(payment.created_at * 1000)
      : new Date();

    const installmentAmount = roundMoney(installment.totalAmount);

    const { accessStart, accessEnd } = calculateInstallmentAccess(
      subscription,
      number,
      paidAt,
    );

    const paidAmount = roundMoney(subscription.paidAmount + installmentAmount);

    const balanceAmount = Math.max(
      0,
      roundMoney(subscription.amount - paidAmount),
    );

    const paymentStatus =
      balanceAmount === 0
        ? "paid"
        : paidAmount > 0
          ? "partially_paid"
          : "unpaid";

    // Determine the next due installment.
    const nextUnpaid = subscription.installments
      .filter((item) => item.number !== number && item.status !== "paid")
      .sort((a, b) => a.number - b.number)[0];

    const graceCutoff = getGraceCutoff(new Date());

    const hasOtherOverdue = subscription.installments.some(
      (item) =>
        item.number !== number &&
        item.status !== "paid" &&
        item.dueDate &&
        new Date(item.dueDate) < graceCutoff,
    );

    const firstInstallmentPaid =
      number === 1 ||
      subscription.installments.some(
        (item) => item.number === 1 && item.status === "paid",
      );

    const now = new Date();

    let newStatus = "pending";

    if (firstInstallmentPaid) {
      if (hasOtherOverdue) {
        newStatus = "suspended";
      } else if (
        subscription.startDate &&
        new Date(subscription.startDate) <= now &&
        accessEnd > now
      ) {
        newStatus = "active";
      } else if (accessEnd <= now) {
        newStatus = "expired";
      }
    }

    // --------------------------------------------------
    // ATOMIC PAYMENT RECORDING
    // --------------------------------------------------

    const updated = await Subscription.findOneAndUpdate(
      {
        _id: subscription._id,
        userId,
        paymentMode: "installment",

        "payments.paymentId": {
          $ne: razorpay_payment_id,
        },

        installments: {
          $elemMatch: {
            number,
            orderId: razorpay_order_id,
            status: { $ne: "paid" },
          },
        },

        balanceAmount: {
          $gte: installmentAmount,
        },
      },
      {
        $set: {
          "installments.$.status": "paid",
          "installments.$.paymentId": razorpay_payment_id,
          "installments.$.paidAt": paidAt,
          "installments.$.accessStartDate": accessStart,
          "installments.$.accessEndDate": accessEnd,

          paidAmount,
          balanceAmount,
          paymentStatus,

          accessStartDate: subscription.accessStartDate || accessStart,

          accessEndDate: accessEnd,
          endDate: accessEnd,

          nextDueDate: nextUnpaid?.dueDate || null,

          status: newStatus,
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
        return res.status(200).json({
          success: true,
          message: "Payment already verified",
          subscription: latest,
          paymentStatus: latest.paymentStatus,
        });
      }

      return res.status(409).json({
        success: false,
        message:
          "Payment may have been received but could not be recorded. Contact support before retrying.",
      });
    }

    // --------------------------------------------------
    // SYNC USER ACCESS
    // --------------------------------------------------

    await syncUserSubscription(updated);

    const finalSubscription = await Subscription.findById(updated._id);

    // --------------------------------------------------
    // SUCCESS RESPONSE
    // --------------------------------------------------

    return res.status(200).json({
      success: true,
      message: "Installment payment verified successfully",

      subscription: finalSubscription,

      paymentStatus: finalSubscription.paymentStatus,

      access: {
        status: finalSubscription.status,
        accessStartDate: finalSubscription.accessStartDate,
        accessEndDate: finalSubscription.accessEndDate,
        contractEndDate: finalSubscription.contractEndDate,
      },

      paymentSummary: {
        totalAmount: finalSubscription.amount,
        paidAmount: finalSubscription.paidAmount,
        balanceAmount: finalSubscription.balanceAmount,
        nextDueDate: finalSubscription.nextDueDate,
      },
    });
  } catch (error) {
    console.error("========== INSTALLMENT VERIFICATION ERROR ==========");
    console.error("Message:", error.message);
    console.error("Name:", error.name);
    console.error("Code:", error.code);
    console.error("Stack:", error.stack);
    console.error("=====================================================");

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

export const getCurrentUserSubscription = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // Get the subscription reference from the logged-in user.
    const user = await UserModel.findById(userId).select(
      "subscription.subscriptionId",
    );

    if (!user?.subscription?.subscriptionId) {
      return res.status(404).json({
        success: false,
        message: "No subscription found for this user",
      });
    }

    // Fetch the complete subscription document.
    const subscription = await Subscription.findOne({
      _id: user.subscription.subscriptionId,
      userId,
    }).lean();

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription details not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Subscription details fetched successfully",
      subscription,
    });
  } catch (error) {
    console.error("Get current subscription error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch subscription details",
    });
  }
};
