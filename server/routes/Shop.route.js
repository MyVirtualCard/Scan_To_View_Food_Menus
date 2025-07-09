import express from "express";
const router = express.Router();

import {
  createShop,
  deleteSpecificShopData,
  getShopData,
  getSpecificShopData,
} from "../controllers/Shop.controller.js";

import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import upload from "../multer/upload.js";
// POST /api/shop
router.use(ValidateToken);
router.route("/", upload.single("logo")).post(createShop).get(getShopData);
router.route("/:id").get(getSpecificShopData).delete(deleteSpecificShopData);
export default router;
