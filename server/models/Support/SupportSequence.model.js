import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    companyOwner: { type: mongoose.Schema.Types.ObjectId, required: true },
    period: { type: String, required: true },
    sequence: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);
schema.index({ companyOwner: 1, period: 1 }, { unique: true });
export default mongoose.models.SupportSequence ||
  mongoose.model("SupportSequence", schema);
