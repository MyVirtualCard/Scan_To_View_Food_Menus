import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    planName: { type: String, required: true }, // Starter, Business, Premium
    duration: { type: String, enum: ["1M", "3M", "6M", "1Y"], required: true }, 
    amount: { type: Number, required: true },

    // Payment Info
    paymentId: { type: String }, // Razorpay paymentId or offline reference
    orderId: { type: String },
    // paymentMethod: { type: String, enum: ["online", "offline"], required: true },
  paymentMethod: {
      type: String,
      enum: ["razorpay", "phonepe", "offline"], // ✅ allow razorpay
      required: true,
    },
    // Status
    status: { type: String, enum: ["active", "expired", "pending"], default: "pending" },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },

    // Receipt
    receiptUrl: { type: String },
    notifiedBeforeExpiry: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);
