import express from "express";
import multer from "multer";
import {
  CreateItem,
  DeleteItemByCategoryName,
  GetItemByCategoryName,
  GetItemByShop,
  GetSpecificItemById,
  UpdateSpecificItemById,
  GetSpecificProductById,
  GetSpecificCategoryProducts,
  bulkUploadItems 
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();
// Multer setup for file uploads
const upload = multer({ dest: "uploads/" });
router.post("/", ValidateToken, CreateItem);


router.post("/bulk-upload", upload.single("file"), bulkUploadItems);
router.get("/specificItem/:categoryName",ValidateToken, GetItemByCategoryName);
router.get("/singleItem/:categoryName/:id",ValidateToken, GetSpecificItemById);
router.get("/singleProduct/:id", GetSpecificProductById);
router.get("/recomendedProducts/:id", GetSpecificCategoryProducts);
router.put("/update-singleItem/:categoryName/:id", UpdateSpecificItemById);
router.delete('/delete/:categoryName/:itemId', DeleteItemByCategoryName);
router.get("/:shopUsername",ValidateToken, GetItemByShop);




export default router;
