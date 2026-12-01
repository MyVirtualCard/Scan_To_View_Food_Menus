import dotenv from "dotenv";
import mongoose from "mongoose";

import { migrateInstallmentAccess } from "./migrations/migrateInstallmentAccess.js";

dotenv.config();

const runMigration = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from environment variables");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected");

    const migrated = await migrateInstallmentAccess();

    console.log(`Successfully migrated ${migrated} subscriptions`);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

runMigration();
