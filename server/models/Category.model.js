import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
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
    shopUsername: { type: String, required: true }, // For easy filtering
    description: { type: String },

    categoryName: {
      type: String,
      required: true,
      trim: true,
    },

    // ✅ Slug for SEO-friendly URLs (uniqueness handled via compound index)
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
categoryType: {
  type: String,
  enum: ["Grocery", "Clothing", "Footwear", "Electronics", "General"],
  default: "General",
},
    // ✅ Sort order for custom display priority
    sortOrder: {
      type: Number,
      default: 0,
    },

    // ✅ Active / Inactive status
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    categoryImageName: {
      type: String,
    },
    showCategory: {
      type: Boolean,
      default: true,
    },

    ImageType: {
      type: String,
    },
    BannerImageType: {
      type: String,
    },
    ImageAddress: { type: String },
    BannerImageAddress: { type: String },

    image: {
      url: { type: String },
      public_id: { type: String },
    },

    banner: [{
      url: { type: String },
      public_id: { type: String },
    }],

    // ✅ SEO fields
    metaTitle: {
      type: String,
      maxlength: 60,
    },
    metaDescription: {
      type: String,
      maxlength: 350,
    },
    metaKeywords: {
      type: String, // comma-separated keywords
      maxlength: 200,
    },

    // ✅ Parent category (self-referencing)
    parentCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
  },
  { timestamps: true }
);

// ✅ Compound unique indexes
CategorySchema.index({ categoryName: 1, shopId: 1 }, { unique: true });
CategorySchema.index({ slug: 1, shopId: 1 }, { unique: true });

const CategoryModel = mongoose.model("Category", CategorySchema);

export default CategoryModel;
