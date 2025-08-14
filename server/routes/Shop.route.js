// import express from "express";
// const router = express.Router();

// import {
//   createShop,
//   deleteSpecificShopData,
//   getShopData,
//   getSpecificShopData,
//   UpdateSpecificShopById,
// } from "../controllers/Shop.controller.js";

// import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
// import { upload } from "../multer/upload.js";
// import { bannerUpload } from "../multer/upload.js";
// // POST /api/shop
// router.use(ValidateToken);
// // Route to create shop with logo and multiple banners
// router.post(
//   "/",
//   upload.single("logo"), // for single logo
//   bannerUpload.array("banner", 5), // for multiple banners
//   createShop
// );

// // Route to get all shops

// router.get("/", getShopData);
// router.route("/:id").get(getSpecificShopData).delete(deleteSpecificShopData);
// router.route("/:shopName/:id").put(UpdateSpecificShopById);
// export default router;



import express from "express";
import {
  createShop,
  deleteSpecificShopData,
  getShopData,
  getSpecificShopData,
  UpdateSpecificShopById,
} from "../controllers/Shop.controller.js";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import { upload, bannerUpload } from "../multer/upload.js";

const router = express.Router();

// Public: Get all shops
router.get("/", getShopData);

// Public: Get a specific shop
router.get("/:id", getSpecificShopData);

// Auth required: Create shop
router.post(
  "/",
  ValidateToken,
  upload.single("logo"), // single logo
  bannerUpload.array("banner", 5), // up to 5 banners
  createShop
);

// Auth required: Update shop
router.put(
  "/:shopName/:id",
  ValidateToken,
  upload.single("logo"),
  bannerUpload.array("banner", 5),
  UpdateSpecificShopById
);

// Auth required: Delete shop
router.delete("/:id", ValidateToken, deleteSpecificShopData);

export default router;
