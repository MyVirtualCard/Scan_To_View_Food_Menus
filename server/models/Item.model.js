import mongoose from "mongoose";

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
    shopUsername: { type: String, required: true }, // For easy filtering
    categoryName: {
      type: String,
      required: true,
    },
    productImageName: {
      type: String,
      required: false,
    },
    itemName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    offerPrice: {
      type: Number,
      required: false,
    },
    qty: {
      type: Number,
      required: false,
    },
    packOf: {
      type: Number,
      required: false,
      default: 1,
    },
    unit: {
      type: String,
      required: false,
    },
    showItem: {
      type: Boolean,
      default: true,
    },
    outOfStock: {
      type: Boolean,
      default: false,
    },
    ImageType: {
      type: String,
      // default:'ImageUpload'
    },
    IconLink: {
      type: String,
    },
    ImageAddress: {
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
  },
  { timestamps: true }
);

let ItemModel = mongoose.model("Item", ItemSchema);

export default ItemModel;
