// import express from "express";
// import multer from "multer";
// import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
// import CategoryModel from "../models/Category.model.js";
// import { generateUniqueCategory } from "../utils/uniqueCategoryImport.js";
// import csvtojson from "csvtojson";
// const router = express.Router();
// const upload = multer({ storage: multer.memoryStorage() });

// router.post(
//   "/json/:shopId/:userId/:shopUsername",
//   ValidateToken,
//   upload.single("file"),
//   async (req, res) => {
//     try {
//       const { shopId, userId, shopUsername } = req.params;
//       const fileBuffer = req.file.buffer.toString();
//       const categories = JSON.parse(fileBuffer);

//       const importedCategories = [];

//       for (const cat of categories) {
//         const { categoryName, slug } = await generateUniqueCategory(
//           shopId,
//           cat.categoryName
//         );

//         const newCategory = {
//           ...cat,
//           _id: undefined,
//           shopId,
//           userId,
//           shopUsername,
//           categoryName,
//           slug,
//           createdAt: new Date(),
//           updatedAt: new Date(),
//         };

//         importedCategories.push(newCategory);
//       }

//       await CategoryModel.insertMany(importedCategories);
//       res.json({
//         success: true,
//         message: `${importedCategories.length} categories imported successfully!`,
//       });
//     } catch (err) {
//       res.status(500).json({
//         error: "Error importing JSON categories",
//         details: err.message,
//       });
//     }
//   }
// );

// router.post(
//   "/csv/:shopId/:userId/:shopUsername",
//   ValidateToken,
//   upload.single("file"),
//   async (req, res) => {
//     try {
//       const { shopId, userId, shopUsername } = req.params;
//       const fileBuffer = req.file.buffer.toString();
//       const categories = await csvtojson().fromString(fileBuffer);

//       const importedCategories = [];

//       for (const cat of categories) {
//         const { categoryName, slug } = await generateUniqueCategory(
//           shopId,
//           cat.categoryName
//         );

//         const newCategory = {
//           ...cat,
//           _id: undefined,
//           shopId,
//           userId,
//           shopUsername,
//           categoryName,
//           slug,
//           createdAt: new Date(),
//           updatedAt: new Date(),
//         };

//         importedCategories.push(newCategory);
//       }

//       await CategoryModel.insertMany(importedCategories);
//       res.json({
//         success: true,
//         message: `${importedCategories.length} categories imported successfully!`,
//       });
//     } catch (err) {
//       res.status(500).json({
//         error: "Error importing CSV categories",
//         details: err.message,
//       });
//     }
//   }
// );

// export default router;
import express from "express";
import multer from "multer";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import CategoryModel from "../models/Category.model.js";
import { generateUniqueCategory } from "../utils/uniqueCategoryImport.js";
import csvtojson from "csvtojson";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// ✅ Allowed fields that match your Category schema
const allowedFields = [
  "description",
  "sortOrder",
  "status",
  "image",
  "banner",
  "categoryImageName",
  "showCategory",
  "ImageType",
  "BannerImageType",
  "IconLink",
  "ImageAddress",
  "BannerImageAddress",
  "metaTitle",
  "metaDescription",
  "metaKeywords",
];

// Map lowercase → schema key
const allowedMap = {};
allowedFields.forEach((f) => {
  allowedMap[f.toLowerCase()] = f;
});

async function processCategories(rawCategories, shopId, userId, shopUsername) {
  const importedCategories = [];
  const batchNames = new Set();
  const batchSlugs = new Set();

  for (const cat of rawCategories) {
    if (!cat.categoryName || !cat.categoryName.trim()) continue;

    // Unique name + slug
    const { categoryName, slug } = await generateUniqueCategory(
      shopId,
      cat.categoryName,
      batchSlugs,
      batchNames
    );

    const cleanCat = {};

    // Default values for certain fields
    const defaultValues = {
      ImageAddress: "",
      ImageType: "",
      BannerImageAddress: "",
      BannerImageType: "",
    };
    for (const key in defaultValues) {
      cleanCat[key] = defaultValues[key];
    }

    // Loop all keys in incoming category
    for (const key of Object.keys(cat)) {
      const lowerKey = key.trim().toLowerCase();
      if (allowedMap[lowerKey]) {
        const schemaKey = allowedMap[lowerKey];
        const value = cat[key];

        // Safely trim strings
        if (typeof value === "string") {
          cleanCat[schemaKey] = value.trim();
        } else if (value !== undefined && value !== null) {
          cleanCat[schemaKey] = value;
        } else {
          cleanCat[schemaKey] = "";
        }
      }
    }

    // Ensure all allowed fields exist
    for (const f of allowedFields) {
      if (cleanCat[f] === undefined) {
        if (["image", "banner"].includes(f)) {
          cleanCat[f] = { url: "", public_id: "" };
        } else {
          cleanCat[f] = "";
        }
      }
    }

    importedCategories.push({
      ...cleanCat,
      shopId,
      userId,
      shopUsername,
      categoryName,
      slug,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  return importedCategories;
}

// ---------- JSON Import ----------
router.post(
  "/json/:shopId/:userId/:shopUsername",
  ValidateToken,
  upload.single("file"),
  async (req, res) => {
    try {
      const { shopId, userId, shopUsername } = req.params;
      if (!req.file)
        return res
          .status(400)
          .json({ success: false, message: "No file uploaded" });

      let rawCategories;
      try {
        rawCategories = JSON.parse(req.file.buffer.toString());
      } catch (err) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid JSON file" });
      }

      const importedCategories = await processCategories(
        rawCategories,
        shopId,
        userId,
        shopUsername
      );

      if (importedCategories.length === 0)
        return res
          .status(400)
          .json({ success: false, message: "No valid categories to import" });

      await CategoryModel.insertMany(importedCategories, { ordered: false });

      res.json({
        success: true,
        message: `${importedCategories.length} categories imported successfully!`,
      });
    } catch (err) {
      console.error("❌ Import JSON error:", err);
      res
        .status(500)
        .json({ success: false, error: err.name, message: err.message });
    }
  }
);

// ---------- CSV Import ----------
router.post(
  "/csv/:shopId/:userId/:shopUsername",
  ValidateToken,
  upload.single("file"),
  async (req, res) => {
    try {
      const { shopId, userId, shopUsername } = req.params;
      if (!req.file)
        return res
          .status(400)
          .json({ success: false, message: "No file uploaded" });

      const rawCategories = await csvtojson({ trim: true }).fromString(
        req.file.buffer.toString()
      );

      const importedCategories = await processCategories(
        rawCategories,
        shopId,
        userId,
        shopUsername
      );

      if (importedCategories.length === 0)
        return res
          .status(400)
          .json({ success: false, message: "No valid categories to import" });

      await CategoryModel.insertMany(importedCategories, { ordered: false });

      res.json({
        success: true,
        message: `${importedCategories.length} categories imported successfully!`,
      });
    } catch (err) {
      console.error("❌ Import CSV error:", err);
      res
        .status(500)
        .json({ success: false, error: err.name, message: err.message });
    }
  }
);

export default router;
