
import mongoose from "mongoose";

const TopNavbarSchema = new mongoose.Schema(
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
  navbarStyle: {
      type: Object,
      required: true,
    },
  },
  { timestamps: true }
);

const TopNavbarSettingModel = mongoose.model(
  "TopNavbar_Setting",
  TopNavbarSchema
);

export default TopNavbarSettingModel;
