import express from "express";
import { ValidateToken } from "../middleware/ValidateTokenHandler.js";
import CategoryModel from "../models/Category.model.js";
import { Parser } from "json2csv";

let router = express.Router();

// Helper: transform categories with parent slug
const transformCategories = async (categories) => {
  const categoryMap = {};
  categories.forEach((cat) => {
    categoryMap[cat._id.toString()] = cat.slug;
  });

  return categories.map((cat) => {
    const obj = cat.toObject();

    // Replace parentCategory ObjectId with parent slug
    obj.parentCategory = obj.parentCategory
      ? categoryMap[obj.parentCategory.toString()] || null
      : null;

    // Clean unwanted fields
    delete obj._id;
    delete obj.shopId;
    delete obj.userId;
    delete obj.shopUsername;
    delete obj.__v;

    return obj;
  });
};

// JSON Export
router.get("/json/:shopId", ValidateToken, async (req, res) => {
  try {
    const { shopId } = req.params;
    const categories = await CategoryModel.find({ shopId });

    const transformed = await transformCategories(categories);

    const filename = categories[0]?.shopUsername
      ? `${categories[0].shopUsername}-categories.json`
      : "categories.json";

    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
    res.send(JSON.stringify(transformed, null, 2));
  } catch (error) {
    console.error("Export JSON error:", error);
    res.status(500).json({ error: "Error exporting categories" });
  }
});

// CSV Export
router.get("/csv/:shopId", ValidateToken, async (req, res) => {
  try {
    const { shopId } = req.params;
    const categories = await CategoryModel.find({ shopId });

    const transformed = await transformCategories(categories);

    const fields = [
      "categoryName",
      "slug",
      "description",
      "status",
      "sortOrder",
      "parentCategory",
      "image.url",
      "banner.url",
      "metaTitle",
      "metaDescription",
      "metaKeywords",
      "ImageType",
      "ImageAddress"
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(transformed);

    const filename = categories[0]?.shopUsername
      ? `${categories[0].shopUsername}-categories.csv`
      : "categories.csv";

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
    res.send(csv);
  } catch (error) {
    console.error("Export CSV error:", error);
    res.status(500).json({ error: "Error exporting categories" });
  }
});

export default router;
