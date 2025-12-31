// backend/config/cloudinary.js

// utils/cloudinary.js
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config({ debug: false }); // ensure environment variables are loaded

cloudinary.config({
  cloud_name: process.env.Cloud_Name,
  api_key: process.env.Cloud_API_Key,
  api_secret: process.env.Cloud_Secret_Key,
});

export const moveCloudinaryImage = async (tempPublicId, targetFolder) => {
  if (!tempPublicId?.startsWith("temp/")) {
    throw new Error(`Invalid temp public_id: ${tempPublicId}`);
  }

  // 1️⃣ COPY image to new folder
  const result = await cloudinary.uploader.upload(
    `cloudinary://${tempPublicId}`,
    {
      folder: targetFolder,
      resource_type: "image",
    }
  );

  // 2️⃣ DELETE temp image
  await cloudinary.uploader.destroy(tempPublicId);

  // 3️⃣ RETURN clean object
  return {
    url: result.secure_url,
    public_id: result.public_id,
  };
};

export default cloudinary;



