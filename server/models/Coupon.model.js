// models/Coupon.model.js
import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    discountType: { type: String, enum: ["flat", "percent"], required: true },
    discountValue: { type: Number, required: true },
    expiryDate: { type: Date, required: true },
    usageLimit: { type: Number, default: null }, // null = unlimited
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },

    // NEW FIELDS
    isPublic: { type: Boolean, default: true }, // true = anyone can use
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // if not public
  },
  { timestamps: true }
);

export default mongoose.model("Coupon", couponSchema);
