import mongoose from "mongoose";

const CustomDomainSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },
    shopUsername: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    customDomain: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "active", "error"],
      default: "pending", // Reverse proxy/Nginx setup status
    },
    sslStatus: {
      type: String,
      enum: ["pending", "active", "failed"],
      default: "pending", // SSL certificate status
    },
  },
  {
    timestamps: true, // Automatically adds createdAt & updatedAt
  }
);

export default mongoose.model("CustomDomain", CustomDomainSchema);
