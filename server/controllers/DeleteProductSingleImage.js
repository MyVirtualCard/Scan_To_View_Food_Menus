import mongoose from "mongoose";
import cloudinary from "../config/cloudinary.js";
import {
  ItemModel,
  Clothing,
  Grocery,
  Electronics,
  Furniture,
  Footwear
} from "../models/Item.model.js";

export const deleteGroceryVariantImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { variantId, public_id } = req.body;
    if (!variantId || !public_id) {
      return res.status(400).json({
        success: false,
        message: "variantId and public_id are required",
      });
    }

    const item = await Grocery.findById(id);
   
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const variant = item.variants.id(variantId);
    if (!variant) {
      return res.status(404).json({
        success: false,
        message: "Variant not found",
      });
    }

    // 🔥 Delete from Cloudinary
    try {
      await cloudinary.uploader.destroy(public_id);
    } catch (err) {
      console.error("Cloudinary delete failed:", public_id);
    }

    // 🔥 Remove from DB
    variant.images = variant.images.filter(
      img => img.public_id !== public_id
    );

    await item.save();

    res.status(200).json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (err) {
    console.error("deleteGroceryVariantImage Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const deleteClothingSizeImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { sizeId, public_id } = req.body;

    if (!sizeId || !public_id) {
      return res.status(400).json({
        success: false,
        message: "sizeId and public_id are required",
      });
    }

    // 🔎 Find clothing item
    const item = await Clothing.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Clothing item not found",
      });
    }

    // 🔎 Find size (subdocument)
    const size = item.sizes.id(sizeId);
    if (!size) {
      return res.status(404).json({
        success: false,
        message: "Clothing size not found",
      });
    }

    // ☁️ Delete from Cloudinary (safe)
    try {
      await cloudinary.uploader.destroy(public_id);
    } catch (err) {
      // Don't fail DB op if Cloudinary already deleted it
      console.warn("⚠️ Cloudinary delete skipped:", public_id);
    }

    // 🧹 Remove from DB
    size.images = size.images.filter(
      img => img.public_id !== public_id
    );

    await item.save();

    return res.status(200).json({
      success: true,
      message: "Image deleted successfully",
    });

  } catch (err) {
    console.error("deleteClothingSizeImage Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteFootwearColorImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { sizeId, colorId, public_id } = req.body;

    // 🔒 Validate item ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item id" });
    }

    // 🔒 Validate required fields
    if (!sizeId || !colorId || !public_id) {
      return res.status(400).json({
        success: false,
        message: "sizeId, colorId and public_id are required",
      });
    }

    // 🔒 Validate nested IDs
    if (
      !mongoose.Types.ObjectId.isValid(sizeId) ||
      !mongoose.Types.ObjectId.isValid(colorId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid sizeId or colorId",
      });
    }

    const item = await ItemModel.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    // 🔐 Ownership check
    if (!item.userId.equals(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const size = item.footwearVariants.id(sizeId);
    if (!size) {
      return res.status(404).json({
        success: false,
        message: "Footwear size not found",
      });
    }

    const color = size.colors.id(colorId);

    if (!color) {
      return res.status(404).json({
        success: false,
        message: "Footwear color not found",
      });
    }
if (color.images.length <= 1) {
  return res.status(400).json({
    success: false,
    message: "At least one image is required!",
  });
}

    const imageIndex = color.images.findIndex(
      (img) => img.public_id === public_id
    );

    if (imageIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Image not found in color",
      });
    }

    // ☁️ Cloudinary delete
    const cloudinaryRes = await cloudinary.uploader.destroy(public_id);

    if (
      cloudinaryRes.result !== "ok" &&
      cloudinaryRes.result !== "not found"
    ) {
      return res.status(500).json({
        success: false,
        message: "Cloudinary deletion failed",
      });
    }

    // 🗑 Remove image from DB
    color.images.splice(imageIndex, 1);
    await item.save();

    return res.status(200).json({
      success: true,
      message: "Footwear image deleted successfully",
    });
  } catch (err) {
    console.error("deleteFootwearColorImage Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteElectronicsVariantImage = async (req, res) => {
  try {
    const { id } = req.params; // electronics item id
    const { variantId, public_id } = req.body;

    // 🛑 HARD VALIDATION
    if (!variantId || !public_id) {
      return res.status(400).json({
        success: false,
        message: "variantId and public_id are required!",
      });
    }

    const item = await Electronics.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Electronics item not found!",
      });
    }

    // 🔍 Find variant
    const variant = item.electronicsVariants.id(variantId);

    if (!variant) {
      return res.status(404).json({
        success: false,
        message: "Electronics variant not found!",
      });
    }

    // 🔥 Delete from Cloudinary (non-blocking safety)
    try {
      await cloudinary.uploader.destroy(public_id);
    } catch (err) {
      console.error("Cloudinary delete failed:", public_id);
    }

    // 🔥 Remove image from DB
    variant.images = variant.images.filter(
      img => img.public_id !== public_id
    );

    // 🛑 SAFETY: Don’t allow zero images
    if (variant.images.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one image is required per electronics variant!",
      });
    }

    await item.save();

    return res.status(200).json({
      success: true,
      message: "Electronics variant image deleted successfully!",
    });

  } catch (err) {
    console.error("deleteElectronicsVariantImage Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
