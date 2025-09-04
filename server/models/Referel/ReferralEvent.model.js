import mongoose from "mongoose";

const ReferralSchema = new mongoose.Schema({
  affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
  type: { type: String, enum: ["click", "signup", "sale"], required: true },
  amount: { type: Number, default: 0 }, // sale amount or commission amount (depending on usage)
  referredUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
  metadata: mongoose.Schema.Types.Mixed,
}, { timestamps: true });

export default mongoose.model("Referral", ReferralSchema);
