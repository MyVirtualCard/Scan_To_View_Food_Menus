
import PaymentModel from "../models/Payment.model.js";
import UserModel from "../models/UserAuth.model.js";
import { encrypt, decrypt } from "../utils/ccavenue.js";
import { sendPaymentConfirmationEmail } from "../services/emailService.js";

const ACCESS_CODE = process.env.CCAVENUE_ACCESS_CODE;
const MERCHANT_ID = process.env.CCAVENUE_MERCHANT_ID;
const REDIRECT_URL = process.env.CCAVENUE_REDIRECT_URL;
const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;

// export const initiatePayment = async (req, res) => {
//   try {
//     const { plan, amount, user } = req.body;

//     console.log(user)
//     // Validate input data
//     if (!user?.id || !user?.name || !user?.email || !user?.phone || !amount) {
//       return res.status(400).json({ message: "Missing required payment data" });
//     }

//     // Validate amount matches plan
//     const planAmount = getPlanAmount(plan);

//     if (planAmount !== amount) {
//       return res.status(400).json({ message: "Amount doesn't match selected plan" });
//     }

//     // Check for existing active subscription
//     const existingSubscription = await PaymentModel.findOne({
//       userId: user.id,
//       status: "Success",
//       createdAt: { $gt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000) } // 1 year
//     });
    

//     if (existingSubscription) {
//       return res.status(400).json({ message: "User already has an active subscription" });
//     }

//     const orderId = `ORD_${Date.now()}`;

//     // Create payment record
//     await PaymentModel.create({
//       userId: user.id,
//       plan,
//       amount,
//       orderId,
//       status: "Pending",
//     });

//     // Prepare CCAvenue request data
//     const paymentData = {
//       merchant_id: MERCHANT_ID,
//       order_id: orderId,
//       currency: "INR",
//       amount: amount.toString(),
//       redirect_url: REDIRECT_URL,
//       cancel_url: REDIRECT_URL,
//       language: "EN",
//       billing_name: user.name,
//       billing_email: user.email,
//       billing_tel: user.phone,
//       merchant_param1: user.id, // Additional user reference
//     };

//     const encRequest = encrypt(new URLSearchParams(paymentData).toString(), WORKING_KEY);
  
//     const paymentUrl = `https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction&encRequest=${encRequest}&access_code=${process.env.CCAVENUE_ACCESS_CODE}`;
//     return res.json({
//       encRequest,
//       access_code: ACCESS_CODE,
//       payment_url: paymentUrl,
//       orderId,
//     });

//   } catch (err) {
//     console.error("Error initiating payment:", err);
//     return res.status(500).json({ 
//       message: "Error initiating payment",
//       error: process.env.NODE_ENV === 'development' ? err.message : undefined
//     });
//   }
// };
export const initiatePayment = async (req, res) => {
  try {
    const { plan, amount, user } = req.body;

    // Validate input
    if (!plan || !amount || !user?.id) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Create order ID
    const orderId = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;
    
    // Prepare payload (MUST use URLSearchParams)
    const payload = new URLSearchParams();
    payload.append('merchant_id', process.env.CCAVENUE_MERCHANT_ID);
    payload.append('order_id', orderId);
    payload.append('amount', amount.toFixed(2));
    payload.append('currency', 'INR');
    payload.append('redirect_url', process.env.CCAVENUE_REDIRECT_URL);
    payload.append('cancel_url', process.env.CCAVENUE_REDIRECT_URL);
    payload.append('language', 'EN');
    payload.append('billing_name', user.name || 'Customer');
    payload.append('billing_email', user.email);
    payload.append('billing_tel', user.phone || '0000000000');
    
    // Encrypt
    const encRequest = encrypt(payload.toString());

    return res.json({
      encRequest,
      access_code: process.env.CCAVENUE_ACCESS_CODE,
      payment_url: 'https://secure.ccavenue.com/transaction/transaction.do',
      orderId
    });

  } catch (error) {
    console.error('Payment initiation error:', error);
    return res.status(500).json({ 
      error: 'Payment processing failed',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
export const paymentCallback = async (req, res) => {
  try {
    const { encResp } = req.body;

    if (!encResp) {
      console.error('Missing encResp in callback');
      return res.status(400).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
    }

    // Decrypt and validate response
    const decryptedResponse = decrypt(encResp, WORKING_KEY);
    if (!decryptedResponse) {
      console.error('Failed to decrypt response');
      return res.status(400).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
    }

    const responseParams = new URLSearchParams(decryptedResponse);
    const responseData = Object.fromEntries(responseParams.entries());

    // Validate critical fields
    if (!responseData.order_id || !responseData.order_status || !responseData.tracking_id) {
      console.error('Invalid response from CCAvenue', responseData);
      return res.status(400).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
    }

    // Find and update payment record
    const payment = await PaymentModel.findOne({ orderId: responseData.order_id });
    if (!payment) {
      console.error('Payment record not found for order:', responseData.order_id);
      return res.status(404).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
    }

    // Verify amount matches
    if (parseFloat(responseData.amount) !== payment.amount) {
      console.error('Amount mismatch in callback', {
        expected: payment.amount,
        received: responseData.amount
      });
      payment.status = "Failed";
      payment.paymentData = responseData;
      await payment.save();
      return res.status(400).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
    }

    // Update payment status
    payment.status = responseData.order_status === "Success" ? "Success" : "Failed";
    payment.transactionId = responseData.tracking_id;
    payment.paymentData = responseData;
    await payment.save();

    // Handle successful payment
    if (payment.status === "Success") {
      // Update user subscription
      await UserModel.findByIdAndUpdate(payment.userId, {
        subscriptionPlan: payment.plan,
        subscriptionExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
        isActive: true
      });

      // Send confirmation email
      await sendPaymentConfirmationEmail(payment.userId, payment);
    }

    // Redirect to frontend with status
    return res.redirect(
      `${process.env.FRONTEND_URL}/payment-status?status=${payment.status}&order=${payment.orderId}`
    );

  } catch (err) {
    console.error("Payment callback error:", err);
    return res.status(500).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
  }
};

// Helper function
function getPlanAmount(planName) {
  const plans = {
    "Welcome Plan": 4999,
    "Starter Plan": 7999,
    "Business": 14999,
    "Premium": 24999
  };
  return plans[planName];
}