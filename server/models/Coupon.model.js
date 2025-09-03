// models/Coupon.model.js
import mongoose from "mongoose";

// models/Coupon.model.js
const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    discountType: { type: String, enum: ["flat", "percent"], required: true },
    discountValue: { type: Number, required: true },
    expiryDate: { type: Date, required: true },
    usageLimit: { type: Number, default: null },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    isPublic: { type: Boolean, default: true },
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // specific users
    plans: [{ type: String }], // ✅ list of plan names/ids allowed
  },
  { timestamps: true }
);


export default mongoose.model("Coupon", couponSchema);
