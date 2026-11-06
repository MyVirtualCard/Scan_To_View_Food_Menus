// // /utils/upload.js
// import { v2 as cloudinary } from "cloudinary";
// import { CloudinaryStorage } from "multer-storage-cloudinary";
// import multer from "multer";

// cloudinary.config({
//   cloud_name: process.env.Cloud_Name,
//   api_key: process.env.Cloud_API_Key,
//   api_secret: process.env.Cloud_Secret_Key,
// });

// /utils/upload.js
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

cloudinary.config({
  cloud_name: process.env.Cloud_Name,
  api_key: process.env.Cloud_API_Key,
  api_secret: process.env.Cloud_Secret_Key,
  secure: true,
  timeout: 120000, // 120 seconds
});

export { cloudinary };

// Keep your existing CloudinaryStorage and multer configuration below.
