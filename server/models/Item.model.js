

import mongoose from "mongoose";
import slugify from "slugify";

// ================= Base Schema =================
const ItemBaseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },
    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    shopUsername: {
      type: String,
      required: true,
    },
    itemName: { type: String, required: true },
    description: { type: String, required: true },
    slug: { type: String, unique: true },

    productType: {
      type: String,
      enum: ["Clothing", "Grocery", "Electronics", "Furniture", "Other"],
      required: true,
    },
    productLabel: {
      type: String, // "limited-time", "best-seller", etc.
      default: "",
    },

    showItem: { type: Boolean, default: true },
    outOfStock: { type: Boolean, default: false },

    // 🔹 Pricing
    price: { type: Number },
    offerPrice: { type: Number },
    discount: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },

    // 🔹 Images
    ImageType: { type: String },
    IconLink: { type: String },
    ImageAddress: { type: String },
    image: {
      url: { type: String },
      public_id: { type: String },
    },

    // 🔹 Ratings
    ratings: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true, discriminatorKey: "productType" }
);

// ================= Virtual Final Price =================
ItemBaseSchema.virtual("finalPrice").get(function () {
  if (this.offerPrice) return this.offerPrice;
  if (this.discount > 0) return this.price - (this.price * this.discount) / 100;
  return this.price;
});

// ================= Slug Auto-generate =================
ItemBaseSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = slugify(this.itemName, { lower: true, strict: true });
  }
  next();
});

// ================= Indexing =================
ItemBaseSchema.index({ itemName: "text", description: "text" });
ItemBaseSchema.index({ shopId: 1, parentCategory: 1, productType: 1 });

// ================= Clothing =================
const ClothingSchema = new mongoose.Schema({
  sizes: [
    {
      size: { type: String, required: true }, // S, M, L, XL
      stock: { type: Number, default: 0 },
      price: { type: Number, required: true },
      offerPrice: { type: Number },
      discount: { type: Number, default: 0 },
    },
  ],
});

// ================= Grocery =================
const GrocerySchema = new mongoose.Schema({
  unit: {
    type: String,
    enum: ["Kg", "Gram", "Litre", "Ml", "Piece", "Pack"],
    required: true,
  },
  packOf: { type: Number, default: 1 },
  qty: { type: Number, default: 1 }, // per pack
  expiryDate: { type: Date },
  manufactureDate: { type: Date },
  organic: { type: Boolean, default: false },
});

// ================= Electronics =================
const ElectronicsSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  warranty: { type: String },
  color: { type: String },
  features: { type: String },
});

// ================= Furniture =================
const FurnitureSchema = new mongoose.Schema({
  material: { type: String, required: true },
  dimensions: { type: String, required: true },
  weightCapacity: { type: String },
  colorOptions: [String],
});

// ================= Base Model =================
export const ItemModel = mongoose.model("Item", ItemBaseSchema);

// ================= Discriminators =================
export const Clothing = ItemModel.discriminator("Clothing", ClothingSchema);
export const Grocery = ItemModel.discriminator("Grocery", GrocerySchema);
export const Electronics = ItemModel.discriminator(
  "Electronics",
  ElectronicsSchema
);
export const Furniture = ItemModel.discriminator("Furniture", FurnitureSchema);
