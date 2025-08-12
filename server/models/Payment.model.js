import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shopUsername: {
      type: String,
      default: null,
      // Removed unique to avoid conflicts for multiple payments by same shop
      index: true,
    },
    plan: {
      type: String,
      required: true,
      enum: ["Welcome Plan", "Starter Plan", "Business", "Premium"],
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Success", "Failed", "Refunded"],
      default: "Pending",
    },
    transactionId: { type: String },
    paymentMethod: { type: String, default: "CCAvenue" },
    currency: {
      type: String,
      default: "INR",
      enum: ["INR", "USD"],
    },
    paymentData: { type: Object },
    expiryAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 60 * 1000), // 30 min from creation
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
paymentSchema.index({ orderId: 1 });
paymentSchema.index({ userId: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ expiryAt: 1 }, { expireAfterSeconds: 0 });

const PaymentModel = mongoose.model("Payment", paymentSchema);

export default PaymentModel;
