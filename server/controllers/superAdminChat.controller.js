// import mongoose from "mongoose";

// import ChatConversation from "../models/ChatConversation.model.js";
// import ChatMessage from "../models/ChatMessage.model.js";
// import { createChatMessage } from "../services/chat.service.js";

// // Escape user input before using it in MongoDB regex.
// const escapeRegex = (value = "") =>
//   value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// // Validate conversation ID and retrieve globally.
// // Access is protected by the isSuperAdmin route middleware.
// const getSuperAdminConversation = async (conversationId) => {
//   if (!mongoose.isValidObjectId(conversationId)) {
//     throw new Error("Invalid conversation ID");
//   }

//   const conversation = await ChatConversation.findById(conversationId);

//   if (!conversation) {
//     throw new Error("Conversation not found");
//   }

//   return conversation;
// };

// // ==========================================
// // GET GLOBAL CONVERSATIONS
// // ==========================================
// export const getSuperAdminConversations = async (req, res) => {
//   try {
//     const {
//       status = "open",
//       scope = "all",
//       category,
//       search = "",
//       page = 1,
//       limit = 50,
//     } = req.query;

//     const filter = {};

//     // Status filter
//     if (["open", "pending", "resolved"].includes(status)) {
//       filter.status = status;
//     } else if (status !== "all") {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid conversation status",
//       });
//     }

//     // Scope filter requires the scope field in your schema.
//     const hasScopeField = Boolean(ChatConversation.schema.path("scope"));

//     if (scope !== "all") {
//       if (!["store", "platform"].includes(scope)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid conversation scope",
//         });
//       }

//       if (!hasScopeField) {
//         return res.status(400).json({
//           success: false,
//           message:
//             "Conversation scope is not configured in ChatConversation schema",
//         });
//       }

//       filter.scope = scope;
//     }

//     // Category filter
//     if (["sales", "support"].includes(category)) {
//       filter.category = category;
//     }

//     // Search filter
//     const cleanSearch = String(search).trim();
//     if (cleanSearch) {
//       const regex = new RegExp(escapeRegex(cleanSearch), "i");

//       filter.$or = [
//         { "customer.name": regex },
//         { "customer.email": regex },
//         { "customer.phone": regex },
//         { conversationNumber: regex },
//         { subject: regex },
//         { "requester.name": regex },
//         { "requester.email": regex },
//       ];
//     }

//     const currentPage = Math.max(1, Number(page) || 1);
//     const currentLimit = Math.min(100, Math.max(1, Number(limit) || 50));

//     const [conversations, total] = await Promise.all([
//       ChatConversation.find(filter)
//         .populate("assignedTo", "name email")
//         .sort({ lastMessageAt: -1, createdAt: -1 })
//         .skip((currentPage - 1) * currentLimit)
//         .limit(currentLimit)
//         .lean(),

//       ChatConversation.countDocuments(filter),
//     ]);

//     return res.status(200).json({
//       success: true,
//       conversations,
//       pagination: {
//         page: currentPage,
//         limit: currentLimit,
//         total,
//         pages: Math.ceil(total / currentLimit),
//       },
//     });
//   } catch (error) {
//     console.error("Super Admin conversations error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message || "Unable to load conversations",
//     });
//   }
// };

// // ==========================================
// // GET GLOBAL CONVERSATION MESSAGES
// // ==========================================
// export const getSuperAdminMessages = async (req, res) => {
//   try {
//     const conversation = await getSuperAdminConversation(
//       req.params.conversationId,
//     );

//     const page = Math.max(1, Number(req.query.page) || 1);
//     const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 30));

//     const messages = await ChatMessage.find({
//       conversationId: conversation._id,
//       shopId: conversation.shopId,
//     })
//       .sort({ createdAt: -1 })
//       .skip((page - 1) * limit)
//       .limit(limit)
//       .lean();

//     // Clear Super Admin unread count only if the schema supports it.
//     if (
//       ChatConversation.schema.path("unreadCount.superadmin") &&
//       conversation.unreadCount
//     ) {
//       conversation.unreadCount.superadmin = 0;
//       conversation.superadminLastSeenAt = new Date();

//       await conversation.save();
//     }

//     return res.status(200).json({
//       success: true,
//       conversation,
//       messages: messages.reverse(),
//       pagination: {
//         page,
//         limit,
//       },
//     });
//   } catch (error) {
//     console.error("Super Admin messages error:", error);

//     return res.status(404).json({
//       success: false,
//       message: error.message || "Unable to load messages",
//     });
//   }
// };

// // ==========================================
// // SEND SUPER ADMIN MESSAGE
// // ==========================================
// export const sendSuperAdminMessage = async (req, res) => {
//   try {
//     const { message } = req.body;

//     if (!message || !String(message).trim()) {
//       return res.status(400).json({
//         success: false,
//         message: "Message is required",
//       });
//     }

//     const conversation = await getSuperAdminConversation(
//       req.params.conversationId,
//     );

//     if (conversation.status === "resolved") {
//       return res.status(400).json({
//         success: false,
//         message: "Reopen this conversation before replying",
//       });
//     }

//     const senderId = req.user?.id || req.user?._id;

//     if (!senderId) {
//       return res.status(401).json({
//         success: false,
//         message: "Authenticated user ID is missing",
//       });
//     }

//     const senderName =
//       req.user?.name ||
//       [req.user?.firstname, req.user?.lastname].filter(Boolean).join(" ") ||
//       "Super Admin";

//     const newMessage = await createChatMessage({
//       io: req.app.get("io"),
//       shopId: conversation.shopId,
//       conversationId: conversation._id,
//       senderId,
//       senderType: "superadmin",
//       senderName,
//       message: String(message).trim(),
//     });

//     return res.status(201).json({
//       success: true,
//       message: newMessage,
//     });
//   } catch (error) {
//     console.error("Super Admin send message error:", error);

//     return res.status(400).json({
//       success: false,
//       message: error.message || "Unable to send message",
//     });
//   }
// };

// // ==========================================
// // UPDATE GLOBAL CONVERSATION STATUS
// // ==========================================
// export const updateSuperAdminChatStatus = async (req, res) => {
//   try {
//     const { status } = req.body;

//     if (!["open", "pending", "resolved"].includes(status)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid conversation status",
//       });
//     }

//     const conversation = await getSuperAdminConversation(
//       req.params.conversationId,
//     );

//     conversation.status = status;

//     await conversation.save();

//     const io = req.app.get("io");

//     const payload = {
//       conversationId: String(conversation._id),
//       shopId: String(conversation.shopId),
//       status,
//     };

//     // Notify participants in the conversation.
//     io?.to(`chat:${conversation._id}`).emit("chat:status-updated", payload);

//     // Notify the global Super Admin inbox.
//     io?.to("chat:superadmin").emit("chat:status-updated", payload);

//     io?.to("chat:superadmin").emit("chat:conversation-updated", {
//       ...payload,
//       lastMessage: conversation.lastMessage,
//       lastMessageAt: conversation.lastMessageAt,
//       unreadCount: conversation.unreadCount,
//     });

//     return res.status(200).json({
//       success: true,
//       conversation,
//     });
//   } catch (error) {
//     console.error("Super Admin status update error:", error);

//     return res.status(400).json({
//       success: false,
//       message: error.message || "Unable to update conversation",
//     });
//   }
// };

import mongoose from "mongoose";

import ChatConversation from "../models/ChatConversation.model.js";
import ChatMessage from "../models/ChatMessage.model.js";

const escapeRegex = (value = "") =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getSuperAdminConversation = async (conversationId) => {
  if (!mongoose.isValidObjectId(conversationId)) {
    const error = new Error("Invalid conversation ID");
    error.statusCode = 400;
    throw error;
  }

  const conversation = await ChatConversation.findById(conversationId);

  if (!conversation) {
    const error = new Error("Conversation not found");
    error.statusCode = 404;
    throw error;
  }

  return conversation;
};

const getSenderName = (user) =>
  user?.name?.trim() ||
  [user?.firstname, user?.lastname].filter(Boolean).join(" ").trim() ||
  "Super Admin";

const emitConversationUpdate = (io, conversation) => {
  if (!io) return;

  const payload = {
    conversationId: String(conversation._id),
    shopId: conversation.shopId ? String(conversation.shopId) : null,
    scope: conversation.scope,
    status: conversation.status,
    lastMessage: conversation.lastMessage,
    lastMessageAt: conversation.lastMessageAt,
    unreadCount: conversation.unreadCount,
  };

  io.to(`chat:${conversation._id}`).emit("chat:conversation-updated", payload);

  io.to("chat:superadmin").emit("chat:conversation-updated", payload);

  if (conversation.shopId) {
    io.to(`chat:shop:${conversation.shopId}`).emit(
      "chat:conversation-updated",
      payload,
    );
  }
};

// ==========================================
// GET GLOBAL CONVERSATIONS
// ==========================================
export const getSuperAdminConversations = async (req, res) => {
  try {
    const {
      status = "open",
      scope = "all",
      category,
      priority,
      search = "",
      page = 1,
      limit = 50,
    } = req.query;

    const filter = {};

    // Status filter
    if (status !== "all") {
      if (!["open", "pending", "resolved"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation status",
        });
      }

      filter.status = status;
    }

    // Scope filter
    if (scope !== "all") {
      if (!["store", "platform"].includes(scope)) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation scope",
        });
      }

      filter.scope = scope;
    }

    // Category filter
    if (category && category !== "all") {
      if (!["sales", "support", "general"].includes(category)) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation category",
        });
      }

      filter.category = category;
    }

    // Priority filter
    if (priority && priority !== "all") {
      if (!["low", "normal", "high", "urgent"].includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid conversation priority",
        });
      }

      filter.priority = priority;
    }

    // Search filter
    const cleanSearch = String(search).trim();

    if (cleanSearch) {
      const regex = new RegExp(escapeRegex(cleanSearch), "i");

      filter.$or = [
        { "customer.name": regex },
        { "customer.email": regex },
        { "customer.phone": regex },
        { conversationNumber: regex },
        { subject: regex },
        { "requester.name": regex },
        { "requester.email": regex },
      ];
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const currentLimit = Math.min(100, Math.max(1, Number(limit) || 50));

    const [conversations, total] = await Promise.all([
      ChatConversation.find(filter)
        .populate("assignedTo", "name email")
        .sort({ lastMessageAt: -1, createdAt: -1 })
        .skip((currentPage - 1) * currentLimit)
        .limit(currentLimit)
        .lean(),

      ChatConversation.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      conversations,
      pagination: {
        page: currentPage,
        limit: currentLimit,
        total,
        pages: Math.ceil(total / currentLimit),
      },
    });
  } catch (error) {
    console.error("Super Admin conversations error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to load conversations",
    });
  }
};

// ==========================================
// GET GLOBAL CONVERSATION MESSAGES
// ==========================================
export const getSuperAdminMessages = async (req, res) => {
  try {
    const conversation = await getSuperAdminConversation(
      req.params.conversationId,
    );

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 30));

    // Scope and shop must both match the conversation.
    const messageFilter = {
      conversationId: conversation._id,
      scope: conversation.scope,
      shopId: conversation.shopId ?? null,
    };

    const [messages, total] = await Promise.all([
      ChatMessage.find(messageFilter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      ChatMessage.countDocuments(messageFilter),
    ]);

    // Clear only the Super Admin unread counter.
    await ChatConversation.updateOne(
      { _id: conversation._id },
      {
        $set: {
          "unreadCount.superadmin": 0,
          superadminLastSeenAt: new Date(),
        },
      },
    );

    const updatedConversation = await ChatConversation.findById(
      conversation._id,
    ).lean();

    const io = req.app.get("io");

    if (io) {
      io.to("chat:superadmin").emit("chat:read", {
        conversationId: String(conversation._id),
        readerType: "superadmin",
        unreadCount: updatedConversation?.unreadCount,
      });
    }

    return res.status(200).json({
      success: true,
      conversation: updatedConversation,
      messages: messages.reverse(),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Super Admin messages error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to load messages",
    });
  }
};

// ==========================================
// SEND SUPER ADMIN MESSAGE
// ==========================================
export const sendSuperAdminMessage = async (req, res) => {
  try {
    const messageText = String(req.body.message || "").trim();

    if (!messageText) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    if (messageText.length > 4000) {
      return res.status(400).json({
        success: false,
        message: "Message cannot exceed 4000 characters",
      });
    }

    const conversation = await getSuperAdminConversation(
      req.params.conversationId,
    );

    if (conversation.status === "resolved") {
      return res.status(400).json({
        success: false,
        message: "Reopen this conversation before replying",
      });
    }

    const senderId = req.user?.id || req.user?._id;

    if (!senderId) {
      return res.status(401).json({
        success: false,
        message: "Authenticated user ID is missing",
      });
    }

    const senderName = getSenderName(req.user);

    // Explicit scope is essential for platform conversations.
    const newMessage = await ChatMessage.create({
      scope: conversation.scope,
      shopId: conversation.shopId ?? null,
      conversationId: conversation._id,
      senderId,
      senderType: "superadmin",
      senderName,
      message: messageText,
      messageType: "text",
    });

    // Update conversation preview and customer unread count.
    // The customer counter represents the visitor/customer receiving
    // this Super Admin reply.
    await ChatConversation.updateOne(
      { _id: conversation._id },
      {
        $set: {
          lastMessage: messageText,
          lastMessageAt: newMessage.createdAt,
        },
        $inc: {
          "unreadCount.customer": 1,
        },
      },
    );

    const updatedConversation = await ChatConversation.findById(
      conversation._id,
    ).lean();

    const io = req.app.get("io");

    if (io) {
      const messagePayload = newMessage.toObject();

      io.to(`chat:${conversation._id}`).emit(
        "chat:new-message",
        messagePayload,
      );

      io.to("chat:superadmin").emit("chat:new-message", messagePayload);

      emitConversationUpdate(io, updatedConversation);
    }

    return res.status(201).json({
      success: true,
      message: newMessage,
      conversation: updatedConversation,
    });
  } catch (error) {
    console.error("Super Admin send message error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to send message",
    });
  }
};

// ==========================================
// UPDATE GLOBAL CONVERSATION STATUS
// ==========================================
export const updateSuperAdminChatStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["open", "pending", "resolved"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation status",
      });
    }

    const conversation = await getSuperAdminConversation(
      req.params.conversationId,
    );

    conversation.status = status;

    await conversation.save();

    const io = req.app.get("io");

    const payload = {
      conversationId: String(conversation._id),
      shopId: conversation.shopId ? String(conversation.shopId) : null,
      scope: conversation.scope,
      status,
    };

    if (io) {
      io.to(`chat:${conversation._id}`).emit("chat:status-updated", payload);

      io.to("chat:superadmin").emit("chat:status-updated", payload);

      emitConversationUpdate(io, conversation);
    }

    return res.status(200).json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Super Admin status update error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Unable to update conversation",
    });
  }
};
