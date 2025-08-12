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

//delete
export const deleteShopOwner = async (req, res, next) => {
  try {
    const shop = await ShopModel.findOne({
      _id: req.params.domainId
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

// export const deleteDomainOwner = async (req, res, next) => {
//   try {
//     const domain = await CustomDomainModel.findOne({
//       _id: req.params.domainId
//     });
//     console.log(req.domain)

//     if (!domain) {
//       return res.status(404).json({
//         success: false,
//         message: "Domain not found or not owned by this shop",
//       });
//     }

//     req.domain = domain;
//     next();
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: "Server error during domain verification",
//     });
//   }
// };

// Middleware to load domain by ID and attach it to req.domain

export const loadDomainById = async (req, res, next) => {
  try {
    const domain = await CustomDomainModel.findById(req.params.domainId);
    if (!domain) {
      return res.status(404).json({ success: false, message: 'Domain not found' });
    }
    req.domain = domain;
    next();
  } catch (err) {
    console.error('Error loading domain:', err);
    res.status(500).json({ success: false, message: 'Failed to load domain' });
  }
};


export const deleteDomainOwner = async (req, res) => {
  try {
    // 1. Ensure domain is loaded on req.domain
    if (!req.domain) {
      return res.status(404).json({
        success: false,
        message: 'Domain not found',
      });
    }

    // 2. Prevent deleting the primary domain
    if (req.domain.isPrimary) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete primary domain',
      });
    }

    // 3. Attempt SSL cleanup (fail-safe, optional)
    try {
      await cleanupSSLCertificate(req.domain.customDomain);
    } catch (sslErr) {
      console.error(`Failed to delete SSL for ${req.domain.customDomain}:`, sslErr.message);
    }

    // 4. Remove domain from DB using model
    await CustomDomainModel.findByIdAndDelete(req.domain._id);

    // 5. Send success response
    res.json({
      success: true,
      message: 'Domain deleted successfully',
    });

  } catch (err) {
    console.error('Error deleting domain:', err);
    res.status(500).json({
      success: false,
      message: 'Error deleting domain',
    });
  }
};
