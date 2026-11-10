// services/chatToken.service.js

import crypto from "crypto";

export const createCustomerChatToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

export const hashCustomerChatToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};
