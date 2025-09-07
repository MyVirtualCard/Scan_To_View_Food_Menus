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

// import express from "express";
// import axios from "axios";

// const router = express.Router();

// router.post("/fetch-image", async (req, res) => {
//   const { query, page = 1 } = req.body; // page number from frontend
//   if (!query) return res.status(400).json({ error: "Query is required" });

//   try {
//     let items = [];

//     // === GOOGLE (Transparent PNG first) ===
//     try {
//       let response = await axios.get("https://www.googleapis.com/customsearch/v1", {
//         params: {
//           key: process.env.GOOGLE_API_KEY,
//           cx: process.env.GOOGLE_CX,
//           q: query,
//           searchType: "image",
//           fileType: "png",
//           imgColorType: "trans",
//           num: 5,
//           start: (page - 1) * 5 + 1, // pagination
//         },
//       });
//       items = response.data.items || [];

//       // fallback to normal images
//       if (items.length === 0) {
//         response = await axios.get("https://www.googleapis.com/customsearch/v1", {
//           params: {
//             key: process.env.GOOGLE_API_KEY,
//             cx: process.env.GOOGLE_CX,
//             q: query,
//             searchType: "image",
//             num: 5,
//             start: (page - 1) * 5 + 1,
//           },
//         });
//         items = response.data.items || [];
//       }
//     } catch (err) {
//       console.error("Google API error:", err.message);
//     }

//     // === PIXABAY fallback ===
//     if (!items || items.length === 0) {
//       try {
//         const pixabayRes = await axios.get("https://pixabay.com/api/", {
//           params: {
//             key: process.env.PIXABAY_KEY,
//             q: query,
//             image_type: "photo",
//             per_page: 5,
//             page, // pagination
//           },
//         });
//         if (pixabayRes.data.hits.length > 0) {
//           const imageUrls = pixabayRes.data.hits.map((hit) => hit.webformatURL);
//           return res.json({ source: "pixabay", imageUrls, page });
//         }
//       } catch (err) {
//         console.error("Pixabay API error:", err.message);
//       }
//     }

//     if (items.length > 0) {
//       const imageUrls = items.map((i) => i.link);
//       return res.json({ source: "google", imageUrls, page });
//     }

//     return res.json({ imageUrls: [], page });
//   } catch (err) {
//     console.error("Image fetch failed:", err.message);
//     res.status(500).json({ error: "Image fetch failed" });
//   }
// });

// export default router;


//New 

// import express from "express";
// import axios from "axios";

// const router = express.Router();

// // simple in-memory cache
// const cache = {};

// router.post("/fetch-image", async (req, res) => {
//   const { query, page = 1 } = req.body;
//   if (!query) return res.status(400).json({ error: "Query is required" });

//   // check cache first
//   const cacheKey = `${query}-${page}`;
//   if (cache[cacheKey]) {
//     return res.json(cache[cacheKey]);
//   }

//   try {
//     let items = [];

//     // === GOOGLE (only for first page) ===
//     if (page === 1) {
//       try {
//         const response = await axios.get("https://www.googleapis.com/customsearch/v1", {
//           params: {
//             key: process.env.GOOGLE_API_KEY,
//             cx: process.env.GOOGLE_CX,
//             q: query,
//             searchType: "image",
//             fileType: "png",
//             imgColorType: "trans",
//             num: 5,
//             start: 1,
//           },
//         });
//         items = response.data.items || [];
//       } catch (err) {
//         if (err.response?.status === 429) {
//           console.warn("⚠️ Google API limit hit, switching to Pixabay...");
//         } else {
//           console.error("Google API error:", err.message);
//         }
//       }
//     }

//     // === PIXABAY fallback (always works) ===
//     if (!items || items.length === 0) {
//       try {
//         const pixabayRes = await axios.get("https://pixabay.com/api/", {
//           params: {
//             key: process.env.PIXABAY_KEY,
//             q: query,
//             image_type: "photo",
//             per_page: 5,
//             page,
//           },
//         });
//         if (pixabayRes.data.hits.length > 0) {
//           const imageUrls = pixabayRes.data.hits.map((hit) => hit.webformatURL);
//           const response = { source: "pixabay", imageUrls, page };
//           cache[cacheKey] = response;
//           return res.json(response);
//         }
//       } catch (err) {
//         console.error("Pixabay API error:", err.message);
//       }
//     }

//     if (items.length > 0) {
//       const imageUrls = items.map((i) => i.link);
//       const response = { source: "google", imageUrls, page };
//       cache[cacheKey] = response;
//       return res.json(response);
//     }

//     return res.json({ imageUrls: [], page });
//   } catch (err) {
//     console.error("Image fetch failed:", err.message);
//     res.status(500).json({ error: "Image fetch failed" });
//   }
// });

// export default router;


//.........................................................
// import express from "express";
// import axios from "axios";

// const router = express.Router();

// // --- Multiple Google API Keys & CX ---
// const GOOGLE_KEYS = [
//   { key: process.env.GOOGLE_API_KEY1, cx: process.env.GOOGLE_CX1 },
//   { key: process.env.GOOGLE_API_KEY2, cx: process.env.GOOGLE_CX2 },
//   { key: process.env.GOOGLE_API_KEY3, cx: process.env.GOOGLE_CX3 },
//   { key: process.env.GOOGLE_API_KEY4, cx: process.env.GOOGLE_CX4 },
// ].filter((k) => k.key && k.cx);

// let currentGoogleIndex = 0;
// function getGoogleKey() {
//   const { key, cx } = GOOGLE_KEYS[currentGoogleIndex];
//   currentGoogleIndex = (currentGoogleIndex + 1) % GOOGLE_KEYS.length;
//   return { key, cx };
// }

// // --- Cache (24h) ---
// const cache = {};
// const CACHE_TTL = 24 * 60 * 60 * 1000;
// function isCacheValid(entry) {
//   return entry && Date.now() - entry.timestamp < CACHE_TTL;
// }

// router.post("/fetch-image", async (req, res) => {
//   const { query, page = 1 } = req.body;
//   if (!query) return res.status(400).json({ error: "Query is required" });

//   const cacheKey = `${query}-${page}`;
//   if (isCacheValid(cache[cacheKey])) {
//     return res.json(cache[cacheKey].data);
//   }

//   let imageUrls = [];
//   let source = "none";

//   try {
//     // === GOOGLE (only for first page, PNG priority) ===
//     if (page === 1 && GOOGLE_KEYS.length > 0) {
//       for (let i = 0; i < GOOGLE_KEYS.length; i++) {
//         const { key, cx } = getGoogleKey();
//         try {
//           // 🔹 Step 1: Try Transparent PNG first
//           let response = await axios.get(
//             "https://www.googleapis.com/customsearch/v1",
//             {
//               params: {
//                 key,
//                 cx,
//                 q: query,
//                 searchType: "image",
//                 fileType: "png",
//                 imgColorType: "trans",
//                   num: 10, // was 5 → now 10
//   start: (page - 1) * 10 + 1,
//               },
//             }
//           );

//           if (!response.data.items?.length) {
//             // 🔹 Step 2: Fallback to normal PNG
//             response = await axios.get(
//               "https://www.googleapis.com/customsearch/v1",
//               {
//                 params: {
//                   key,
//                   cx,
//                   q: query,
//                   searchType: "image",
//                   fileType: "png",
//                     num: 10, // was 5 → now 10
//   start: (page - 1) * 10 + 1,
//                 },
//               }
//             );
//           }

//           if (response.data.items?.length) {
//             imageUrls = response.data.items.map((i) => i.link);
//             source = "google";
//             break;
//           }
//         } catch (err) {
//           if (err.response?.status === 429) {
//             console.warn(`⚠️ Quota exceeded for key: ${key}, trying next...`);
//             continue;
//           } else {
//             console.error("Google API error:", err.message);
//             continue;
//           }
//         }
//       }
//     }

//     // === PIXABAY fallback (PNG priority) ===
//     if (imageUrls.length === 0 && process.env.PIXABAY_KEY) {
//       try {
//         const pixabayRes = await axios.get("https://pixabay.com/api/", {
//           params: {
//             key: process.env.PIXABAY_KEY,
//             q: query,
//             image_type: "photo",
//             per_page: 10,
//             page,
//           },
//         });

//         if (pixabayRes.data.hits?.length > 0) {
//           // 🔹 Filter PNGs first
//           const pngs = pixabayRes.data.hits
//             .map((hit) => hit.largeImageURL)
//             .filter((url) => url.toLowerCase().endsWith(".png"));

//           const others = pixabayRes.data.hits.map((hit) => hit.webformatURL);

//           imageUrls = pngs.length > 0 ? pngs : others;
//           source = "pixabay";
//         }
//       } catch (err) {
//         console.error("Pixabay API error:", err.message);
//       }
//     }

//     // ✅ No Placeholder — only real results
//     const responseData = { source, imageUrls, page };
//     cache[cacheKey] = { data: responseData, timestamp: Date.now() };

//     return res.json(responseData);
//   } catch (err) {
//     console.error("Image fetch failed:", err.message);
//     res.status(500).json({ error: "Image fetch failed" });
//   }
// });

// export default router;

//....................................
import express from "express";
import axios from "axios";

const router = express.Router();

// --- Multiple Google API Keys & CX ---
const GOOGLE_KEYS = [
  { key: process.env.GOOGLE_API_KEY1, cx: process.env.GOOGLE_CX1 },
  { key: process.env.GOOGLE_API_KEY2, cx: process.env.GOOGLE_CX2 },
  { key: process.env.GOOGLE_API_KEY3, cx: process.env.GOOGLE_CX3 },
  { key: process.env.GOOGLE_API_KEY4, cx: process.env.GOOGLE_CX4 },
].filter((k) => k.key && k.cx);

// --- Track key health / cooldown ---
let currentGoogleIndex = 0;
const googleKeyStatus = GOOGLE_KEYS.map((k) => ({
  ...k,
  cooldownUntil: null,
}));

function getAvailableGoogleKey() {
  const now = Date.now();
  for (let i = 0; i < googleKeyStatus.length; i++) {
    const index = (currentGoogleIndex + i) % googleKeyStatus.length;
    const keyObj = googleKeyStatus[index];
    if (!keyObj.cooldownUntil || keyObj.cooldownUntil < now) {
      currentGoogleIndex = (index + 1) % googleKeyStatus.length;
      return keyObj;
    }
  }
  return null; // all keys exhausted
}

// --- Cache (24h) ---
const cache = {};
const CACHE_TTL = 24 * 60 * 60 * 1000;
function isCacheValid(entry) {
  return entry && Date.now() - entry.timestamp < CACHE_TTL;
}

// --- Google Fetch ---
async function fetchFromGoogle(query, page) {
  if (GOOGLE_KEYS.length === 0) return null;

  for (let i = 0; i < GOOGLE_KEYS.length; i++) {
    const keyObj = getAvailableGoogleKey();
    if (!keyObj) break; // all keys on cooldown

    const { key, cx } = keyObj;

    try {
      // 🔹 Step 1: Transparent PNG
      let response = await axios.get("https://www.googleapis.com/customsearch/v1", {
        params: {
          key,
          cx,
          q: query,
          searchType: "image",
          fileType: "png",
          imgColorType: "trans",
          num: 10,
          start: (page - 1) * 10 + 1,
        },
      });

      // 🔹 Step 2: Normal PNG fallback
      if (!response.data.items?.length) {
        response = await axios.get("https://www.googleapis.com/customsearch/v1", {
          params: {
            key,
            cx,
            q: query,
            searchType: "image",
            fileType: "png",
            num: 10,
            start: (page - 1) * 10 + 1,
          },
        });
      }

      // 🔹 Step 3: Any format fallback
      if (!response.data.items?.length) {
        response = await axios.get("https://www.googleapis.com/customsearch/v1", {
          params: {
            key,
            cx,
            q: query,
            searchType: "image",
            num: 10,
            start: (page - 1) * 10 + 1,
          },
        });
      }

      if (response.data.items?.length) {
        return {
          source: "google",
          imageUrls: response.data.items.map((i) => i.link),
          page,
        };
      }
    } catch (err) {
      if (err.response?.status === 429) {
        console.warn(`⚠️ Quota exceeded for Google key: ${key}, cooldown 1h`);
        keyObj.cooldownUntil = Date.now() + 60 * 60 * 1000; // 1h cooldown
        continue;
      } else {
        console.error("Google API error:", err.message);
        continue;
      }
    }
  }

  return null;
}

// --- Pixabay Fetch ---
async function fetchFromPixabay(query, page) {
  if (!process.env.PIXABAY_KEY) return null;

  try {
    const pixabayRes = await axios.get("https://pixabay.com/api/", {
      params: {
        key: process.env.PIXABAY_KEY,
        q: query,
        image_type: "photo",
        per_page: 10,
        page,
      },
    });

    if (pixabayRes.data.hits?.length > 0) {
      const pngs = pixabayRes.data.hits
        .map((hit) => hit.largeImageURL)
        .filter((url) => url.toLowerCase().endsWith(".png"));

      const others = pixabayRes.data.hits.map((hit) => hit.webformatURL);

      return {
        source: "pixabay",
        imageUrls: pngs.length > 0 ? pngs : others,
        page,
      };
    }
  } catch (err) {
    console.error("Pixabay API error:", err.message);
  }

  return null;
}

// --- Fallback image ---
const FALLBACK_IMAGE = "https://dummyimage.com/400x300/cccccc/000000&text=No+Image";

// --- API Route ---
router.post("/fetch-image", async (req, res) => {
  const { query, page = 1 } = req.body;
  if (!query) return res.status(400).json({ error: "Query is required" });

  const cacheKey = `${query}-${page}`;
  if (isCacheValid(cache[cacheKey])) {
    return res.json(cache[cacheKey].data);
  }

  try {
    // Run Google & Pixabay in parallel
    const [googleRes, pixabayRes] = await Promise.allSettled([
      fetchFromGoogle(query, page),
      fetchFromPixabay(query, page),
    ]);

    let result =
      googleRes.value || pixabayRes.value || {
        source: "fallback",
        imageUrls: [FALLBACK_IMAGE],
        page,
      };

    // Cache result
    cache[cacheKey] = { data: result, timestamp: Date.now() };

    return res.json(result);
  } catch (err) {
    console.error("Image fetch failed:", err.message);
    return res.status(500).json({ error: "Image fetch failed" });
  }
});

export default router;
