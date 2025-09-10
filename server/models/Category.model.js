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
//     description: { type: String, required: false }, // For easy filtering
//     categoryName: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     categoryImageName: {
//       type: String,
//       required: false,
//       unique: false,
//     },
//     availableDays: {
//       type: Array,
//       required: true,
//     },
//     startTime: {
//       type: String,
//       required: true,
//     },
//     endTime: {
//       type: String,
//       required: true,
//     },
//     showCategory: {
//       type: Boolean,
//       default: true,
//     },
//     ImageType: {
//       type: String,
//       // default:'ImageUpload'
//     },
//     BannerImageType: {
//       type: String,
//       // default:'ImageUpload'
//     },
//     IconLink: {
//       type: String,
//     },
//     ImageAddress: {
//       type: String,
//     },
//     BannerImageAddress: {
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
//     banner: {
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

// let CategoryModel = mongoose.model("Category", CategorySchema);

// export default CategoryModel;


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

    // ✅ Unique slug for SEO-friendly URLs
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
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

    availableDays: {
      type: [String],
      default: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },

    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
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

    IconLink: { type: String },
    ImageAddress: { type: String },
    BannerImageAddress: { type: String },

    image: {
      url: { type: String },
      public_id: { type: String },
    },

    banner: {
      url: { type: String },
      public_id: { type: String },
    },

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

// ✅ Indexes for faster search & SEO-friendly lookups
CategorySchema.index({ slug: 1, shopId: 1 }, { unique: true });
CategorySchema.index({ categoryName: 1, shopId: 1 }, { unique: true });

let CategoryModel = mongoose.model("Category", CategorySchema);

export default CategoryModel;
