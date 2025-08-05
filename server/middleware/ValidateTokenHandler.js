import jwt from "jsonwebtoken";

import ShopModel from "../models/Shop.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";



export const ValidateToken = async(req, res, next) => {
   // Step 1: Try from cookie
  const token = req.cookies?.AccessToken;

    // Step 2: Fallback to Authorization header
  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1]; // Get token from "Bearer <token>"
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
    req.user = decoded.user; // attach user to request
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};


// export const ValidateToken = async (req, res, next) => {
//   // Step 1: Try from cookie (case-insensitive check)
//   let token = req.cookies?.AccessToken || req.cookies?.accessToken;
  
//   // Step 2: Fallback to Authorization header
//   if (!token) {
//     const authHeader = req.headers.authorization || req.headers.Authorization;
//     if (authHeader && typeof authHeader === 'string' && authHeader.startsWith("Bearer ")) {
//       token = authHeader.split(" ")[1]; // Get token from "Bearer <token>"
//     }
//   }

//   // Step 3: Check query parameters (for API calls)
//   if (!token && req.query?.token) {
//     token = req.query.token;
//   }

//   // Token not found in any location
//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Authentication required",
//       details: {
//         possibleLocations: ["cookies.AccessToken", "headers.Authorization", "query.token"],
//         solution: "Include a valid bearer token in one of these locations"
//       }
//     });
//   }

//   try {
//     // Verify token with async/await
//     const decoded = await new Promise((resolve, reject) => {
//       jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET, (err, decoded) => {
//         if (err) reject(err);
//         else resolve(decoded);
//       });
//     });

//     // Validate decoded token structure
//     if (!decoded?.user?.id) {
//       throw new Error("Malformed token payload");
//     }

//     // Attach user to request
//     req.user = {
//       id: decoded.user.id,
//       email: decoded.user.email,
//       role: decoded.user.role,
//       shopId: decoded.user.shopId // If applicable
//     };

//     // Add token to request for potential reuse
//     req.token = token;

//     next();
//   } catch (err) {
//     // Handle specific JWT errors
//     let message = "Invalid token";
//     let details = {};

//     if (err.name === 'TokenExpiredError') {
//       message = "Token expired";
//       details.expiredAt = err.expiredAt;
//       details.solution = "Refresh your token or reauthenticate";
//     } else if (err.name === 'JsonWebTokenError') {
//       message = "Malformed token";
//       details.reason = err.message;
//     } else if (err.message === "Malformed token payload") {
//       message = "Invalid token contents";
//       details.expected = "Token should contain user object with id";
//     }

//     return res.status(401).json({
//       success: false,
//       message,
//       details,
//       timestamp: new Date().toISOString()
//     });
//   }
// };