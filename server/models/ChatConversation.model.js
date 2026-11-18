// // models/ChatConversation.model.js

// import mongoose from "mongoose";

// const { Schema } = mongoose;

// const chatConversationSchema = new Schema(
//   {
//     shopId: {
//       type: Schema.Types.ObjectId,
//       required: true,
//       index: true,
//     },

//     conversationNumber: {
//       type: String,
//       unique: true,
//       sparse: true,
//     },

//     customer: {
//       clientId: {
//         type: Schema.Types.ObjectId,
//         default: null,
//       },
//       name: {
//         type: String,
//         trim: true,
//         maxlength: 100,
//         default: "Guest Customer",
//       },
//       email: {
//         type: String,
//         lowercase: true,
//         trim: true,
//         maxlength: 150,
//         default: "",
//       },
//       phone: {
//         type: String,
//         trim: true,
//         maxlength: 20,
//         default: "",
//       },
//       isGuest: {
//         type: Boolean,
//         default: true,
//       },
//     },
//     scope: {
//       type: String,
//       enum: ["store", "platform"],
//       default: "store",
//       index: true,
//     },

//     requester: {
//       userId: {
//         type: Schema.Types.ObjectId,
//         ref: "User",
//         default: null,
//       },
//       name: {
//         type: String,
//         trim: true,
//         maxlength: 100,
//         default: "",
//       },
//       email: {
//         type: String,
//         lowercase: true,
//         trim: true,
//         maxlength: 150,
//         default: "",
//       },
//       role: {
//         type: String,
//         default: "admin",
//       },
//     },
//     category: {
//       type: String,
//       enum: ["sales", "support"],
//       default: "support",
//       index: true,
//     },

//     subject: {
//       type: String,
//       trim: true,
//       maxlength: 150,
//       default: "New conversation",
//     },

//     status: {
//       type: String,
//       enum: ["open", "pending", "resolved"],
//       default: "open",
//       index: true,
//     },

//     priority: {
//       type: String,
//       enum: ["low", "normal", "high", "urgent"],
//       default: "normal",
//     },

//     assignedTo: {
//       type: Schema.Types.ObjectId,
//       ref: "User",
//       default: null,
//       index: true,
//     },

//     lastMessage: {
//       type: String,
//       default: "",
//       maxlength: 1000,
//     },

//     lastMessageAt: {
//       type: Date,
//       default: Date.now,
//       index: true,
//     },

//     unreadCount: {
//       customer: {
//         type: Number,
//         default: 0,
//       },
//       admin: {
//         type: Number,
//         default: 0,
//       },
//       superadmin: {
//         type: Number,
//         default: 0,
//       },
//     },
//     customerAccessTokenHash: {
//       type: String,
//       select: false,
//     },

//     customerTokenExpiresAt: {
//       type: Date,
//       default: null,
//     },
//     customerLastSeenAt: Date,
//     adminLastSeenAt: Date,
//   },
//   { timestamps: true },
// );

// chatConversationSchema.index({
//   shopId: 1,
//   status: 1,
//   lastMessageAt: -1,
// });

// chatConversationSchema.index({
//   shopId: 1,
//   assignedTo: 1,
//   status: 1,
// });

// chatConversationSchema.index({
//   shopId: 1,
//   "customer.clientId": 1,
//   lastMessageAt: -1,
// });

// export default mongoose.model("ChatConversation", chatConversationSchema);

import mongoose from "mongoose";

const { Schema } = mongoose;

const chatConversationSchema = new Schema(
  {
    // STORE: required ObjectId
    // PLATFORM: null
    shopId: {
      type: Schema.Types.ObjectId,
      ref: "Shop",
      default: null,
      required: function () {
        return this.scope === "store";
      },
      index: true,
    },

    // Separates store and platform conversations.
    scope: {
      type: String,
      enum: ["store", "platform"],
      default: "store",
      required: true,
      index: true,
    },

    conversationNumber: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    // customer: {
    //   clientId: {
    //     type: Schema.Types.ObjectId,
    //     default: null,
    //   },
    //   name: {
    //     type: String,
    //     trim: true,
    //     maxlength: 100,
    //     default: "Guest Customer",
    //   },
    //   email: {
    //     type: String,
    //     lowercase: true,
    //     trim: true,
    //     maxlength: 150,
    //     default: "",
    //   },
    //   phone: {
    //     type: String,
    //     trim: true,
    //     maxlength: 30,
    //     default: "",
    //   },
    //   isGuest: {
    //     type: Boolean,
    //     default: true,
    //   },
    // },
    customer: {
      name: String,
      email: String,
      phone: String,
      isGuest: {
        type: Boolean,
        default: true,
      },
      clientId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
      },
      customerType: {
        type: String,
        enum: ["guest", "registered", "storeMember"],
        default: "guest",
      },
    },
    // Relevant when an admin initiates a platform conversation.
    requester: {
      userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: null,
      },
      name: {
        type: String,
        trim: true,
        maxlength: 100,
        default: "",
      },
      email: {
        type: String,
        lowercase: true,
        trim: true,
        maxlength: 150,
        default: "",
      },
      role: {
        type: String,
        default: "admin",
      },
    },

    category: {
      type: String,
      enum: ["sales", "support", "general", "technical"],
      default: "support",
      index: true,
    },

    subject: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "New conversation",
    },

    status: {
      type: String,
      enum: ["open", "pending", "resolved"],
      default: "open",
      index: true,
    },

    priority: {
      type: String,
      enum: ["low", "normal", "high", "urgent"],
      default: "normal",
      index: true,
    },

    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    lastMessage: {
      type: String,
      default: "",
      maxlength: 1000,
    },

    lastMessageAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    unreadCount: {
      customer: {
        type: Number,
        default: 0,
        min: 0,
      },
      admin: {
        type: Number,
        default: 0,
        min: 0,
      },
      superadmin: {
        type: Number,
        default: 0,
        min: 0,
      },
    },

    // Store guest and platform public chat access.
    customerAccessTokenHash: {
      type: String,
      select: false,
    },

    customerTokenExpiresAt: {
      type: Date,
      default: null,
    },

    customerLastSeenAt: {
      type: Date,
      default: null,
    },

    adminLastSeenAt: {
      type: Date,
      default: null,
    },

    superadminLastSeenAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

/* -------------------------------------------------------
   Validation
------------------------------------------------------- */

// A store conversation must have a shopId.
// A platform conversation must not belong to a shop.
chatConversationSchema.pre("validate", function (next) {
  if (this.scope === "store" && !this.shopId) {
    return next(new Error("shopId is required for store conversations"));
  }

  if (this.scope === "platform" && this.shopId) {
    return next(new Error("Platform conversations cannot have a shopId"));
  }

  next();
});

/* -------------------------------------------------------
   Store indexes
------------------------------------------------------- */

chatConversationSchema.index({
  shopId: 1,
  status: 1,
  lastMessageAt: -1,
});

chatConversationSchema.index({
  shopId: 1,
  assignedTo: 1,
  status: 1,
});

chatConversationSchema.index({
  shopId: 1,
  "customer.clientId": 1,
  lastMessageAt: -1,
});

/* -------------------------------------------------------
   Platform indexes
------------------------------------------------------- */

// Platform support inbox.
chatConversationSchema.index(
  {
    scope: 1,
    status: 1,
    lastMessageAt: -1,
  },
  {
    name: "platform_support_inbox",
    partialFilterExpression: {
      scope: "platform",
    },
  },
);

// Platform conversations assigned to a support user.
chatConversationSchema.index(
  {
    scope: 1,
    assignedTo: 1,
    status: 1,
    lastMessageAt: -1,
  },
  {
    name: "platform_assigned_conversations",
    partialFilterExpression: {
      scope: "platform",
    },
  },
);

// Public customer conversation lookup.
chatConversationSchema.index(
  {
    scope: 1,
    customerAccessTokenHash: 1,
    customerTokenExpiresAt: 1,
  },
  {
    name: "platform_customer_token_lookup",
    partialFilterExpression: {
      scope: "platform",
    },
  },
);

export default mongoose.model("ChatConversation", chatConversationSchema);
