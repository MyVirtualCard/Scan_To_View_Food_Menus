import jwt from "jsonwebtoken";
import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";

export const protect = async (req, res, next) => {
  let token;

  // Check for token in cookies, Authorization header, or query params
  if (req.cookies?.AccessToken) {
    token = req.cookies.AccessToken;
  } else if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.query?.token) {
    token = req.query.token;
  };
  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1]; // Get token from "Bearer <token>"
    }
  }

  // if (!token) {
  //   return res.status(401).json({
  //     success: false,
  //     message: "Not authorized: No token provided",
  //   });
  // }

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
        message: "Invalid or expired token",
      expiredAt: err.expiredAt,
    });
  }
};

export const shopOwner = async (req, res, next) => {
  try {
    const shop = await ShopModel.findOne({
      _id: req.params.shopId
    });

    console.log(shop)

    if (!shop) {
      return res.status(403).json({
        success: false,
        message: "Not authorized as shop owner",
      });
    }

    req.shop = shop;
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error during shop verification",
    });
  }
};

export const domainOwner = async (req, res, next) => {
  try {
    const domain = await CustomDomainModel.findOne({
      _id: req.params.domainId,
      shopId: req.shop.shopId,
    });

    if (!domain) {
      return res.status(404).json({
        success: false,
        message: "Domain not found or not owned by this shop",
      });
    }

    req.domain = domain;
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error during domain verification",
    });
  }
};


//Verify middleware

export const domainShopOwner = async (req, res, next) => {
  try {
    const shop = await ShopModel.findOne({
      _id: req.params.shopId
    });

    if (!shop) {
      return res.status(403).json({
        success: false,
        message: "Not authorized as shop owner",
      });
    }

    req.shop = shop;
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error during shop verification",
    });
  }
};
export const customDomainOwner = async (req, res, next) => {
  try {
    const domain = await CustomDomainModel.findOne({
      shopId: req.params.shopId
    });

    if (!domain) {
      return res.status(404).json({
        success: false,
        message: "Domain not found or not owned by this shop",
      });
    }

    req.domain = domain;
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error during domain verification",
    });
  }
};
