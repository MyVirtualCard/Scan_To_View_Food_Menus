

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
