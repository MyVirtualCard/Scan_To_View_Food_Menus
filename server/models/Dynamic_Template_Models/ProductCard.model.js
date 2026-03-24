import mongoose from "mongoose";


const themeSchema = new mongoose.Schema(
  {
    primary: {
      type: String,
      default: "#4f7c00",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
    secondary: {
      type: String,
      default: "#f3f4f6",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
    text: {
      type: String,
      default: "#111827",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
    rating: {
      type: String,
      default: "#16a34a",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
    offerBg: {
      type: String,
      default: "#4f7c00",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
    buttonText: {
      type: String,
      default: "#ffffff",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
    cardBackground: {
      type: String,
      default: "#ffffff",
      match: /^#([0-9A-F]{3}){1,2}$/i,
    },
  },
  { _id: false }
);

const ProductCardSettingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, required: true },
    shopUsername: { type: String, required: true }, // For easy filtering
  productCard: [themeSchema],
});

export const ProductCardSettingModel =
  mongoose.models.ProductCardSetting ||
  mongoose.model("ProductCardSetting", ProductCardSettingSchema);