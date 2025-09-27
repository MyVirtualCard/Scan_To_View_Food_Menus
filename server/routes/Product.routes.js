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
  GetMultipleProductsByIds
} from "../controllers/Product.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();
router.post("/", ValidateToken, CreateItem);
router.get("/specificItem/:categoryName",ValidateToken, GetItemByCategoryName);
router.get("/singleItem/:categoryName/:id",ValidateToken, GetSpecificItemById);
router.get("/singleProduct/:id", GetSpecificProductById);
router.post("/getMultiple", GetMultipleProductsByIds);
router.get("/recomendedProducts/:id", GetSpecificCategoryProducts);
router.put("/update-singleItem/:categoryName/:id", UpdateSpecificItemById);
router.delete('/delete/:categoryName/:itemId', DeleteItemByCategoryName);
router.get("/:shopUsername",ValidateToken, GetItemByShop);





export default router;
