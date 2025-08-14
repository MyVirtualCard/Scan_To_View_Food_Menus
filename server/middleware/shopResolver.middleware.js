import CustomDomainModel from "../models/CustomDomain.model.js";

export const resolveShopUsername = async (req, res, next) => {
  try {
    let shopUsername = null;
    const host = (req.headers["x-forwarded-host"] || req.headers.host)
      .toLowerCase()
      .split(":")[0]; // Remove port

    // 1️⃣ Path param
    if (req.params.shopUsername) {
      shopUsername = req.params.shopUsername;
    }

    // 2️⃣ Subdomain
    if (!shopUsername && host.endsWith("onlineshop4u.in")) {
      const subdomain = host.split(".")[0];
      if (subdomain && !["www", "onlineshop4u"].includes(subdomain)) {
        shopUsername = subdomain;
      }
    }

    // 3️⃣ Custom domain mapping
    if (!shopUsername) {
      const customDomainEntry = await CustomDomainModel.findOne({
        customDomain: host,
        status: "active",
      }).lean();

      if (customDomainEntry) {
        shopUsername = customDomainEntry.shopUsername;
      }
    }

    // 4️⃣ No match
    if (!shopUsername) {
      return res.status(404).json({ message: "Shop not found" });
    }

    req.shopUsername = shopUsername;
    next();
  } catch (err) {
    console.error("❌ Error resolving shop username:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
