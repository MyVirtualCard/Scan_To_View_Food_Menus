import mongoose from "mongoose";
import { type } from "os";
// const navbarThemeSchema = new mongoose.Schema(
//   {
//     /* ===== Colors ===== */
//     background: { type: String, default: "#ffffff" },
//     text: { type: String, default: "#000000" },
//     hoverText: { type: String, default: "#4f7c00" },
//     iconColor: { type: String, default: "#000000" },

//     /* ===== Typography ===== */
//     fontFamily: { type: String, default: "Poppins" },
//     fontWeight: { type: Number, default: 400 },
//     fontSize: { type: Number, default: 14 },

//     /* ===== Spacing ===== */
//     paddingVertical: { type: Number, default: 5 },
//     paddingHorizontal: { type: Number, default: 10 },

//     /* ===== Logo Styling ===== */
//     logoWidth: { type: Number, default: 40 }, // px
//     logoHeight: { type: Number, default: 40 }, // px
//     logoRadius: { type: Number, default: 8 }, // value
//     logoRadiusUnit: { type: String, default: "px" }, // px | % | rem

//     /* ===== Controls ===== */
//     showShopInfo: { type: Boolean, default: true },
//   },
//   { _id: false },
// );
const navbarThemeSchema = new mongoose.Schema(
  {
    /* =========================
       🎨 Colors
    ========================= */

    // premium green glass navbar
    background: {
      type: String,
      default: "linear-gradient(135deg,#E9FBEF,#D8F8E0)",
    },

    text: {
      type: String,
      default: "#1F2937",
    },

    hoverText: {
      type: String,
      default: "#35A853",
    },

    iconColor: {
      type: String,
      default: "#35A853",
    },


    /* =========================
       🔤 Typography
    ========================= */

    fontFamily: {
      type: String,
      default: "Poppins",
    },

    fontWeight: {
      type: Number,
      default: 600,
    },

    fontSize: {
      type: Number,
      default: 15,
    },



    /* =========================
       📐 Spacing
    ========================= */

    paddingVertical: {
      type: Number,
      default: 12,
    },

    paddingHorizontal: {
      type: Number,
      default: 18,
    },



    /* =========================
       🏪 Logo Styling
    ========================= */

    logoWidth: {
      type: Number,
      default: 48,
    },


    logoHeight: {
      type: Number,
      default: 48,
    },


    // modern rounded store logo
    logoRadius: {
      type: Number,
      default: 14,
    },


    logoRadiusUnit: {
      type: String,
      default: "px",
      enum:["px","%","rem"]
    },



    /* =========================
       ✨ Navbar Effects
    ========================= */

    shadow: {
      type:String,
      default:"0 8px 25px rgba(53,168,83,0.15)"
    },


    border: {
      type:String,
      default:"1px solid rgba(53,168,83,0.15)"
    },


    blur:{
      type:Number,
      default:10
    },



    /* =========================
       Controls
    ========================= */

    showShopInfo: {
      type:Boolean,
      default:true,
    },

  },
  {
    _id:false
  }
);
const productCardThemeSchema = new mongoose.Schema(
  {
    background: { type: String, default: "#ffffff" },
    subTitleColor: { type: String, default: "#111827" },
    titleColor: { type: String, default: "#111827" },
    priceColor: { type: String, default: "#16a34a" },
    ratingColor: { type: String, default: "#16a34a" },
    offerBadgeBackground: { type: String, default: "#4f7c00" },
    offerBadgeText: { type: String, default: "#ffffff" },

    /* NEW */
    buttonBackground: { type: String, default: "#476F00" },
    buttontextColor: { type: String, default: "#000" },
    buttonHoverBackground: { type: String, default: "#5f9404" },
    buttonHovertextColor: { type: String, default: "#000" },
    savedPriceColor: { type: String, default: "#476F00" },

    borderRadius: { type: Number, default: 12 },
    shadow: { type: Boolean, default: true },
  },
  { _id: false },
);
const coreThemeSchema = new mongoose.Schema(
  {
    primary: { type: String, default: "#4f7c00" },
    secondary: { type: String, default: "#f3f4f6" },
    text: { type: String, default: "#111827" },
    buttonText: { type: String, default: "#ffffff" },
  },
  { _id: false },
);
const themeSchema = new mongoose.Schema(
  {
    core: { type: coreThemeSchema, default: () => ({}) },
    navbar: { type: navbarThemeSchema, default: () => ({}) },
    productCard: { type: productCardThemeSchema, default: () => ({}) },
  },
  { _id: false },
);
const shopSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shopName: { type: String, required: true,},
    type: { type: String, required: true },
    // themeColor: { type: String, default: "#5fbe83" },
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
    freeDeliveryLimit: {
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

    // 🔥 THEME (Clean + Expandable)
    theme: {
      type: themeSchema,
      default: () => ({}),
    },
  },
  { timestamps: true },
);

let ShopModel = mongoose.model("Shop", shopSchema);

export default ShopModel;
