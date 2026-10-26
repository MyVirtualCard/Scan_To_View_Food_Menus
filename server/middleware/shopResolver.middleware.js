import CustomDomainModel from "../models/CustomDomain.model.js";
import ShopModel from "../models/Shop.model.js";

// export const resolveShopUsername = async (req, res, next) => {
//   try {
//     const host = (req.headers["x-forwarded-host"] || req.headers.host)
//       .toLowerCase()
//       .split(":")[0]; // remove port

//     // Check if this domain is mapped
//     const customDomain = await CustomDomainModel.findOne({ customDomain: host });

//     if (customDomain && customDomain.shopUsername) {
//       req.shopUsername = customDomain.shopUsername;
//       return next();
//     }

//     // fallback: subpath like /globalkart
//     const pathname = req.path.split("/").filter(Boolean)[0];
//     req.shopUsername = pathname || null;

//     next();
//   } catch (err) {
//     console.error("❌ Error in resolveShopUsername:", err);
//     res.status(500).json({ message: "Domain resolution failed" });
//   }
// };

export const resolveShopUsername = async (req, res, next) => {
  try {
    const normalizeHost = (value = "") =>
      String(value)
        .split(",")[0]
        .trim()
        .replace(/^https?:\/\//i, "")
        .split("/")[0]
        .replace(/:\d+$/, "")
        .replace(/\.$/, "")
        .toLowerCase();

    const forwardedHost = req.headers["x-forwarded-host"];

    const host = normalizeHost(
      (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) ||
        req.headers.host ||
        req.hostname ||
        "",
    );

    // Resolve a custom domain using your Shop collection.
    // This supports solar.onlineshop4u.in directly.
    let shop = null;

    if (host) {
      shop = await ShopModel.findOne({
        customDomain: host,
        isCustomDomainEnabled: true,
      })
        .select("shopUsername")
        .lean();
    }

    if (shop?.shopUsername) {
      req.shopUsername = shop.shopUsername;
      return next();
    }

    // Resolve the shop from an explicit route parameter.
    if (req.params?.shopUsername) {
      req.shopUsername = req.params.shopUsername;
      return next();
    }

    // Resolve the shop from a storefront path such as /lingam-mens-wear.
    const pathname = req.path.split("/").filter(Boolean)[0];

    const reservedPaths = ["api", "assets", "favicon.ico"];

    if (pathname && !reservedPaths.includes(pathname.toLowerCase())) {
      req.shopUsername = pathname;
      return next();
    }

    req.shopUsername = null;
    return next();
  } catch (err) {
    console.error("resolveShopUsername error:", err);

    return res.status(500).json({
      success: false,
      message: "Domain resolution failed",
    });
  }
};
