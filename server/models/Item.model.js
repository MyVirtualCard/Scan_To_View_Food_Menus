// import mongoose from "mongoose";
// import slugify from "slugify";

// // ================= Base Schema =================
// const ItemBaseSchema = new mongoose.Schema(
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
//     shopUsername: {
//       type: String,
//       required: true,
//     },
//     itemName: { type: String, required: true },
//     description: { type: String, required: true },
//     // slug: { type: String, unique: true },
//     slug: { type: String, required: true, trim: true, lowercase: true },
//     productType: {
//       type: String,
//       enum: ["Clothing", "Grocery", "Electronics", "Furniture", "Other"],
//       required: true,
//     },
//     productLabel: {
//       type: String, // "limited-time", "best-seller", etc.
//       default: "",
//     },

//     showItem: { type: Boolean, default: true },
//     outOfStock: { type: Boolean, default: false },

//     // 🔹 Pricing
//     price: { type: Number },
//     offerPrice: { type: Number },
//     gst: {
//       type: Number,
//     },
//     gstType: {
//       type: String,
//       default: "exclusive",
//     },
//     discount: { type: Number, default: 0 },
//     stock: { type: Number, default: 0 },

//     // 🔹 Images
//     ImageType: { type: String },
//     IconLink: { type: String },
//     ImageAddress: { type: String },
//     image: {
//       url: { type: String },
//       public_id: { type: String },
//     },

//     // 🔹 Ratings
//     ratings: {
//       average: { type: Number, default: 0 },
//       count: { type: Number, default: 0 },
//     },
//     // 🔹 Product Codes
//     sku: { type: String, unique: true }, // Stock Keeping Unit
//     barcode: { type: String }, // EAN/UPC/QR if needed
//     hsnCode: { type: String }, // (Optional, for GST compliance in India)

//     // 🔹 SEO & Meta Tags
//     metaTitle: { type: String },
//     metaDescription: { type: String },
//     metaKeywords: [{ type: String }], // list of keywords
//     tags: [{ type: String }], // user-defined tags for search/filter
//   },

//   { timestamps: true, discriminatorKey: "productType" }
// );

// // ================= Virtual Final Price =================
// ItemBaseSchema.virtual("finalPrice").get(function () {
//   if (this.offerPrice) return this.offerPrice;
//   if (this.discount > 0) return this.price - (this.price * this.discount) / 100;
//   return this.price;
// });
// ItemBaseSchema.virtual("gstCalculation").get(function () {
//   const base = this.offerPrice || this.price || 0;
//   const gstPercent = this.gst || 0;

//   let basePrice = base;
//   let gstValue = 0;
//   let total = base;

//   if (this.gstType === "exclusive") {
//     // Price entered is excl. GST → add GST
//     gstValue = (base * gstPercent) / 100;
//     total = base + gstValue;
//     basePrice = base; // remains excl. GST
//   } else {
//     // Price entered is incl. GST → extract GST
//     gstValue = (base * gstPercent) / (100 + gstPercent);
//     basePrice = base - gstValue;
//     total = base; // stays same
//   }

//   return {
//     basePrice: Number(basePrice.toFixed(2)),
//     gstValue: Number(gstValue.toFixed(2)),
//     gstPercent,
//     gstType: this.gstType,
//     total: Number(total.toFixed(2)),
//   };
// });

// // ================= Slug Auto-generate =================
// ItemBaseSchema.pre("save", function (next) {
//   if (!this.slug) {
//     this.slug = slugify(this.itemName, { lower: true, strict: true });
//   }
//   next();
// });
// // ================= Slug + SKU Auto-generate =================
// ItemBaseSchema.pre("save", async function (next) {
//   // 🔹 Generate slug if missing
//   if (!this.slug && this.itemName) {
//     this.slug = slugify(this.itemName, { lower: true, strict: true });
//   }

//   // 🔹 Generate SKU if missing
//   if (!this.sku) {
//     let unique = false;
//     let newSku;

//     while (!unique) {
//       const shortId = Math.random().toString(36).substring(2, 8).toUpperCase();

//       // prefix → last 4 of shopId, else first 4 of itemName, else "ITEM"
//       let prefix = "ITEM";
//       if (this.shopId) {
//         prefix = this.shopId.toString().slice(-4);
//       } else if (this.itemName) {
//         prefix = this.itemName.substring(0, 4).toUpperCase();
//       }

//       newSku = `${prefix}-${shortId}`;

//       // check if SKU already exists
//       const existing = await mongoose.models.Item.findOne({ sku: newSku });
//       if (!existing) {
//         unique = true;
//       }
//     }

//     this.sku = newSku;
//   }

//   next();
// });

// // ================= Indexing =================
// ItemBaseSchema.index({ itemName: "text", description: "text" });
// ItemBaseSchema.index({ shopId: 1, parentCategory: 1, productType: 1 });
// ItemBaseSchema.pre("save", function (next) {
//   if (this.offerPrice && this.price) {
//     this.discount = Math.round(
//       ((this.price - this.offerPrice) / this.price) * 100
//     );
//   } else {
//     this.discount = 0;
//   }

//   this.outOfStock = this.stock <= 0;
//   next();
// });

// // ================= Clothing =================

// const ClothingSchema = new mongoose.Schema({
//   sizes: [
//     {
//       size: { type: String, required: true },
//       brand: { type: String, default: "" },
//       stock: { type: Number, default: 0 },
//       price: { type: Number, required: false }, // 🔥 not required
//       offerPrice: { type: Number, default: null },
//       discount: { type: Number, default: 0 },
//       gst: { type: Number, default: 0 },
//       gstType: { type: String, default: "exclusive" },
//     },
//   ],
// });

// // ================= Grocery =================
// const GrocerySchema = new mongoose.Schema({
//   variants: [
//     {
//       label: { type: String, required: true }, // e.g. "500g", "1kg", "5kg"
//       qty: { type: Number, required: true }, // numeric value (e.g. 500)
//       unit: {
//         type: String,
//         enum: [
//           "Piece",
//           "Pack",
//           "Set",
//           "Pair",
//           "Combo",
//           "Kg",
//           "Gram",
//           "mg",
//           "Quintal",
//           "Tonne",
//           "Litre",
//           "ml",
//           "Gallon",
//           "Pint",
//           "mm",
//           "cm",
//           "Inch",
//           "Foot",
//           "Meter",
//           "Yard",
//           "Nos",
//           "Dozen",
//           "Gross",
//           "Roll",
//           "Sheet",
//           "Box",
//           "Carton",
//           "Case",
//           "Size",
//           "Carat",
//           "Unit",
//         ],
//         required: true,
//       },

//       // 🔹 Pricing
//       price: { type: Number, required: true },
//       offerPrice: { type: Number },
//       gst: { type: Number, default: 0 },
//       gstType: { type: String, default: "exclusive" },
//       discount: { type: Number, default: 0 },
//       stock: { type: Number, default: 0 },

//       // Optional — if you want per-variant SKU/barcode
//       sku: { type: String },
//       barcode: { type: String },
//     },
//   ],

//   // Optional: Shared fields for all variants
//   brand: { type: String },
//   organic: { type: Boolean, default: false },
//   expiryDate: { type: Date },
//   manufactureDate: { type: Date },
// });
// GrocerySchema.virtual("variantsWithGST").get(function () {
//   return this.variants.map(v => {
//     const gstPercent = v.gst || 0;
//     const base = v.offerPrice || v.price || 0;

//     let basePrice = base;
//     let gstValue = 0;
//     let total = base;

//     if (v.gstType === "exclusive") {
//       gstValue = (base * gstPercent) / 100;
//       total = base + gstValue;
//     } else {
//       gstValue = (base * gstPercent) / (100 + gstPercent);
//       basePrice = base - gstValue;
//     }

//     return {
//       ...v.toObject(),
//       gstValue: Number(gstValue.toFixed(2)),
//       totalPrice: Number(total.toFixed(2)),
//     };
//   });
// });
// GrocerySchema.index({ "variants.label": 1, "variants.sku": 1 });

// // ================= Electronics =================
// const ElectronicsSchema = new mongoose.Schema(
//   {
//     brand: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     model: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     warranty: {
//       type: String,
//       default: "",
//     },

//     color: {
//       type: String,
//       default: "",
//     },

//     features: {
//       type: String,
//       default: "",
//     },
//   },
//   { _id: false }
// );

// // ================= Furniture =================
// const FurnitureSchema = new mongoose.Schema({
//   material: { type: String, required: true },
//   dimensions: { type: String, required: true },
//   weightCapacity: { type: String },
//   colorOptions: [String],
// });
// // ================= Footwear =================
// const FootwearSchema = new mongoose.Schema({
//   footwearVariants: [
//     {
//       size: { type: String, required: true },     // UK/IND sizes (e.g., 6,7,8)
//       color: { type: String, required: true },    // Red, Blue, Black
//       stock: { type: Number, default: 0 },

//       // Pricing
//       price: { type: Number, required: true },
//       offerPrice: { type: Number },
//       discount: { type: Number, default: 0 },

//       brand: { type: String },

//       // GST
//       gst: { type: Number, default: 0 },
//       gstType: { type: String, default: "exclusive" },
//     }
//   ]
// });

// ClothingSchema.pre("save", function (next) {
//   if (!this.sizes || this.sizes.length === 0) {
//     return next(new Error("At least one size required"));
//   }
//   next();
// });
// ElectronicsSchema.pre("save", function (next) {
//   if (this.offerPrice && this.price) {
//     this.discount = Math.round(
//       ((this.price - this.offerPrice) / this.price) * 100
//     );
//   } else {
//     this.discount = 0;
//   }

//   this.outOfStock = this.stock <= 0;
//   next();
// });

// // ================= Base Model =================
// export const ItemModel = mongoose.model("Item", ItemBaseSchema);

// // ================= Discriminators =================
// export const Clothing = ItemModel.discriminator("Clothing", ClothingSchema);
// export const Grocery = ItemModel.discriminator("Grocery", GrocerySchema);
// export const Electronics = ItemModel.discriminator(
//   "Electronics",
//   ElectronicsSchema
// );
// export const Furniture = ItemModel.discriminator("Furniture", FurnitureSchema);
// export const Footwear = ItemModel.discriminator("Footwear", FootwearSchema);

//....................................................................................
// import mongoose from "mongoose";
// import slugify from "slugify";

// /* ======================================================
//    BASE ITEM SCHEMA  (COMMON FOR ALL PRODUCTS)
// ====================================================== */
// const ItemBaseSchema = new mongoose.Schema(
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

//     shopUsername: {
//       type: String,
//       required: true,
//     },

//     parentCategory: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//       required: true,
//     },

//     subCategory: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//     },

//     itemName: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     description: {
//       type: String,
//       required: true,
//     },

//     slug: {
//       type: String,
//       required: true,
//       lowercase: true,
//       trim: true,
//     },

//     productType: {
//       type: String,
//       enum: ["Clothing", "Grocery", "Electronics", "Furniture", "Footwear", "Other"],
//       required: true,
//     },

//     productLabel: {
//       type: String,
//       default: "",
//     },

//     showItem: {
//       type: Boolean,
//       default: true,
//     },

//     /* ========= PRICING (SINGLE SOURCE OF TRUTH) ========= */
//     price: {
//       type: Number,
//       min: 0,
//     },

//     offerPrice: {
//       type: Number,
//       min: 0,
//     },

//     discount: {
//       type: Number,
//       default: 0,
//       min: 0,
//       max: 100,
//     },

//     stock: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },

//     outOfStock: {
//       type: Boolean,
//       default: false,
//     },

//     gst: {
//       type: Number,
//       default: 0,
//     },

//     gstType: {
//       type: String,
//       enum: ["exclusive", "inclusive"],
//       default: "exclusive",
//     },

//     /* ========= MEDIA ========= */
//     ImageType: {
//       type: String,
//       enum: ["Upload_Image", "Paste_Image_Address", "Icon_Link"],
//     },

//     image: {
//       url: String,
//       public_id: String,
//     },

//     ImageAddress: String,
//     IconLink: String,

//     /* ========= PRODUCT CODES ========= */
//     sku: {
//       type: String,
//       unique: true,
//       index: true,
//     },

//     barcode: String,
//     hsnCode: String,

//     /* ========= SEO ========= */
//     metaTitle: String,
//     metaDescription: String,
//     metaKeywords: [String],
//     tags: [String],

//     /* ========= RATINGS ========= */
//     ratings: {
//       average: { type: Number, default: 0 },
//       count: { type: Number, default: 0 },
//     },
//   },
//   {
//     timestamps: true,
//     discriminatorKey: "productType",
//   }
// );

// /* ======================================================
//    BASE LOGIC (APPLIES TO ALL PRODUCTS)
// ====================================================== */
// ItemBaseSchema.pre("save", async function (next) {
//   // Slug
//   if (!this.slug && this.itemName) {
//     this.slug = slugify(this.itemName, { lower: true, strict: true });
//   }

//   // SKU
//   if (!this.sku) {
//     let unique = false;
//     while (!unique) {
//       const code = Math.random().toString(36).substring(2, 8).toUpperCase();
//       const prefix = this.shopId
//         ? this.shopId.toString().slice(-4)
//         : "ITEM";

//       const sku = `${prefix}-${code}`;
//       const exists = await mongoose.models.Item.findOne({ sku });
//       if (!exists) {
//         this.sku = sku;
//         unique = true;
//       }
//     }
//   }

//   // Discount
//   if (this.offerPrice && this.price) {
//     this.discount = Math.round(
//       ((this.price - this.offerPrice) / this.price) * 100
//     );
//   } else {
//     this.discount = 0;
//   }

//   // Stock
//   this.outOfStock = this.stock <= 0;

//   next();
// });

// /* ======================================================
//    VIRTUALS
// ====================================================== */
// ItemBaseSchema.virtual("finalPrice").get(function () {
//   if (this.offerPrice) return this.offerPrice;
//   if (this.discount > 0)
//     return this.price - (this.price * this.discount) / 100;
//   return this.price;
// });

// /* ======================================================
//    BASE MODEL
// ====================================================== */
// export const ItemModel = mongoose.model("Item", ItemBaseSchema);

// /* ======================================================
//    CLOTHING
// ====================================================== */
// const ClothingSchema = new mongoose.Schema({
//   sizes: [
//     {
//       size: { type: String, required: true },
//       brand: String,
//       price: Number,
//       offerPrice: Number,
//       discount: Number,
//       stock: Number,
//       gst: Number,
//       gstType: { type: String, default: "exclusive" },
//     },
//   ],
// });

// export const Clothing = ItemModel.discriminator("Clothing", ClothingSchema);

// /* ======================================================
//    GROCERY
// ====================================================== */
// const GrocerySchema = new mongoose.Schema({
//   variants: [
//     {
//       label: { type: String, required: true },
//       qty: { type: Number, required: true },
//       unit: { type: String, required: true },

//       price: { type: Number, required: true },
//       offerPrice: Number,
//       discount: Number,
//       stock: Number,
//       gst: Number,
//       gstType: { type: String, default: "exclusive" },
//     },
//   ],
//   brand: String,
//   organic: Boolean,
//   expiryDate: Date,
//   manufactureDate: Date,
// });

// export const Grocery = ItemModel.discriminator("Grocery", GrocerySchema);

// /* ======================================================
//    ✅ ELECTRONICS (FIXED & CORRECT)
// ====================================================== */
// const ElectronicsSchema = new mongoose.Schema(
//   {
//     brand: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     model: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     warranty: {
//       type: String,
//       default: "",
//     },

//     color: {
//       type: String,
//       default: "",
//     },

//     features: {
//       type: String,
//       default: "",
//     },
//   },
//   { _id: false }
// );

// export const Electronics = ItemModel.discriminator(
//   "Electronics",
//   ElectronicsSchema
// );

// /* ======================================================
//    FURNITURE
// ====================================================== */
// const FurnitureSchema = new mongoose.Schema({
//   material: { type: String, required: true },
//   dimensions: { type: String, required: true },
//   weightCapacity: String,
//   colorOptions: [String],
// });

// export const Furniture = ItemModel.discriminator("Furniture", FurnitureSchema);

// /* ======================================================
//    FOOTWEAR
// ====================================================== */
// const FootwearSchema = new mongoose.Schema({
//   footwearVariants: [
//     {
//       size: { type: String, required: true },
//       color: { type: String, required: true },
//       price: Number,
//       offerPrice: Number,
//       discount: Number,
//       stock: Number,
//       gst: Number,
//       gstType: { type: String, default: "exclusive" },
//       brand: String,
//     },
//   ],
// });

// export const Footwear = ItemModel.discriminator("Footwear", FootwearSchema);

//..............................................................................................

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
    // slug: { type: String, unique: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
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
    gst: {
      type: Number,
    },
    gstType: {
      type: String,
      default: "exclusive",
    },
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
    // 🔹 Product Codes
    sku: { type: String, unique: true }, // Stock Keeping Unit
    barcode: { type: String }, // EAN/UPC/QR if needed
    hsnCode: { type: String }, // (Optional, for GST compliance in India)

    // 🔹 SEO & Meta Tags
    metaTitle: { type: String },
    metaDescription: { type: String },
    metaKeywords: [{ type: String }], // list of keywords
    tags: [{ type: String }], // user-defined tags for search/filter
  },

  { timestamps: true, discriminatorKey: "productType" }
);

// ================= Virtual Final Price =================
ItemBaseSchema.virtual("finalPrice").get(function () {
  if (this.offerPrice) return this.offerPrice;
  if (this.discount > 0) return this.price - (this.price * this.discount) / 100;
  return this.price;
});
ItemBaseSchema.virtual("gstCalculation").get(function () {
  const base = this.offerPrice || this.price || 0;
  const gstPercent = this.gst || 0;

  let basePrice = base;
  let gstValue = 0;
  let total = base;

  if (this.gstType === "exclusive") {
    // Price entered is excl. GST → add GST
    gstValue = (base * gstPercent) / 100;
    total = base + gstValue;
    basePrice = base; // remains excl. GST
  } else {
    // Price entered is incl. GST → extract GST
    gstValue = (base * gstPercent) / (100 + gstPercent);
    basePrice = base - gstValue;
    total = base; // stays same
  }

  return {
    basePrice: Number(basePrice.toFixed(2)),
    gstValue: Number(gstValue.toFixed(2)),
    gstPercent,
    gstType: this.gstType,
    total: Number(total.toFixed(2)),
  };
});

// ================= Slug Auto-generate =================
ItemBaseSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = slugify(this.itemName, { lower: true, strict: true });
  }
  next();
});
// ================= Slug + SKU Auto-generate =================
ItemBaseSchema.pre("save", async function (next) {
  // 🔹 Generate slug if missing
  if (!this.slug && this.itemName) {
    this.slug = slugify(this.itemName, { lower: true, strict: true });
  }

  // 🔹 Generate SKU if missing
  if (!this.sku) {
    let unique = false;
    let newSku;

    while (!unique) {
      const shortId = Math.random().toString(36).substring(2, 8).toUpperCase();

      // prefix → last 4 of shopId, else first 4 of itemName, else "ITEM"
      let prefix = "ITEM";
      if (this.shopId) {
        prefix = this.shopId.toString().slice(-4);
      } else if (this.itemName) {
        prefix = this.itemName.substring(0, 4).toUpperCase();
      }

      newSku = `${prefix}-${shortId}`;

      // check if SKU already exists
      const existing = await mongoose.models.Item.findOne({ sku: newSku });
      if (!existing) {
        unique = true;
      }
    }

    this.sku = newSku;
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
      size: { type: String, required: true },
      brand: { type: String, default: "" },
      stock: { type: Number, default: 0 },
      price: { type: Number, required: false }, // 🔥 not required
      offerPrice: { type: Number, default: null },
      discount: { type: Number, default: 0 },
      gst: { type: Number, default: 0 },
      gstType: { type: String, default: "exclusive" },
    },
  ],
});

// ================= Grocery =================
const GrocerySchema = new mongoose.Schema({
  variants: [
    {
      label: { type: String, required: true }, // e.g. "500g", "1kg", "5kg"
      qty: { type: Number, required: true }, // numeric value (e.g. 500)
      unit: {
        type: String,
        enum: [
          "Piece",
          "Pack",
          "Set",
          "Pair",
          "Combo",
          "Kg",
          "Gram",
          "mg",
          "Quintal",
          "Tonne",
          "Litre",
          "ml",
          "Gallon",
          "Pint",
          "mm",
          "cm",
          "Inch",
          "Foot",
          "Meter",
          "Yard",
          "Nos",
          "Dozen",
          "Gross",
          "Roll",
          "Sheet",
          "Box",
          "Carton",
          "Case",
          "Size",
          "Carat",
          "Unit",
        ],
        required: true,
      },

      // 🔹 Pricing
      price: { type: Number, required: true },
      offerPrice: { type: Number },
      gst: { type: Number, default: 0 },
      gstType: { type: String, default: "exclusive" },
      discount: { type: Number, default: 0 },
      stock: { type: Number, default: 0 },

      // Optional — if you want per-variant SKU/barcode
      sku: { type: String },
      barcode: { type: String },
    },
  ],

  // Optional: Shared fields for all variants
  brand: { type: String },
  organic: { type: Boolean, default: false },
  expiryDate: { type: Date },
  manufactureDate: { type: Date },
});
GrocerySchema.virtual("variantsWithGST").get(function () {
  return this.variants.map((v) => {
    const gstPercent = v.gst || 0;
    const base = v.offerPrice || v.price || 0;

    let basePrice = base;
    let gstValue = 0;
    let total = base;

    if (v.gstType === "exclusive") {
      gstValue = (base * gstPercent) / 100;
      total = base + gstValue;
    } else {
      gstValue = (base * gstPercent) / (100 + gstPercent);
      basePrice = base - gstValue;
    }

    return {
      ...v.toObject(),
      gstValue: Number(gstValue.toFixed(2)),
      totalPrice: Number(total.toFixed(2)),
    };
  });
});
GrocerySchema.index({ "variants.label": 1, "variants.sku": 1 });
// ================= Electronics =================
const ElectronicsSchema = new mongoose.Schema({
  electronicsVariants: [
    {
      brand: { type: String, required: true },
      model: { type: String, required: true },
      color: { type: String },
      warranty: { type: String },
     
features: [
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
  },
],

      price: { type: Number, required: true },
      offerPrice: { type: Number },
      discount: { type: Number, default: 0 },

      gst: { type: Number, default: 0 },
      gstType: {
        type: String,
        enum: ["exclusive", "inclusive"],
        default: "exclusive",
      },

      stock: { type: Number, default: 0 },

      sku: { type: String },
      barcode: { type: String },
    },
  ],
});

// ================= Furniture =================
const FurnitureSchema = new mongoose.Schema({
  material: { type: String, required: true },
  dimensions: { type: String, required: true },
  weightCapacity: { type: String },
  colorOptions: [String],
});
// ================= Footwear =================
const FootwearSchema = new mongoose.Schema({
  footwearVariants: [
    {
      size: { type: String, required: true }, // UK/IND sizes (e.g., 6,7,8)
      color: { type: String, required: true }, // Red, Blue, Black
      stock: { type: Number, default: 0 },

      // Pricing
      price: { type: Number, required: true },
      offerPrice: { type: Number },
      discount: { type: Number, default: 0 },

      brand: { type: String },

      // GST
      gst: { type: Number, default: 0 },
      gstType: { type: String, default: "exclusive" },
    },
  ],
});

ClothingSchema.pre("save", function (next) {
  if (!this.sizes || this.sizes.length === 0) {
    return next(new Error("At least one size required"));
  }
  next();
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
export const Footwear = ItemModel.discriminator("Footwear", FootwearSchema);
