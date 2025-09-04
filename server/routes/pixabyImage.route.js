// // routes/imageRoutes.js
// import express from "express";
// import axios from "axios";

// const router = express.Router();

// router.post("/fetch-image", async (req, res) => {
//   const { query } = req.body; // itemName or categoryName

//   try {
//     const response = await axios.get(
//       `https://pixabay.com/api/?key=${process.env.PIXABAY_KEY}&q=${encodeURIComponent(
//         query
//       )}&image_type=photo&per_page=3`
//     );

//     if (response.data.hits.length > 0) {
//       // Always pick medium size safe (<2MB)
//       return res.json({ imageUrl: response.data.hits[0].webformatURL });
//     }

//     return res.json({ imageUrl: null });
//   } catch (error) {
//     console.error("Pixabay Error:", error.message);
//     res.status(500).json({ error: "Image fetch failed" });
//   }
// });

// export default router;



//......................................................
// routes/imageRoutes.js

// import express from "express";
// import axios from "axios";

// const router = express.Router();

// router.post("/fetch-google-image", async (req, res) => {
//   const { query } = req.body;

//   try {
//     // Step 1: Try transparent PNGs first
//     let response = await axios.get("https://www.googleapis.com/customsearch/v1", {
//       params: {
//         key: process.env.GOOGLE_API_KEY,
//         cx: process.env.GOOGLE_CX,
//         q: query,
//         searchType: "image",
//         fileType: "png",
//         imgColorType: "trans",
//         num: 5,
//       },
//     });

//     let items = response.data.items || [];

//     // Step 2: If no transparent PNGs, fallback to general images
//     if (items.length === 0) {
//       response = await axios.get("https://www.googleapis.com/customsearch/v1", {
//         params: {
//           key: process.env.GOOGLE_API_KEY,
//           cx: process.env.GOOGLE_CX,
//           q: query,
//           searchType: "image",
//           num: 5,
//         },
//       });
//       items = response.data.items || [];
//     }

//     const imageUrls = items.map((item) => item.link);
//     return res.json({ imageUrls });
//   } catch (error) {
//     console.error("Google Image API Error:", error.message);
//     res.status(500).json({ error: "Image fetch failed" });
//   }
// });

// export default router;


//Both google and pixaby

import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/fetch-image", async (req, res) => {
  const { query, page = 1 } = req.body; // page number from frontend
  if (!query) return res.status(400).json({ error: "Query is required" });

  try {
    let items = [];

    // === GOOGLE (Transparent PNG first) ===
    try {
      let response = await axios.get("https://www.googleapis.com/customsearch/v1", {
        params: {
          key: process.env.GOOGLE_API_KEY,
          cx: process.env.GOOGLE_CX,
          q: query,
          searchType: "image",
          fileType: "png",
          imgColorType: "trans",
          num: 5,
          start: (page - 1) * 5 + 1, // pagination
        },
      });
      items = response.data.items || [];

      // fallback to normal images
      if (items.length === 0) {
        response = await axios.get("https://www.googleapis.com/customsearch/v1", {
          params: {
            key: process.env.GOOGLE_API_KEY,
            cx: process.env.GOOGLE_CX,
            q: query,
            searchType: "image",
            num: 5,
            start: (page - 1) * 5 + 1,
          },
        });
        items = response.data.items || [];
      }
    } catch (err) {
      console.error("Google API error:", err.message);
    }

    // === PIXABAY fallback ===
    if (!items || items.length === 0) {
      try {
        const pixabayRes = await axios.get("https://pixabay.com/api/", {
          params: {
            key: process.env.PIXABAY_KEY,
            q: query,
            image_type: "photo",
            per_page: 5,
            page, // pagination
          },
        });
        if (pixabayRes.data.hits.length > 0) {
          const imageUrls = pixabayRes.data.hits.map((hit) => hit.webformatURL);
          return res.json({ source: "pixabay", imageUrls, page });
        }
      } catch (err) {
        console.error("Pixabay API error:", err.message);
      }
    }

    if (items.length > 0) {
      const imageUrls = items.map((i) => i.link);
      return res.json({ source: "google", imageUrls, page });
    }

    return res.json({ imageUrls: [], page });
  } catch (err) {
    console.error("Image fetch failed:", err.message);
    res.status(500).json({ error: "Image fetch failed" });
  }
});

export default router;


