
import mongoose from "mongoose";
const SupportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to client admin user
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    question: { type: String, required: true },
    answer: { type: String }, // Super Admin reply
    status: {
      type: String,
      enum: ["pending", "answered", "closed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

let Support= mongoose.model("Support", SupportSchema);

export default Support;