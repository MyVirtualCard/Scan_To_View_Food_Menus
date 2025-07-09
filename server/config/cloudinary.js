// backend/config/cloudinary.js

import cloudinary from "cloudinary";

cloudinary.config({
  cloud_name: process.env.Cloud_Name,
  api_key: process.env.Cloud_API_Key,
  api_secret: process.env.Cloud_Secret_Key,
});

export default cloudinary;
