import jwt from "jsonwebtoken";

// export let ValidateToken = async (req, res, next) => {
//   let token;

//   let authHeader = req.headers.authorization || req.headers.Authorization;

//   if (authHeader && authHeader.startsWith("Bearer")) {
//     token = authHeader.split(" ")[1];

//     jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET, (err, decoded) => {
//       if (err) {
//         return res
//           .status(400)
//           .json({ success: false, message: "User is not Authorized!" });
//       }
//       req.user = decoded.user;
//       next();
//     });

//     if (!token) {
//       return res
//         .status(400)
//         .json({
//           success: false,
//           message: "User is not Authorized! (or) Token is Missing",
//         });
//     }
//   }
// };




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