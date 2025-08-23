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
