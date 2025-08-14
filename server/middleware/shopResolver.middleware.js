import CustomDomainModel from "../models/CustomDomain.model.js";

export const resolveShopUsername = async (req, res, next) => {
  try {
    let shopUsername = null;
    const host = req.hostname.toLowerCase(); // safe lowercase

    // 1️⃣ Check URL param
    if (req.params.shopUsername) {
      shopUsername = req.params.shopUsername;
    }

    // 2️⃣ If no path param, try subdomain logic
    if (!shopUsername && host.endsWith("onlineshop4u.in")) {
      const subdomain = host.split(".")[0];
      if (subdomain && subdomain !== "www" && subdomain !== "onlineshop4u") {
        shopUsername = subdomain;
      }
    }

    // 3️⃣ If still no match, check custom domain mapping from DB
    if (!shopUsername) {
      const customDomainEntry = await CustomDomainModel.findOne({
        customDomain: host,
        status: "active",
      });

      if (customDomainEntry) {
        shopUsername = customDomainEntry.shopUsername;
      }
    }

    // 4️⃣ If no shop found
    if (!shopUsername) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // 5️⃣ Attach to request for next handler
    req.shopUsername = shopUsername;
    next();
  } catch (err) {
    console.error("❌ Error resolving shop username:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
