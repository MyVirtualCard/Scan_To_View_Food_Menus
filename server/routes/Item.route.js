import express from "express";
import {
  CreateItem,
  DeleteItemByCategoryName,
  GetItemByCategoryName,
  GetItemByShop,
  GetSpecificItemById,
  UpdateSpecificItemById
  ,
  GetSpecificProductById,
  GetSpecificCategoryProducts
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();

router.post("/", ValidateToken, CreateItem);

router.get("/:shopUsername", GetItemByShop);
router.get("/specificItem/:categoryName", GetItemByCategoryName);
router.get("/singleItem/:categoryName/:id", GetSpecificItemById);
router.get("/singleProduct/:id", GetSpecificProductById);
router.get("/recomendedProducts/:id", GetSpecificCategoryProducts);
router.put("/update-singleItem/:categoryName/:id", UpdateSpecificItemById);
router.delete('/delete/:categoryName/:itemId', DeleteItemByCategoryName);



export default router;
