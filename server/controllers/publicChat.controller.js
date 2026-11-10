// controllers/publicChat.controller.js

import mongoose from "mongoose";
import ChatConversation from "../models/ChatConversation.model.js";
import ChatMessage from "../models/ChatMessage.model.js";

import {
  createCustomerChatToken,
  hashCustomerChatToken,
} from "../services/chatToken.service.js";

const TOKEN_EXPIRY_DAYS = 30;
const MESSAGE_MAX_LENGTH = 5000;
const ALLOWED_CATEGORIES = ["general", "technical"];

/* -------------------------------------------------------
   Helpers
------------------------------------------------------- */

const getIO = (req) => req.app.get("io");

const getConversationRoom = (conversationId) => `chat:${conversationId}`;

const normalizeText = (value) =>
  typeof value === "string" ? value.trim() : "";

const publicConversationResponse = (conversation) => {
  const data = conversation.toObject
    ? conversation.toObject()
    : { ...conversation };

  // Never expose the stored token hash to the browser.
  delete data.customerAccessTokenHash;
  delete data.__v;

  return data;
};

const getPublicCustomerConversation = async (req) => {
  const token = req.headers["x-chat-token"];
  const { conversationId } = req.params;

  if (!token) {
    const error = new Error("Public chat access token required");
    error.statusCode = 401;
    throw error;
  }

  if (!mongoose.isValidObjectId(conversationId)) {
    const error = new Error("Invalid conversation ID");
    error.statusCode = 400;
    throw error;
  }

  const conversation = await ChatConversation.findOne({
    _id: conversationId,
    scope: "platform",
    shopId: null,
    customerAccessTokenHash: hashCustomerChatToken(token),
    customerTokenExpiresAt: { $gt: new Date() },
  }).select("+customerAccessTokenHash");

  if (!conversation) {
    const error = new Error("Public chat access denied or token expired");
    error.statusCode = 403;
    throw error;
  }

  return conversation;
};

const sendError = (res, error, fallbackStatus = 500) => {
  const statusCode = error.statusCode || fallbackStatus;

  return res.status(statusCode).json({
    success: false,
    message: error.message || "Something went wrong",
  });
};

/* -------------------------------------------------------
   1. Start public conversation
   POST /api/public-chat/start
------------------------------------------------------- */

export const startPublicConversation = async (req, res) => {
  try {
    const name = normalizeText(req.body.name);
    const email = normalizeText(req.body.email).toLowerCase();
    const phone = normalizeText(req.body.phone);
    const category = normalizeText(req.body.category).toLowerCase();
    const subject = normalizeText(req.body.subject) || "Platform enquiry";

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 2 and 100 characters",
      });
    }

    if (!email || email.length > 254) {
      return res.status(400).json({
        success: false,
        message: "A valid email address is required",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address",
      });
    }

    if (phone.length > 30) {
      return res.status(400).json({
        success: false,
        message: "Phone number is too long",
      });
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Select a valid enquiry category",
      });
    }

    if (subject.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Subject cannot exceed 150 characters",
      });
    }

    const customerToken = createCustomerChatToken();

    const expiresAt = new Date(
      Date.now() + TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
    );

    const conversation = await ChatConversation.create({
      // Platform-wide conversation; it does not belong to a shop.
      scope: "platform",
      shopId: null,

      customer: {
        name,
        email,
        phone,
        isGuest: true,
      },

      category,
      subject,

      status: "open",
      priority: "normal",

      customerAccessTokenHash: hashCustomerChatToken(customerToken),
      customerTokenExpiresAt: expiresAt,

      lastMessage: "",
      lastMessageAt: new Date(),

      unreadCount: {
        customer: 0,
        admin: 1,
        superadmin: 1,
      },
    });

    const io = getIO(req);

    // Notify platform support dashboards.
    io?.to("chat:superadmin").emit(
      "chat:new-conversation",
      publicConversationResponse(conversation),
    );

    return res.status(201).json({
      success: true,
      conversation: publicConversationResponse(conversation),
      customerToken,
    });
  } catch (error) {
    console.error("Start public conversation error:", error);
    return sendError(res, error);
  }
};

/* -------------------------------------------------------
   2. Get public conversation messages
   GET /api/public-chat/:conversationId/messages
------------------------------------------------------- */

export const getPublicConversationMessages = async (req, res) => {
  try {
    const conversation = await getPublicCustomerConversation(req);

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 30));

    const messages = await ChatMessage.find({
      conversationId: conversation._id,
      shopId: null,
    })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    conversation.unreadCount.customer = 0;
    conversation.customerLastSeenAt = new Date();

    await conversation.save();

    return res.status(200).json({
      success: true,
      conversation: publicConversationResponse(conversation),
      messages: messages.reverse(),
      pagination: {
        page,
        limit,
      },
    });
  } catch (error) {
    console.error("Get public chat messages error:", error);
    return sendError(res, error, 403);
  }
};

/* -------------------------------------------------------
   3. Customer sends a public message
   POST /api/public-chat/:conversationId/messages
------------------------------------------------------- */

export const sendPublicCustomerMessage = async (req, res) => {
  try {
    const conversation = await getPublicCustomerConversation(req);

    if (conversation.status === "resolved") {
      return res.status(409).json({
        success: false,
        message: "This conversation is closed. Start a new conversation.",
      });
    }

    const messageText = normalizeText(req.body.message);

    if (!messageText) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty",
      });
    }

    if (messageText.length > MESSAGE_MAX_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Message cannot exceed ${MESSAGE_MAX_LENGTH} characters`,
      });
    }

    // const message = await ChatMessage.create({
    //   conversationId: conversation._id,
    //   shopId: null,

    //   senderType: "customer",
    //   senderName: conversation.customer.name,
    //   message: messageText,
    //   messageType: "text",

    //   isRead: false,
    // });
    const message = await ChatMessage.create({
      scope: "platform",
      shopId: null,
      conversationId: conversation._id,

      senderType: "customer",
      senderName: conversation.customer.name,
      message: messageText,
      messageType: "text",
      isRead: false,
    });
    conversation.lastMessage = messageText;
    conversation.lastMessageAt = new Date();

    conversation.unreadCount = conversation.unreadCount || {};

    conversation.unreadCount.admin = (conversation.unreadCount.admin || 0) + 1;

    conversation.unreadCount.superadmin =
      (conversation.unreadCount.superadmin || 0) + 1;

    await conversation.save();

    const io = getIO(req);

    // Deliver to the conversation participants.
    io?.to(getConversationRoom(conversation._id)).emit(
      "chat:new-message",
      message,
    );

    // Update the platform support inbox.
    io?.to("chat:superadmin").emit(
      "chat:conversation-updated",
      publicConversationResponse(conversation),
    );

    return res.status(201).json({
      success: true,
      message,
      conversation: publicConversationResponse(conversation),
    });
  } catch (error) {
    console.error("Send public customer message error:", error);
    return sendError(res, error, 400);
  }
};

/* -------------------------------------------------------
   4. Customer closes a public conversation
   PATCH /api/public-chat/:conversationId/close
------------------------------------------------------- */

export const closePublicConversation = async (req, res) => {
  try {
    const conversation = await getPublicCustomerConversation(req);

    if (conversation.status !== "resolved") {
      conversation.status = "resolved";
      await conversation.save();
    }

    const io = getIO(req);

    const statusPayload = {
      conversationId: conversation._id,
      status: "resolved",
    };

    io?.to(getConversationRoom(conversation._id)).emit(
      "chat:status-updated",
      statusPayload,
    );

    io?.to("chat:superadmin").emit(
      "chat:conversation-updated",
      publicConversationResponse(conversation),
    );

    return res.status(200).json({
      success: true,
      message: "Public conversation closed",
      conversation: publicConversationResponse(conversation),
    });
  } catch (error) {
    console.error("Close public conversation error:", error);
    return sendError(res, error, 403);
  }
};
