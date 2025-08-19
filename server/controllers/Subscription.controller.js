import crypto from "crypto";
import fetch from "node-fetch";
import SubscriptionModel from "../models/Subscription.model.js";
import { calculateExpiry } from "../utils/subscriptionHelper.js";
import UserModel from "../models/UserAuth.model.js";
import { generateInvoice, sendEmailWithInvoice } from "../utils/invoiceHelper.js";

const BASE_URL = process.env.PHONEPE_BASE_URL;
const MERCHANT_ID = process.env.PHONEPE_MERCHANT_ID;
const SALT_KEY = process.env.PHONEPE_SALT_KEY;
const SALT_INDEX = process.env.PHONEPE_SALT_INDEX;

// ✅ Create Payment Order
export const createOrder = async (req, res) => {
  try {
    const { planName, amount, duration } = req.body;
    const user = req.user;

    if (!planName || !amount || !duration) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const merchantTransactionId = `TXN_${Date.now()}`;
    const payload = {
      merchantId: MERCHANT_ID,
      merchantTransactionId,
      merchantUserId: user.id.toString(),
      amount: amount * 100, // in paise
      redirectUrl: `${process.env.CALLBACK_URL}?transactionId=${merchantTransactionId}`,
      redirectMode: "POST",
      callbackUrl: `${process.env.CALLBACK_URL}?transactionId=${merchantTransactionId}`,
      mobileNumber: user.mobilenumber,
      paymentInstrument: { type: "PAY_PAGE" },
    };

    // base64 encode
    const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64");

    // SHA256(payloadBase64 + endpoint + saltKey) + ### + saltIndex
    const stringToSign = payloadBase64 + "/pg/v1/pay" + SALT_KEY;
    const sha256 = crypto.createHash("sha256").update(stringToSign).digest("hex");
    const checksum = sha256 + "###" + SALT_INDEX;

    // call phonepe
    const response = await fetch(`${BASE_URL}/v1/pay`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-VERIFY": checksum,
        "X-MERCHANT-ID": MERCHANT_ID,
      },
      body: JSON.stringify({ request: payloadBase64 }),
    });

    const data = await response.json();

    if (data.success === true) {
      // save pending subscription
      const { start, end } = calculateExpiry(duration);
      const subscription = new SubscriptionModel({
        userId: user.id,
        planName,
        amount,
        duration,
        orderId: merchantTransactionId,
        status: "pending",
        startDate: start,
        endDate: end,
      });
      await subscription.save();

      return res.json({
        success: true,
        redirectUrl: data.data.instrumentResponse.redirectInfo.url,
      });
    } else {
      return res.status(400).json(data);
    }
  } catch (err) {
    console.error("createOrder error:", err);
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

// ✅ Callback after payment
export const phonepeCallback = async (req, res) => {
  try {
    const { transactionId } = req.query;

    // verify status
    const stringToSign = `/pg/v1/status/${MERCHANT_ID}/${transactionId}` + SALT_KEY;
    const sha256 = crypto.createHash("sha256").update(stringToSign).digest("hex");
    const checksum = sha256 + "###" + SALT_INDEX;

    const response = await fetch(`${BASE_URL}/v1/status/${MERCHANT_ID}/${transactionId}`, {
      method: "GET",
      headers: { "X-VERIFY": checksum, "X-MERCHANT-ID": MERCHANT_ID },
    });

    const data = await response.json();

    if (data.success && data.code === "PAYMENT_SUCCESS") {
      const subscription = await SubscriptionModel.findOne({ orderId: transactionId });
      if (subscription) {
        subscription.status = "active";
        subscription.transactionId = data.data.transactionId;

        const user = await UserModel.findById(subscription.userId);
        const invoicePath = await generateInvoice(subscription, user);
        subscription.receiptUrl = invoicePath;
        await subscription.save();

        await sendEmailWithInvoice(user, invoicePath);
      }

      return res.redirect(`${process.env.FRONTEND_URL}/payment-success`);
    } else {
      await SubscriptionModel.findOneAndUpdate({ orderId: transactionId }, { status: "failed" });
      return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
    }
  } catch (err) {
    console.error("phonepeCallback error:", err);
    res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
  }
};
