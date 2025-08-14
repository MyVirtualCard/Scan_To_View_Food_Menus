import express from "express";
const router = express.Router();

import {
  createShop,
  deleteSpecificShopData,
  getShopData,
  getSpecificShopData,
  UpdateSpecificShopById,
} from "../controllers/Shop.controller.js";

import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import { upload } from "../multer/upload.js";
import { bannerUpload } from "../multer/upload.js";
// POST /api/shop
router.use(ValidateToken);
// Route to create shop with logo and multiple banners
router.post(
  "/",
  upload.single("logo"), // for single logo
  bannerUpload.array("banner", 5), // for multiple banners
  createShop
);

// Route to get all shops

router.get("/", getShopData);
router.route("/:id").get(getSpecificShopData).delete(deleteSpecificShopData);
router.route("/:shopName/:id").put(UpdateSpecificShopById);
export default router;



