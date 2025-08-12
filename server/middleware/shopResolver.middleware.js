import CustomDomainModel from "../models/CustomDomain.model.js";

/**
 * Middleware to resolve shopUsername from:
 * 1. Route param (:shopUsername)
 * 2. Custom domain lookup
 * Attaches req.shopUsername for later use.
 */
export const resolveShopUsername = async (req, res, next) => {
  try {
    let shopUsername = req.params.shopUsername?.trim();

    // ✅ Step 1: If no username from param, try custom domain
    if (!shopUsername) {
      const rawHost = req.headers.host?.split(":")[0]?.toLowerCase(); // Remove port
      if (rawHost) {
        const domainEntry = await CustomDomainModel.findOne({ customDomain: rawHost });
        if (domainEntry) {
          shopUsername = domainEntry.shopUsername;
        }
      }
    }

    // ✅ Step 2: If still not found, stop here
    if (!shopUsername) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // ✅ Step 3: Attach to request
    req.shopUsername = shopUsername;

    next();
  } catch (err) {
    console.error("Error resolving shopUsername:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
