// import mongoose from "mongoose";

// import User from "../models/UserAuth.model.js";
// import Shop from "../models/Shop.model.js";
// import Client from "../models/ClientsAuth.model.js";

// export const attachSupportCustomer = async (req, res, next) => {
//   try {
//     console.log(req.user);
//     const authenticatedUserId = req.user?.id || req.user?._id;

//     if (
//       !authenticatedUserId ||
//       !mongoose.Types.ObjectId.isValid(authenticatedUserId)
//     ) {
//       return res.status(401).json({
//         success: false,
//         message: "Authentication required.",
//       });
//     }

//     // 1. Verify authenticated OnlineShop4U user
//     const user = await User.findById(authenticatedUserId)
//       .select("firstname email mobilenumber isVerified")
//       .lean();

//     if (!user || !user.isVerified) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid or unverified customer account.",
//       });
//     }

//     // 2. Find the shop owned by this user
//     const shop = await Shop.findOne({
//       userId: user._id,
//     })
//       .select("_id userId shopName shopUsername phone")
//       .lean();

//     if (!shop) {
//       return res.status(404).json({
//         success: false,
//         message: "No shop found for this account.",
//       });
//     }

//     // 3. Find the CRM client belonging to this authenticated user
//     const clients = await Client.find({
//       companyOwner: user._id,
//       isDeleted: false,
//     })
//       .select("_id companyOwner name email phone company")
//       .limit(2)
//       .lean();

//     if (clients.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "CRM client record not found for this account.",
//       });
//     }

//     // Do not silently select an arbitrary client.
//     if (clients.length > 1) {
//       return res.status(409).json({
//         success: false,
//         message:
//           "Multiple CRM client records found. A specific shop-to-client mapping is required.",
//       });
//     }

//     const client = clients[0];

//     if (!client.companyOwner) {
//       return res.status(400).json({
//         success: false,
//         message: "CRM client ownership is missing.",
//       });
//     }

//     // 4. Attach trusted customer context
//     req.supportCustomer = {
//       userId: user._id,
//       clientId: client._id,
//       companyOwner: client.companyOwner,

//       name: user.firstname || client.name,
//       email: user.email || client.email,
//       phone: user.mobilenumber
//         ? String(user.mobilenumber)
//         : shop.phone || client.phone || "",

//       shopId: shop._id,
//       shopName: shop.shopName,
//       shopUsername: shop.shopUsername,
//     };

//     return next();
//   } catch (error) {
//     console.error("Attach support customer error:", error);

//     return next(error);
//   }
// };

import mongoose from "mongoose";

import User from "../models/UserAuth.model.js";
import Shop from "../models/Shop.model.js";

import { getCrmSupportCustomer } from "../services/crmSupport.service.js";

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

    // 1. Verify OnlineShop4U user
    const user = await User.findById(authenticatedUserId)
      .select("firstname email mobilenumber isVerified")
      .lean();

    if (!user || !user.isVerified) {
      return res.status(401).json({
        success: false,
        message: "Invalid or unverified account.",
      });
    }

    // 2. Resolve user's shop
    const shop = await Shop.findOne({
      userId: user._id,
    })
      .select("_id userId shopName shopUsername phone")
      .lean();

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found.",
      });
    }

    // 3. Resolve CRM Client through CRM backend
    const customer = await getCrmSupportCustomer({
      externalUserId: user._id,
      externalShopId: shop._id,
    });

    if (!customer?.clientId || !customer?.companyOwner) {
      return res.status(403).json({
        success: false,
        message: "CRM customer mapping is invalid.",
      });
    }

    // 4. Attach CRM identity to request
    req.supportCustomer = {
      userId: user._id,
      clientId: customer.clientId,
      companyOwner: customer.companyOwner,

      name: customer.name || user.firstname,
      email: customer.email || user.email,
      phone: customer.phone || String(user.mobilenumber || shop.phone || ""),

      shopId: shop._id,
      shopName: shop.shopName,
      shopUsername: shop.shopUsername,
    };

    return next();
  } catch (error) {
    console.error(
      "Attach support customer error:",
      error.response?.data || error.message,
    );

    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: "CRM Client mapping not found. Contact support.",
      });
    }

    if (error.response?.status === 401) {
      return res.status(502).json({
        success: false,
        message: "CRM integration authentication failed.",
      });
    }

    return res.status(502).json({
      success: false,
      message: "Unable to connect to CRM support service.",
    });
  }
};
