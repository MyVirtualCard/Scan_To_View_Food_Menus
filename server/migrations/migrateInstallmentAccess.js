import Subscription from "../models/Subscription.model.js";

import {
  addMonths,
  roundMoney,
  getGraceCutoff,
} from "../services/subscriptionAccess.service.js";

export const migrateInstallmentAccess = async () => {
  const subscriptions = await Subscription.find({
    paymentMode: "installment",
    installments: { $exists: true, $ne: [] },
  });

  const now = new Date();
  const cutoff = getGraceCutoff(now);

  let migrated = 0;

  for (const sub of subscriptions) {
    const firstPaid = sub.installments.find(
      (item) => item.number === 1 && item.status === "paid",
    );

    if (!firstPaid) {
      continue;
    }

    let cursor = new Date(sub.startDate || firstPaid.paidAt || now);

    let firstAccessStart = null;
    let latestAccessEnd = null;

    for (const item of [...sub.installments].sort(
      (a, b) => a.number - b.number,
    )) {
      if (item.status === "paid") {
        const paidAt = new Date(item.paidAt || now);

        const accessStart = cursor > paidAt ? cursor : paidAt;

        const accessEnd = addMonths(accessStart, 2);

        item.accessStartDate = accessStart;
        item.accessEndDate = accessEnd;

        if (!firstAccessStart) {
          firstAccessStart = accessStart;
        }

        latestAccessEnd = accessEnd;
        cursor = accessEnd;
      } else if (
        item.dueDate &&
        new Date(item.dueDate) < cutoff &&
        item.status !== "overdue"
      ) {
        item.status = "overdue";
      }
    }

    if (!firstAccessStart || !latestAccessEnd) {
      continue;
    }

    const hasOverdue = sub.installments.some(
      (item) =>
        item.status !== "paid" &&
        item.dueDate &&
        new Date(item.dueDate) < cutoff,
    );

    const allPaid = sub.installments.every((item) => item.status === "paid");

    const accessValid = firstAccessStart <= now && latestAccessEnd > now;

    const oldEndDate = sub.contractEndDate || sub.endDate;

    sub.accessStartDate = firstAccessStart;
    sub.accessEndDate = latestAccessEnd;

    sub.contractEndDate =
      oldEndDate || addMonths(sub.startDate || firstAccessStart, 12);

    sub.endDate = latestAccessEnd;

    sub.paidAmount = roundMoney(
      sub.installments
        .filter((item) => item.status === "paid")
        .reduce((sum, item) => sum + item.totalAmount, 0),
    );

    sub.balanceAmount = Math.max(0, roundMoney(sub.amount - sub.paidAmount));

    sub.paymentStatus = sub.balanceAmount === 0 ? "paid" : "partially_paid";

    const nextUnpaid = sub.installments.find((item) => item.status !== "paid");

    sub.nextDueDate = nextUnpaid?.dueDate || null;

    if (hasOverdue) {
      sub.status = "suspended";
    } else if (accessValid) {
      sub.status = "active";
    } else if (allPaid) {
      sub.status = "expired";
    } else {
      sub.status = "suspended";
    }

    await sub.save();
    migrated++;
  }

  console.log(
    `Installment access migration completed: ${migrated} subscriptions`,
  );

  return migrated;
};
