// sockets/chat.socket.js

import jwt from "jsonwebtoken";
import User from "../models/UserAuth.model.js";
import ChatConversation from "../models/ChatConversation.model.js";
import { hashCustomerChatToken } from "../services/chatToken.service.js";
import mongoose from "mongoose";

const getAdminFromToken = async (token) => {
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    const userId = decoded.user?.id || decoded.user?._id;

    if (!userId) return null;

    return await User.findById(userId).select("-password -refreshToken");
  } catch (error) {
    console.error("Chat socket authentication failed:", error.message);
    return null;
  }
};

export const registerChatSocket = (io) => {
  io.on("connection", (socket) => {
    // Customer joins their own conversation.
    socket.on("chat:customer-join", async (payload, callback) => {
      try {
        const { conversationId, shopId, customerToken } = payload || {};

        if (!conversationId || !shopId || !customerToken) {
          throw new Error("Missing chat credentials");
        }

        const conversation = await ChatConversation.findOne({
          _id: conversationId,
          shopId,
          customerAccessTokenHash: hashCustomerChatToken(customerToken),
          customerTokenExpiresAt: { $gt: new Date() },
        }).select("+customerAccessTokenHash");

        if (!conversation) {
          throw new Error("Conversation access denied");
        }

        const room = `chat:${conversationId}`;

        await socket.join(room);

        socket.data.chatMemberships ??= new Set();
        socket.data.chatMemberships.add(room);
        socket.data.chatRole = "customer";

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          message: error.message,
        });
      }
    });

    // Admin joins their authorized shop inbox.
    socket.on("chat:admin-join", async (payload, callback) => {
      try {
        const { shopId, token } = payload || {};

        const user = await getAdminFromToken(token);

        if (!user || user.isActive === false) {
          throw new Error("Authentication failed");
        }

        const allowedShopIds = [
          ...(user.shopId ? [user.shopId] : []),
          ...(Array.isArray(user.shopIds) ? user.shopIds : []),
        ].map(String);

        if (!allowedShopIds.includes(String(shopId))) {
          throw new Error("Shop access denied");
        }

        await socket.join(`chat:shop:${shopId}`);

        socket.data.userId = String(user._id);
        socket.data.shopId = String(shopId);
        socket.data.chatRole = "admin";

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          message: error.message,
        });
      }
    });
    // Super Admin joins the global chat inbox
    socket.on("chat:superadmin-join", async (payload, callback) => {
      try {
        const { token } = payload || {};

        const user = await getAdminFromToken(token);

        if (!user || user.isActive === false) {
          throw new Error("Authentication failed");
        }

        // Confirm this against your actual User model role values.
        if (user.role !== "super-admin") {
          throw new Error("Super Admin access required");
        }

        await socket.join("chat:superadmin");

        socket.data.userId = String(user._id);
        socket.data.chatRole = "superadmin";

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          message: error.message,
        });
      }
    });
    // Admin joins a specific conversation.
    socket.on("chat:admin-open", async (payload, callback) => {
      try {
        if (socket.data.chatRole !== "admin") {
          throw new Error("Admin authentication required");
        }

        const { conversationId } = payload || {};

        const conversation = await ChatConversation.findOne({
          _id: conversationId,
          shopId: socket.data.shopId,
        });

        if (!conversation) {
          throw new Error("Conversation not found");
        }

        const room = `chat:${conversationId}`;

        await socket.join(room);

        socket.data.chatMemberships ??= new Set();
        socket.data.chatMemberships.add(room);

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          message: error.message,
        });
      }
    });

    // Typing indicator
    socket.on("chat:typing", async (payload) => {
      const { conversationId, isTyping } = payload || {};

      const room = `chat:${conversationId}`;

      if (!socket.data.chatMemberships?.has(room)) {
        return;
      }

      socket.to(room).emit("chat:typing", {
        conversationId,
        senderType: socket.data.chatRole,
        isTyping: Boolean(isTyping),
      });
    });

    // Read receipts
    socket.on("chat:read", async (payload, callback) => {
      try {
        const { conversationId } = payload || {};
        const room = `chat:${conversationId}`;

        if (!socket.data.chatMemberships?.has(room)) {
          throw new Error("Not authorized");
        }

        const conversation = await ChatConversation.findOne({
          _id: conversationId,
          ...(socket.data.chatRole === "admin"
            ? { shopId: socket.data.shopId }
            : {}),
        });

        if (!conversation) {
          throw new Error("Conversation not found");
        }

        if (socket.data.chatRole === "admin") {
          conversation.unreadCount.admin = 0;
          conversation.adminLastSeenAt = new Date();
        } else {
          conversation.unreadCount.customer = 0;
          conversation.customerLastSeenAt = new Date();
        }

        await conversation.save();

        socket.to(room).emit("chat:read-receipt", {
          conversationId,
          reader: socket.data.chatRole,
          readAt: new Date(),
        });

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          message: error.message,
        });
      }
    });
    socket.on("chat:public-customer-join", async (data) => {
      try {
        const { conversationId, customerToken } = data || {};

        if (!mongoose.isValidObjectId(conversationId) || !customerToken) {
          return;
        }

        const conversation = await ChatConversation.findOne({
          _id: conversationId,
          scope: "platform",
          shopId: null,
          customerAccessTokenHash: hashCustomerChatToken(customerToken),
          customerTokenExpiresAt: { $gt: new Date() },
        }).select("_id");

        if (!conversation) return;

        socket.join(`chat:${conversationId}`);
      } catch (error) {
        console.error("Public customer socket join error:", error);
      }
    });
    socket.on("disconnect", () => {
      socket.data.chatMemberships?.clear();
    });
    // Super Admin opens a specific conversation.
    socket.on("chat:superadmin-open", async (payload, callback) => {
      try {
        if (socket.data.chatRole !== "superadmin") {
          throw new Error("Super Admin authentication required");
        }

        const { conversationId } = payload || {};

        if (!mongoose.isValidObjectId(conversationId)) {
          throw new Error("Invalid conversation ID");
        }

        const conversation =
          await ChatConversation.findById(conversationId).select("_id");

        if (!conversation) {
          throw new Error("Conversation not found");
        }

        const room = `chat:${conversationId}`;

        await socket.join(room);

        socket.data.chatMemberships ??= new Set();
        socket.data.chatMemberships.add(room);

        callback?.({ success: true });
      } catch (error) {
        callback?.({
          success: false,
          message: error.message,
        });
      }
    });
  });
};
