// import mongoose from 'mongoose';
// import PaymentModel from '../models/Payment.model.js';
// import UserModel from '../models/UserAuth.model.js';
// import { encrypt, decrypt, verifyChecksum } from '../utils/ccavenue.js';
// import { sendPaymentConfirmationEmail } from '../services/emailService.js';
// import  crypto  from 'crypto';  // Add this import

// const ACCESS_CODE = process.env.CCAVENUE_ACCESS_CODE;
// const MERCHANT_ID = process.env.CCAVENUE_MERCHANT_ID;
// const REDIRECT_URL = process.env.CCAVENUE_REDIRECT_URL;
// const WORKING_KEY = process.env.CCAVENUE_WORKING_KEY;

// const validatePaymentRequest = (req, res, next) => {
//   const { plan, amount, user } = req.body;

//   if (!plan || !amount || !user?.id || !user?.email) {
//     return res.status(400).json({ error: "Missing required fields" });
//   }

//   const planAmount = getPlanAmount(plan);
//   if (planAmount === undefined) {
//     return res.status(400).json({ error: "Invalid plan specified" });
//   }

//   if (Math.abs(amount - planAmount) > 0.01) {
//     return res.status(400).json({ error: "Amount doesn't match plan" });
//   }

//   next();
// };

// export const initiatePayment = [
//   validatePaymentRequest,
//   async (req, res) => {
//     const session = await mongoose.startSession();
//     session.startTransaction();

//     try {
//       const { plan, amount, user } = req.body;
//       const orderId = `ORD${Date.now()}${crypto.randomBytes(2).toString('hex')}`;

//       // Create payment record
//       const payment = new PaymentModel({
//         userId: user.id,
//         plan,
//         amount,
//         orderId,
//         status: "Pending"
//       });
//       await payment.save({ session });

//       // Prepare CCAvenue payload
//       const payload = new URLSearchParams();
//       payload.append('merchant_id', MERCHANT_ID);
//       payload.append('order_id', orderId);
//       payload.append('amount', amount.toFixed(2));
//       payload.append('currency', 'INR');
//       payload.append('redirect_url', REDIRECT_URL);
//       payload.append('cancel_url', REDIRECT_URL);
//       payload.append('language', 'EN');
//       payload.append('billing_name', user.name || 'Customer');
//       payload.append('billing_email', user.email);
//       payload.append('billing_tel', user.phone || '0000000000');

//       const encRequest = encrypt(payload.toString());

//       await session.commitTransaction();

//       return res.json({
//         encRequest,
//         access_code: ACCESS_CODE,
//         payment_url: 'https://secure.ccavenue.com/transaction/transaction.do',
//         orderId
//       });

//     } catch (error) {
//       await session.abortTransaction();
//       console.error('Payment initiation error:', error);
//       return res.status(500).json({
//         error: 'Payment processing failed',
//         details: process.env.NODE_ENV === 'development' ? error.message : undefined
//       });
//     } finally {
//       session.endSession();
//     }
//   }
// ];

// export const paymentCallback = async (req, res) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const { encResp } = req.body;
//     if (!encResp) throw new Error('Missing encResp');

//     // Decrypt response
//     const decrypted = decrypt(encResp);
//     const responseData = Object.fromEntries(new URLSearchParams(decrypted).entries());

//     // Validate response
//     if (!verifyChecksum(responseData, WORKING_KEY)) {
//       throw new Error('Checksum verification failed');
//     }

//     const validStatuses = ["Success", "Failure", "Aborted", "Invalid"];
//     if (!validStatuses.includes(responseData.order_status)) {
//       throw new Error(`Invalid order status: ${responseData.order_status}`);
//     }

//     // Update payment
//     const payment = await PaymentModel.findOne({ orderId: responseData.order_id }).session(session);
//     if (!payment) throw new Error('Payment record not found');

//     if (Math.abs(parseFloat(responseData.amount) - payment.amount) > 0.01) {
//       throw new Error('Amount mismatch');
//     }

//     payment.status = responseData.order_status;
//     payment.transactionId = responseData.tracking_id;
//     payment.paymentData = responseData;
//     await payment.save({ session });

//     // Handle success
//     if (payment.status === "Success") {
//       await UserModel.findByIdAndUpdate(
//         payment.userId,
//         {
//           subscriptionPlan: payment.plan,
//           subscriptionExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
//           isActive: true
//         },
//         { session }
//       );

//       await sendPaymentConfirmationEmail(payment.userId, payment);
//     }

//     await session.commitTransaction();
//     return res.redirect(
//       `${process.env.FRONTEND_URL}/payment-status?status=${payment.status}&order=${payment.orderId}`
//     );

//   } catch (error) {
//     await session.abortTransaction();
//     console.error('Payment callback error:', error);
//     return res.status(500).redirect(`${process.env.FRONTEND_URL}/payment-status?status=error`);
//   } finally {
//     session.endSession();
//   }
// };

// // Helper function
// function getPlanAmount(planName) {
//   const plans = {
//     "Welcome Plan": 4999,
//     "Starter Plan": 7999,
//     "Business": 14999,
//     "Premium": 24999
//   };
//   return plans[planName];
// }

import PaymentModel from "../models/Payment.model.js";
import UserModel from "../models/UserAuth.model.js";
import crypto from "crypto";
import axios from "axios";

// CCAvenue credentials from environment variables
const CCAVENUE_MERCHANT_ID = process.env.CCAVENUE_MERCHANT_ID || "4397663";
const CCAVENUE_ACCESS_CODE =
  process.env.CCAVENUE_ACCESS_CODE || "AVQY82MH91AL84YQLA";
const CCAVENUE_WORKING_KEY =
  process.env.CCAVENUE_WORKING_KEY || "DDD75D6709DFF69FACE6E920DC8DBCC2";
const CCAVENUE_REDIRECT_URL =
  process.env.CCAVENUE_REDIRECT_URL ||
  "https://onlineshop4u.in/api/payment/ccavenue/callback";

// Function to properly format the working key for CCAvenue
const formatWorkingKey = (workingKey) => {
  if (!workingKey) {
    throw new Error("CCAVENUE_WORKING_KEY is missing");
  }

  // CCAvenue expects exactly 16 bytes for AES-128
  // Convert the hex key to a Buffer of exactly 16 bytes
  try {
    // If key is in hex format (32 characters), convert to 16-byte Buffer
    if (workingKey.length === 32 && /^[0-9A-Fa-f]+$/.test(workingKey)) {
      return Buffer.from(workingKey, "hex");
    }
    // If key is not in hex format, use the first 16 characters
    else {
      console.warn(
        "CCAVENUE_WORKING_KEY should be a 32-character hex string. Using first 16 bytes of the provided key."
      );
      return Buffer.from(workingKey.substring(0, 16), "binary");
    }
  } catch (error) {
    throw new Error(`Failed to format working key: ${error.message}`);
  }
};

// Function to encrypt data for CCAvenue
const encrypt = (plainText, workingKey) => {
  try {
    const key = formatWorkingKey(workingKey);
    const iv = Buffer.from([
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b,
      0x0c, 0x0d, 0x0e, 0x0f,
    ]);

    const cipher = crypto.createCipheriv("aes-128-cbc", key, iv);
    let encrypted = cipher.update(plainText, "utf8", "hex");
    encrypted += cipher.final("hex");
    return encrypted;
  } catch (error) {
    console.error("Encryption failed:", error);
    throw new Error("Payment processing error. Please try again later.");
  }
};

// Function to decrypt data from CCAvenue
const decrypt = (encryptedText, workingKey) => {
  try {
    const key = formatWorkingKey(workingKey);
    const iv = Buffer.from([
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b,
      0x0c, 0x0d, 0x0e, 0x0f,
    ]);

    const decipher = crypto.createDecipheriv("aes-128-cbc", key, iv);
    let decrypted = decipher.update(encryptedText, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch (error) {
    console.error("Decryption failed:", error);
    throw new Error("Payment processing error. Please contact support.");
  }
};

// Generate a unique shop username
const generateShopUsername = async (name) => {
  const baseUsername = name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  let username = baseUsername;
  let counter = 1;

  while (true) {
    const existingShop = await PaymentModel.findOne({ shopUsername: username });
    if (!existingShop) break;
    username = `${baseUsername}-${counter}`;
    counter++;
  }

  return username;
};

export const initiatePayment = async (req, res) => {
  try {
    const { plan, amount, userId } = req.body;

    // Validate input
    if (!plan || !amount || !userId) {
      return res.status(400).json({
        success: false,
        message: "Plan, amount and userId are required",
      });
    }

    // Verify user exists
    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Generate unique order ID
    const orderId = `ORD_${Date.now()}`;

    // Create payment record in database
    const payment = new PaymentModel({
      userId,
      plan,
      amount,
      orderId,
      status: "Pending",
    });

    await payment.save();

    // Prepare data for CCAvenue
    const merchantData = {
      merchant_id: CCAVENUE_MERCHANT_ID,
      order_id: orderId,
      amount: amount,
      currency: "INR",
      redirect_url: CCAVENUE_REDIRECT_URL,
      cancel_url: CCAVENUE_REDIRECT_URL,
      language: "EN",
      billing_name: user.firstname || "Customer",
      billing_email: user.email || "customer@example.com",
      billing_tel: user.mobilenumber || "9999999999",
    };

    // Encrypt the data
    const encryptedData = encrypt(
      JSON.stringify(merchantData),
      CCAVENUE_WORKING_KEY
    );

    // Critical Fix 1: Double-encode the encrypted data
    const encodedData = encodeURIComponent(encodeURIComponent(encryptedData));

    // Critical Fix 2: Validate URL components
    if (!CCAVENUE_ACCESS_CODE || !encodedData) {
      throw new Error("Missing required payment parameters");
    }

    // Return payment URL to frontend
    res.status(200).json({
      success: true,
      paymentUrl: `https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction&encRequest=${encodedData}&access_code=${CCAVENUE_ACCESS_CODE}`,
      orderId,
      paymentId: payment._id,
      _debug:
        process.env.NODE_ENV === "development"
          ? {
              encRequestLength: encryptedData.length,
              encodedLength: encodedData.length,
            }
          : undefined,
    });
  } catch (error) {
    console.error("Payment initiation error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Payment initiation failed",
      error: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};

export const paymentCallback = async (req, res) => {
  try {
    const encResponse = req.body.encResp;
    if (!encResponse) {
      return res.status(400).json({
        success: false,
        message: "No response data received",
      });
    }

    // Decrypt the response
    const decryptedResponse = decrypt(encResponse, CCAVENUE_WORKING_KEY);
    const responseData = JSON.parse(decryptedResponse);

    const {
      order_id,
      tracking_id,
      bank_ref_no,
      order_status,
      failure_message,
      payment_mode,
      card_name,
      status_code,
      status_message,
      amount,
    } = responseData;

    // Find the payment record
    const payment = await PaymentModel.findOne({ orderId: order_id });
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    // Update payment status
    payment.status = order_status === "Success" ? "Success" : "Failed";
    payment.transactionId = tracking_id;
    payment.paymentData = responseData;

    await payment.save();

    if (order_status === "Success") {
      // Get user details
      const user = await UserModel.findById(payment.userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // Generate shop username if this is the first successful payment
      if (!payment.shopUsername) {
        const shopUsername = await generateShopUsername(
          user.firstname || "shop"
        );
        payment.shopUsername = shopUsername;
        await payment.save();

        // Here you would typically create the shop in your system
        // await createUserShop(user._id, shopUsername, payment.plan);
      }

      // Redirect to success page with relevant data
      return res.redirect(
        `${process.env.FRONTEND_URL}/payment/success?` +
          `paymentId=${payment._id}&` +
          `orderId=${order_id}&` +
          `amount=${amount}&` +
          `shopUsername=${payment.shopUsername}`
      );
    } else {
      // Redirect to failed page with error message
      return res.redirect(
        `${process.env.FRONTEND_URL}/payment/failed?` +
          `paymentId=${payment._id}&` +
          `message=${encodeURIComponent(failure_message || "Payment failed")}`
      );
    }
  } catch (error) {
    console.error("Payment callback error:", error);
    res.redirect(
      `${process.env.FRONTEND_URL}/payment/failed?` +
        `message=${encodeURIComponent("Payment processing error")}`
    );
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { paymentId } = req.body;

    if (!paymentId) {
      return res.status(400).json({
        success: false,
        message: "Payment ID is required",
      });
    }

    const payment = await PaymentModel.findById(paymentId);
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    res.status(200).json({
      success: true,
      payment,
      shopCreated: !!payment.shopUsername,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    res.status(500).json({
      success: false,
      message: "Payment verification failed",
      error: error.message,
    });
  }
};

export const getPaymentDetails = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await PaymentModel.findById(paymentId).populate(
      "userId",
      "firstname email mobilenumber"
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    res.status(200).json({
      success: true,
      payment,
    });
  } catch (error) {
    console.error("Get payment details error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get payment details",
      error: error.message,
    });
  }
};
