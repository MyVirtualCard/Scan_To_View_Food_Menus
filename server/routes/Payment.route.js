import express from 'express';
import { 
  initiatePayment, 
  paymentCallback 
} from '../controllers/Payment.controller.js';
import { ValidateToken } from '../middleware/ValidateTokenHandler.js';

const router = express.Router();

// Protected routes
router.post('/initiate', ValidateToken, initiatePayment);

// Public callback (CCAvenue hits this)
router.post('/callback', paymentCallback);

// Add this temporary route
router.get('/test-encrypt', (req, res) => {
  const testData = {
    merchant_id: process.env.CCAVENUE_MERCHANT_ID,
    amount: "1.00"
  };
  
  const encrypted = encryptCCAvenueData(JSON.stringify(testData));
  
  res.json({
    success: true,
    original: testData,
    encrypted: encrypted,
    isValid: encrypted.startsWith('%25') && encrypted.length > 100
  });
});

export default router;