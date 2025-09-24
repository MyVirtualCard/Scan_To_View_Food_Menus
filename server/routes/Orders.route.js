// import express from 'express';
// import { CreateOrder,GetOrder, GetOrderFormShop } from '../controllers/Orders.controller.js';

// let router=express.Router();

// router.post('/send-to-owner',CreateOrder);
// router.get('/allOrderShop/:shopUsername',GetOrderFormShop);

// router.get('/:orderId',GetOrder);

// export default router;

//......................................................................................................
import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  confirmDelivery,
  verifyOrderOtp,
  createRazorpayOrder,   // ✅ new
  verifyRazorpayPayment, // ✅ new
} from "../controllers/Orders.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// 🔹 COD / General order
router.post("/", createOrder);

// 🔹 Razorpay routes
router.post("/razorpay/create", createRazorpayOrder);   // ✅ create Razorpay order
router.post("/razorpay/verify", verifyRazorpayPayment); // ✅ verify Razorpay payment

// 🔹 Get all orders
router.get("/", getOrders);

// 🔹 Get single order
router.get("/:id",ValidateToken, getOrderById);

// 🔹 Update order status
router.put("/update-status/:id", updateOrderStatus);

// 🔹 Confirm delivery with OTP
router.post("/:id/deliver", confirmDelivery);

// 🔹 Verify OTP
router.post("/verify-otp", verifyOrderOtp);

export default router;
