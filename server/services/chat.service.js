import mongoose from "mongoose";
import ChatConversation from "../models/ChatConversation.model.js";
import ChatMessage from "../models/ChatMessage.model.js";

export const createChatMessage = async ({
  io,
  shopId,
  conversationId,
  senderId = null,
  senderType,
  senderName,
  message,
}) => {
  if (!mongoose.isValidObjectId(shopId)) {
    throw new Error("Invalid shop ID");
  }

  if (!mongoose.isValidObjectId(conversationId)) {
    throw new Error("Invalid conversation ID");
  }

  if (!["customer", "admin", "superadmin", "system"].includes(senderType)) {
    throw new Error("Invalid sender type");
  }

  const cleanMessage = String(message || "").trim();

  if (!cleanMessage || cleanMessage.length > 4000) {
    throw new Error("Message must contain 1–4000 characters");
  }

  const conversation = await ChatConversation.findOne({
    _id: conversationId,
    shopId,
  });

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  if (conversation.status === "resolved") {
    throw new Error("This conversation is resolved");
  }

  const scope = conversation.scope || "store";

  // Create message
  const messageDoc = await ChatMessage.create({
    shopId,
    conversationId,
    senderId,
    senderType,
    senderName: senderName || "Support",
    message: cleanMessage,
    messageType: "text",
  });

  // Update latest message
  conversation.lastMessage = cleanMessage;
  conversation.lastMessageAt = messageDoc.createdAt;

  // Ensure unread counters exist
  conversation.unreadCount ??= {};
  conversation.unreadCount.customer ??= 0;
  conversation.unreadCount.admin ??= 0;
  conversation.unreadCount.superadmin ??= 0;

  // Update recipient unread count
  if (senderType === "customer") {
    conversation.unreadCount.admin += 1;

    // Super Admin can monitor all store customer conversations
    conversation.unreadCount.superadmin += 1;
  }

  if (senderType === "admin") {
    if (scope === "platform") {
      // Store admin contacted platform support
      conversation.unreadCount.superadmin += 1;
    } else {
      // Store admin replied to a customer
      conversation.unreadCount.customer += 1;
    }
  }

  if (senderType === "superadmin") {
    if (scope === "platform") {
      // Platform support replied to store admin
      conversation.unreadCount.admin += 1;
    } else {
      // Super Admin replied directly to customer
      conversation.unreadCount.customer += 1;
    }
  }

  await conversation.save();

  const populatedMessage = await ChatMessage.findById(messageDoc._id).lean();

  if (io) {
    // Live message for participants in the conversation
    io.to(`chat:${conversationId}`).emit("chat:new-message", populatedMessage);

    // Update store inbox only for normal store conversations
    if (scope === "store") {
      io.to(`chat:shop:${shopId}`).emit("chat:conversation-updated", {
        conversationId: String(conversationId),
        shopId: String(shopId),
        scope,
        lastMessage: cleanMessage,
        lastMessageAt: messageDoc.createdAt,
        senderType,
        unreadCount: conversation.unreadCount,
      });
    }

    // Update the global Super Admin inbox
    io.to("chat:superadmin").emit("chat:conversation-updated", {
      conversationId: String(conversationId),
      shopId: String(shopId),
      scope,
      lastMessage: cleanMessage,
      lastMessageAt: messageDoc.createdAt,
      senderType,
      unreadCount: conversation.unreadCount,
    });
  }

  return populatedMessage;
};
