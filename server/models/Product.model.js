import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema({
  option: String,   // e.g. Size
  value: String,    // e.g. M
  price: Number,
  stock: Number,
});

const ProductSchema = new mongoose.Schema(
  {
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    title: { type: String, required: true },
    description: { type: String },
    basePrice: { type: Number, required: true },
    inventory: { type: Number, default: 0 },

    // 🔹 Dynamic attributes (category-specific)
    attributes: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
    },

    // 🔹 Variants (for clothing sizes, etc.)
    variants: [VariantSchema],

    // 🔹 Images
    images: [{ url: String, alt: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);
