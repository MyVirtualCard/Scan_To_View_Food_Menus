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
  createRazorpayOrder,
  verifyRazorpayPayment,
  getOrdersByShopId,
  verifyDeliveryOtp
} from "../controllers/Orders.controller.js";
import { ValidateClientToken, ValidateToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// 🔹 Place order (COD or guest order)
router.post("/",ValidateClientToken, createRazorpayOrder);

// 🔹 Razorpay routes
router.post("/razorpay/create",ValidateClientToken, createRazorpayOrder);
router.post("/razorpay/verify",ValidateClientToken, verifyRazorpayPayment);

// 🔹 Get orders
router.get("/", ValidateToken, getOrders);        // ✅ protect
router.get("/shop/:shopId", ValidateToken, getOrdersByShopId);

// 🔹 Update order status
router.put("/:id/status", ValidateToken, updateOrderStatus); // ✅ cleaner path
router.post("/verify-otp",ValidateToken, verifyDeliveryOtp);
// 🔹 Confirm delivery with OTP
router.post("/:id/deliver", ValidateToken, confirmDelivery); // ✅ scoped

export default router;
