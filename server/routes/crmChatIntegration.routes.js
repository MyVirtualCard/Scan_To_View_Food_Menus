import express from "express";
import { verifyCrmChatIntegration } from "../middleware/verifyCrmChatIntegration.js";

import {
  getSuperAdminConversations,
  getSuperAdminMessages,
  sendSuperAdminMessage,
  updateSuperAdminChatStatus,
} from "../controllers/superAdminChat.controller.js";

const router = express.Router();

router.use(verifyCrmChatIntegration);

// This integration must only be called by your CRM backend.
router.get("/conversations", getSuperAdminConversations);

router.get("/conversations/:conversationId/messages", getSuperAdminMessages);

// router.post(
//   "/conversations/:conversationId/messages",
//   (req, res, next) => {
//     // Use a dedicated OnlineShop4U service account.
//     req.user = {
//       id: process.env.CRM_CHAT_SERVICE_USER_ID,
//       name: "CRM Support",
//     };

//     next();
//   },
//   sendSuperAdminMessage,
// );
router.post(
  "/conversations/:conversationId/messages",
  (req, res, next) => {
    req.user = {
      id: process.env.CRM_CHAT_SERVICE_USER_ID,
      name: "CRM Support",
    };

    next();
  },
  sendSuperAdminMessage,
);
router.patch(
  "/conversations/:conversationId/status",
  updateSuperAdminChatStatus,
);

export default router;
