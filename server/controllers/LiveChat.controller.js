// controllers/chatController.js
import Chat from "../models/LiveChat.model.js";
import cloudinary from "../config/cloudinary.js";

// Upload image + send messageI
import streamifier from "streamifier";

export const SendMessage = async (req, res) => {
  try {
    const { userId, sender, message, username } = req.body;
    let imageUrl = null;

    if (req.file) {
      // Convert buffer into a stream and upload to Cloudinary
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "chat_images" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      });

      imageUrl = result.secure_url;
    }

    const chat = await Chat.create({
      userId,
      sender,
      username,
      message: message || "",
      image: imageUrl,
    });

    res.json({ success: true, data: chat });
  } catch (error) {
    console.error("SendMessage error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get history
export const GetMessages = async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.params.userId })
      .sort("createdAt")
      .lean();
    res.json({ success: true, data: chats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Admin: get all chats
export const GetAllChats = async (req, res) => {
  try {
    const chats = await Chat.aggregate([
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$userId",
          username: { $first: "$username" }, // ✅ include username
          lastMessage: { $first: "$message" },
          lastImage: { $first: "$image" },
          lastSender: { $first: "$sender" },
          lastTime: { $first: "$createdAt" },
        },
      },
    ]);
    res.json({ success: true, data: chats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
