import crypto from "crypto";

export const verifyCrmChatIntegration = (req, res, next) => {
  const received = req.headers["x-crm-integration-key"];
  const expected = process.env.CRM_CHAT_INTEGRATION_KEY;

  if (!received || !expected) {
    return res.status(401).json({
      success: false,
      message: "Integration authentication required",
    });
  }

  const receivedBuffer = Buffer.from(received);
  const expectedBuffer = Buffer.from(expected);

  if (
    receivedBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(receivedBuffer, expectedBuffer)
  ) {
    return res.status(401).json({
      success: false,
      message: "Invalid integration credentials",
    });
  }

  next();
};
