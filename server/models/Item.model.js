import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: "Shop", required: true },
  shopUsername: { type: String, required: true }, // For easy filtering
  categoryName: {
    type: String,
    required: true,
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
  showItem: {
    type: Boolean,
    default: true,
  },
  outOfStock: {
    type: Boolean,
    default: false,
  },
  image: {
    url: {
      type: String,
      required: true
    },
    public_id: {
      type: String,
      required: true
    }
  },
},{timestamps:true});

let ItemModel = mongoose.model("Item", ItemSchema);

export default ItemModel;
