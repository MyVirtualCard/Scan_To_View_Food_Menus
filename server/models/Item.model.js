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
      enum: [
        "Clothing",
        "Grocery",
        "Electronics",
        "Furniture",
        "Footwear",
        "Other",
      ],
      required: true,
    },
    showItem: { type: Boolean, default: true },
    gender: {
      type: String,
      // enum: ["Men", "Women", "Unisex", "Kids"],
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

  { timestamps: true, discriminatorKey: "productType" },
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

// ================= Grocery =================
const GroceryVariantSchema = new mongoose.Schema({
  // 🔹 Variant Identity (AUTO _id)
  label: { type: String, required: true },
  qty: { type: Number, required: true, min: 0.001 },
  unit: {
    type: String,
    enum: [
      "Piece",
      "Bunch ",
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
  discount: { type: Number, default: 0 },
  gst: { type: Number, default: 0 },
  gstType: {
    type: String,
    enum: ["inclusive", "exclusive"],
    default: "exclusive",
  },
  stock: { type: Number, default: 0 },

  // 🔹 Codes
  sku: { type: String },
  barcode: { type: String },

  productLabel: {
    type: String,
    default: "",
  },

  // 🔹 Image handling
  ImageType: {
    type: String,
    enum: ["Upload_Image", "Paste_Image_Address"],
    default: "Upload_Image",
  },

  ImageAddress: [{ type: String, trim: true }],

  images: [
    {
      url: String,
      public_id: String,
    },
  ],

  outOfStock: { type: Boolean, default: false },
  // 🔹 Delivery Settings (CLEAN)
  deliveryType: {
    type: String,
    enum: ["default", "free", "custom"],
    default: "default",
  },

  deliveryCharge: {
    type: Number,
    default: 0,
    min: 0,
  },

  deliveryNote: {
    type: String,
    trim: true,
  },
});

const GrocerySchema = new mongoose.Schema({
  variants: {
    type: [GroceryVariantSchema],
    validate: (v) => Array.isArray(v) && v.length > 0,
  },

  // 🔹 Shared fields
  brand: { type: String },
  organic: { type: Boolean, default: false },
  expiryDate: { type: Date },
  manufactureDate: { type: Date },
});
// ================= Clothing Variant =================
const ClothingVariantSchema = new mongoose.Schema({
  // 🔹 Variant Identity
  size: { type: String, required: true }, // S, M, L, XL, 32, 34 etc

  brand: { type: String, default: "" },

  // 🔹 Pricing
  price: { type: Number }, // not required (allows draft)
  offerPrice: { type: Number },
  discount: { type: Number, default: 0 },
  gst: { type: Number, default: 0 },
  gstType: {
    type: String,
    enum: ["inclusive", "exclusive"],
    default: "exclusive",
  },

  // 🔹 Inventory
  stock: { type: Number, default: 0 },

  // 🔹 Codes
  sku: { type: String },
  barcode: { type: String },

  productLabel: {
    type: String,
    default: "",
  },

  // 🔹 Image handling (same as grocery)
  ImageType: {
    type: String,
    enum: ["Upload_Image", "Paste_Image_Address"],
    default: "Upload_Image",
  },

  ImageAddress: [{ type: String, trim: true }],

  images: [
    {
      url: String,
      public_id: String,
    },
  ],

  outOfStock: { type: Boolean, default: false },
  // 🔹 Delivery Settings (CLEAN)
  deliveryType: {
    type: String,
    enum: ["default", "free", "custom"],
    default: "default",
  },

  deliveryCharge: {
    type: Number,
    default: 0,
    min: 0,
  },

  deliveryNote: {
    type: String,
    trim: true,
  },
});
// ================= Clothing =================
const ClothingSchema = new mongoose.Schema({
  sizes: {
    type: [ClothingVariantSchema],
    validate: (v) => Array.isArray(v) && v.length > 0,
  },

  // 🔹 Shared clothing-level fields
  material: { type: String },
  fit: { type: String }, // Slim, Regular, Oversized
  gender: {
    type: String,
    enum: ["Men", "Women", "Unisex", "Kids"],
  },
});

// ================= Footwear Variant =================
const FootwearColorSchema = new mongoose.Schema(
  {
    colorName: {
      type: String,
      required: true, // Black, White
      trim: true,
    },

    colorCode: {
      type: String, // #000000
      trim: true,
    },

    // 🔹 Pricing
    price: { type: Number, required: true },
    offerPrice: { type: Number },
    discount: { type: Number, default: 0 },

    // 🔹 Inventory
    stock: { type: Number, required: true },

    // 🔹 Tax
    gst: { type: Number, default: 0 },
    gstType: {
      type: String,
      enum: ["inclusive", "exclusive"],
      default: "exclusive",
    },

    // 🔹 Codes
    sku: {
      type: String,
      required: true,
      uppercase: true,
      index: true,
    },
    barcode: { type: String },

    productLabel: {
      type: String,
      enum: [
        "none",
        "new-arrival",
        "best-seller",
        "limited-stock",
        "limited-time",
      ],
      default: "none",
    },
    // 🔹 Image handling (same as grocery)
    ImageType: {
      type: String,
      enum: ["Upload_Image", "Paste_Image_Address"],
      default: "Upload_Image",
    },

    ImageAddress: [{ type: String, trim: true }],
    // 🔹 Images (COLOR-SPECIFIC)
    images: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],

    outOfStock: { type: Boolean, default: false },
    // 🔹 Delivery Settings (CLEAN)
    deliveryType: {
      type: String,
      enum: ["default", "free", "custom"],
      default: "default",
    },

    deliveryCharge: {
      type: Number,
      default: 0,
      min: 0,
    },

    deliveryNote: {
      type: String,
      trim: true,
    },
  },
  { _id: true },
);

// ================= Footwear =================
const FootwearSizeSchema = new mongoose.Schema(
  {
    size: {
      type: String,
      required: true, // 6, 7, 8, 9
      trim: true,
    },

    skuBase: {
      type: String,
      uppercase: true, // e.g. NIKE-AIR-8
    },

    colors: {
      type: [FootwearColorSchema],
      validate: (v) => Array.isArray(v) && v.length > 0,
    },
  },
  { _id: true },
);
const FootwearSchema = new mongoose.Schema(
  {
    footwearVariants: {
      type: [FootwearSizeSchema],
      validate: (v) => Array.isArray(v) && v.length > 0,
    },

    // 🔹 Derived fields (AUTO)
    totalStock: { type: Number, default: 0 },
    outOfStock: { type: Boolean, default: false },
  },
  { timestamps: true },
);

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

const ElectronicsVariantSchema = new mongoose.Schema(
  {
    // 🔹 DOMAIN
    brand: { type: String, trim: true, required: true },
    model: { type: String, trim: true, required: true },

    colorName: { type: String, trim: true },
    colorCode: { type: String, default: "#000000" },

    warranty: { type: String, trim: true },

    features: [
      {
        title: { type: String, required: true },
        description: { type: String, default: "" },
      },
    ],

    // 🔹 PRICING
    price: { type: Number, required: true },
    offerPrice: { type: Number },
    discount: { type: Number, default: 0 },

    // 🔹 TAX
    gst: { type: Number, default: 0 },
    gstType: {
      type: String,
      enum: ["inclusive", "exclusive"],
      default: "exclusive",
    },

    // 🔹 INVENTORY
    stock: { type: Number, default: 0 },
    outOfStock: { type: Boolean, default: false },
    _lastStock: { type: Number, default: null },

    // 🔹 IDENTIFIERS
    skuMode: {
      type: String,
      enum: ["auto", "manual"],
      default: "auto",
    },

    sku: {
      type: String,
      required: true,
      uppercase: true,
      index: true,
    },

    barcode: { type: String },

    // 🔹 UI / BADGES
    productLabel: {
      type: String,
      enum: [
        "none",
        "new-arrival",
        "best-seller",
        "limited-stock",
        "limited-time",
      ],
      default: "none",
    },

    // 🔹 MEDIA
    ImageType: {
      type: String,
      enum: ["Upload_Image", "Paste_Image_Address"],
      default: "Upload_Image",
    },

    ImageAddress: [{ type: String, trim: true }],

    images: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],
    // 🔹 Delivery Settings (CLEAN)
    deliveryType: {
      type: String,
      enum: ["default", "free", "custom"],
      default: "default",
    },

    deliveryCharge: {
      type: Number,
      default: 0,
      min: 0,
    },

    deliveryNote: {
      type: String,
      trim: true,
    },
  },
  { _id: true },
);
const ElectronicsSchema = new mongoose.Schema(
  {
    electronicsVariants: {
      type: [ElectronicsVariantSchema],
      validate: (v) => Array.isArray(v) && v.length > 0,
    },

    // 🔹 DERIVED
    totalStock: { type: Number, default: 0 },
    outOfStock: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// ================= Furniture =================
const FurnitureSchema = new mongoose.Schema({
  material: { type: String, required: true },
  dimensions: { type: String, required: true },
  weightCapacity: { type: String },
  colorOptions: [String],
});

ClothingSchema.pre("save", function (next) {
  if (!this.sizes || this.sizes.length === 0) {
    return next(new Error("At least one size required"));
  }
  next();
});
FootwearSchema.pre("save", function (next) {
  let stock = 0;

  this.footwearVariants.forEach((size) => {
    size.colors.forEach((color) => {
      stock += color.stock || 0;
    });
  });

  this.totalStock = stock;
  this.outOfStock = stock === 0;

  next();
});

// ================= Base Model =================
export const ItemModel = mongoose.model("Item", ItemBaseSchema);

// ================= Discriminators =================
export const Clothing = ItemModel.discriminator("Clothing", ClothingSchema);
export const Grocery = ItemModel.discriminator("Grocery", GrocerySchema);
export const Electronics = ItemModel.discriminator(
  "Electronics",
  ElectronicsSchema,
);
export const Furniture = ItemModel.discriminator("Furniture", FurnitureSchema);
export const Footwear = ItemModel.discriminator("Footwear", FootwearSchema);
