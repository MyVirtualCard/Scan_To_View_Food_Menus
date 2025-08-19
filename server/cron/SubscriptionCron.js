import cron from "node-cron";
import SubscriptionModel from "../models/Subscription.model.js";
import { sendEmailReminder } from "../utils/invoiceHelper.js";

cron.schedule("0 9 * * *", async () => {
  const now = new Date();

  // Reminders
  const upcoming = await SubscriptionModel.find({
    status: "active",
    endDate: { $lte: new Date(now.getTime() + 5 * 86400000) },
    notifiedBeforeExpiry: false,
  }).populate("userId");

  for (let sub of upcoming) {
    await sendEmailReminder(sub.userId, sub);
    sub.notifiedBeforeExpiry = true;
    await sub.save();
  }

  // Expire past plans
  await SubscriptionModel.updateMany(
    { status: "active", endDate: { $lt: now } },
    { $set: { status: "expired" } }
  );
});
