// middleware/chatSocketAuth.js

import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

export const chatSocketAuth = async (socket, next) => {
  try {
    const token =
      socket.handshake.auth?.token ||
      socket.handshake.headers?.authorization?.replace(/^Bearer\s+/i, "");

    if (!token) {
      return next(new Error("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select(
      "-password -refreshToken",
    );

    if (!user || user.isActive === false) {
      return next(new Error("Unauthorized user"));
    }

    socket.data.user = user;
    socket.data.userId = user._id.toString();

    socket.data.role = user.role;

    next();
  } catch (error) {
    next(new Error("Invalid or expired authentication"));
  }
};
