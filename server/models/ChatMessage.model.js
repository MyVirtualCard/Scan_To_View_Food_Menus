import mongoose from "mongoose";

const { Schema } = mongoose;

const chatMessageSchema = new Schema(
  {
    // Store messages require shopId.
    // Platform messages must have shopId: null.
    scope: {
      type: String,
      enum: ["store", "platform"],
      default: "store",
      required: true,
      index: true,
    },

    shopId: {
      type: Schema.Types.ObjectId,
      ref: "Shop",
      default: null,
      required: function () {
        return this.scope === "store";
      },
      index: true,
    },

    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "ChatConversation",
      required: true,
      index: true,
    },

    senderId: {
      type: Schema.Types.ObjectId,
      default: null,
    },

    senderType: {
      type: String,
      enum: ["customer", "admin", "superadmin", "system", "bot"],
      required: true,
    },

    senderName: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    message: {
      type: String,
      trim: true,
      maxlength: 4000,
      required: true,
    },

    messageType: {
      type: String,
      enum: ["text", "image", "product", "system"],
      default: "text",
    },

    attachments: [
      {
        url: {
          type: String,
          trim: true,
        },
        publicId: {
          type: String,
          trim: true,
        },
        fileName: {
          type: String,
          trim: true,
        },
        mimeType: {
          type: String,
          trim: true,
        },
        size: {
          type: Number,
          min: 0,
        },
      },
    ],

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

/* -------------------------------------------------------
   Scope validation
------------------------------------------------------- */

chatMessageSchema.pre("validate", async function () {
  if (this.scope === "store" && !this.shopId) {
    throw new Error("shopId is required for store messages");
  }

  if (this.scope === "platform" && this.shopId) {
    throw new Error("Platform messages cannot have a shopId");
  }

  // Ensure message scope and shop match its conversation.
  const ChatConversation = mongoose.model("ChatConversation");

  const conversation = await ChatConversation.findById(this.conversationId)
    .select("scope shopId")
    .lean();

  if (!conversation) {
    throw new Error("Chat conversation not found");
  }

  if (conversation.scope !== this.scope) {
    throw new Error("Message scope does not match conversation scope");
  }

  const conversationShopId = conversation.shopId?.toString() || null;
  const messageShopId = this.shopId?.toString() || null;

  if (conversationShopId !== messageShopId) {
    throw new Error("Message shop does not match conversation shop");
  }
});

/* -------------------------------------------------------
   Indexes
------------------------------------------------------- */

// Conversation message history.
chatMessageSchema.index({
  conversationId: 1,
  createdAt: -1,
});

// Store message lookup.
chatMessageSchema.index({
  shopId: 1,
  conversationId: 1,
  createdAt: 1,
});

// Platform message lookup.
chatMessageSchema.index(
  {
    scope: 1,
    conversationId: 1,
    createdAt: 1,
  },
  {
    name: "platform_conversation_messages",
    partialFilterExpression: {
      scope: "platform",
    },
  },
);

export default mongoose.model("ChatMessage", chatMessageSchema);
