// phonepe-test.js
import crypto from "crypto";
import fetch from "node-fetch";

// 🔑 Sandbox Credentials
const merchantId = "TEST-M22GL4KFHDGJJ_25081";
const saltKey = "NzNmNGQzM2UtOGYyMC00NTkwLWJmMGMtYzQ3ZGFjMzU4YTQw"; // Client Secret
const saltIndex = 1;

// ✅ Sample payload (simple pay request)
const payload = {
  merchantId,
  merchantTransactionId: "T" + Date.now(),
  merchantUserId: "U" + Date.now(),
  amount: 10000, // in paise = ₹100
  redirectUrl: "https://webhook.site/redirect-test", // dummy redirect
  redirectMode: "REDIRECT",
  callbackUrl: "https://webhook.site/callback-test",
  mobileNumber: "9999999999",
  paymentInstrument: {
    type: "PAY_PAGE",
  },
};

// Encode payload
const base64Payload = Buffer.from(JSON.stringify(payload)).toString("base64");

// Generate checksum
const stringToSign = base64Payload + "/pg/v1/pay" + saltKey;
const sha256 = crypto.createHash("sha256").update(stringToSign).digest("hex");
const xVerify = sha256 + "###" + saltIndex;

async function testPhonePe() {
  try {
    const res = await fetch(
      "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-VERIFY": xVerify,
          "X-MERCHANT-ID": merchantId,
        },
        body: JSON.stringify({ request: base64Payload }),
      }
    );

    const data = await res.json();
    console.log("✅ Response from PhonePe:", data);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

testPhonePe();
