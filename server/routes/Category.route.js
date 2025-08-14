import express from "express";

import {
  CreateCategory,
  GetCategoriesByShop,
  GetSpecificCategoryById,
  deleteSpecificCategoryData,
  UpdateSpecificCategoryById
} from "../controllers/Category.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();

router.post("/", ValidateToken, CreateCategory);
router.get("/singleCategory/:shopUsername/:id", GetSpecificCategoryById);
router.put("/update-singleCategory/:id", UpdateSpecificCategoryById);
router.get("/:shopUsername", GetCategoriesByShop);
router.delete("/:categoryName/:id", deleteSpecificCategoryData);

export default router;
