// models/LiveChat.model.js
import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },
    username: { 
      type: String, 
      required: false, 
      trim: true 
    }, // ✅ Added username
    sender: { 
      type: String, 
      enum: ["client", "admin"], 
      required: true 
    },
    message: { 
      type: String 
    },
    image: { 
      type: String 
    }, // ✅ Store uploaded image URL/path
    seen: { 
      type: Boolean, 
      default: false 
    } // ✅ Read receipts
  },
  { timestamps: true }
);

export default mongoose.model("Chat", ChatSchema);
