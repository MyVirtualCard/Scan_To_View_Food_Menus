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

// Utility: Generate description safely
const generateDescription = async (prompt) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  try {
    const result = await model.generateContent(prompt);
    const text = result?.response?.text()?.trim();
    if (!text) throw new Error("Empty AI response");
    return text;
  } catch (err) {
    if (err.status === 429) {
      throw new Error(
        "AI service rate limit exceeded. Please try again later."
      );
    }
    console.error("Gemini API Error:", err);
    throw new Error("Failed to generate description. Please try again.");
  }
};

// ---------------- Category ----------------
router.post("/generate-description", async (req, res) => {
  const { categoryName } = req.body;
  if (!categoryName)
    return res.status(400).json({ error: "Category name required" });

  try {
    const description = await generateDescription(
      `Write a short, engaging product category description for "${categoryName}". Keep it under 150 words.`
    );
    res.json({ description });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Item ----------------
router.post("/generate-item-description", async (req, res) => {
  const { itemName } = req.body;
  if (!itemName) return res.status(400).json({ error: "Item name required" });

  try {
    const description = await generateDescription(
      `Write a short, creative and engaging product item description for "${itemName}". Keep it under 150 words.`
    );
    res.json({ description });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Shop ----------------
router.post("/generate-shop-description", async (req, res) => {
  const { type } = req.body;
  if (!type) return res.status(400).json({ error: "Shop type required" });

  try {
    const description = await generateDescription(
      `Write a short, catchy and engaging shop description for a store specializing in "${type}". Keep it under 150 words.`
    );
    res.json({ description });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
