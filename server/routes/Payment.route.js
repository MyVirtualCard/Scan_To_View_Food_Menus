// import express from "express";
// import { initiatePayment, paymentCallback } from "../controllers/Payment.controller.js";

// const router = express.Router();

// router.post("/initiate", initiatePayment);
// router.post("/callback", paymentCallback);

// export default router;


import express from 'express';
import {
  initiatePayment,
  paymentCallback,
  verifyPayment,
  getPaymentDetails
} from '../controllers/Payment.controller.js';
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// Initiate payment (protected route)
router.post('/initiate', ValidateToken, initiatePayment);

// CCAvenue callback URL (public)
router.post('/callback', paymentCallback);

// Verify payment status (protected)
router.post('/verify', ValidateToken, verifyPayment);

// Get payment details (protected)
router.get('/:paymentId', ValidateToken, getPaymentDetails);

export default router;