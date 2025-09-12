import express from "express";
import multer from "multer";
import {
  CreateItem,
  // DeleteItemByCategoryName,
  // GetItemByCategoryName,
  // GetItemByShop,
  // GetSpecificItemById,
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
// router.get("/shop/:shopUsername", ValidateToken, GetItemByShop);

// // 📂 Get items by category (inside shop)
// router.get("/category/:categoryName", ValidateToken, GetItemByCategoryName);

// // 📦 Get single item by category + ID
// router.get("/item/:categoryName/:id", ValidateToken, GetSpecificItemById);

// // 📦 Get single product by ID (global, no login required)
// // router.get("/product/:id", GetSpecificProductById);

// // 🔗 Get recommended products in same category
// router.get("/product/:id/recommended", GetSpecificCategoryProducts);

// // ✏️ Update single item
// router.put("/item/:categoryName/:id", ValidateToken, UpdateSpecificItemById);

// // ❌ Delete single item
// router.delete("/item/:categoryName/:itemId", ValidateToken, DeleteItemByCategoryName);

export default router;
