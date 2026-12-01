import express from "express";
import {
  createOrder,
  verifyPayment,
  createOfflineSubscription,
  createFreeSubscription,
  checkSubscription,
  getReceipts,
  GetAllSubscribedUsers,
  applyCoupon,
  createFreeDemoSubscription,
  getSubscriptionHistory,
} from "../controllers/Subscription.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import { generateInvoice } from "../utils/invoiceHelper.js";
import { applyCouponLogic } from "../utils/applyCoupon.js";
import {
  createInstallmentOrder,
  getCurrentUserSubscription,
  verifyInstallmentPayment,
} from "../controllers/Subscription.installment.controller.js";
const router = express.Router();

router.post("/create-order", ValidateToken, createOrder);
router.post("/verify-payment", ValidateToken, verifyPayment);
router.post("/offline", createOfflineSubscription);
// 🆓 Free Plan
router.post("/free", createFreeSubscription);
router.get("/check", ValidateToken, checkSubscription);
router.get("/my-receipts", ValidateToken, getReceipts);
router.post("/activate-free-demo", ValidateToken, createFreeDemoSubscription);
router.get("/preview-invoice", async (req, res) => {
  try {
    // Dummy subscription data
    const subscription = {
      username: "demoUser",
      invoiceNumber: "INV-001",
      planName: "Premium Plan",
      duration: "3 Months",
      durationMonths: 3,
      amount: 999,
      startDate: new Date(),
      endDate: new Date(),
    };

    // Dummy user data
    const user = {
      firstname: "John Doe",
      email: "johndoe@example.com",
    };

    const filePath = await generateInvoice(subscription, user);

    res.download(filePath); // directly downloads invoice for preview
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating invoice preview");
  }
});

// 🔹 Coupon apply route (client-side check before payment)
router.post("/apply-coupon", ValidateToken, applyCoupon); // 👈 added

router.get("/alluser", GetAllSubscribedUsers);
router.get("/history", ValidateToken, getSubscriptionHistory);
router.post(
  "/installments/create-order",
  ValidateToken,
  createInstallmentOrder,
);

router.post(
  "/installments/verify-payment",
  ValidateToken,
  verifyInstallmentPayment,
);
router.get("/current", ValidateToken, getCurrentUserSubscription);
export default router;
