import Subscription from "../models/Subscription.model.js";
import UserModel from "../models/UserAuth.model.js";

export const INSTALLMENT_GRACE_DAYS = 3;

export const addMonths = (date, months) => {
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

export const roundMoney = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;

export const getGraceCutoff = (now = new Date()) =>
  new Date(now.getTime() - INSTALLMENT_GRACE_DAYS * 24 * 60 * 60 * 1000);

/**
 * Refresh one user's installment status and access.
 *
 * Rules:
 * - unpaid installment past grace period => overdue
 * - any overdue installment => suspended
 * - paid access window currently valid => active
 * - all six paid and access expired => expired
 * - future renewal or unpaid first installment => pending
 */
export const refreshUserSubscriptionAccess = async (
  userId,
  now = new Date(),
) => {
  const cutoff = getGraceCutoff(now);

  // 1. Mark overdue installments.
  await Subscription.updateMany(
    {
      userId,
      paymentMode: "installment",
      installments: {
        $elemMatch: {
          status: {
            $in: ["pending", "order_created", "failed"],
          },
          dueDate: { $lt: cutoff },
        },
      },
    },
    {
      $set: {
        "installments.$[item].status": "overdue",
      },
    },
    {
      arrayFilters: [
        {
          "item.status": {
            $in: ["pending", "order_created", "failed"],
          },
          "item.dueDate": { $lt: cutoff },
        },
      ],
    },
  );

  // 2. Recalculate installment subscription statuses.
  const subscriptions = await Subscription.find({
    userId,
    paymentMode: "installment",

    status: {
      $in: ["pending", "active", "suspended", "expired"],
    },
  });

  for (const sub of subscriptions) {
    const installments = sub.installments || [];

    const paidInstallments = installments.filter(
      (item) => item.status === "paid",
    );

    const unpaidInstallments = installments.filter(
      (item) => item.status !== "paid",
    );

    const allPaid = installments.length === 6 && paidInstallments.length === 6;

    const hasOverdue = unpaidInstallments.some(
      (item) => new Date(item.dueDate) < cutoff,
    );

    const firstInstallmentPaid = paidInstallments.some(
      (item) => item.number === 1,
    );

    const accessStarted =
      sub.accessStartDate && new Date(sub.accessStartDate) <= now;

    const accessNotExpired =
      sub.accessEndDate && new Date(sub.accessEndDate) > now;

    const accessWindowValid =
      firstInstallmentPaid && accessStarted && accessNotExpired;

    let nextStatus = "pending";

    if (hasOverdue) {
      nextStatus = "suspended";
    } else if (accessWindowValid) {
      nextStatus = "active";
    } else if (
      allPaid &&
      sub.accessEndDate &&
      new Date(sub.accessEndDate) <= now
    ) {
      nextStatus = "expired";
    } else if (
      firstInstallmentPaid &&
      sub.accessEndDate &&
      new Date(sub.accessEndDate) <= now
    ) {
      nextStatus = "suspended";
    }

    if (sub.status !== nextStatus) {
      await Subscription.updateOne(
        { _id: sub._id },
        { $set: { status: nextStatus } },
      );
    }
  }

  // 3. Find the subscription that actually grants access.
  // A future renewal cannot replace the current subscription.
  const activeSubscription = await Subscription.findOne({
    userId,
    status: "active",

    $or: [
      {
        startDate: { $lte: now },
        endDate: { $gt: now },
      },
      {
        paymentMethod: "free",
        endDate: null,
      },
    ],
  }).sort({
    startDate: -1,
    createdAt: -1,
  });

  // 4. Keep UserModel.subscription compatible with existing code.
  const user = await UserModel.findById(userId).select("subscription");

  if (user) {
    if (activeSubscription) {
      const current = user.subscription || {};

      const sameSubscription =
        String(current.subscriptionId || "") === String(activeSubscription._id);

      if (!sameSubscription || current.status !== "active") {
        await UserModel.findByIdAndUpdate(userId, {
          $set: {
            subscription: {
              planName: activeSubscription.planName,
              duration: activeSubscription.duration,
              paymentMethod: activeSubscription.paymentMethod,
              paymentMode: activeSubscription.paymentMode,
              startDate: activeSubscription.startDate,
              endDate: activeSubscription.endDate,
              status: "active",
              subscriptionId: activeSubscription._id,
            },
          },
        });
      }
      ``;
    } else if (user.subscription?.paymentMode === "installment") {
      const latestInstallment = await Subscription.findOne({
        userId,
        paymentMode: "installment",
      })
        .sort({ createdAt: -1 })
        .select("status");

      await UserModel.findByIdAndUpdate(userId, {
        $set: {
          "subscription.status": latestInstallment?.status || "suspended",
        },
      });
    }
  }

  return activeSubscription;
};

/**
 * Global scheduled overdue processor.
 * Run this every 15 minutes or hourly.
 */
export const processOverdueInstallments = async () => {
  const userIds = await Subscription.distinct("userId", {
    paymentMode: "installment",
    status: {
      $in: ["pending", "active", "suspended", "expired"],
    },
  });

  let processed = 0;

  for (const userId of userIds) {
    try {
      await refreshUserSubscriptionAccess(userId);
      processed++;
    } catch (error) {
      console.error("Overdue processing failed for user:", userId, error);
    }
  }

  console.log(
    `Installment overdue processor completed. Users checked: ${processed}`,
  );

  return { processed };
};

/**
 * Use this middleware on protected shop/business API routes.
 * Do not rely only on frontend subscription state.
 */
export const requireSubscriptionAccess = async (req, res, next) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const subscription = await refreshUserSubscriptionAccess(userId);

    if (!subscription) {
      return res.status(403).json({
        success: false,
        hasAccess: false,
        message:
          "Your subscription is not active. Please pay the due installment.",
      });
    }

    req.subscription = subscription;

    next();
  } catch (error) {
    console.error("Subscription access middleware:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to validate subscription access",
    });
  }
};
