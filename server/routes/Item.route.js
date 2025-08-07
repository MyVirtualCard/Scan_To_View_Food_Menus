import express from "express";
import {
  CreateItem,
  DeleteItemByCategoryName,
  GetItemByCategoryName,
  GetItemByShop,
  GetSpecificItemById,
  UpdateSpecificItemById
  ,
  GetSpecificProductById
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();

router.post("/", ValidateToken, CreateItem);

router.get("/:shopUsername", GetItemByShop);
router.get("/specificItem/:categoryName", GetItemByCategoryName);
router.get("/singleItem/:categoryName/:id", GetSpecificItemById);
router.get("/singleProduct/:id", GetSpecificProductById);
router.put("/update-singleItem/:categoryName/:id", UpdateSpecificItemById);
router.delete('/delete/:categoryName/:itemId', DeleteItemByCategoryName);



export default router;
