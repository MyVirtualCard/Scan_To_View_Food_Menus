import CustomDomainModel from "../models/CustomDomain.model.js";


export const resolveShopUsername = async (req, res, next) => {
  try {
    const host = (req.headers["x-forwarded-host"] || req.headers.host)
      .toLowerCase()
      .split(":")[0]; // remove port

    // Check if this domain is mapped
    const customDomain = await CustomDomainModel.findOne({ customDomain: host });

    if (customDomain && customDomain.shopUsername) {
      req.shopUsername = customDomain.shopUsername;
      return next();
    }

    // fallback: subpath like /globalkart
    const pathname = req.path.split("/").filter(Boolean)[0];
    req.shopUsername = pathname || null;

    next();
  } catch (err) {
    console.error("❌ Error in resolveShopUsername:", err);
    res.status(500).json({ message: "Domain resolution failed" });
  }
};



