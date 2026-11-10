import express from "express";

import {
  ValidateToken,
  isSuperAdmin,
} from "../middleware/ValidateTokenHandler.js";

import {
  getSuperAdminConversations,
  getSuperAdminMessages,
  sendSuperAdminMessage,
  updateSuperAdminChatStatus,
} from "../controllers/superAdminChat.controller.js";

const router = express.Router();

// Only authenticated Super Admins can access global conversations.
router.use(ValidateToken, isSuperAdmin);

router.get("/conversations", getSuperAdminConversations);

router.get("/conversations/:conversationId/messages", getSuperAdminMessages);

router.post("/conversations/:conversationId/messages", sendSuperAdminMessage);

router.patch(
  "/conversations/:conversationId/status",
  updateSuperAdminChatStatus,
);

export default router;
