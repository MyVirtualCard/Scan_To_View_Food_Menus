// controllers/chatAdmin.controller.js

import ChatConversation from "../models/ChatConversation.model.js";
import ChatMessage from "../models/ChatMessage.model.js";
import { createChatMessage } from "../services/chat.service.js";

const getAllowedConversation = async (req) => {
  const conversation = await ChatConversation.findOne({
    _id: req.params.conversationId,
    shopId: req.params.shopId,
  });

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  return conversation;
};

// List conversations
export const getAdminConversations = async (req, res) => {
  try {
    const { status = "open", category, search = "", page = 1 } = req.query;

    const filter = {
      shopId: req.params.shopId,
    };

    if (["open", "pending", "resolved"].includes(status)) {
      filter.status = status;
    }

    if (["sales", "support"].includes(category)) {
      filter.category = category;
    }

    if (search.trim()) {
      filter.$or = [
        { "customer.name": { $regex: search.trim(), $options: "i" } },
        { "customer.email": { $regex: search.trim(), $options: "i" } },
        { conversationNumber: { $regex: search.trim(), $options: "i" } },
      ];
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const limit = 30;

    const [conversations, total] = await Promise.all([
      ChatConversation.find(filter)
        .populate("assignedTo", "name email")
        .sort({ lastMessageAt: -1 })
        .skip((currentPage - 1) * limit)
        .limit(limit)
        .lean(),

      ChatConversation.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      conversations,
      pagination: {
        page: currentPage,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get messages
export const getAdminMessages = async (req, res) => {
  try {
    const conversation = await getAllowedConversation(req);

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

    conversation.unreadCount.admin = 0;
    conversation.adminLastSeenAt = new Date();

    await conversation.save();

    return res.json({
      success: true,
      messages: messages.reverse(),
      conversation,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Admin reply
export const sendAdminMessage = async (req, res) => {
  try {
    const conversation = await getAllowedConversation(req);

    const message = await createChatMessage({
      io: req.app.get("io"),
      shopId: conversation.shopId,
      conversationId: conversation._id,
      senderId: req.user._id,
      senderType: "admin",
      senderName: req.user.name || "Support Agent",
      message: req.body.message,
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

// Change conversation status
export const updateChatStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["open", "pending", "resolved"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation status",
      });
    }

    const conversation = await getAllowedConversation(req);

    conversation.status = status;
    await conversation.save();

    req.app
      .get("io")
      ?.to(`chat:${conversation._id}`)
      .emit("chat:status-updated", {
        conversationId: conversation._id,
        status,
      });

    return res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Assign conversation to admin
export const assignChat = async (req, res) => {
  try {
    const conversation = await getAllowedConversation(req);

    conversation.assignedTo = req.body.assignedTo || null;
    await conversation.save();

    req.app.get("io")?.to(`chat:${conversation._id}`).emit("chat:assigned", {
      conversationId: conversation._id,
      assignedTo: conversation.assignedTo,
    });

    return res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
