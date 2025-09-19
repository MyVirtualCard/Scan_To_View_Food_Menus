import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop", // link back to Shop owner’s store
      required: true,
    },
    shopUsername: { type: String, required: true }, // For easy filtering
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    password: { type: String, required: true },

    // ✅ OTP-based verification
    otp: { type: String },            // 6-digit OTP
    otpExpiry: { type: Date },        // Expiry time
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Client", clientSchema);
