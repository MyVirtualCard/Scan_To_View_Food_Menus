// import mongoose from "mongoose";

// const ItemSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     shopId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Shop",
//       required: true,
//     },
//     shopUsername: { type: String, required: true }, // For easy filtering
//     categoryName: {
//       type: String,
//       required: true,
//     },
//     // 🟢 Store both parent + sub category
//     parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
//     subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
//     productImageName: {
//       type: String,
//       required: false,
//     },
//     itemName: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     price: {
//       type: Number,
//       required: true,
//     },
//     offerPrice: {
//       type: Number,
//       required: false,
//     },
//     qty: {
//       type: Number,
//       required: false,
//     },
//     packOf: {
//       type: Number,
//       required: false,
//       default: 1,
//     },
//     unit: {
//       type: String,
//       required: false,
//     },
//     showItem: {
//       type: Boolean,
//       default: true,
//     },
//     outOfStock: {
//       type: Boolean,
//       default: false,
//     },
//     ImageType: {
//       type: String,
//       // default:'ImageUpload'
//     },
//     IconLink: {
//       type: String,
//     },
//     ImageAddress: {
//       type: String,
//     },
//     image: {
//       url: {
//         type: String,
//         required: false,
//       },
//       public_id: {
//         type: String,
//         required: false,
//       },
//     },
//   },
//   { timestamps: true }
// );

// let ItemModel = mongoose.model("Item", ItemSchema);

// export default ItemModel;


import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema({
  label: { type: String, required: true }, // e.g., "500g", "1kg", "Red XL"
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 }, // %
  stock: { type: Number, default: 0 },
  finalPrice: { type: Number }, // auto-calculated
});

// Auto-calc for variant final price
VariantSchema.pre("save", function (next) {
  this.finalPrice = this.price - (this.price * (this.discount || 0)) / 100;
  next();
});

// Clothing-specific
const ClothingSchema = new mongoose.Schema({
  sizes: [
    {
      size: { type: String, required: true },
      price: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      stock: { type: Number, default: 0 },
      finalPrice: { type: Number }, // auto-calculated
    },
  ],
});

// Auto-calc for clothing size final price
ClothingSchema.pre("save", function (next) {
  this.sizes = this.sizes.map((s) => ({
    ...s.toObject(),
    finalPrice: s.price - (s.price * (s.discount || 0)) / 100,
  }));
  next();
});

// Grocery-specific
const GrocerySchema = new mongoose.Schema({
  unit: {
    type: String,
    enum: ["Kg", "Gram", "Litre", "Pack"],
    required: true,
  },
  variants: [VariantSchema],
  expiryDate: { type: Date, required: true },
  manufactureDate: { type: Date, required: true },
  organic: { type: Boolean, default: false },
});

// Electronics-specific
const ElectronicsSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  warranty: { type: String },
  specifications: { type: mongoose.Schema.Types.Mixed },
  colorOptions: [String],
  ramOptions: [String],
  storageOptions: [String],
});

// Furniture-specific
const FurnitureSchema = new mongoose.Schema({
  material: { type: String, required: true },
  dimensions: { type: String, required: true },
  weightCapacity: { type: String },
  colorOptions: [String],
});

// ================= Main Item Schema =================
const ItemSchema = new mongoose.Schema(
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
    shopUsername: { type: String, required: true },

    categoryName: { type: String, required: true },
    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },

    productType: {
      type: String,
      enum: ["Clothing", "Grocery", "Electronics", "Furniture", "Other"],
      required: true,
    },

    itemName: { type: String, required: true },
    description: { type: String, required: true },

    // Generic pricing
    price: { type: Number, required: true },
    offerPrice: { type: Number },
    discount: { type: Number, default: 0 }, // base discount %
    finalPrice: { type: Number }, // auto-calculated

    qty: { type: Number, default: 1 },
    packOf: { type: Number, default: 1 },
    unit: { type: String },

    showItem: { type: Boolean, default: true },
    outOfStock: { type: Boolean, default: false },

    // Image Handling
    ImageType: { type: String },
    IconLink: { type: String },
    ImageAddress: { type: String },
    image: {
      url: { type: String },
      public_id: { type: String },
    },

    // Type-specific embedded schemas
    clothing: ClothingSchema,
    grocery: GrocerySchema,
    electronics: ElectronicsSchema,
    furniture: FurnitureSchema,
  },
  { timestamps: true }
);

// ============ Conditional Validation Hook ============
ItemSchema.pre("validate", function (next) {
  const product = this;

  if (product.productType === "Clothing" && (!product.clothing || !product.clothing.sizes.length)) {
    return next(new Error("Clothing products must have sizes with price/discount."));
  }

  if (product.productType === "Grocery") {
    if (!product.grocery || !product.grocery.unit) {
      return next(new Error("Grocery products must have a unit type (Kg, Gram, etc.)."));
    }
    if (!product.grocery.expiryDate || !product.grocery.manufactureDate) {
      return next(new Error("Grocery products must include expiry and manufacture dates."));
    }
  }

  if (product.productType === "Electronics") {
    if (!product.electronics || !product.electronics.brand || !product.electronics.model) {
      return next(new Error("Electronics must include brand and model."));
    }
  }

  if (product.productType === "Furniture") {
    if (!product.furniture || !product.furniture.material || !product.furniture.dimensions) {
      return next(new Error("Furniture must include material and dimensions."));
    }
  }

  next();
});

// ============ Auto Calculate Final Price ============
ItemSchema.pre("save", function (next) {
  if (this.price && this.discount >= 0) {
    this.finalPrice = this.price - (this.price * (this.discount || 0)) / 100;
  } else if (this.offerPrice) {
    this.finalPrice = this.offerPrice;
  }
  next();
});

let ItemModel = mongoose.model("Item", ItemSchema);

export default ItemModel;
