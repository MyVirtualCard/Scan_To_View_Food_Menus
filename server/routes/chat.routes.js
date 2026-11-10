// routes/chat.routes.js

import express from "express";

import {
  startConversation,
  getCustomerMessages,
  sendCustomerMessage,
  closeCustomerConversation,
} from "../controllers/chat.controller.js";

const router = express.Router();

router.post("/:shopId/start", startConversation);

router.get("/:shopId/:conversationId/messages", getCustomerMessages);

router.post("/:shopId/:conversationId/messages", sendCustomerMessage);

router.patch("/:shopId/:conversationId/close", closeCustomerConversation);

export default router;
