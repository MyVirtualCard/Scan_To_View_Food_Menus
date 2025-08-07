import express from 'express'

const router = express.Router();

import { initiatePayment,paymentCallback } from '../controllers/Payment.controller.js';

// Initiate Payment
router.post('/ccavenue/initiate', initiatePayment);

// Callback from CCAvenue after payment
router.post('/ccavenue/callback', paymentCallback);

export default router;
