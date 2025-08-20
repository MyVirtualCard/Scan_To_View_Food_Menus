import mongoose from "mongoose";

const SubscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    planName: { type: String, required: true },
    amount: { type: Number, required: true },
    duration: { type: String, required: true }, // "1M" or "1Y"
    paymentId: { type: String }, // PhonePe txn ID
    orderId: { type: String },   // merchantTransactionId
    paymentMethod: { type: String, default: "phonepe" },
    receiptUrl: { type: String }, // invoice PDF path
    status: {
  type: String,
  enum: ["pending", "active", "inactive", "cancelled"], 
  default: "pending"
},
    startDate: { type: Date },
    endDate: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", SubscriptionSchema);
