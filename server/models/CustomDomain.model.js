import mongoose from "mongoose";
const SSLSchema = new mongoose.Schema(
  {
    inProgress: { type: Boolean, default: false },
    lastAttempt: { type: Date, default: null },
    nextAttempt: { type: Date, default: null },
    retryCount: { type: Number, default: 0 },
  },
  { _id: false }
);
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
      enum: [
        "pending_verification", // User requested, awaiting admin approval
        "pending",              // Approved, waiting for Nginx setup
        "active",               // Fully live
        "error",                // Setup failed
      ],
      default: "pending_verification",
    },
    sslStatus: {
      type: String,
      enum: [
        "not_started", // SSL not yet requested
        "pending",     // SSL setup in progress
        "active",      // SSL certificate active
        "failed",      // SSL setup failed
      ],
      default: "not_started",
    },
    sslRetry: {
      type: SSLSchema,
      default: () => ({}),
    },
    lastError: { type: String, default: null },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

export default mongoose.model("CustomDomain", CustomDomainSchema);
