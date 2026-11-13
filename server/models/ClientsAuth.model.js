import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      enum: ["Home", "Work", "Other"],
      default: "Home",
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    line1: {
      type: String,
      required: true,
      trim: true,
    },

    line2: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      default: "India",
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      trim: true,
    },

    landmark: {
      type: String,
      trim: true,
    },

    // ✅ Proper GeoJSON (NO DEFAULT TYPE)
    location: {
      type: {
        type: String,
        enum: ["Point"],
      },
      coordinates: {
        type: [Number], // [lng, lat]
        validate: {
          validator: function (val) {
            if (!val) return true; // allow undefined
            return val.length === 2;
          },
          message: "Coordinates must be [lng, lat]",
        },
      },
    },

    // Optional simple lat/lng storage
    geo: {
      lat: {
        type: Number,
      },
      lng: {
        type: Number,
      },
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: true,
    timestamps: true,
  },
);

// ✅ Only index if location exists
addressSchema.index(
  { location: "2dsphere" },
  { partialFilterExpression: { "location.type": "Point" } },
);
const wishlistSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true,
    },

    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true },
);
const cartItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true,
    },

    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    name: String,
    image: String,
    price: Number,
    offerPrice: Number,

    quantity: {
      type: Number,
      default: 1,
      min: 1,
    },

    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true },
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

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: null,
    },

    dateOfBirth: Date,

    profileImage: {
      type: String,
      default: null,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
      index: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: function () {
        return !this.isGuest;
      },
      select: false,
    },

    // otp: {
    //   type: String,
    //   select: false,
    // },

    // otpExpiry: {
    //   type: Date,
    //   default: null,
    // },

    // otpPurpose: {
    //   type: String,
    //   enum: ["verify_account", "reset_password"],
    //   default: undefined,
    // },
    otp: {
      type: String,
      default: null,
      select: false,
    },

    otpExpiry: {
      type: Date,
      default: null,
      select: false,
    },

    otpPurpose: {
      type: String,
      enum: ["verify_account", "password_reset"],
      default: null,
      select: false,
    },
    otpAttempts: {
      type: Number,
      default: 0,
    },

    otpBlockedUntil: {
      type: Date,
      default: null,
    },

    otpLastSentAt: {
      type: Date,
      default: null,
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

    otp: { type: String, select: false },
    otpExpiry: Date,

    otpPurpose: {
      type: String,
      enum: ["verify_account", "password_reset"],
      default: null,
      select: false,
    },
    otpAttempts: { type: Number, default: 0 },
    otpBlockedUntil: Date,

    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: Date,

    addresses: {
      type: [addressSchema],
      default: [],
    },

    wishlist: {
      type: [wishlistSchema],
      default: [],
    },

    cart: {
      type: [cartItemSchema],
      default: [],
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);
// One registered customer email per shop.
// Different shops can have customers with the same email.
clientSchema.index(
  { shopId: 1, email: 1 },
  {
    unique: true,
    partialFilterExpression: {
      isGuest: false,
      isDeleted: false,
    },
    name: "unique_customer_email_per_shop",
  },
);

// Customer phone lookup
clientSchema.index({ shopId: 1, phone: 1 });

// GeoJSON lookup
addressSchema.index(
  { location: "2dsphere" },
  {
    partialFilterExpression: {
      "location.type": "Point",
    },
  },
);

export default mongoose.model("Client", clientSchema);
