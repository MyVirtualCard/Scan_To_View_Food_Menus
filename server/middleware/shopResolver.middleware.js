import CustomDomainModel from "../models/CustomDomain.model.js";

// middleware/shopResolver.middleware.js
export const resolveShopUsername = (req, res, next) => {
  let shopUsername = null;

  // 1. If path param is present
  if (req.params.shopUsername) {
    shopUsername = req.params.shopUsername;
  }

  // 2. If no path param, try from hostname
  if (!shopUsername) {
    const host = req.hostname; // e.g., glamkart.onlineshop4u.in or bazzaroffers.com

    // If using subdomains
    if (host.endsWith("onlineshop4u.in")) {
      const subdomain = host.split(".")[0];
      if (subdomain && subdomain !== "www" && subdomain !== "onlineshop4u") {
        shopUsername = subdomain;
      }
    } else {
      // Custom domain mapping — here you'd check your DB for domain → shopUsername mapping
      const mappedShop = getShopByCustomDomain(host); // Your DB lookup function
      if (mappedShop) {
        shopUsername = mappedShop.username;
      }
    }
  }

  if (!shopUsername) {
    return res.status(404).json({ message: "Shop not found" });
  }

  req.shopUsername = shopUsername;
  next();
};

// Example DB lookup (replace with real DB query)
function getShopByCustomDomain(domain) {
  const domainMappings = {
    "bazzaroffers.com": { username: "supermarket" },
    "glamkart.com": { username: "glamkart" }
  };
  return domainMappings[domain] || null;
}

