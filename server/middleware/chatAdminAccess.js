import mongoose from "mongoose";

const normalizeRole = (role = "") =>
  String(role)
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

const SUPER_ADMIN_ROLES = ["super-admin", "superadmin"];

const ADMIN_ROLES = ["owner", "admin", "manager", "sales", "member"];

export const chatAdminAccess = (req, res, next) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  const role = normalizeRole(user.role);

  if (![...ADMIN_ROLES, ...SUPER_ADMIN_ROLES].includes(role)) {
    console.log("Chat access denied:", {
      userId: user.id || user._id,
      role: user.role,
    });

    return res.status(403).json({
      success: false,
      message: "Insufficient permissions",
    });
  }

  const shopIds = [
    ...(user.shopId ? [user.shopId] : []),
    ...(Array.isArray(user.shopIds) ? user.shopIds : []),
  ]
    .filter(mongoose.isValidObjectId)
    .map(String);

  req.chatAllowedShopIds = [...new Set(shopIds)];
  req.isChatSuperAdmin = SUPER_ADMIN_ROLES.includes(role);

  next();
};

export const requireChatShopAccess = (req, res, next) => {
  const { shopId } = req.params;

  // Super Admin has global access, but only through
  // separately protected Super Admin endpoints.
  if (req.isChatSuperAdmin) {
    return next();
  }

  if (
    !mongoose.isValidObjectId(shopId) ||
    !req.chatAllowedShopIds?.includes(String(shopId))
  ) {
    return res.status(403).json({
      success: false,
      message: "You cannot access this shop's conversations",
    });
  }

  next();
};
