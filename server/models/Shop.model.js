import mongoose from "mongoose";
import { type } from "os";

const shopSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shopName: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    themeColor: { type: String, default: "#5fbe83" },
    description: { type: String, required: true },
    currency: { type: String, default: "INR (₹)" },
    gst: { type: String },
    upiId: { type: String },
    deliveryType: {
      type: String,
    },
    deliveryPrice: {
      type: Number,
      default: 0,
    },
    freeDeliveryLimit:{
type: Number,
      default: 0,
    },

    // Location
    addressLine1: { type: String, required: true },
    addressLine2: { type: String, required: false },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    country: { type: String, default: "India" },
    phone: { type: String, required: true },
    locationUrl: { type: String },

    // Social
    instagram: { type: String },
    facebook: { type: String },
whatsapp: {
  countryCode: {
    type: String,
    required: false, // optional social field
    default: "+91",
  },
  number: {
    type: String,
    required: false,
  },
},
    youtube: { type: String },
    shopUsername: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // ✅ This automatically stores it in lowercase
      trim: true,
    },
    acceptHomeDelivery: { type: Boolean, default: false },
    acceptTakeaway: { type: Boolean, default: false },
    deliveryFee: { type: String },
    takeawayFee: { type: String },
    // logo: {
    //   url: {
    //     type: String,
    //     required: true,
    //   },
    //   public_id: {
    //     type: String,
    //     required: true,
    //   },
    // },
    logo: {
  type: {
    url: String,
    public_id: String,
  },
  default: null,
},

    banner: [
      {
        url: {
          type: String,
          required: true,
        },
        public_id: {
          type: String,
          required: true,
        },
      },
    ],
    customDomain: {
      type: String,
      default: null,
    },
    isCustomDomainEnabled: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

let ShopModel = mongoose.model("Shop", shopSchema);

export default ShopModel;
