import crypto from "crypto";

const ENV = process.env.NODE_ENV || "development";

// 🔹 Pick API endpoints
const ENDPOINTS = {
  test: "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay",
  prod: "https://api.phonepe.com/apis/hermes/pg/v1/pay",
};

const PhonePeConfig = {
  env: ENV === "production" ? "prod" : "test",

  // Test Credentials
  test: {
    clientId: process.env.PHONEPE_TEST_CLIENT_ID,
    clientSecret: process.env.PHONEPE_TEST_CLIENT_SECRET,
    endpoint: ENDPOINTS.test,
  },

  // Production Credentials
  prod: {
    merchantId: process.env.PHONEPE_PROD_MERCHANT_ID,
    apiKey: process.env.PHONEPE_PROD_API_KEY,
    keyIndex: process.env.PHONEPE_PROD_KEY_INDEX || 1,
    endpoint: ENDPOINTS.prod,
  },
};

// 🔹 Signature Generator
PhonePeConfig.generateSignature = (payload, isProd = false) => {
  const base64Payload = Buffer.from(JSON.stringify(payload)).toString("base64");

  if (isProd) {
    return crypto
      .createHash("sha256")
      .update(base64Payload + "/pg/v1/pay" + PhonePeConfig.prod.apiKey)
      .digest("base64") + "###" + PhonePeConfig.prod.keyIndex;
  } else {
    return crypto
      .createHash("sha256")
      .update(base64Payload + "/pg/v1/pay" + PhonePeConfig.test.clientSecret)
      .digest("base64") + "###" + PhonePeConfig.test.clientId;
  }
};

export default PhonePeConfig;
