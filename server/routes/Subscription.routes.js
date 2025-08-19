import express from "express";
import { createOrder, phonepeCallback } from "../controllers/Subscription.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
const router = express.Router();

router.post("/create-order", ValidateToken, createOrder);
router.post("/phonepe/callback", phonepeCallback);

export default router;
