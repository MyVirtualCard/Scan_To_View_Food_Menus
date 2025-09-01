// import jwt from "jsonwebtoken";

// export const ValidateToken = async(req, res, next) => {
//    // Step 1: Try from cookie
//   const token = req.cookies?.AccessToken;

//     // Step 2: Fallback to Authorization header
//   if (!token) {
//     const authHeader = req.headers.authorization;
//     if (authHeader && authHeader.startsWith("Bearer ")) {
//       token = authHeader.split(" ")[1]; // Get token from "Bearer <token>"
//     }
//   }
//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Access token missing or unauthorized",
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
//     req.user = decoded.user; // attach user to request
//     next();
//   } catch (err) {
//     return res.status(401).json({
//       success: false,
//       message: "Invalid or expired token",
//     });
//   }
// };


import jwt from "jsonwebtoken";

export const ValidateToken = async (req, res, next) => {
  let token = req.cookies?.AccessToken; // ✅ use let so we can overwrite

  // Step 1: Fallback to Authorization header if cookie not found
  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1]; // extract after "Bearer "
    }
  }

  // Step 2: If still no token → unauthorized
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access token missing or unauthorized",
    });
  }

  try {
    // Step 3: Verify token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    // Step 4: Attach decoded user to req
    req.user = decoded.user;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

import UserModel from "../models/UserAuth.model.js";

export const impersonateUser = async (req, res) => {
  try {
    // ensure only superadmins can impersonate
    if (req.user.role !== "superadmin") {
      return res.status(403).json({ message: "Forbidden: Only SuperAdmin can impersonate" });
    }

    const { userId } = req.params;
    const user = await UserModel.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    // ✅ create token for this user
    const token = jwt.sign(
      { user: { id: user._id, email: user.email, username:user.username, role: user.role } },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "2h" }
    );

    // ✅ store in cookie
    res.cookie("AccessToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.json({
      success: true,
      message: `Now impersonating ${user.email}`,
      token,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

