import mongoose from "mongoose";

const PayoutSchema = new mongoose.Schema({
  affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
  amount: { type: Number, required: true },
  method: String,
  details: String,
  status: { type: String, enum: ["requested", "paid", "rejected"], default: "requested" },
  requestedAt: { type: Date, default: Date.now },
  processedAt: Date,
}, { timestamps: true });

export default mongoose.model("Payout", PayoutSchema);
