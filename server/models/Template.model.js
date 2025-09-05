import mongoose from "mongoose";

let TemplateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shopUsername: { type: String, required: true, unique: true }, // one template per shop
    customDomain: {
      type: String,
      required: false,
      unique: true,
      sparse: true,   // allows multiple nulls
      lowercase: true,
      trim: true,
    },
    SelectedTemplate: {
      type: Number,
      required: [true, "Select Your VCard Template!"],
    },
  },
  { timestamps: true }
);

let Template_Model = mongoose.model("Menu_Templates", TemplateSchema);

export default Template_Model;
