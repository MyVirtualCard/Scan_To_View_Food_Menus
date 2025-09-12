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
  // DeleteItemByCategoryName,
  // GetItemByCategoryName,

  // UpdateSpecificItemById,
  // GetSpecificCategoryProducts,
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

const router = express.Router();

// ✅ Multer setup for file uploads (future-proof, if needed for product images)
const upload = multer({ dest: "uploads/" });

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
router.get("/slug/:slug", ValidateToken, GetItemBySlug);


// // ✏️ Update single item
router.put("/update/:id", ValidateToken, UpdateItemById);

router.get("/All/:shopId",ValidateToken, getAllProducts);
// 🔹 Fetch items by parent category
router.get("/parent/:parentId", getItemsByParentCategory);

// 🔹 Fetch items by sub category
router.get("/sub/:subId", getItemsBySubCategory);

// 🔹 Fetch items by product type
router.get("/type/:type", getItemsByProductType);





// // 📂 Get items by category (inside shop)
// router.get("/category/:categoryName", ValidateToken, GetItemByCategoryName);

// // 📦 Get single product by ID (global, no login required)
// // router.get("/product/:id", GetSpecificProductById);

// // 🔗 Get recommended products in same category
// router.get("/product/:id/recommended", GetSpecificCategoryProducts);

// // ✏️ Update single item
// router.put("/item/:id", ValidateToken, UpdateSpecificItemById);

// // ❌ Delete single item
// router.delete("/item/:categoryName/:itemId", ValidateToken, DeleteItemByCategoryName);

export default router;
