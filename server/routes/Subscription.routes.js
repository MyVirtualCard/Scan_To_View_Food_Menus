import express from "express";
import { createPayment } from "../controllers/Subscription.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
const router = express.Router();

router.post("/create",ValidateToken, createPayment);
// router.post("/callback",ValidateToken, paymentCallback);

export default router;
