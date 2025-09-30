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
} from "../controllers/Orders.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// 🔹 Place order (COD or guest order)
router.post("/", createOrder);

// 🔹 Razorpay routes
router.post("/razorpay/create", createRazorpayOrder);
router.post("/razorpay/verify", verifyRazorpayPayment);

// 🔹 Get orders
router.get("/", ValidateToken, getOrders);        // ✅ protect
router.get("/shop/:shopId", ValidateToken, getOrdersByShopId);

// 🔹 Update order status
router.put("/:id/status", ValidateToken, updateOrderStatus); // ✅ cleaner path

// 🔹 Confirm delivery with OTP
router.post("/:id/deliver", ValidateToken, confirmDelivery); // ✅ scoped

export default router;
