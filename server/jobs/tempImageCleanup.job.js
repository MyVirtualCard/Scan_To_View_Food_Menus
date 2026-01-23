import cron from "node-cron";
import cloudinary from "../config/cloudinary.js";

const MAX_AGE = 10 * 60 * 1000; // 10 minutes

const cleanupTempAssets = async (label, prefix) => {
  try {
    const now = Date.now();
    let deleted = 0;
    let nextCursor = null;

    do {
      const result = await cloudinary.search
        .expression(`public_id:${prefix}*`)
        .sort_by("created_at", "asc")
        .max_results(100)
        .next_cursor(nextCursor)
        .execute();

      for (const asset of result.resources || []) {
        const uploadedAt = new Date(asset.created_at).getTime();
        const ageMs = now - uploadedAt;

        if (ageMs > MAX_AGE) {
          await cloudinary.uploader.destroy(asset.public_id);
          console.log(
            `🧹 Deleted [${label}] ${asset.public_id} | age=${Math.floor(
              ageMs / 1000,
            )}s`,
          );
          deleted++;
        } else {
          // Assets are sorted by created_at ASC → stop early
          break;
        }
      }

      nextCursor = result.next_cursor;
    } while (nextCursor);

    if (deleted === 0) {
      console.log(`ℹ️ [${label}] No expired temp assets`);
    }
  } catch (err) {
    console.error(`❌ Cleanup failed [${label}]:`, err.message);
  }
};

cron.schedule("*/10 * * * *", async () => {
  console.log("⏱ Temp image cleanup started");

  await Promise.all([
    cleanupTempAssets("grocery", "temp/items/grocery"),
    cleanupTempAssets("clothing", "temp/items/clothing"),
    cleanupTempAssets("footwear", "temp/items/footwear"),
    cleanupTempAssets("electronics", "temp/items/electronics"),
    cleanupTempAssets("banners", "temp/banners"),
    cleanupTempAssets("logos", "temp/logos"),
    cleanupTempAssets("categories", "temp/categories"),
    cleanupTempAssets("category-banners", "temp/category-banners"),
  ]);

  console.log("🏁 Temp image cleanup finished");
});
