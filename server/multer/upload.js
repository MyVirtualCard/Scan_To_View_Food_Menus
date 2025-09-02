import multer from "multer";

import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "logo", // You can change this
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

export const upload = multer({ storage });

const bannerStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "banner", // You can change this
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

export const bannerUpload = multer({ bannerStorage });


const chatStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "image", // You can change this
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

export const chatUpload = multer({ chatStorage });