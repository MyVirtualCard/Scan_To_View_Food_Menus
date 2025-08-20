
// import Subscription from '../models/Subscription.model.js'
// import crypto from "crypto";
// import axios from "axios";

// const PHONEPE_BASE_URL = process.env.PHONEPE_BASE_URL || "https://api-preprod.phonepe.com/apis/pg-sandbox";
// const MERCHANT_ID = process.env.PHONEPE_MERCHANT_ID;
// const SALT_KEY = process.env.PHONEPE_SALT_KEY;
// const SALT_INDEX = process.env.PHONEPE_SALT_INDEX || 1;

// // 🔹 Create subscription & initiate payment
// export const createSubscription = async (req, res) => {
//   try {
//     const {planName, amount, duration, mobile } = req.body;

//     let userId=req.user?.id;

//     const orderId = "ORD" + Date.now();

//     // Save subscription in DB with pending status
//     const subscription = await Subscription.create({
//       userId:req.user?.id,
//       planName,
//       amount,
//       duration,
//       orderId,
//       status: "pending",
//       startDate: null,
//       endDate: null,
//     });

//     // Prepare payload for PhonePe
//     const payload = {
//       merchantId: MERCHANT_ID,
//       merchantTransactionId: orderId,
//       merchantUserId: req.user?.id.toString(),
//       amount: amount * 100, // paise
//       redirectUrl: "http://localhost:3000/subscription/status", 
//       redirectMode: "POST",
//       callbackUrl: "http://localhost:5000/api/subscriptions/callback", 
//       mobileNumber: mobile,
//       paymentInstrument: { type: "PAY_PAGE" }
//     };

//     const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64");
//     const stringToSign = payloadBase64 + "/pg/v1/pay" + SALT_KEY;
//     const sha256 = crypto.createHash("sha256").update(stringToSign).digest("hex");
//     const checksum = sha256 + "###" + SALT_INDEX;

//     const response = await axios.post(
//       `${PHONEPE_BASE_URL}/pg/v1/pay`,
//       { request: payloadBase64 },
//       {
//         headers: {
//           "Content-Type": "application/json",
//           "X-VERIFY": checksum,
//           accept: "application/json",
//         },
//       }
//     );

//     return res.json({ success: true, subscription, phonepe: response.data });

//   } catch (err) {
//     console.error("Subscription Error:", err.response?.data || err.message);
//     res.status(500).json({ success: false, message: "Subscription creation failed" });
//   }
// };

// // 🔹 Callback from PhonePe
// export const phonepeCallback = async (req, res) => {
//   try {
//     const { transactionId, merchantTransactionId } = req.body; // depends on PhonePe POST body

//     const subscription = await Subscription.findOne({ orderId: merchantTransactionId });
//     if (!subscription) {
//       return res.status(404).json({ success: false, message: "Subscription not found" });
//     }

//     // Update paymentId
//     subscription.paymentId = transactionId;

//     // Verify status with PhonePe
//     const stringToSign = `/pg/v1/status/${MERCHANT_ID}/${merchantTransactionId}` + SALT_KEY;
//     const sha256 = crypto.createHash("sha256").update(stringToSign).digest("hex");
//     const checksum = sha256 + "###" + SALT_INDEX;

//     const response = await axios.get(
//       `${PHONEPE_BASE_URL}/pg/v1/status/${MERCHANT_ID}/${merchantTransactionId}`,
//       {
//         headers: {
//           "X-VERIFY": checksum,
//           "X-MERCHANT-ID": MERCHANT_ID,
//         },
//       }
//     );

//     const status = response.data?.data?.state;
//     if (status === "COMPLETED") {
//       subscription.status = "active";
//       subscription.startDate = new Date();

//       // set endDate based on duration
//       const end = new Date();
//       if (subscription.duration === "1M") end.setMonth(end.getMonth() + 1);
//       if (subscription.duration === "1Y") end.setFullYear(end.getFullYear() + 1);
//       subscription.endDate = end;
//     } else {
//       subscription.status = "inactive";
//     }

//     await subscription.save();

//     return res.json({ success: true, subscription, phonepe: response.data });

//   } catch (err) {
//     console.error("Callback Error:", err.response?.data || err.message);
//     res.status(500).json({ success: false, message: "Callback handling failed" });
//   }
// };

// // 🔹 Get subscription by user
// export const getUserSubscriptions = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const subs = await Subscription.find({ userId }).sort({ createdAt: -1 });
//     res.json({ success: true, subscriptions: subs });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Error fetching subscriptions" });
//   }
// };
// controllers/paymentController.js
import crypto from "crypto";
import axios from "axios";
import Subscription from "../models/Subscription.model.js";

const PHONEPE_BASE_URL = process.env.PHONEPE_BASE_URL;
const PHONEPE_MERCHANT_ID = process.env.PHONEPE_MERCHANT_ID;
const PHONEPE_API_KEY = process.env.PHONEPE_API_KEY;
const PHONEPE_KEY_INDEX = process.env.PHONEPE_KEY_INDEX || 1;

// ✅ Create Payment Order
export const createPayment = async (req, res) => {
  try {
    const {planName, amount, duration } = req.body;
let userId=req.user?.id;
    // Generate unique transaction ID
    const merchantTransactionId = "txn_" + Date.now();

    // Save subscription with pending status
    const subscription = await Subscription.create({
      userId,
      planName,
      amount,
      duration,
      orderId: merchantTransactionId,
      status: "pending",
      startDate: null,
      endDate: null,
    });

    // Callback URL (PhonePe will hit this after payment)
    const callbackUrl = `${process.env.BASE_URL}/api/v1/payment/status/${merchantTransactionId}`;

    // Payment payload
    const payload = {
      merchantId: PHONEPE_MERCHANT_ID,
      merchantTransactionId,
      merchantUserId: userId,
      amount: amount * 100, // in paise
      redirectUrl: callbackUrl,
      redirectMode: "POST",
      callbackUrl,
      paymentInstrument: {
        type: "PAY_PAGE",
      },
    };

    // Encode payload
    const payloadString = JSON.stringify(payload);
    const payloadBase64 = Buffer.from(payloadString).toString("base64");

    // Create checksum
    const checksum = crypto
      .createHash("sha256")
      .update(payloadBase64 + "/pg/v1/pay" + PHONEPE_API_KEY)
      .digest("hex") + "###" + PHONEPE_KEY_INDEX;

    // Make request to PhonePe
    const response = await axios.post(
      `${PHONEPE_BASE_URL}/pg/v1/pay`,
      { request: payloadBase64 },
      {
        headers: {
          "Content-Type": "application/json",
          "X-VERIFY": checksum,
          "X-MERCHANT-ID": PHONEPE_MERCHANT_ID,
        },
      }
    );

    return res.json({
      success: true,
      redirectUrl: response.data.data.instrumentResponse.redirectInfo.url,
      subscriptionId: subscription._id,
    });
  } catch (error) {
    console.error("Payment create error:", error.response?.data || error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Check Payment Status
export const checkPaymentStatus = async (req, res) => {
  try {
    const { txnId } = req.params;

    const checksum = crypto
      .createHash("sha256")
      .update(`/pg/v1/status/${PHONEPE_MERCHANT_ID}/${txnId}` + PHONEPE_API_KEY)
      .digest("hex") + "###" + PHONEPE_KEY_INDEX;

    const response = await axios.get(
      `${PHONEPE_BASE_URL}/pg/v1/status/${PHONEPE_MERCHANT_ID}/${txnId}`,
      {
        headers: {
          "Content-Type": "application/json",
          "X-VERIFY": checksum,
          "X-MERCHANT-ID": PHONEPE_MERCHANT_ID,
        },
      }
    );

    if (response.data.success) {
      // Update subscription
      const subscription = await Subscription.findOneAndUpdate(
        { orderId: txnId },
        {
          status: "active",
          startDate: new Date(),
          endDate: new Date(
            Date.now() +
              (req.body.duration === "1Y"
                ? 365
                : 30) *
                24 *
                60 *
                60 *
                1000
          ),
          paymentId: response.data.data.transactionId,
        },
        { new: true }
      );

      return res.json({ success: true, subscription });
    }

    return res.json({ success: false, data: response.data });
  } catch (error) {
    console.error("Status check error:", error.response?.data || error);
    res.status(500).json({ success: false, error: error.message });
  }
};
