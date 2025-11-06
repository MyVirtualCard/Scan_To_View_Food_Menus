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
// router.get("/check-username/:shopUsername", async (req, res) => {
//   try {
//     const { shopUsername } = req.params;

//     // validate basic format
//     const isValid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(shopUsername);
//     if (!isValid) {
//       return res.status(400).json({ available: false, message: "Invalid format" });
//     }

//     const existingShop = await ShopModel.findOne({ shopUsername: shopUsername });
//     if (existingShop) {
//       return res.json({ available: false, message: "Shop URL already taken!" });
//     }

//     res.json({ available: true, message: "Shop URL available!" });
//   } catch (err) {
//     res.status(500).json({ available: false, message: "Server error" });
//   }
// });
// Check shop username availability
router.get("/check-username/:shopUsername", ValidateToken, async (req, res) => {
  try {
    const { shopUsername } = req.params;

    // ✅ Validate format (only lowercase letters, numbers, hyphens)
    const isValid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(shopUsername);
    if (!isValid) {
      return res.status(400).json({
        available: false,
        ownedByUser: false,
        message: "❌ Invalid URL format. Use lowercase letters, numbers, and hyphens only.",
      });
    }

    // ✅ Find if shop already exists
    const existingShop = await ShopModel.findOne({ shopUsername });

    // ✅ Case 1: Username not used
    if (!existingShop) {
      return res.json({
        available: true,
        ownedByUser: false,
        message: "✅ Shop URL is available!",
      });
    }

    // ✅ Case 2: Username belongs to the logged-in user
    const userId = req.user?.id?.toString();
    const shopOwnerId = existingShop.userId ? existingShop.userId.toString() : null;

    if (userId && shopOwnerId && userId === shopOwnerId) {
      return res.json({
        available: false,
        ownedByUser: true,
        message: "🔒 You already own this shop URL!",
      });
    }

    // ✅ Case 3: Username taken by someone else
    return res.json({
      available: false,
      ownedByUser: false,
      message: "⚠️ This shop URL is already taken!",
    });
  } catch (err) {
    console.error("Error checking URL:", err);
    return res.status(500).json({
      available: false,
      ownedByUser: false,
      message: "🚨 Server error while checking shop URL. Please try again later.",
    });
  }
});




export default router;



