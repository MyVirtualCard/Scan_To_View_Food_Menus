// models/CommissionRule.model.js
import mongoose from "mongoose";

const commissionRuleSchema = new mongoose.Schema(
  {
    // Rule can be global or per plan
    scope: { type: String, enum: ["global", "plan"], default: "global" },
    planName: { type: String }, // when scope = "plan"
    // choose one
    type: { type: String, enum: ["percent", "flat"], default: "percent" },
    value: { type: Number, required: true }, // e.g., 20 (%) or 200 (₹)
    appliesOn: { type: String, enum: ["signup", "order"], default: "order" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

commissionRuleSchema.index({ scope: 1, planName: 1, isActive: 1 });

export default mongoose.model("CommissionRule", commissionRuleSchema);
