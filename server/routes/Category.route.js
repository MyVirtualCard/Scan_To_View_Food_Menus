import express from "express";

import {
  CreateCategory,
  GetCategoryNamesByShop,
  GetAllTypeCategories,
  GetCategoriesByShop,
  GetSpecificCategoryById,
  deleteSpecificCategoryData,
  UpdateSpecificCategoryById,
  deleteCategoryBanner,
  GetCategoriesForRelation,
  GetCategoriesForEdit

} from "../controllers/Category.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";

let router = express.Router();

router.post("/", ValidateToken, CreateCategory);
router.get("/AllCategoryNames/:shopUsername", ValidateToken, GetCategoryNamesByShop);

router.get(
  "/category-relations/:shopUsername",
  ValidateToken,
  GetCategoriesForRelation
);

router.get("/singleCategory/:shopUsername/:id",ValidateToken, GetSpecificCategoryById);
router.put("/update-singleCategory/:id",ValidateToken, UpdateSpecificCategoryById);
router.get("/:shopUsername",ValidateToken, GetCategoriesByShop);
router.get("/allcategories/:shopUsername",ValidateToken, GetAllTypeCategories);
router.delete("/:id",ValidateToken, deleteSpecificCategoryData);

router.delete('/:categoryId/banner', ValidateToken,deleteCategoryBanner);

export default router;
