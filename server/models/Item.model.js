// import mongoose from "mongoose";

// // ================= Clothing Sizes =================
// const ClothingSizeSchema = new mongoose.Schema({
//   size: { type: String, required: true }, // S, M, L, XL, etc.
//   selected: { type: Boolean, default: false },
//   price: { type: Number },
//   offerPrice: { type: Number },
//   discount: { type: Number, default: 0 },
//   stock: { type: Number, default: 0 },
//   finalPrice: { type: Number }, // auto-calculated
// });

// // ================= Grocery =================
// const GrocerySchema = new mongoose.Schema({
//   unit: {
//     type: String,
//     enum: ["Kg", "Gram", "Litre", "Ml", "Piece", "Pack"],
//     required: true,
//   },
//   packOf: { type: Number, default: 1 },
//   stock: { type: Number, default: 0 },
//   expiryDate: { type: Date },
//   manufactureDate: { type: Date },
//   organic: { type: Boolean, default: false },
// });

// // ================= Electronics =================
// const ElectronicsSchema = new mongoose.Schema({
//   brand: { type: String },
//   model: { type: String },
//   warranty: { type: String },
//   color: { type: String },
//   features: { type: String },
// });

// // ================= Furniture =================
// const FurnitureSchema = new mongoose.Schema({
//   material: { type: String },
//   dimensions: { type: String },
//   weightCapacity: { type: String },
//   colorOptions: [String],
// });

// // ================= Main Item Schema =================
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
//     parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
//     subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
//     categoryName: { type: String, required: true },
//     shopUsername: { type: String, required: true },

//     productType: {
//       type: String,
//       enum: ["Clothing", "Grocery", "Electronics", "Furniture", "Other"],
//       required: true,
//     },

//     itemName: { type: String, required: true },
//     description: { type: String, required: true },

//     // 🔹 Top-level pricing (not required for Clothing)
//     price: {
//       type: Number,
//       required: function () {
//         return this.productType !== "Clothing";
//       },
//     },
//     offerPrice: { type: Number },
//     discount: { type: Number, default: 0 },
//     finalPrice: { type: Number },

//     // 🔹 Stock & qty (not required for Clothing)
//     // qty: {
//     //   type: Number,
//     //   required: function () {
//     //     return this.productType !== "Clothing" || this.productType !== "Electronics" ;
//     //   },
//     //   default: 1,
//     // },
//     qty: {
//   type: Number,
//   required: function () {
//     return ["Grocery", "Other"].includes(this.productType);
//   },
//   default: 1,
// },
//     stock: {
//       type: Number,
//       required: function () {
//         return this.productType !== "Clothing";
//       },
//       default: 0,
//     },
//     unit: { type: String },

//     showItem: { type: Boolean, default: true },
//     outOfStock: { type: Boolean, default: false },

//     // 🔹 Image Handling
//     ImageType: { type: String },
//     IconLink: { type: String },
//     ImageAddress: { type: String },
//     image: {
//       url: { type: String },
//       public_id: { type: String },
//     },

//     // 🔹 Type-specific
//     clothing: {
//       sizes: {
//         type: [ClothingSizeSchema],
//         default: [],
//       },
//     },
//     grocery: GrocerySchema,
//     electronics: ElectronicsSchema,
//     furniture: FurnitureSchema,
//   },
//   { timestamps: true }
// );

// // ================= Conditional Validation Hook =================
// ItemSchema.pre("validate", function (next) {
//   const product = this;

//   if (product.productType === "Clothing") {
//     if (
//       !product.clothing ||
//       !Array.isArray(product.clothing.sizes) ||
//       !product.clothing.sizes.some((s) => s.selected && s.price)
//     ) {
//       return next(new Error("At least one clothing size with price required."));
//     }
//   }

//   if (product.productType === "Grocery") {
//     if (!product.grocery || !product.grocery.unit) {
//       return next(new Error("Grocery products must have a unit."));
//     }
//   }

//   if (product.productType === "Electronics") {
//     if (!product.electronics?.brand || !product.electronics?.model) {
//       return next(new Error("Electronics must include brand and model."));
//     }
//   }

//   if (product.productType === "Furniture") {
//     if (!product.furniture?.material || !product.furniture?.dimensions) {
//       return next(new Error("Furniture must include material and dimensions."));
//     }
//   }

//   next();
// });

// // ================= Auto Calculate Final Price =================
// ItemSchema.pre("save", function (next) {
//   if (this.productType === "Clothing" && this.clothing?.sizes?.length) {
//     this.clothing.sizes.forEach((size) => {
//       if (size.offerPrice) {
//         size.finalPrice = size.offerPrice;
//       } else if (size.price) {
//         size.finalPrice = size.price - (size.price * (size.discount || 0)) / 100;
//       }
//     });
//   } else if (this.productType !== "Clothing") {
//     if (this.offerPrice) {
//       this.finalPrice = this.offerPrice;
//     } else if (this.price) {
//       this.finalPrice = this.price - (this.price * (this.discount || 0)) / 100;
//     }
//   }
//   next();
// });

// let ItemModel = mongoose.model("Item", ItemSchema);

// export default ItemModel;

// import mongoose from "mongoose";

// // ================= Clothing Sizes =================
// const ClothingSizeSchema = new mongoose.Schema({
//   size: { type: String, required: true }, // S, M, L, XL
//   selected: { type: Boolean, default: false },
//   price: { type: Number },
//   offerPrice: { type: Number },
//   discount: { type: Number, default: 0 },
//   stock: { type: Number, default: 0 },
//   finalPrice: { type: Number },
// });

// // ================= Grocery =================
// const GrocerySchema = new mongoose.Schema({
//   unit: {
//     type: String,
//     enum: ["Kg", "Gram", "Litre", "Ml", "Piece", "Pack"],
//     required: true,
//   },
//   packOf: { type: Number, default: 1 },
//   qty: { type: Number, required: true, default: 1 },
//   price: { type: Number, required: true },
//   offerPrice: { type: Number },
//   discount: { type: Number, default: 0 },
//   stock: { type: Number, default: 0 },
//   expiryDate: { type: Date },
//   manufactureDate: { type: Date },
//   organic: { type: Boolean, default: false },
//   finalPrice: { type: Number },
// });

// // ================= Electronics =================
// const ElectronicsSchema = new mongoose.Schema({
//   brand: { type: String, required: true },
//   model: { type: String, required: true },
//   warranty: { type: String },
//   color: { type: String },
//   features: { type: String },

//   qty: { type: Number, required: true, default: 1 },
//   price: { type: Number, required: true },
//   offerPrice: { type: Number },
//   discount: { type: Number, default: 0 },
//   stock: { type: Number, default: 0 },
//   finalPrice: { type: Number },
// });

// // ================= Furniture =================
// const FurnitureSchema = new mongoose.Schema({
//   material: { type: String, required: true },
//   dimensions: { type: String, required: true },
//   weightCapacity: { type: String },
//   colorOptions: [String],

//   qty: { type: Number, required: true, default: 1 },
//   price: { type: Number, required: true },
//   offerPrice: { type: Number },
//   discount: { type: Number, default: 0 },
//   stock: { type: Number, default: 0 },
//   finalPrice: { type: Number },
// });

// // ================= Main Item Schema =================
// const ItemSchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
//     parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
//     subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
//     categoryName: { type: String, required: true },
//     shopUsername: { type: String, required: true },

//     productType: {
//       type: String,
//       enum: ["Clothing", "Grocery", "Electronics", "Furniture", "Other"],
//       required: true,
//     },

//     itemName: { type: String, required: true },
//     description: { type: String, required: true },

//     showItem: { type: Boolean, default: true },
//     outOfStock: { type: Boolean, default: false },

//     // 🔹 Image Handling
//     ImageType: { type: String },
//     IconLink: { type: String },
//     ImageAddress: { type: String },
//     image: {
//       url: { type: String },
//       public_id: { type: String },
//     },

//     // 🔹 Type-specific
//     clothing: {
//       sizes: { type: [ClothingSizeSchema], default: [] },
//     },
//     grocery: GrocerySchema,
//     electronics: ElectronicsSchema,
//     furniture: FurnitureSchema,
//   },
//   { timestamps: true }
// );

// // ================= Conditional Validation Hook =================
// ItemSchema.pre("validate", function (next) {
//   const product = this;

//   if (product.productType === "Clothing") {
//     if (
//       !product.clothing ||
//       !Array.isArray(product.clothing.sizes) ||
//       !product.clothing.sizes.some((s) => s.selected && s.price)
//     ) {
//       return next(new Error("At least one clothing size with price required."));
//     }
//   }

//   if (product.productType === "Grocery") {
//     if (!product.grocery?.unit || !product.grocery?.price) {
//       return next(new Error("Grocery must include unit and price."));
//     }
//   }

//   if (product.productType === "Electronics") {
//     if (!product.electronics?.brand || !product.electronics?.model) {
//       return next(new Error("Electronics must include brand and model."));
//     }
//   }

//   if (product.productType === "Furniture") {
//     if (!product.furniture?.material || !product.furniture?.dimensions) {
//       return next(new Error("Furniture must include material and dimensions."));
//     }
//   }

//   next();
// });

// // ================= Auto Calculate Final Price =================
// ItemSchema.pre("save", function (next) {
//   if (this.productType === "Clothing" && this.clothing?.sizes?.length) {
//     this.clothing.sizes.forEach((size) => {
//       if (size.offerPrice) {
//         size.finalPrice = size.offerPrice;
//       } else if (size.price) {
//         size.finalPrice = size.price - (size.price * (size.discount || 0)) / 100;
//       }
//     });
//   }

//   if (this.productType === "Grocery" && this.grocery) {
//     if (this.grocery.offerPrice) {
//       this.grocery.finalPrice = this.grocery.offerPrice;
//     } else if (this.grocery.price) {
//       this.grocery.finalPrice =
//         this.grocery.price -
//         (this.grocery.price * (this.grocery.discount || 0)) / 100;
//     }
//   }

//   if (this.productType === "Electronics" && this.electronics) {
//     if (this.electronics.offerPrice) {
//       this.electronics.finalPrice = this.electronics.offerPrice;
//     } else if (this.electronics.price) {
//       this.electronics.finalPrice =
//         this.electronics.price -
//         (this.electronics.price * (this.electronics.discount || 0)) / 100;
//     }
//   }

//   if (this.productType === "Furniture" && this.furniture) {
//     if (this.furniture.offerPrice) {
//       this.furniture.finalPrice = this.furniture.offerPrice;
//     } else if (this.furniture.price) {
//       this.furniture.finalPrice =
//         this.furniture.price -
//         (this.furniture.price * (this.furniture.discount || 0)) / 100;
//     }
//   }

//   next();
// });

// let ItemModel = mongoose.model("Item", ItemSchema);
// export default ItemModel;

//.............................................................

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
