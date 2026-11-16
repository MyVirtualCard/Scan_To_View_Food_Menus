import axios from "axios";
import crypto from "crypto";

const notifyCrmSupport = async (type, payload) => {
  const url = process.env.CRM_SUPPORT_WEBHOOK_URL;
  const secret = process.env.ONLINESHOP4U_WEBHOOK_SECRET;

  if (!url || !secret) {
    console.error("CRM support webhook is not configured");
    return;
  }

  const body = Buffer.from(
    JSON.stringify({
      type,
      ...payload,
      eventId: crypto.randomUUID(),
      occurredAt: new Date().toISOString(),
    }),
  );

  const signature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  try {
    await axios.post(url, body, {
      headers: {
        "Content-Type": "application/json",
        "x-support-signature": signature,
      },
      timeout: 5000,
    });
  } catch (error) {
    // Log the failure. Do not undo a message already saved to MongoDB.
    console.error(
      "CRM support notification failed:",
      error.response?.status || error.message,
    );
  }
};

export default notifyCrmSupport;
