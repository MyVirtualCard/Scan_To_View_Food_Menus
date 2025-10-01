

// export default router;
// import express from "express";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const router = express.Router();
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// router.post("/generate-description", async (req, res) => {
//   try {
//     const { categoryName } = req.body;
//     if (!categoryName) return res.status(400).json({ error: "Category name required" });

//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//     const result = await model.generateContent(
//       `Write a short, engaging product category description for "${categoryName}". Keep it under 150 words.`
//     );

//     res.json({ description: result.response.text() });
//   } catch (error) {
//     console.error("Gemini API Error:", error);
//     res.status(500).json({ error: "Failed to generate description" });
//   }
// });
// router.post("/generate-item-description", async (req, res) => {
//   try {
//     const { itemName } = req.body;
//     if (!itemName) return res.status(400).json({ error: "ItemName required!" });

//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//     const result = await model.generateContent(
//       `Write a short, engaging product Item description for "${itemName}". Keep it under 150 words.`
//     );

//     res.json({ description: result.response.text() });
//   } catch (error) {
//     console.error("Gemini API Error:", error);
//     res.status(500).json({ error: "Failed to generate description" });
//   }
// });
// router.post("/generate-shop-description", async (req, res) => {
//   try {
//     const { type } = req.body;
//     if (!type) return res.status(400).json({ error: "Shop Type required!" });

//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//     const result = await model.generateContent(
//       `Write a short, engaging shop type description for "${type}". Keep it under 150 words.`
//     );

//     res.json({ description: result.response.text() });
//   } catch (error) {
//     console.error("Gemini API Error:", error);
//     res.status(500).json({ error: "Failed to generate description" });
//   }
// });
// export default router;


import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Fallback descriptions
const getFallbackDescription = (type, name) => {
  switch (type) {
    case "category":
      return `This is a category called "${name}" featuring high-quality products.`;
    case "item":
      return `This is a product named "${name}", crafted for quality and value.`;
    case "shop":
      return `Welcome to "${name}" shop! Explore our range of quality products.`;
    default:
      return `Description for "${name}" is not available.`;
  }
};

const generateWithFallback = async (modelCall, type, name) => {
  try {
    const result = await modelCall();
    return result.response.text().trim();
  } catch (err) {
    console.error(`Gemini API Error (${type}):`, err);
    return getFallbackDescription(type, name);
  }
};

// ---------------- Category ----------------
router.post("/generate-description", async (req, res) => {
  const { categoryName } = req.body;
  if (!categoryName) return res.status(400).json({ error: "Category name required" });

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const description = await generateWithFallback(
    () => model.generateContent(`Write a short, engaging product category description for "${categoryName}". Keep it under 150 words.`),
    "category",
    categoryName
  );

  res.json({ description });
});

// ---------------- Item ----------------
router.post("/generate-item-description", async (req, res) => {
  const { itemName } = req.body;
  if (!itemName) return res.status(400).json({ error: "Item name required" });

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const description = await generateWithFallback(
    () => model.generateContent(`Write a short, engaging product item description for "${itemName}". Keep it under 150 words.`),
    "item",
    itemName
  );

  res.json({ description });
});

// ---------------- Shop ----------------
router.post("/generate-shop-description", async (req, res) => {
  const { type } = req.body;
  if (!type) return res.status(400).json({ error: "Shop type required" });

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const description = await generateWithFallback(
    () => model.generateContent(`Write a short, engaging shop description for "${type}". Keep it under 150 words.`),
    "shop",
    type
  );

  res.json({ description });
});

export default router;
