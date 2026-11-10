// // routes/chatAdmin.routes.js

// import express from "express";

// import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
// import {
//   chatAdminAccess,
//   requireChatShopAccess,
// } from "../middleware/chatAdminAccess.js";

// import {
//   getAdminConversations,
//   getAdminMessages,
//   sendAdminMessage,
//   updateChatStatus,
//   assignChat,
// } from "../controllers/chatAdmin.controller.js";

// const router = express.Router();

// router.use(ValidateToken, chatAdminAccess);

// router.get(
//   "/:shopId/conversations",
//   requireChatShopAccess,
//   getAdminConversations,
// );

// router.get(
//   "/:shopId/conversations/:conversationId/messages",
//   requireChatShopAccess,
//   getAdminMessages,
// );

// router.post(
//   "/:shopId/conversations/:conversationId/messages",
//   requireChatShopAccess,
//   sendAdminMessage,
// );

// router.patch(
//   "/:shopId/conversations/:conversationId/status",
//   requireChatShopAccess,
//   updateChatStatus,
// );

// router.patch(
//   "/:shopId/conversations/:conversationId/assign",
//   requireChatShopAccess,
//   assignChat,
// );

// export default router;

// routes/chatAdmin.routes.js

import express from "express";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

import {
  chatAdminAccess,
  requireChatShopAccess,
} from "../middleware/chatAdminAccess.js";

import {
  getAdminConversations,
  getAdminMessages,
  sendAdminMessage,
  updateChatStatus,
  assignChat,
} from "../controllers/chatAdmin.controller.js";

const router = express.Router();

// Authenticate and authorize store chat access.
router.use(ValidateToken, chatAdminAccess);

router.get(
  "/:shopId/conversations",
  requireChatShopAccess,
  getAdminConversations,
);

router.get(
  "/:shopId/conversations/:conversationId/messages",
  requireChatShopAccess,
  getAdminMessages,
);

router.post(
  "/:shopId/conversations/:conversationId/messages",
  requireChatShopAccess,
  sendAdminMessage,
);

router.patch(
  "/:shopId/conversations/:conversationId/status",
  requireChatShopAccess,
  updateChatStatus,
);

router.patch(
  "/:shopId/conversations/:conversationId/assign",
  requireChatShopAccess,
  assignChat,
);

export default router;
