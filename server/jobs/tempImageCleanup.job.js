// import cron from "node-cron";
// import cloudinary from "../config/cloudinary.js";

// const MAX_AGE = 1 * 60 * 1000; // 1 minute

// console.log("🕒 Temp image cleanup cron registered");

// cron.schedule("*/1 * * * *", async () => {
//   console.log("⏰ Cron tick");

//   try {
//     const now = Date.now();
//     let nextCursor = null;

//     do {
//       const result = await cloudinary.search
//         .expression("folder:temp/items AND tags=temp")
//         .sort_by("created_at", "asc")
//         .max_results(100)
//         .execute();

//       const expired = result.resources.filter((asset) => {
//         const uploadedAt = Number(asset.context?.custom?.uploadedAt);
//         if (!uploadedAt) return false;
//         return now - uploadedAt > MAX_AGE;
//       });

//       if (expired.length) {
//         await cloudinary.api.delete_resources(
//           expired.map((a) => a.public_id)
//         );
//         console.log(`🧹 Deleted ${expired.length} temp images`);
//       }

//       nextCursor = result.next_cursor;
//     } while (nextCursor);

//   } catch (err) {
//     console.error("❌ Temp image cleanup failed:", err);
//   }
// });

import cron from "node-cron";
import cloudinary from "../config/cloudinary.js";

const MAX_AGE = 5 * 60 * 1000; // 5 minutes

cron.schedule("*/1 * * * *", async () => {
  try {
    const now = Date.now();

    const result = await cloudinary.search
      .expression("tags=temp")
      .max_results(100)
      .execute();
    for (const asset of result.resources || []) {
      if (!asset.public_id.startsWith("temp/items/grocery/")) continue;

      const uploadedAt = new Date(asset.created_at).getTime();

      if (now - uploadedAt > MAX_AGE) {
        await cloudinary.uploader.destroy(asset.public_id);
        console.log("🧹 Deleted:", asset.public_id);
      }
    }
  } catch (err) {
    console.error("Temp image cleanup failed:", err.message);
  }
});

cron.schedule("*/1 * * * *", async () => {
  try {
    const now = Date.now();

    const result = await cloudinary.search
      .expression("tags=temp")
      .max_results(100)
      .execute();
    for (const asset of result.resources || []) {
      if (!asset.public_id.startsWith("temp/items/clothing/")) continue;

      const uploadedAt = new Date(asset.created_at).getTime();

      if (now - uploadedAt > MAX_AGE) {
        await cloudinary.uploader.destroy(asset.public_id);
        console.log("🧹 Deleted:", asset.public_id);
      }
    }
  } catch (err) {
    console.error("Temp image cleanup failed:", err.message);
  }
});

cron.schedule("*/1 * * * *", async () => {
  try {
    const now = Date.now();

    const result = await cloudinary.search
      .expression("tags=temp")
      .max_results(100)
      .execute();
    for (const asset of result.resources || []) {
      if (!asset.public_id.startsWith("temp/items/footwear/")) continue;

      const uploadedAt = new Date(asset.created_at).getTime();

      if (now - uploadedAt > MAX_AGE) {
        await cloudinary.uploader.destroy(asset.public_id);
        console.log("🧹 Deleted:", asset.public_id);
      }
    }
  } catch (err) {
    console.error("Temp image cleanup failed:", err.message);
  }
});
