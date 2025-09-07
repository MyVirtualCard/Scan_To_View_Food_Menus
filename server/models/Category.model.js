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
    description: { type: String, required: false }, // For easy filtering
    categoryName: {
      type: String,
      required: true,
      unique: true,
    },
    categoryImageName: {
      type: String,
      required: false,
      unique: false,
    },
    availableDays: {
      type: Array,
      required: true,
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
      // default:'ImageUpload'
    },
    BannerImageType: {
      type: String,
      // default:'ImageUpload'
    },
    IconLink: {
      type: String,
    },
    ImageAddress: {
      type: String,
    },
    BannerImageAddress: {
      type: String,
    },
    image: {
      url: {
        type: String,
        required: false,
      },
      public_id: {
        type: String,
        required: false,
      },
    },
    banner: {
      url: {
        type: String,
        required: false,
      },
      public_id: {
        type: String,
        required: false,
      },
    },
  },
  { timestamps: true }
);

let CategoryModel = mongoose.model("Category", CategorySchema);

export default CategoryModel;
