

// import mongoose from "mongoose";

// const clientSchema = new mongoose.Schema(
//   {
//     shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },

//     // Contact
//     email: {
//       type: String,
//       required: true,
//       trim: true,
//       lowercase: true,
//     },
//     phone: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     // Delivery details
//     fullName: { type: String, required: true, trim: true },
//       line1: { type: String }, // Street address
//       line2: { type: String }, // Apartment, suite, etc.
//       city: { type: String },
//       // state: { type: String, required: true },
//       pincode: { type: String },
   
//     // For guest checkout
//     isGuest: { type: Boolean, default: false },
//     password:{
//       type:String
//     },
//     //     // ✅ OTP-based verification
//     otp: { type: String },            // 6-digit OTP
//     otpExpiry: { type: Date },        // Expiry time
//     isVerified: { type: Boolean, default: false },
//     wishlist: [
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Item",
//     },
//     variantId: {
//       type: mongoose.Schema.Types.ObjectId,
//       default: null,
//     },
//     addedAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
// ],
//   },
//   { timestamps: true }
// );

// // Indexing to prevent duplicate users per shop
// // clientSchema.index({ shopId: 1, email: 1 }, { unique: true });
// clientSchema.index({ shopId: 1, email: 1 }, { unique: true, partialFilterExpression: { isGuest: false } });
// clientSchema.index(
//   { _id: 1, "wishlist.productId": 1, "wishlist.variantId": 1 }
// );

// export default mongoose.model("Client", clientSchema);


import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const addressSchema = new mongoose.Schema(
  {
    label: { type: String, default: "Home" },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    line1: { type: String, required: true, trim: true },
    line2: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, trim: true },
    pincode: { type: String, required: true, trim: true },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true }
);

// const wishlistSchema = new mongoose.Schema(
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Item",
//       required: true,
//     },
//     variantId: {
//       type: mongoose.Schema.Types.ObjectId,
//       default: null,
//     },
//     addedAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { _id: false }
// );
const wishlistSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true,
      index: true,
    },

    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item.variants", // logical reference (not populated normally)
      default: null,
    },

    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: true, // keep subdocument ID (better for removal operations)
  }
);

const clientSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
      index: true,
    },

    phone: {
      type: String,
      required: false,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      minlength: 6,
      select: false,
    },

    isGuest: {
      type: Boolean,
      default: false,
      index: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
      index: true,
    },

    otp: {
      type: String,
      select: false,
    },

    otpExpiry: Date,

    otpPurpose: {
      type: String,
      enum: ["verify_account", "reset_password"],
    },
otpAttempts: { type: Number, default: 0 },
otpBlockedUntil: Date,

    addresses: [addressSchema],

    wishlist: [wishlistSchema],

    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },

    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);


/* -------------------- INDEXES -------------------- */

// Unique email per shop (only for registered users)
clientSchema.index(
  { shopId: 1, email: 1 },
  { unique: true, partialFilterExpression: { isGuest: false, isDeleted: false } }
);

clientSchema.index({ shopId: 1, email: 1, isVerified: 1 });


// Prevent duplicate wishlist entries
clientSchema.index(
  { _id: 1, "wishlist.productId": 1, "wishlist.variantId": 1 },
  { unique: true }
);

/* -------------------- HOOKS -------------------- */

// Hash password before save
clientSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/* -------------------- METHODS -------------------- */

// Compare password
clientSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("Client", clientSchema);
