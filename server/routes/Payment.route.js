import express from "express";
import {
  initiatePayment,
  paymentCallback,
  verifyPayment,
  getPaymentHistory,
  testing,
} from "../controllers/Payment.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// Initiate payment (protected)
router.post("/initiate", ValidateToken, initiatePayment);

// CCAvenue callback URL (public)
router.post("/callback", paymentCallback);

// Verify payment status (protected)
router.get("/verify/:paymentId", ValidateToken, verifyPayment);

// Get payment history (protected)
router.get("/history", ValidateToken, getPaymentHistory);

router.get('/test-encrypt',ValidateToken,testing);

export default router;
