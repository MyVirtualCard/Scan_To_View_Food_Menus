import jwt from "jsonwebtoken";

import UserModel from "../models/UserAuth.model.js";

// export const ValidateToken = async (req, res, next) => {
//   let token = req.cookies?.AccessToken; // ✅ use let so we can overwrite

//   // Step 1: Fallback to Authorization header if cookie not found
//   if (!token) {
//     const authHeader = req.headers.authorization;
//     if (authHeader && authHeader.startsWith("Bearer ")) {
//       token = authHeader.split(" ")[1]; // extract after "Bearer "
//     }
//   }
//   // Step 2: If still no token → unauthorized
//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Access token missing or unauthorized",
//     });
//   }

//   try {
//     // Step 3: Verify token
//     const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

//     // Step 4: Attach decoded user to req
//     req.user = decoded.user;
//     next();
//   } catch (err) {
//     return res.status(401).json({
//       success: false,
//       message: "Invalid or expired token",
//     });
//   }
// };
// ✅ isSuperAdmin middleware

// export const isSuperAdmin = (req, res, next) => {
//   try {
//     if (!req.user) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized - No user data found",
//       });
//     }

//     console.log("Decoded user:", req.user);

//     // normalize role check
//     if (String(req.user.role).toLowerCase() !== "super-admin") {
//       return res.status(403).json({
//         success: false,
//         message: "Forbidden - Super Admin access required",
//       });
//     }

//     next();
//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Server error while checking Super Admin access",
//     });
//   }
// };

export const impersonateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await UserModel.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    const token = jwt.sign(
      {
        user: {
          id: user._id,
          email: user.email,
          username: user.username,
          role: user.role,
          firstname: user.firstname,
          isVerified: user.isVerified,
        },
      },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: "2h" },
    );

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

// ✅ Middleware to check clientToken
export const clientAuth = (req, res, next) => {
  const token = req.cookies.clientToken;
  console.log(token);
  if (!token)
    return res.status(401).json({ success: false, message: "Not logged in" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
    req.clientId = decoded.clientId;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

// ✅ Middleware to validate client token
export const ValidateClientToken = async (req, res, next) => {
  let token = req.cookies?.clientToken; // check cookie first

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

    // ✅ Attach decoded clientId to request
    req.clientId = decoded.clientId;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export const ValidateToken = async (req, res, next) => {
  let token = req.cookies?.AccessToken;

  if (!token) {
    const authHeader = req.headers.authorization;

    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.slice(7);
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access token missing or unauthorized",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);

    const user = decoded.user;

    if (!user || !(user.id || user._id)) {
      return res.status(401).json({
        success: false,
        message: "Invalid token payload",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export const isSuperAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  const role = String(req.user.role || "")
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

  if (!["super-admin", "superadmin"].includes(role)) {
    return res.status(403).json({
      success: false,
      message: "Super Admin access required",
    });
  }

  next();
};
