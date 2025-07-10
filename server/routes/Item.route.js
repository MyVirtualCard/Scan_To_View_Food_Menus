import express from "express";
import {
  CreateItem,
  DeleteItemByCategoryName,
  GetItemByCategoryName,
  GetItemByShop,
} from "../controllers/Item.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();

router.post("/", ValidateToken, CreateItem);

router.get("/:shopUsername", GetItemByShop);
router.get("/specificItem/:categoryName", GetItemByCategoryName);
router.delete('/delete/:categoryName/:itemId', DeleteItemByCategoryName);


export default router;
