
// import mongoose from "mongoose";

// const CategorySchema = new mongoose.Schema(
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
//     description: { type: String },

//     categoryName: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     // ✅ Unique slug for SEO-friendly URLs
//     slug: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//       lowercase: true,
//     },

//     // ✅ Sort order for custom display priority
//     sortOrder: {
//       type: Number,
//       default: 0,
//     },

//     // ✅ Active / Inactive status
//     status: {
//       type: String,
//       enum: ["active", "inactive"],
//       default: "active",
//     },

//     categoryImageName: {
//       type: String,
//     },
//     showCategory: {
//       type: Boolean,
//       default: true,
//     },

//     ImageType: {
//       type: String,
//     },
//     BannerImageType: {
//       type: String,
//     },

//     IconLink: { type: String },
//     ImageAddress: { type: String },
//     BannerImageAddress: { type: String },

//     image: {
//       url: { type: String },
//       public_id: { type: String },
//     },

//     banner: {
//       url: { type: String },
//       public_id: { type: String },
//     },

//     // ✅ SEO fields
//     metaTitle: {
//       type: String,
//       maxlength: 60,
//     },
//     metaDescription: {
//       type: String,
//       maxlength: 350,
//     },
//     metaKeywords: {
//       type: String, // comma-separated keywords
//       maxlength: 200,
//     },

//     // ✅ Parent category (self-referencing)
//     parentCategory: {
//   type: mongoose.Schema.Types.ObjectId,
//   ref: "Category",
//   default: null,
// },
//   },
//   { timestamps: true }
// );

// // ✅ Indexes for faster search & SEO-friendly lookups
// CategorySchema.index({ slug: 1, shopId: 1 }, { unique: true });
// CategorySchema.index({ categoryName: 1, shopId: 1 }, { unique: true });

// let CategoryModel = mongoose.model("Category", CategorySchema);

// export default CategoryModel;
import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
    shopUsername: { type: String, required: true },

    categoryName: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },

    description: String,
    sortOrder: { type: Number, default: 0 },
    status: { type: String, enum: ["active", "inactive"], default: "active" },

    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },

    image: { url: String, public_id: String },
    banner: { url: String, public_id: String },

    metaTitle: { type: String, maxlength: 60 },
    metaDescription: { type: String, maxlength: 350 },
    metaKeywords: { type: String, maxlength: 200 },
  },
  { timestamps: true }
);

// ✅ Ensure uniqueness per shop
// CategorySchema.index({ shopId: 1, categoryName: 1 }, { unique: true });
// CategorySchema.index({ shopId: 1, slug: 1 }, { unique: true });

export default mongoose.model("Category", CategorySchema);
