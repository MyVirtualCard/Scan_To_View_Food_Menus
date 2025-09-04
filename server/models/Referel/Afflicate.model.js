// models/Affiliate.model.js
import mongoose from "mongoose";

const AffiliateSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    code: { type: String, unique: true, required: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    totalClicks: { type: Number, default: 0 },
    totalSignups: { type: Number, default: 0 },
    totalSales: { type: Number, default: 0 },
    commissionEarned: { type: Number, default: 0 },
    payoutRequested: { type: Boolean, default: false },
    payoutHistory: [
      {
        amount: Number,
        method: String,
        details: String,
        status: { type: String, enum: ["requested", "paid", "rejected"], default: "requested" },
        requestedAt: { type: Date, default: Date.now },
        processedAt: Date,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Affiliate", AffiliateSchema);
