import express from "express";
import {
  SendMessage,
  GetMessages,
  GetAllChats,
} from "../controllers/LiveChat.controller.js";
import { chatUpload } from "../multer/upload.js";

const router = express.Router();

// POST: client/admin send message
router.post("/send",chatUpload.single('image'), SendMessage);

// GET: user chat history
router.get("/history/:userId", GetMessages);

// GET: super admin all users with last messages
router.get("/all", GetAllChats);

export default router;
