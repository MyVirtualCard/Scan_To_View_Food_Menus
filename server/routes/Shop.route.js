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
import ShopModel from "../models/Shop.model.js";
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
router.route("/update/:id").put(UpdateSpecificShopById);
// Check shop username availability
router.get("/check-username/:shopUsername", async (req, res) => {
  try {
    const { shopUsername } = req.params;

    // validate basic format
    const isValid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(shopUsername);
    if (!isValid) {
      return res.status(400).json({ available: false, message: "Invalid format" });
    }

    const existingShop = await ShopModel.findOne({ shopUsername: shopUsername });
    if (existingShop) {
      return res.json({ available: false, message: "Shop URL already taken!" });
    }

    res.json({ available: true, message: "Shop URL available!" });
  } catch (err) {
    res.status(500).json({ available: false, message: "Server error" });
  }
});


export default router;



