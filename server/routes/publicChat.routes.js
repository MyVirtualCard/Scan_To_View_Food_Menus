// routes/publicChat.routes.js

import express from "express";

import {
  startPublicConversation,
  getPublicConversationMessages,
  sendPublicCustomerMessage,
  closePublicConversation,
} from "../controllers/publicChat.controller.js";

const router = express.Router();

// No ValidateToken middleware here.
// Public customers do not need an account.

router.post("/start", startPublicConversation);

router.get("/:conversationId/messages", getPublicConversationMessages);

router.post("/:conversationId/messages", sendPublicCustomerMessage);

router.patch("/:conversationId/close", closePublicConversation);

export default router;
