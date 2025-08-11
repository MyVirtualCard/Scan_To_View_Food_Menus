import PaymentModel from "../models/Payment.model.js";
import UserModel from "../models/UserAuth.model.js";
import crypto from "crypto";

// Validate environment variables on startup
const requiredEnvVars = [
  "CCAVENUE_WORKING_KEY",
  "CCAVENUE_MERCHANT_ID",
  "CCAVENUE_ACCESS_CODE",
];

requiredEnvVars.forEach((env) => {
  if (!process.env[env]) {
    throw new Error(`Missing required environment variable: ${env}`);
  }
});

const CCAVENUE_CONFIG = {
  merchantId: process.env.CCAVENUE_MERCHANT_ID?.trim(),
  accessCode: process.env.CCAVENUE_ACCESS_CODE?.trim(),
  workingKey: process.env.CCAVENUE_WORKING_KEY?.trim(),
  redirectUrl:
    process.env.CCAVENUE_REDIRECT_URL ||
    `${process.env.FRONTEND_URL}/api/payment/ccavenue/callback`,
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:50001",
  apiUrl:
    process.env.NODE_ENV === "production"
      ? "https://secure.ccavenue.com"
      : "https://test.ccavenue.com",
};

console.log("Loaded CCAVENUE Config:", {
  merchantId: process.env.CCAVENUE_MERCHANT_ID,
  accessCode: process.env.CCAVENUE_ACCESS_CODE,
  workingKey: process.env.CCAVENUE_WORKING_KEY?.length // Should be 32
});

// Crypto configuration for CCAvenue
const cryptoConfig = {
  algorithm: "aes-128-cbc",
  iv: Buffer.alloc(16, 0),
};

const formatKey = (key) => {
  if (!key) throw new Error("Working key is required");

  if (key.length === 32 && /^[0-9A-Fa-f]+$/i.test(key)) {
    return Buffer.from(key, "hex");
  }

  console.warn(
    "⚠️ CCAVENUE_WORKING_KEY should be 32-character hex. Using first 16 bytes."
  );
  return Buffer.from(key.substring(0, 16), "utf8");
};

const encryptData = (plainText) => {
  try {
    const key = formatKey(CCAVENUE_CONFIG.workingKey);
    const cipher = crypto.createCipheriv("aes-128-cbc", key, cryptoConfig.iv);
    let encrypted = cipher.update(plainText, "utf8", "hex");
    encrypted += cipher.final("hex");
    return encrypted; // Remove the double encoding
  } catch (error) {
    console.error("Encryption failed:", error);
    throw new Error("Payment processing error");
  }
};
const decryptData = (encryptedText) => {
  try {
    const decipher = crypto.createDecipheriv(
      cryptoConfig.algorithm,
      formatKey(CCAVENUE_CONFIG.workingKey),
      cryptoConfig.iv
    );
    let decrypted = decipher.update(encryptedText, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch (error) {
    console.error("🔓 Decryption failed:", error);
    throw new Error("Payment processing error");
  }
};

// Generate unique order ID
const generateOrderId = () => {
  return `ORD_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
};

// Generate shop username
const generateShopUsername = async (baseName) => {
  const cleanName = baseName
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  let username = cleanName;
  let counter = 1;

  while (await PaymentModel.exists({ shopUsername: username })) {
    username = `${cleanName}-${counter++}`;
    if (counter > 100) throw new Error("Too many shop name attempts");
  }

  return username;
};

// Controller Methods
export const initiatePayment = async (req, res) => {
  try {
    const { plan, amount, currency = "INR" } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!plan || !amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment details",
      });
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const orderId = generateOrderId();
    const payment = await PaymentModel.create({
      userId,
      plan,
      amount:Number(amount).toFixed(2),
      currency,
      orderId,
      status: "Pending",
    });

    const merchantData = {
      merchant_id: CCAVENUE_CONFIG.merchantId,
      order_id: orderId,
      amount: Number(amount).toFixed(2),
      currency,
      redirect_url: CCAVENUE_CONFIG.redirectUrl,
      cancel_url: CCAVENUE_CONFIG.redirectUrl,
      language: "EN",
      billing_name: user.firstname || "Customer",
      billing_email: user.email,
      billing_tel: user.mobilenumber || "0000000000",
      merchant_param1: userId.toString(),
      merchant_param2: plan,
    };

    const encryptedData = encryptData(JSON.stringify(merchantData));

    res.json({
      success: true,

      paymentUrl: `${CCAVENUE_CONFIG.apiUrl}/transaction/transaction.do?command=initiateTransaction&encRequest=${encryptedData}&access_code=${CCAVENUE_CONFIG.accessCode}`,
      orderId,
      paymentId: payment._id,
    });
  } catch (error) {
    console.error("💳 Payment initiation error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Payment initiation failed",
      ...(process.env.NODE_ENV === "development" && { stack: error.stack }),
    });
  }
};

export const paymentCallback = async (req, res) => {
  try {
    const encResponse = req.body.encResp;
    if (!encResponse) throw new Error("No payment response received");

    const decrypted = decryptData(encResponse);
    const response = JSON.parse(decrypted);

    const payment = await PaymentModel.findOne({ orderId: response.order_id });
    if (!payment) throw new Error("Payment record not found");

    // Update payment status
    payment.status = response.order_status === "Success" ? "Success" : "Failed";
    payment.transactionId = response.tracking_id;
    payment.paymentData = response;

    // Create shop if payment succeeded
    if (payment.status === "Success") {
      const user = await UserModel.findById(payment.userId);
      if (user && !payment.shopUsername) {
        payment.shopUsername = await generateShopUsername(
          user.firstname || "shop"
        );
      }
    }

    await payment.save();

    // Redirect with appropriate parameters
    const redirectUrl =
      payment.status === "Success"
        ? `${CCAVENUE_CONFIG.frontendUrl}/payment/success?paymentId=${payment._id}`
        : `${
            CCAVENUE_CONFIG.frontendUrl
          }/payment/failed?error=${encodeURIComponent(
            response.failure_message || "Payment failed"
          )}`;

    res.redirect(redirectUrl);
  } catch (error) {
    console.error("🔄 Callback processing error:", error);
    res.redirect(
      `${CCAVENUE_CONFIG.frontendUrl}/payment/failed?error=${encodeURIComponent(
        error.message || "Payment processing error"
      )}`
    );
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const userId = req.user._id;

    const payment = await PaymentModel.findOne({
      _id: paymentId,
      userId,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    res.json({
      success: true,
      payment,
    });
  } catch (error) {
    console.error("🔍 Payment verification error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Payment verification failed",
    });
  }
};

export const getPaymentHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { limit = 10, page = 1 } = req.query;

    const payments = await PaymentModel.find({ userId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await PaymentModel.countDocuments({ userId });

    res.json({
      success: true,
      data: payments,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("📜 Payment history error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch payment history",
    });
  }
};


export const testing= async(req, res) => {
  const testData = { merchant_id: process.env.CCAVENUE_MERCHANT_ID, amount: "1.00" };
  try {
    const encrypted = encryptData(JSON.stringify(testData));
    res.json({ success: true, encrypted });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
