import cron from "node-cron";
import cloudinary from "../config/cloudinary.js";

const MAX_AGE = 5 * 60 * 1000; // 5 minutes

cron.schedule("*/1 * * * *", async () => {
  try {
    const now = Date.now();
    let nextCursor = null;

    do {
      const search = cloudinary.search
       .expression("tags=temp AND NOT tags:finalized AND folder:temp/items/*")
        .sort_by("created_at", "asc")
        .max_results(100);

      if (nextCursor) {
        search.next_cursor(nextCursor);
      }

      const result = await search.execute();

      for (const asset of result.resources || []) {
        const uploadedAt = new Date(asset.created_at).getTime();

        if (now - uploadedAt > MAX_AGE) {
          await cloudinary.uploader.destroy(asset.public_id);
          console.log('Cron Running After 5min')
          console.log("🧹 Deleted temp image:", asset.public_id);
        }
      }

      nextCursor = result.next_cursor;
    } while (nextCursor);

  } catch (err) {
    console.error("❌ Temp image cleanup failed:", err.message);
  }
});

