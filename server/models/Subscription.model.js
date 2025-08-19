// import mongoose from "mongoose";

// const SubscriptionSchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     planName: { type: String, required: true },
//     duration: { type: String, enum: ["1M", "3M", "6M", "1Y"], required: true },
//     amount: { type: Number, required: true },
//     paymentId: { type: String }, // PhonePe transaction id
//     orderId: { type: String },   // merchant transaction id
//     paymentMethod: { type: String, enum: ["phonepe", "offline"], default: "phonepe" },
//     status: { type: String, enum: ["active", "expired", "pending"], default: "pending" },
//     startDate: { type: Date },
//     endDate: { type: Date },
//     receiptUrl: { type: String }, // invoice path
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Subscription", SubscriptionSchema);


import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    planName: String,
    amount: Number,
    duration: String,
    orderId: String,
    transactionId: String,
    paymentMethod: { type: String, default: "phonepe" },
    status: { type: String, enum: ["pending", "active", "failed"], default: "pending" },
    startDate: Date,
    endDate: Date,
    receiptUrl: String,
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);
