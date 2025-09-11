import express from "express";
import {
  createProduct,
  getProductsByShop,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/Product.controller.js";

const router = express.Router();

// /api/products/shop/:shopId → Get products of a shop
router.get("/shop/:shopId", getProductsByShop);

// /api/products/:id → Single product
router.get("/:id", getProductById);

// /api/products → Create
router.post("/", createProduct);

// /api/products/:id → Update
router.put("/:id", updateProduct);

// /api/products/:id → Delete
router.delete("/:id", deleteProduct);

export default router;
