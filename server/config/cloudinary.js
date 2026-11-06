// // backend/config/cloudinary.js

// // utils/cloudinary.js
// import { v2 as cloudinary } from "cloudinary";
// import dotenv from "dotenv";

// dotenv.config({ debug: false }); // ensure environment variables are loaded

// cloudinary.config({
//   cloud_name: process.env.Cloud_Name,
//   api_key: process.env.Cloud_API_Key,
//   api_secret: process.env.Cloud_Secret_Key,
// });

// export const moveCloudinaryImage = async (tempPublicId, targetFolder) => {
//   if (!tempPublicId?.startsWith("temp/")) {
//     throw new Error(`Invalid temp public_id: ${tempPublicId}`);
//   }

//   // 1️⃣ COPY image to new folder
//   const result = await cloudinary.uploader.upload(
//     `cloudinary://${tempPublicId}`,
//     {
//       folder: targetFolder,
//       resource_type: "image",
//     }
//   );

//   // 2️⃣ DELETE temp image
//   await cloudinary.uploader.destroy(tempPublicId);

//   // 3️⃣ RETURN clean object
//   return {
//     url: result.secure_url,
//     public_id: result.public_id,
//   };
// };

// export default cloudinary;

import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config({ debug: false });

cloudinary.config({
  cloud_name: process.env.Cloud_Name,
  api_key: process.env.Cloud_API_Key,
  api_secret: process.env.Cloud_Secret_Key,
  secure: true,
  timeout: 120000,
});

export const moveCloudinaryImage = async (tempPublicId, targetFolder) => {
  if (!tempPublicId?.startsWith("temp/")) {
    throw new Error(`Invalid temp public_id: ${tempPublicId}`);
  }

  if (!targetFolder || typeof targetFolder !== "string") {
    throw new Error("Valid targetFolder is required");
  }

  // Preserve the original asset filename.
  const fileName = tempPublicId.split("/").pop();
  const targetPublicId = `${targetFolder.replace(/\/+$/, "")}/${fileName}`;

  try {
    // Move the asset instead of uploading and deleting separately.
    const result = await cloudinary.uploader.rename(
      tempPublicId,
      targetPublicId,
      {
        resource_type: "image",
        overwrite: false,
        invalidate: true,
      },
    );

    return {
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (error) {
    console.error("Cloudinary banner move failed:", {
      tempPublicId,
      targetPublicId,
      message: error.message,
      http_code: error.http_code,
      name: error.name,
    });

    // A timeout does not prove the rename failed.
    // Check whether Cloudinary completed the operation.
    if (error.name === "TimeoutError" || error.http_code === 499) {
      try {
        const existing = await cloudinary.api.resource(targetPublicId, {
          resource_type: "image",
        });

        return {
          url: existing.secure_url,
          public_id: existing.public_id,
        };
      } catch (checkError) {
        console.error(
          "Could not verify destination banner:",
          checkError.message,
        );
      }
    }

    throw error;
  }
};

export default cloudinary;
