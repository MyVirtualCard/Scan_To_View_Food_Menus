
import PaymentModel from "../models/Payment.model.js";
import { encrypt, decrypt } from "../utils/ccavenue.js";

const ACCESS_CODE = process.env.CCAVENUE_ACCESS_CODE;
const MERCHANT_ID = process.env.CCAVENUE_MERCHANT_ID;
const REDIRECT_URL = process.env.CCAVENUE_REDIRECT_URL;

export const initiatePayment = async (req, res) => {
  try {
    const { plan, amount, user } = req.body;

    if (!user || !user.id || !user.name || !user.email || !user.phone || !amount) {
      return res.status(400).json({ message: "Missing required payment data" });
    }

    const orderId = `ORD_${Date.now()}`;

    await PaymentModel.create({
      orderId,
      userId: user.id,
      plan,
      amount,
      status: "Pending",
    });

    const params = new URLSearchParams({
      merchant_id: MERCHANT_ID,
      order_id: orderId,
      currency: "INR",
      amount: amount,
      redirect_url: REDIRECT_URL,
      cancel_url: REDIRECT_URL,
      language: "EN",
      billing_name: user.name,
      billing_email: user.email,
      billing_tel: user.phone,
    });

    const encRequest = encrypt(params.toString());

    return res.json({
      encRequest,
      access_code: ACCESS_CODE,
      payment_url: `https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction&access_code=${ACCESS_CODE}`,
      orderId,
    });
  } catch (error) {
    console.error("initiatePayment error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const paymentCallback = async (req, res) => {
  try {
    const { encResp } = req.body;

    if (!encResp) return res.status(400).send("Missing encResp");

    const decrypted = decrypt(encResp);
    const params = new URLSearchParams(decrypted);

    const orderId = params.get("order_id");
    const orderStatus = params.get("order_status");
    const trackingId = params.get("tracking_id");

    const payment = await PaymentModel.findOne({ orderId });
    if (!payment) return res.status(404).send("Payment record not found");

    payment.status = orderStatus === "Success" ? "Success" : "Failed";
    payment.transactionId = trackingId;
    payment.paymentData = Object.fromEntries(params.entries());

    await payment.save();

    // Redirect to frontend
    res.redirect(`${process.env.FRONTEND_URL}/payment-status?status=${orderStatus}&order=${orderId}`);
  } catch (error) {
    console.error("paymentCallback error:", error);
    res.status(500).send("Payment callback error");
  }
};
