// import express from "express";
// import multer from "multer";
// import {
//   CreateItem,
//   GetItemByShop,
//   GetItemBySlug,
//   UpdateItemById,
//   getItemsByParentCategory,
//   getItemsBySubCategory,
//   getItemsByProductType,
//   getAllProducts,
//   DeleteItemById,

//   // DeleteItemByCategoryName,
//   // GetItemByCategoryName,

//   // UpdateSpecificItemById,
//   // GetSpecificCategoryProducts,
// } from "../controllers/Item.controller.js";
// import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
// //Memory storage (buffer) for Cloudinary
// const storage = multer.memoryStorage();
// // const upload = multer({ storage });
// // Multer temp file storage
// const upload = multer({ dest: "uploads/" });
// const router = express.Router();


// /**
//  * -------------------------
//  * 📌 ITEM ROUTES
//  * -------------------------
//  */

// // ➕ Create item
// router.post("/", ValidateToken,upload.array("image"), CreateItem);

// // // 📂 Get all items for a shop
// router.get("/shop/:shopUsername", ValidateToken, GetItemByShop);
// // // 📦 Get single item by category + ID
// router.get("/slug/:slug", ValidateToken, GetItemBySlug);


// // // ✏️ Update single item
// router.put("/update/:id", ValidateToken, UpdateItemById);

// router.get("/All/:shopId",ValidateToken, getAllProducts);
// // 🔹 Fetch items by parent category
// router.get("/parent/:parentId", getItemsByParentCategory);

// // 🔹 Fetch items by sub category
// router.get("/sub/:subId", getItemsBySubCategory);

// // 🔹 Fetch items by product type
// router.get("/type/:type", getItemsByProductType);

// // ❌ Delete single item
// router.delete("/delete/:id", ValidateToken, DeleteItemById);




// export default router;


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

  // DeleteItemByCategoryName,
  // GetItemByCategoryName,

  // UpdateSpecificItemById,
  // GetSpecificCategoryProducts,
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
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

// ❌ Delete single item
router.delete("/delete/:id", ValidateToken, DeleteItemById);




export default router;