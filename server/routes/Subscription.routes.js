
import express from "express";
import { createOrder, verifyPayment, createOfflineSubscription, checkSubscription, getReceipts } from "../controllers/Subscription.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
const router = express.Router();

router.post("/create-order", ValidateToken, createOrder);
router.post("/verify-payment", ValidateToken, verifyPayment);
router.post("/offline", ValidateToken, createOfflineSubscription);
router.get("/check", ValidateToken, checkSubscription);
router.get("/my-receipts", ValidateToken, getReceipts);

export default router;
