import mongoose from "mongoose";

const paymentSettingsSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      unique: true,
    },
    mode: {
      type: String,
      enum: ["test", "live"],
      default: "test",
    },
    gateway: {
      type: String,
      enum: ["razorpay", "stripe"],
      required: true,
    },
    testCredentials: {
      apiKey: { type: String },
      secretKey: { type: String },
    },
    liveCredentials: {
      apiKey: { type: String },
      secretKey: { type: String },
    },
  },
  { timestamps: true }
);

export default mongoose.model("PaymentSettings", paymentSettingsSchema);
