// import mongoose from "mongoose";

// const clientSchema = new mongoose.Schema(
//   {
//     shopId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Shop", // link back to Shop owner’s store
//       required: true,
//     },
//     shopUsername: { type: String, required: true }, // For easy filtering
//     name: { type: String, required: true },
//     phone: { type: String, required: true },
//     email: { type: String, required: true, lowercase: true },
//     password: { type: String, required: true },

//     // ✅ OTP-based verification
//     otp: { type: String },            // 6-digit OTP
//     otpExpiry: { type: Date },        // Expiry time
//     isVerified: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Client", clientSchema);

import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },

    // Contact
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },

    // Delivery details
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

      line1: { type: String, required: true }, // Street address
      line2: { type: String }, // Apartment, suite, etc.
      city: { type: String, required: true },
      // state: { type: String, required: true },
      pincode: { type: String, required: true },
   
    // For guest checkout
    isGuest: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Indexing to prevent duplicate users per shop
// clientSchema.index({ shopId: 1, email: 1 }, { unique: true });
clientSchema.index({ shopId: 1, email: 1 }, { unique: true, partialFilterExpression: { isGuest: false } });

export default mongoose.model("Client", clientSchema);
