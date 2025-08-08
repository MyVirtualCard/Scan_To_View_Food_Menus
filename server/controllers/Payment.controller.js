import PaymentModel from "../models/Payment.model.js";
import { encrypt, decrypt } from "../utils/ccavenue.js";

const ACCESS_CODE = process.env.CCAVENUE_ACCESS_CODE;
const MERCHANT_ID = process.env.CCAVENUE_MERCHANT_ID;
const REDIRECT_URL = process.env.CCAVENUE_REDIRECT_URL;
const CANCEL_URL = process.env.CCAVENUE_CANCEL_URL || REDIRECT_URL;

/**
 * POST /api/payment/ccavenue/initiate
 */
export const initiatePayment = async (req, res) => {
  try {
    const { plan, amount, user } = req.body;

    // Validate required fields
    if (!user || !user.id || !user.name || !user.email || !user.phone || !amount) {
      return res.status(400).json({ message: "Missing required payment data." });
    }

    // Create unique order ID
    const orderId = `ORD_${Date.now()}`;

    // Store pending payment record
    await PaymentModel.create({
      orderId,
      userId: user.id,
      plan,
      amount,
      status: "Pending",
    });

    // Build CCAvenue parameters
    const params = new URLSearchParams({
      merchant_id: MERCHANT_ID,
      order_id: orderId,
      currency: "INR",
      amount: amount.toString(),
      redirect_url: REDIRECT_URL,
      cancel_url: CANCEL_URL,
      language: "EN",
      billing_name: user.name,
      billing_email: user.email,
      billing_tel: user.phone,
    });

    // Encrypt the request
    const encRequest = encrypt(params.toString());

    // Send back response
    return res.json({
      encRequest,
      access_code: ACCESS_CODE,
      payment_url: "https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction",
      orderId,
    });
  } catch (error) {
    console.error("initiatePayment error:", error);
    res.status(500).json({ message: "Failed to initiate payment." });
  }
};

/**
 * POST /api/payment/ccavenue/callback
 * (Set this URL in your CCAvenue account as Redirect URL)
 */
export const paymentCallback = async (req, res) => {
  try {
    const { encResp } = req.body;

    if (!encResp) {
      return res.status(400).send("Missing encResp");
    }

    const decrypted = decrypt(encResp);
    const params = new URLSearchParams(decrypted);

    const orderId = params.get("order_id");
    const orderStatus = params.get("order_status");
    const trackingId = params.get("tracking_id") || null;

    const payment = await PaymentModel.findOne({ orderId });
    if (!payment) {
      return res.status(404).send("Payment record not found");
    }

    payment.status = orderStatus === "Success" ? "Success" : "Failed";
    payment.transactionId = trackingId;
    payment.paymentData = Object.fromEntries(params.entries());

    await payment.save();

    // Redirect back to frontend with payment status
    res.redirect(
      `${process.env.FRONTEND_URL}/payment-status?status=${orderStatus}&order=${orderId}`
    );
  } catch (error) {
    console.error("paymentCallback error:", error);
    res.status(500).send("Payment callback error");
  }
};
