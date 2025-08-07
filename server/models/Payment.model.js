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
    },
    plan: { type: String, required: true },
    amount: { type: Number, required: true },
    orderId: { type: String, required: true },
    status: {
      type: String,
      enum: ["Pending", "Success", "Failed"],
      default: "Pending",
    },
    transactionId: { type: String },
    paymentData: { type: Object },
  },
  { timestamps: true }
);

let PaymentModel =mongoose.model("Payment", paymentSchema) 

export default PaymentModel;
