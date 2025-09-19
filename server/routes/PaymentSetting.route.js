import express from "express";
import {
  savePaymentSettings,
  getPaymentSettings,
} from "../controllers/PaymentSetting.controller.js";

const router = express.Router();

router.post("/payment-settings", savePaymentSettings);
router.get("/payment-settings/:shopId", getPaymentSettings);

export default router;
