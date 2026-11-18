import mongoose from "mongoose";

import User from "../models/UserAuth.model.js";
import Shop from "../models/Shop.model.js";
import Client from "../models/ClientsAuth.model.js";

export const attachSupportCustomer = async (req, res, next) => {
  try {
    const authenticatedUserId = req.user?.id || req.user?._id;

    if (
      !authenticatedUserId ||
      !mongoose.Types.ObjectId.isValid(authenticatedUserId)
    ) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    // 1. Verify authenticated OnlineShop4U user
    const user = await User.findById(authenticatedUserId)
      .select("firstname email mobilenumber isVerified")
      .lean();

    if (!user || !user.isVerified) {
      return res.status(401).json({
        success: false,
        message: "Invalid or unverified customer account.",
      });
    }

    // 2. Find the shop owned by this user
    const shop = await Shop.findOne({
      userId: user._id,
    })
      .select("_id userId shopName shopUsername phone")
      .lean();

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "No shop found for this account.",
      });
    }

    // 3. Find the CRM client belonging to this authenticated user
    const clients = await Client.find({
      companyOwner: user._id,
      isDeleted: false,
    })
      .select("_id companyOwner name email phone company")
      .limit(2)
      .lean();

    if (clients.length === 0) {
      return res.status(404).json({
        success: false,
        message: "CRM client record not found for this account.",
      });
    }

    // Do not silently select an arbitrary client.
    if (clients.length > 1) {
      return res.status(409).json({
        success: false,
        message:
          "Multiple CRM client records found. A specific shop-to-client mapping is required.",
      });
    }

    const client = clients[0];

    if (!client.companyOwner) {
      return res.status(400).json({
        success: false,
        message: "CRM client ownership is missing.",
      });
    }

    // 4. Attach trusted customer context
    req.supportCustomer = {
      userId: user._id,
      clientId: client._id,
      companyOwner: client.companyOwner,

      name: user.firstname || client.name,
      email: user.email || client.email,
      phone: user.mobilenumber
        ? String(user.mobilenumber)
        : shop.phone || client.phone || "",

      shopId: shop._id,
      shopName: shop.shopName,
      shopUsername: shop.shopUsername,
    };

    return next();
  } catch (error) {
    console.error("Attach support customer error:", error);

    return next(error);
  }
};
