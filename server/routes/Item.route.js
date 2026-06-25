import express from "express";
import multer from "multer";
import {
  CreateItem,
  GetItemByShop,
  GetItemBySlug,
  UpdateItemById,
  getItemsByParentCategory,
  getItemsBySubCategory,
  getItemsByProductType,
  getAllProducts,
  DeleteItemById,
  filterProductsByCategories,
deleteGroceryVariant,
deleteClothingSizeVariant,
deleteFootwearSizeVariant,
deleteFootwearColor,
deleteElectronicsVariant,
SearchProducts
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import { deleteFootwearColorImage,deleteGroceryVariantImage,deleteClothingSizeImage, deleteElectronicsVariantImage } from "../controllers/DeleteProductSingleImage.js";
//Memory storage (buffer) for Cloudinary
const storage = multer.memoryStorage();
const upload = multer({ storage });
const router = express.Router();


/**
 * -------------------------
 * 📌 ITEM ROUTES
 * -------------------------
 */

// ➕ Create item
router.post("/", ValidateToken, CreateItem);

// // 📂 Get all items for a shop
router.get("/shop/:shopUsername", ValidateToken, GetItemByShop);
// // 📦 Get single item by category + ID
router.get("/slug/:slug/:shopId", ValidateToken, GetItemBySlug);


// // ✏️ Update single item
router.put("/update/:id", ValidateToken, UpdateItemById);

router.get("/All/:shopId",ValidateToken, getAllProducts);
// 🔹 Fetch items by parent category
router.get("/parent/:parentId", getItemsByParentCategory);

// 🔹 Fetch items by sub category
router.get("/sub/:subId", getItemsBySubCategory);

// 🔹 Fetch items by product type
router.get("/type/:type", getItemsByProductType);

router.post("/filter-by-categories", filterProductsByCategories);

// ❌ Delete single item
router.delete("/delete/:id", ValidateToken, DeleteItemById);

// ❌ Delete Varient image
router.delete("/deleteImage/:id/grocery/variant-image", ValidateToken, deleteGroceryVariantImage);
// ❌ Delete clothing variant image
router.delete("/deleteImage/:id/clothing/size-image", ValidateToken, deleteClothingSizeImage);
// ❌ Delete footwear color image
router.delete("/deleteImage/:id/footwear/color-image", ValidateToken, deleteFootwearColorImage);
// ❌ Delete Electrical image
router.delete("/deleteImage/:id/electronic/variant-image", ValidateToken, deleteElectronicsVariantImage);

//Delete specific Variant
router.delete(
  "/grocery/:id/variant",
  deleteGroceryVariant
);
//Delete Specific Size
router.delete(
  "/clothing/:id/size",
  deleteClothingSizeVariant
);
//Delete Specific Footwear Size Color
router.delete(
  "/footwear/:id/size/color",
  ValidateToken,
  deleteFootwearColor
);
//Delete Specific Footwear Size
router.delete(
  "/footwear/:id/size",
  deleteFootwearSizeVariant
);
//Delete specific Electrical Variant
router.delete(
  "/electronics/:id/variant",
  deleteElectronicsVariant
);

router.get("/search/:shopUsername", SearchProducts);
export default router;