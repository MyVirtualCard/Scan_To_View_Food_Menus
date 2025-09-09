// import express from "express";
// import fetch from "node-fetch";

// const router = express.Router();

// router.post("/generate-description", async (req, res) => {
//   try {
//     const { categoryName } = req.body;

//     if (!categoryName) {
//       return res.status(400).json({ error: "Category name required" });
//     }

//     const response = await fetch(
//       "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
//         process.env.GEMINI_API_KEY,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               parts: [
//                 {
//                   text: `Write a short, engaging description (max 40 words) for the category: "${categoryName}".`,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     const data = await response.json();
//     const description = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

//     res.json({ description });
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

router.post("/generate-description", async (req, res) => {
  try {
    const { categoryName } = req.body;
    if (!categoryName) return res.status(400).json({ error: "Category name required" });

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(
      `Write a short, engaging product category description for "${categoryName}". Keep it under 150 words.`
    );

    res.json({ description: result.response.text() });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate description" });
  }
});
router.post("/generate-item-description", async (req, res) => {
  try {
    const { itemName } = req.body;
    if (!itemName) return res.status(400).json({ error: "ItemName required!" });

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(
      `Write a short, engaging product Item description for "${itemName}". Keep it under 150 words.`
    );

    res.json({ description: result.response.text() });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate description" });
  }
});
router.post("/generate-shop-description", async (req, res) => {
  try {
    const { type } = req.body;
    if (!type) return res.status(400).json({ error: "Shop Type required!" });

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(
      `Write a short, engaging shop type description for "${type}". Keep it under 150 words.`
    );

    res.json({ description: result.response.text() });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate description" });
  }
});
export default router;

