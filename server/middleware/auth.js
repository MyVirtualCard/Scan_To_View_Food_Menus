import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_ACCESS_TOKEN_SECRET;

export const authRequired = (req, res, next) => {
  try {
    const token = req.cookies?.AccessToken || (req.headers.authorization?.startsWith("Bearer ") && req.headers.authorization.split(" ")[1]);
    if (!token) return res.status(401).json({ success: false, message: "Unauthorized" });

    const payload = jwt.verify(token, JWT_SECRET);
    // payload should include user id and role — adapt as needed
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

export const adminRequired = (req, res, next) => {
  if (!req.user) return res.status(401).json({ success: false, message: "Unauthorized" });
  if (req.user.role !== "admin" && req.user.role !== "superadmin") {
    return res.status(403).json({ success: false, message: "Forbidden — admin only" });
  }
  next();
};
// middleware/auth.js
export const protectAffiliate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ success: false, message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Token invalid" });
  }
};
