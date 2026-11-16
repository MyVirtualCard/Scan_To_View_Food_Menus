// controllers/chat.controller.js

import mongoose from "mongoose";
import ChatConversation from "../models/ChatConversation.model.js";
import ChatMessage from "../models/ChatMessage.model.js";
import {
  createCustomerChatToken,
  hashCustomerChatToken,
} from "../services/chatToken.service.js";
import { createChatMessage } from "../services/chat.service.js";
import notifyCrmSupport from "../utils/notifyCrmSupport.js";

const getCustomerConversation = async (req) => {
  const token = req.headers["x-chat-token"];

  if (!token) {
    throw new Error("Chat access token required");
  }

  const conversation = await ChatConversation.findOne({
    _id: req.params.conversationId,
    shopId: req.params.shopId,
    customerAccessTokenHash: hashCustomerChatToken(token),
    customerTokenExpiresAt: { $gt: new Date() },
  }).select("+customerAccessTokenHash");

  if (!conversation) {
    throw new Error("Conversation access denied");
  }

  return conversation;
};

// Start conversation
export const startConversation = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { name, email, phone, category, subject } = req.body;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid shop",
      });
    }

    if (!["sales", "support"].includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Select sales or support",
      });
    }

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Customer name is required",
      });
    }

    const customerToken = createCustomerChatToken();

    const conversation = await ChatConversation.create({
      shopId,
      customer: {
        name: name.trim(),
        email: email?.trim().toLowerCase() || "",
        phone: phone?.trim() || "",
        isGuest: true,
      },
      category,
      subject: subject?.trim() || "New conversation",
      customerAccessTokenHash: hashCustomerChatToken(customerToken),
      customerTokenExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });

    const io = req.app.get("io");

    io?.to(`chat:shop:${shopId}`).emit("chat:new-conversation", conversation);
    await notifyCrmSupport("chat:new-conversation", {
      conversationId: String(conversation._id),
      conversation: conversation.toObject(),
    });
    return res.status(201).json({
      success: true,
      conversation,
      customerToken,
    });
  } catch (error) {
    console.error("Start chat error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Customer conversation history
export const getCustomerMessages = async (req, res) => {
  try {
    const conversation = await getCustomerConversation(req);

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 30));

    const messages = await ChatMessage.find({
      conversationId: conversation._id,
      shopId: conversation.shopId,
    })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    conversation.unreadCount.customer = 0;
    conversation.customerLastSeenAt = new Date();
    await conversation.save();
    await notifyCrmSupport("chat:conversation-updated", {
      conversationId: String(conversation._id),
      conversation: conversation.toObject(),
    });
    return res.json({
      success: true,
      messages: messages.reverse(),
      conversation,
      pagination: { page, limit },
    });
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: error.message,
    });
  }
};

// Customer send message
export const sendCustomerMessage = async (req, res) => {
  try {
    const conversation = await getCustomerConversation(req);

    const io = req.app.get("io");

    const message = await createChatMessage({
      io,
      shopId: conversation.shopId,
      conversationId: conversation._id,
      senderType: "customer",
      senderName: conversation.customer.name,
      message: req.body.message,
    });
    await notifyCrmSupport("chat:new-message", {
      conversationId: String(conversation._id),
      message: message.toObject?.() || message,
      conversation: {
        _id: conversation._id,
        shopId: conversation.shopId,
        status: conversation.status,
      },
    });
    return res.status(201).json({
      success: true,
      message,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Customer closes conversation
export const closeCustomerConversation = async (req, res) => {
  try {
    const conversation = await getCustomerConversation(req);

    conversation.status = "resolved";
    await conversation.save();
    await notifyCrmSupport("chat:status-updated", {
      conversationId: String(conversation._id),
      conversation: conversation.toObject(),
      status: conversation.status,
    });
    req.app
      .get("io")
      ?.to(`chat:${conversation._id}`)
      .emit("chat:status-updated", {
        conversationId: conversation._id,
        status: "resolved",
      });

    return res.json({
      success: true,
      message: "Conversation closed",
    });
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: error.message,
    });
  }
};
